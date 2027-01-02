import type {SceneFunction} from "../scene-tools";
import {SCENES as bildScenes} from "./bild/scenes";
import bildScript from "./bild/script.json";
import {SCENES as grillenScenes} from "./grillen/scenes";
import grillenScript from "./grillen/script.json";
import {SCENES as kloScenes} from "./klo/scenes";
import kloScript from "./klo/script.json";
import {SCENES as spinneScenes} from "./spinne/scenes";
import spinneScript from "./spinne/script.json";
import {SCENES as rasenScenes} from "./rasen/scenes";
import rasenScript from "./rasen/script.json";
import {SCENES as eiScenes} from "./ei/scenes";
import eiScript from "./ei/script.json";
import {SCENES as niesenScenes} from "./niesen/scenes";
import niesenScript from "./niesen/script.json";
import {SCENES as musikScenes} from "./musik/scenes";
import musikScript from "./musik/script.json";
import {SCENES as pfandScenes} from "./pfand/scenes";
import pfandScript from "./pfand/script.json";
import {SCENES as parkenScenes} from "./parken/scenes";
import parkenScript from "./parken/script.json";
import {SCENES as bauScenes} from "./bau/scenes";
import bauScript from "./bau/script.json";
import {SCENES as hausnummerScenes} from "./hausnummer/scenes";
import hausnummerScript from "./hausnummer/script.json";
import {SCENES as brueckeScenes} from "./bruecke/scenes";
import brueckeScript from "./bruecke/script.json";
import {SCENES as fliegerScenes} from "./flieger/scenes";
import fliegerScript from "./flieger/script.json";
import {SCENES as umzugScenes} from "./umzug/scenes";
import umzugScript from "./umzug/script.json";
import {SCENES as bademeisterScenes} from "./bademeister/scenes";
import bademeisterScript from "./bademeister/script.json";
import {SCENES as fahrschuleScenes} from "./fahrschule/scenes";
import fahrschuleScript from "./fahrschule/script.json";

export type Episode = {
  script: {
    /** „neu“ schaltet Tageslicht mit weichen Schatten ein. */
    look?: string;
    highlights: string[];
    /** Abweichende Schreibweise im Untertitel, zum Beispiel mit Sternchen. */
    captions: Record<string, string>;
    /** Name und Untertitelfarbe je Sprecher. */
    speakers?: Record<string, {name?: string; color: string}>;
    scenes: {id: string; text: string}[];
  };
  scenes: Record<string, SceneFunction>;
};

/** Der Name ist zugleich der Ordner unter public/voice/ und die Composition. */
export const EPISODES = {
  bild: {script: bildScript, scenes: bildScenes},
  grillen: {script: grillenScript, scenes: grillenScenes},
  klo: {script: kloScript, scenes: kloScenes},
  spinne: {script: spinneScript, scenes: spinneScenes},
  rasen: {script: rasenScript, scenes: rasenScenes},
  ei: {script: eiScript, scenes: eiScenes},
  niesen: {script: niesenScript, scenes: niesenScenes},
  musik: {script: musikScript, scenes: musikScenes},
  pfand: {script: pfandScript, scenes: pfandScenes},
  parken: {script: parkenScript, scenes: parkenScenes},
  bau: {script: bauScript, scenes: bauScenes},
  hausnummer: {script: hausnummerScript, scenes: hausnummerScenes},
  bruecke: {script: brueckeScript, scenes: brueckeScenes},
  flieger: {script: fliegerScript, scenes: fliegerScenes},
  umzug: {script: umzugScript, scenes: umzugScenes},
  bademeister: {script: bademeisterScript, scenes: bademeisterScenes},
  fahrschule: {script: fahrschuleScript, scenes: fahrschuleScenes},
} satisfies Record<string, Episode>;

export type EpisodeName = keyof typeof EPISODES;

export const getEpisode = (name: EpisodeName): Episode => EPISODES[name];
