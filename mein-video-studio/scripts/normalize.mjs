// Hebt voice.mp3 auf die übliche Social-Media-Lautstärke an.
// Die Länge bleibt gleich, die Zeitstempel passen also weiterhin.
import {execFileSync} from "node:child_process";
import {renameSync} from "node:fs";
import {fileURLToPath} from "node:url";

const path = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url));
const voice = path("public/voice/voice.mp3");
const temp = path("public/voice/voice-laut.mp3");

execFileSync(
  process.execPath,
  [
    path("node_modules/@remotion/cli/remotion-cli.js"),
    ..."ffmpeg -y -loglevel error -i".split(" "),
    voice,
    ..."-af loudnorm=I=-15:TP=-1.5 -ar 44100 -b:a 192k".split(" "),
    temp,
  ],
  {stdio: "inherit"},
);
renameSync(temp, voice);
console.log("Lautstärke angepasst");
