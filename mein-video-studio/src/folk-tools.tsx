import {ease, mixVec, yell} from "./scene-tools";
import {Beer, cast, Folk, type FolkProps, SoftSmoke} from "./three/Folk";
import type {Vec3} from "./three/parts";

export type Pose = Partial<FolkProps>;

export const LEFT: Vec3 = [-0.36, 0.7, 0.14];
export const MOUTH: Vec3 = [0.07, 1.36, 0.5];
export const HOLD: Vec3 = [0.27, 0.98, 0.36];

export const during = (t: number, from: number, to: number) => t >= from && t < to;

/** Kopf und Mund bewegen sich nur, während gesprochen wird. */
export const speak = (t: number, active = true): Pose =>
  active
    ? {talk: yell(t) * 0.9, head: [Math.sin(t * 11) * 0.06, Math.sin(t * 4.3) * 0.08, Math.sin(t * 6.1) * 0.05], time: t}
    : {talk: 0, head: [Math.sin(t * 1.7) * 0.02, Math.sin(t * 1.1) * 0.05, 0], time: t};

export const rage = (t: number): Pose => ({
  ...speak(t),
  face: "wut",
  lean: [0.1 + Math.sin(t * 13) * 0.05, Math.sin(t * 7) * 0.04],
  left: [-0.48, 1.38 + Math.sin(t * 19) * 0.12, 0.24],
  right: [0.48, 1.38 - Math.sin(t * 19) * 0.12, 0.24],
});

/** Oleg hat immer ein Bier dabei; `sip` führt es zum Mund. */
export const Oleg = ({t, sip = 0, ...rest}: {t: number; sip?: number} & Pose) => (
  <Folk look={cast.oleg} time={t} left={LEFT} {...rest} right={rest.right ?? mixVec(HOLD, MOUTH, sip)} head={sip > 0.2 ? [-0.22 * sip, 0, 0] : rest.head} rightItem={<Beer tilt={sip} />} />
);

export const Cloud = ({t, position, size = 1}: {t: number; position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    {Array.from({length: 7}, (_, i) => <SoftSmoke key={i} position={[(i - 3) * 0.42, 0, 0.3 - (i % 2) * 0.5]} time={t * 2.2 + i * 0.13} size={2.8} strength={2.6} color="#CDB58E" />)}
  </group>
);

export const Burp = ({t, position}: {t: number; position: Vec3}) =>
  t < 0 || t > 1 ? null : <group position={[position[0], position[1], position[2] + t * 0.35]}><SoftSmoke position={[0, 0, 0]} time={t} size={0.9 + t} strength={1.6 * (1 - t)} color="#9BD04A" /></group>;

export const sipAt = (t: number, from: number, to: number) => ease(t, from, from + 0.25) * (1 - ease(t, to - 0.2, to));
