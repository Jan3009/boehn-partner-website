// Ordner der Folge, deren Name als Argument übergeben wird.
import {existsSync} from "node:fs";

const root = new URL("../", import.meta.url);
export const episode = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
export const scriptFile = new URL(`src/episodes/${episode}/script.json`, root);
export const voiceDir = new URL(`public/voice/${episode}/`, root);

if (!episode || !existsSync(scriptFile)) {
  throw new Error("Bitte eine Folge aus src/episodes/ angeben, z. B. „grillen“.");
}
