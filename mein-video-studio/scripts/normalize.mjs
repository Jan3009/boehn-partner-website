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
const {voice: {tail = 1.4}, scenes} = JSON.parse(readFileSync(scriptFile, "utf8"));
// Je Szene optional `pause`: Sekunden Stille danach, Platz für Bildgags.
const pauses = scenes.map(({pause = 0}) => pause);
const VOICE_END = 61 - tail - pauses.reduce((sum, pause) => sum + pause, 0);

const timings = JSON.parse(readFileSync(timingFile, "utf8"));
const end = timings.at(-1).words.at(-1).end;
const tempo = Math.max(1, end / VOICE_END);
if (tempo > MAX_TEMPO) {
  throw new Error(`Text zu lang: ${end.toFixed(1)} s, bitte kürzen.`);
}

for (const scene of timings) {
  for (const word of scene.words) {
    word.start /= tempo;
    word.end /= tempo;
  }
}

// Zwischen zwei Szenen schneiden und Stille anhängen.
const cuts = timings
  .map((scene, i) => ({i, at: timings[i + 1] && (scene.words.at(-1).end + timings[i + 1].words[0].start) / 2}))
  .filter(({i, at}) => pauses[i] && at);
const edges = [0, ...cuts.map(({at}) => at)];
const parts = edges.map((from, n) => {
  const cut = cuts[n];
  const trim = `atrim=start=${from.toFixed(4)}${cut ? `:end=${cut.at.toFixed(4)}` : ""}`;
  return `[0:a]atempo=${tempo.toFixed(5)},${trim},asetpts=PTS-STARTPTS${cut ? `,aresample=44100,apad=pad_dur=${pauses[cut.i]}` : ""}[p${n}]`;
});
const filter = [
  ...parts,
  `${edges.map((_, n) => `[p${n}]`).join("")}concat=n=${edges.length}:v=0:a=1,asetpts=N/SR/TB,loudnorm=I=-14:TP=-1.5`,
].join(";");
execFileSync(
  process.execPath,
  [
    path("node_modules/@remotion/cli/remotion-cli.js"),
    ..."ffmpeg -y -loglevel error -i".split(" "),
    voice,
    "-filter_complex",
    filter,
    ..."-ar 44100 -b:a 192k".split(" "),
    temp,
  ],
  {stdio: "inherit"},
);
renameSync(temp, voice);
let shift = 0;
timings.forEach((scene, i) => {
  for (const word of scene.words) {
    word.start += shift;
    word.end += shift;
  }
  shift += pauses[i] ?? 0;
});
writeFileSync(timingFile, JSON.stringify(timings, null, 2));
console.log(`Stimme: ${end.toFixed(1)} s aufgenommen, Tempo x${tempo.toFixed(2)}`);
