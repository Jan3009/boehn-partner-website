// Aufnahme mit mehreren Stimmen. Im Skript stehen Sprecher und Pausen als Marken:
//   "{oleg} [shouting] Justin! {justin} Okay! {pause 0.9}"
// Jede Zeile wird einzeln aufgenommen und unter public/voice/<Folge>/zeilen/
// abgelegt. Unveränderte Zeilen kosten bei einem neuen Lauf nichts.
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {existsSync} from "node:fs";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {voiceDir} from "./episode.mjs";

const RATE = 44100;
const GAP = 0.1;
const MAX_TEMPO = 1.3;

const remotion = fileURLToPath(new URL("../node_modules/@remotion/cli/remotion-cli.js", import.meta.url));
const ffmpeg = (args, options = {}) =>
  execFileSync(process.execPath, [remotion, "ffmpeg", "-y", "-loglevel", "error", ...args], {maxBuffer: 1 << 28, ...options});

const wavHeader = (bytes) => {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + bytes, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(RATE, 24);
  header.writeUInt32LE(RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(bytes, 40);
  return header;
};

/** Zerlegt einen Szenentext in gesprochene Zeilen und Pausen. */
export const parse = (text) => {
  const items = [];
  for (const [, mark, rest] of text.matchAll(/\{([^}]+)\}([^{]*)/g)) {
    const pause = mark.match(/^pause ([\d.]+)$/);
    if (pause) items.push({pause: Number(pause[1])});
    else items.push({who: mark, text: rest.trim()});
  }
  return items;
};

const record = async (line, voice, headers) => {
  const key = createHash("sha1").update(JSON.stringify([voice.cast[line.who], voice.model, voice.settings, line.text])).digest("hex").slice(0, 12);
  const file = new URL(`zeilen/${line.who}-${key}.json`, voiceDir);
  if (existsSync(file)) return JSON.parse(await readFile(file, "utf8"));
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voice.cast[line.who]}/with-timestamps?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({text: line.text, model_id: voice.model, voice_settings: voice.settings, language_code: "de"}),
      signal: AbortSignal.timeout(120_000),
    },
  );
  if (!response.ok) throw new Error(`ElevenLabs ${response.status}: ${await response.text()}`);
  const {audio_base64: audio, alignment} = await response.json();
  if (alignment.characters.join("") !== line.text) throw new Error(`Zeitstempel passen nicht: ${line.text}`);
  const spoken = line.text.replace(/\[[^\]]*\]/g, (tag) => " ".repeat(tag.length));
  const words = [...spoken.matchAll(/\S+/g)].map((m) => ({
    text: m[0],
    start: alignment.character_start_times_seconds[m.index],
    end: alignment.character_end_times_seconds[m.index + m[0].length - 1],
  }));
  const take = {audio, words};
  await writeFile(file, JSON.stringify(take));
  return take;
};

/** Dekodiert eine Zeile, schneidet Ränder ab und gleicht die Lautstärke an. */
const decode = (take, tempo) => {
  const from = Math.max(0, take.words[0].start - 0.04);
  const to = take.words.at(-1).end + 0.14;
  const raw = ffmpeg(["-i", "pipe:0", "-af", `atempo=${tempo.toFixed(5)}`, "-ac", "1", "-ar", String(RATE), "-f", "wav", "pipe:1"], {input: Buffer.from(take.audio, "base64")});
  const pcm = raw.subarray(raw.indexOf("data") + 8);
  const all = new Int16Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + (pcm.length & ~1)));
  const samples = Float32Array.from(all.subarray(Math.round((from / tempo) * RATE), Math.round((to / tempo) * RATE)), (s) => s / 32768);
  const loud = samples.filter((s) => Math.abs(s) > 0.01);
  const rms = Math.sqrt(loud.reduce((sum, s) => sum + s * s, 0) / Math.max(1, loud.length));
  const gain = Math.min(12, 0.24 / Math.max(rms, 1e-4));
  return {
    samples: samples.map((s, i) => Math.tanh(s * gain * 1.1) * 0.9 * Math.min(1, i / 200, (samples.length - i) / 800)),
    words: take.words.map(({text, start, end}) => ({text, start: (start - from) / tempo, end: (end - from) / tempo})),
  };
};

export const recordCast = async ({voice, scenes}, headers) => {
  await mkdir(new URL("zeilen/", voiceDir), {recursive: true});
  const plan = scenes.map((scene) => ({...scene, items: parse(scene.text)}));
  const lines = plan.flatMap(({items}) => items.filter(({who}) => who));
  for (const line of lines) {
    if (!voice.cast[line.who]) throw new Error(`Keine Stimme für „${line.who}“`);
    line.take = await record(line, voice, headers);
  }

  const spoken = lines.reduce((sum, {take}) => sum + take.words.at(-1).end - take.words[0].start + 0.18, 0);
  const rests = plan.flatMap(({items}) => items).reduce((sum, {pause}) => sum + (pause ?? GAP), 0);
  const room = 61 - (voice.tail ?? 1.4) - (voice.lead ?? 0) - rests;
  const tempo = Math.max(1, spoken / room);
  console.log(`Gesprochen ${spoken.toFixed(1)} s, Pausen ${rests.toFixed(1)} s, Tempo x${tempo.toFixed(2)}`);
  if (tempo > MAX_TEMPO) throw new Error("Text zu lang, bitte kürzen.");

  const mix = new Float32Array(RATE * 61);
  let now = voice.lead ?? 0;
  const timings = plan.map(({id, text, items}) => {
    const words = [];
    for (const item of items) {
      if (item.pause) {
        now += item.pause;
        continue;
      }
      const {samples, words: own} = decode(item.take, tempo);
      const first = Math.round(now * RATE);
      samples.forEach((s, i) => (mix[first + i] += s));
      words.push(...own.map((w) => ({...w, start: w.start + now, end: w.end + now, who: item.who})));
      now += samples.length / RATE + GAP;
    }
    return {id, text, words};
  });
  const pcm = Buffer.from(Int16Array.from(mix, (s) => Math.max(-1, Math.min(1, s)) * 32767).buffer);
  ffmpeg(["-i", "pipe:0", "-b:a", "192k", fileURLToPath(new URL("voice.mp3", voiceDir))], {input: Buffer.concat([wavHeader(pcm.length), pcm])});
  await writeFile(new URL("timings.json", voiceDir), JSON.stringify(timings, null, 2));
};
