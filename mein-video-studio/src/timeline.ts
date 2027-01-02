import {staticFile} from "remotion";
import {type EpisodeName, getEpisode} from "./episodes";

/** Feste Vorgabe: 1 Minute und 1 Sekunde. */
export const TOTAL_SECONDS = 61;

export type Word = {text: string; start: number; end: number; /** Sprecher, nur bei Folgen mit mehreren Stimmen. */ who?: string};
export type TimedScene = {
  id: string;
  /** Sekunde, in der das erste Wort der Szene gesprochen wird. */
  voiceStart: number;
  words: Word[];
};

/** Entfernt Satzzeichen, damit Wörter verglichen werden können. */
export const plain = (text: string) => text.replace(/[.,!?:]/g, "");

/** Beginn des n-ten Vorkommens eines Wortes, relativ zum Szenenstart. */
export const wordTime = (scene: TimedScene, word: string, n = 1) => {
  const match = scene.words.filter((w) => plain(w.text) === word)[n - 1];
  if (!match) throw new Error(`„${word}“ (${n}.) fehlt in Szene „${scene.id}“`);
  return match.start - scene.voiceStart;
};

export const loadScenes = async (episode: EpisodeName): Promise<TimedScene[]> => {
  const {script} = getEpisode(episode);
  const response = await fetch(staticFile(`voice/${episode}/timings.json`));
  if (!response.ok) throw new Error(`Stimme fehlt. Bitte „npm run voice -- ${episode}“ ausführen.`);
  const timings: {id: string; text: string; words: Word[]}[] = await response.json();
  const current = script.scenes.every((scene, i) => scene.text === timings[i]?.text);
  if (!current || timings.length !== script.scenes.length) {
    throw new Error(`Text wurde geändert. Bitte „npm run voice -- ${episode}“ ausführen.`);
  }
  if (timings[timings.length - 1].words.slice(-1)[0].end > TOTAL_SECONDS - 0.5) {
    throw new Error(`Die Stimme ist zu lang für ${TOTAL_SECONDS} Sekunden.`);
  }
  return timings.map(({id, words}) => ({id, words, voiceStart: words[0].start}));
};
