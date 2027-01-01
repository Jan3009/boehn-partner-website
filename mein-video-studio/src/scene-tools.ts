import type {ReactNode} from "react";
import type {Vec3} from "./three/parts";

export type Shot = {
  camera: Vec3;
  target: Vec3;
  fov?: number;
  view: ReactNode;
  /** Stärke des Kamerawackelns in Metern. */
  shake?: number;
  /** CSS-Hintergrund hinter der 3D-Szene, sonst heller Himmel. */
  sky?: string;
  /** Großer Schriftzug oben im Bild. */
  sign?: string;
  /** Weißes Aufblitzen, 0 bis 1. */
  flash?: number;
  /** Speedlines am Bildrand. */
  lines?: boolean;
};

export const oleg = {shirt: "#F7F4EC", pants: "#3D5A80", hair: "#5A3420", moustache: true} as const;
export const boleg = {shirt: "#4F7D4A", pants: "#57483E", hair: "#C9C7C2", glasses: true} as const;
export const courier = {shirt: "#2F6DB5", pants: "#26324A", hair: "#3B2A20", cap: "#2F6DB5"} as const;

export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (t: number, from: number, to: number) => {
  const x = clamp((t - from) / (to - from));
  return x * x * (3 - 2 * x);
};
export const mix = (a: number, b: number, x: number) => a + (b - a) * x;
export const mixVec = (a: Vec3, b: Vec3, x: number): Vec3 => [mix(a[0], b[0], x), mix(a[1], b[1], x), mix(a[2], b[2], x)];

/** Mundbewegung beim Schreien. */
export const yell = (t: number) => 0.5 + 0.5 * Math.sin(t * 26);

/**
 * t = Sekunden seit dem ersten Wort der Szene,
 * at("Wort", n) = Zeitpunkt, zu dem das n-te Vorkommen des Wortes beginnt.
 */
export type SceneFunction = (t: number, at: (word: string, n?: number) => number) => Shot;
