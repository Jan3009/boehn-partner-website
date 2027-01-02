// Hebt voice.mp3 auf Social-Media-Lautstärke an und strafft das Tempo ohne
// veränderte Tonhöhe, sodass die Stimme kurz vor Videoende aufhört.
import {execFileSync} from "node:child_process";
import {readFileSync, renameSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {scriptFile, voiceDir} from "./episode.mjs";

const MAX_TEMPO = 1.3;

const path = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url));
const voice = fileURLToPath(new URL("voice.mp3", voiceDir));
const temp = fileURLToPath(new URL("voice-neu.mp3", voiceDir));
const timingFile = new URL("timings.json", voiceDir);

// Sekunden ohne Stimme am Schluss, für Pointen nach dem letzten Wort.
const {tail = 1.4} = JSON.parse(readFileSync(scriptFile, "utf8")).voice;
const VOICE_END = 61 - tail;

const timings = JSON.parse(readFileSync(timingFile, "utf8"));
const end = timings.at(-1).words.at(-1).end;
const tempo = Math.max(1, end / VOICE_END);
if (tempo > MAX_TEMPO) {
  throw new Error(`Text zu lang: ${end.toFixed(1)} s, bitte kürzen.`);
}

const filter = `atempo=${tempo.toFixed(5)},loudnorm=I=-14:TP=-1.5`;
execFileSync(
  process.execPath,
  [
    path("node_modules/@remotion/cli/remotion-cli.js"),
    ..."ffmpeg -y -loglevel error -i".split(" "),
    voice,
    "-af",
    filter,
    ..."-ar 44100 -b:a 192k".split(" "),
    temp,
  ],
  {stdio: "inherit"},
);
renameSync(temp, voice);
for (const scene of timings) {
  for (const word of scene.words) {
    word.start /= tempo;
    word.end /= tempo;
  }
}
writeFileSync(timingFile, JSON.stringify(timings, null, 2));
console.log(`Stimme: ${end.toFixed(1)} s aufgenommen, Tempo x${tempo.toFixed(2)}`);
