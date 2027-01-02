// Erzeugt aus src/episodes/<Folge>/script.json die Sprachausgabe samt Wort-Zeitstempeln.
// Jeder Lauf verbraucht ElevenLabs-Credits. Mit --dry-run nur Zeichen zählen.
import {mkdir, readFile, writeFile} from "node:fs/promises";
import {episode, scriptFile, voiceDir} from "./episode.mjs";

const {voice, scenes} = JSON.parse(
  await readFile(scriptFile, "utf8"),
);
// In der Claude-Cloud ergänzt der Proxy den Schlüssel. Auf dem eigenen
// Computer kommt er aus der Umgebungsvariable, nie aus einer Datei im Repo.
const headers = {"Content-Type": "application/json"};
if (process.env.ELEVENLABS_API_KEY) {
  headers["xi-api-key"] = process.env.ELEVENLABS_API_KEY;
}

if (voice.cast) {
  const {parse, recordCast} = await import("./cast.mjs");
  const lines = scenes.flatMap((scene) => parse(scene.text)).filter(({who}) => who);
  console.log(`${Object.keys(voice.cast).length} Stimmen, ${lines.length} Zeilen, ${lines.reduce((n, {text}) => n + text.length, 0)} Zeichen`);
  if (!process.argv.includes("--dry-run")) await recordCast({voice, scenes}, headers);
  process.exit(0);
}

const text = scenes.map((scene) => scene.text).join(" ");

console.log(`Stimme: ${voice.name}, Text: ${text.length} Zeichen`);
if (process.argv.includes("--dry-run")) process.exit(0);

const response = await fetch(
  `https://api.elevenlabs.io/v1/text-to-speech/${voice.id}/with-timestamps?output_format=mp3_44100_128`,
  {
    method: "POST",
    headers,
    body: JSON.stringify({
      text,
      model_id: voice.model,
      voice_settings: voice.settings,
    }),
    signal: AbortSignal.timeout(180_000),
  },
);
if (!response.ok) {
  throw new Error(`ElevenLabs ${response.status}: ${await response.text()}`);
}

const {audio_base64: audio, alignment} = await response.json();
const starts = alignment.character_start_times_seconds;
const ends = alignment.character_end_times_seconds;
if (alignment.characters.join("") !== text) {
  throw new Error("Zeitstempel passen nicht zum Text.");
}

let offset = 0;
const timings = scenes.map((scene) => {
  // Regieanweisungen wie [shouting] sind keine gesprochenen Wörter.
  const spoken = scene.text.replace(/\[[^\]]*\]/g, (tag) => " ".repeat(tag.length));
  const words = [...spoken.matchAll(/\S+/g)].map((match) => ({
    text: match[0],
    start: starts[offset + match.index],
    end: ends[offset + match.index + match[0].length - 1],
  }));
  offset += scene.text.length + 1;
  return {id: scene.id, text: scene.text, words};
});

await mkdir(voiceDir, {recursive: true});
await writeFile(new URL("voice.mp3", voiceDir), Buffer.from(audio, "base64"));
await writeFile(
  new URL("timings.json", voiceDir),
  JSON.stringify(timings, null, 2),
);
console.log(`Gespeichert in public/voice/${episode}/`);
await import("./normalize.mjs");
