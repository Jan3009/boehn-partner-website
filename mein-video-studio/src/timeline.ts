import {staticFile} from "remotion";
import script from "./script.json";
import {FPS} from "./theme";

const LEAD = 0.25; // Sekunden Ruhe vor dem Sprecher
const TAIL = 0.45; // Sekunden Ruhe danach

export type Word = {text: string; start: number; end: number};
type Timing = {id: string; text: string; words: Word[]};

export type TimedScene = {
  id: string;
  durationInFrames: number;
  /** Zeiten relativ zum Szenenbeginn; leer, wenn es keine Stimme gibt. */
  words: Word[];
  /** Ausschnitt aus voice.mp3 in Frames. */
  audio: {delay: number; from: number; to: number} | null;
};

const toFrames = (seconds: number) => Math.round(seconds * FPS);

const loadTimings = async (): Promise<Timing[] | null> => {
  const response = await fetch(staticFile("voice/timings.json"));
  return response.ok ? response.json() : null;
};

/** Szenenlängen richten sich nach der Stimme, ohne Stimme nach minSeconds. */
export const buildTimeline = async (): Promise<TimedScene[]> => {
  const timings = await loadTimings();
  return script.scenes.map((scene, index) => {
    if (!timings) {
      return {
        id: scene.id,
        durationInFrames: toFrames(scene.minSeconds),
        words: [],
        audio: null,
      };
    }
    const timing = timings[index];
    if (timings.length !== script.scenes.length || timing?.text !== scene.text) {
      throw new Error("Text wurde geändert. Bitte „npm run voice“ ausführen.");
    }
    const start = timing.words[0].start;
    const end = timing.words[timing.words.length - 1].end;
    const nextStart = timings[index + 1]?.words[0].start ?? end + 0.3;
    // Nicht in den nächsten Satz hineinschneiden.
    const cut = Math.min(end + 0.15, (end + nextStart) / 2);
    const seconds = Math.max(scene.minSeconds, LEAD + (end - start) + TAIL);
    return {
      id: scene.id,
      durationInFrames: toFrames(seconds),
      words: timing.words.map((word) => ({
        ...word,
        start: word.start - start + LEAD,
        end: word.end - start + LEAD,
      })),
      audio: {
        delay: toFrames(LEAD),
        from: Math.floor(start * FPS),
        to: Math.ceil(cut * FPS),
      },
    };
  });
};
