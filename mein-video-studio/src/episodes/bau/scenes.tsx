import {clamp, ease, mix, mixVec, type SceneFunction, yell} from "../../scene-tools";
import {Ground, Skyline, TownHall} from "../../three/City";
import {Chainsaw} from "../../three/Dino";
import {Smoke} from "../../three/Garden";
import {Cathedral} from "../../three/Parking";
import {Ball, Limb, type Vec3} from "../../three/parts";
import {Confetti} from "../../three/Party";
import {Person} from "../../three/Person";
import {Phone} from "../../three/Toilet";
import {Sledge} from "../../three/Props";
import {Bridge, Cab, concreted, crew, Customer, DoorWall, Dust, Firework, FrontGarden, HangingLoo, HighRise, InspectorDuck, Loo, LooSeat, Mixer, Plan, Site, Splat, Strut, Throne} from "../../three/Site";
import {Clouds, Debris, Explosion, Newspaper, ToiletRoll} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const BLUE = "#3F7FE0";
const HIGH_SKY = "linear-gradient(#2E86D8, #BFE6FA)";

const fist = (t: number, side: number): Vec3 => [side * 0.46, 1.4 + Math.sin(t * 24) * 0.13 * side, 0.22];
const rage = (t: number) => ({mood: "wut", talk: yell(t), leftHand: fist(t, -1), rightHand: fist(t, 1), time: t}) as const;
const panic = (t: number) => ({mood: "panik", leftHand: fist(t, -1), rightHand: fist(t, 1), time: t}) as const;
const calm = (t: number) => ({leftHand: DOWN_LEFT, rightHand: DOWN_RIGHT, time: t}) as const;

/** Justin sagt „Okay!“ und hat das Werkzeug schon in der Hand. */
const justinOkay = (t: number, from: number, prop: React.ReactNode) => ({
  camera: mixVec([0, 1.6, 3.3], [0, 1.6, 2.7], ease(t, from, from + 0.5)), target: [0, 1.5, 0] as Vec3, lines: true,
  view: (
    <Site time={t} tower={false}>
      <Person mood="stolz" talk={t < from + 0.5 ? yell(t) * 0.8 : 0} leftHand={[-0.42, 1.5, 0.15]} rightHand={[0.42, 1.5, 0.15]} time={t} swell={{eyes: 1.2}} {...crew.justin} />
      {prop}
    </Site>
  ),
});

const Chopped = ({t, sign}: {t: number; sign: -1 | 1}) => (
  <><Explosion position={[-sign * 0.9, 1.3, -0.2]} t={t} size={1.3} /><Debris position={[0, 1.2, 0.3]} t={t} count={60} /></>
);

export const SCENES: Record<string, SceneFunction> = {
  hook: (t, at) => {
    const cab = at("Mahlzeit") - 0.05;
    const swing = Math.sin(t * 3.4) * 0.2;
    if (t < cab) {
      return {
        camera: mixVec([0.1, 2.5, 6.4], [0, 2.4, 4.6], ease(t, -0.15, 1.4)), target: [0, 2.25, 0], shake: 0.1, lines: true,
        view: (
          <>
            <Ground color="#8D959C" />
            <Skyline offset={t * 2.5} />
            <HighRise position={[-2.6, 0, -2.2]} lean={-0.25 - t * 0.12} />
            <Debris position={[1.4, 1, -1.5]} t={(t % 1.1) + 0.1} count={34} />
            <Smoke position={[1.5, 0.2, -2]} time={t} width={2} strength={0.7} />
            <HangingLoo anchor={[0, 7.2, 0]} angle={swing} length={3.2}>
              <Throne time={t} talk={yell(t)} hands={[[-0.5, 1.5, 0.5], [0.46, 1.45, 0.55]]} />
              <ToiletRoll position={[0.46, 1.6, 0.45]} rotation={[0.4, 0, 0.4]} />
            </HangingLoo>
          </>
        ),
      };
    }
    return {
      sky: HIGH_SKY, camera: mixVec([0, 1.55, 4.1], [0, 1.55, 3.3], ease(t, cab, cab + 0.9)), target: [0, 1.35, 0],
      view: (
        <>
          <Clouds time={t} speed={0.6} />
          <Cab><Person position={[0, 0.1, 0]} mood="trocken" talk={t < cab + 0.9 ? yell(t) * 0.5 : 0} legs={false} leftHand={[-0.4, 1.15, 0.5]} rightHand={[0.52, 0.98, 0.5]} time={t} {...crew.kalle} /></Cab>
          <Sandwich position={[-0.4, 1.32, 0.56]} />
          <HangingLoo anchor={[1.3, 6.2, -4]} angle={Math.sin(t * 3.4) * 0.35} length={2.2}><Throne time={t} talk={yell(t)} /></HangingLoo>
        </>
      ),
    };
  },

  vorher: (t, at) => {
    const chef = at("Ich") - 0.05;
    const warn = at("Ihr") - 0.05;
    const nod = at("Klar") - 0.05;
    const shut = at("Chef") + 0.5;
    const wall = shut + 0.5;
    if (t < chef) {
      return {
        camera: mixVec([0, 2.2, 8.2], [0, 2.0, 7.2], ease(t, 0, chef)), target: [0, 1.7, 0], sign: "10 MIN VORHER",
        view: (
          <Site time={t}>
            <Person position={[-0.95, 0, 0.4]} mood="stolz" {...calm(t)} {...crew.oleg} />
            <Person position={[0, 0, 0]} mood="trocken" {...calm(t + 1)} {...crew.boleg} />
            <Person position={[0.95, 0, 0.4]} mood="trocken" leftHand={[-0.1, 1.05, 0.42]} rightHand={[0.14, 1.05, 0.42]} look={[0, -1]} time={t} {...crew.justin} />
            <Phone position={[0.97, 1.12, 0.86]} rotation={[-0.4, Math.PI, 0]} />
          </Site>
        ),
      };
    }
    if (t < nod) {
      const close = t > warn;
      return {
        camera: close ? mixVec([0, 1.6, 2.6], [0, 1.58, 1.9], ease(t, warn, nod)) : [0, 1.75, 5.2], target: [close ? 0 : 0.35, 1.45, 0], shake: close ? 0.03 : 0, lines: close,
        view: (
          <Site time={t} tower={false}>
            <Loo position={[1.15, 0, -1.2]} />
            <Person position={[0, 0, 0]} mood={close ? "wut" : "trocken"} talk={yell(t)} leftHand={close ? [-0.34, 1.0, 0.6] : [-0.3, 1.0, 0.42]} rightHand={close ? [0.3, 1.1 + Math.sin(t * 20) * 0.06, 0.75] : DOWN_RIGHT} time={t} {...crew.chef} />
            {close ? null : <Newspaper position={[-0.34, 1.05, 0.5]} rotation={[-0.2, 0.3, 0.1]} />}
          </Site>
        ),
      };
    }
    if (t < shut) {
      const up = Math.abs(Math.sin(t * 9)) * 0.06;
      return {
        camera: [0, 1.7, 5.6], target: [0, 1.35, 0],
        view: (
          <Site time={t}>
            <Person position={[0, -up, 0.5]} mood="stolz" talk={yell(t) * 0.7} leftHand={DOWN_LEFT} rightHand={[0.3, 1.56, 0.25]} swell={{eyes: 1.2}} time={t} {...crew.oleg} />
            <Person position={[-0.82, -up, 0]} mood="stolz" {...calm(t)} {...crew.boleg} />
            <Person position={[0.82, -up, 0]} mood="stolz" {...calm(t)} {...crew.justin} />
          </Site>
        ),
      };
    }
    if (t < wall) {
      return {
        camera: mixVec([0, 1.5, 5.4], [0, 1.5, 4.6], ease(t, shut, wall)), target: [0, 1.35, 0], sign: "KLACK!", shake: t < shut + 0.15 ? 0.05 : 0,
        view: <Site time={t}><Loo position={[0, 0, 0]} /><Smoke position={[0, 2.4, 0]} time={t} width={0.3} strength={0.5} count={8} /></Site>,
      };
    }
    const fall = ease(t, wall + 0.12, wall + 0.55);
    return {
      camera: [0, 1.9, 5.6], target: [0, 1.4, 0], shake: fall > 0.9 ? 0.12 : 0.02, sign: fall > 0.5 ? "KRACH!" : undefined,
      view: (
        <Site time={t}>
          <DoorWall fall={fall * fall} handle={false} />
          {fall > 0.9 ? <Dust position={[0, 0, -1]} time={t} /> : null}
          <Person position={[-0.2, 0, 0.4]} mood="panik" leftHand={DOWN_LEFT} rightHand={[0.45, 1.1, 0.3]} time={t} {...crew.oleg} />
          <Handle position={[0.25, 1.1, 0.78]} />
        </Site>
      ),
    };
  },

  wand: (t) => ({
    camera: mixVec([0, 1.65, 3.1], [0, 1.6, 2.2], ease(t, 0, 1.2)), target: [0, 1.45, 0.3],
    view: (
      <Site time={t}>
        <DoorWall fall={1} handle={false} />
        <Dust position={[0, 0, -1]} time={t + 2} />
        <Person position={[0, 0, 0.4]} mood="panik" talk={t < 1.3 ? yell(t) * 0.7 : 0} look={[Math.sin(t * 5), 0]} leftHand={[-0.5, 1.15, 0.3]} rightHand={[0.4, 1.2, 0.35]} time={t} {...crew.oleg} />
        <Handle position={[0.42, 1.24, 0.82]} />
      </Site>
    ),
  }),

  mischer: (t, at) => {
    const okay = at("Okay") - 0.05;
    const hit = okay + 0.65;
    if (t < okay) {
      const ask = at("Wirf") - 0.05;
      return {
        camera: t < ask ? [0, 1.65, 2.5] : mixVec([0.55, 1.7, 5.0], [0.55, 1.65, 4.4], ease(t, ask, okay)), target: t < ask ? [0, 1.5, 0] : [0.42, 1.3, 0], shake: t < ask ? 0.06 : 0, lines: t < ask,
        view: (
          <Site time={t}>
            <Person mood="stolz" talk={yell(t)} leftHand={t < ask ? [-0.3, 1.35, 0.35] : DOWN_LEFT} rightHand={t < ask ? [0.3, 1.35, 0.35] : [0.52, 1.1, 0.45]} time={t} {...crew.oleg} />
            <Mixer position={[1.05, 0, 0.1]} spin={t * 2} />
          </Site>
        ),
      };
    }
    if (t < hit) return {...justinOkay(t, okay, <Mixer position={[0, 1.75, -0.1]} size={0.9} />), target: [0, 1.75, 0], camera: [0, 1.7, 4.0]};
    const land = hit + 0.55;
    const p = clamp((t - hit) / 0.55);
    return {
      camera: [0, 1.7, 5.0], target: [0, 1.4, 0], shake: t > land ? 0.16 * Math.exp(-(t - land) * 3) : 0.02, lines: true, sign: t > land ? "KLATSCH!" : undefined,
      view: (
        <Site time={t}>
          {t < land
            ? <><Person mood={p > 0.55 ? "panik" : "trocken"} leftHand={[-0.3, 1.0, 0.4]} rightHand={[0.3, 1.0, 0.4]} look={[p > 0.55 ? 1 : 0, 0]} time={t} {...crew.boleg} />
              <Mixer position={[mix(3.2, 0.1, p), 1.1 + Math.sin(p * Math.PI) * 1.0, 0.2]} rotation={[0, 0, p * 7]} /></>
            : <><Person mood="panik" leftHand={[-0.6, 1.1, 0.2]} rightHand={[0.6, 1.1, 0.2]} time={t} {...concreted} /><Splat position={[0, 1.3, 0.3]} t={t - land} /><Mixer position={[-0.95, 0.1, 0.3]} rotation={[0, 0, 1.3]} /></>}
        </Site>
      ),
    };
  },

  beton: (t, at) => {
    const no = at("Nicht") - 0.05;
    return {
      camera: t < no ? mixVec([0, 1.65, 3.2], [0, 1.6, 2.5], ease(t, 0, no)) : [0, 1.55, 1.75], target: [0, 1.42, 0], shake: 0.05, lines: true,
      view: (
        <Site time={t}>
          <Person mood="wut" talk={yell(t)} steam={false} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...concreted} />
          {Array.from({length: 9}, (_, i) => <Ball key={i} position={[Math.sin(i * 2.4) * 0.3, 1.25 - ((t * 0.5 + i * 0.21) % 1) * 0.9, 0.26]} radius={0.045} scale={[0.8, 1.7, 0.8]} color="#AEB2B5" />)}
          <Mixer position={[-0.95, 0.1, -0.2]} rotation={[0, 0, 1.3]} />
        </Site>
      ),
    };
  },

  saege: (t, at) => {
    const okay = at("Okay") - 0.05;
    const fly = okay + 0.6;
    if (t < okay) {
      return {
        camera: mixVec([0.25, 1.65, 3.5], [0.2, 1.6, 2.9], ease(t, 0, okay)), target: [0.15, 1.45, 0],
        view: (
          <Site time={t}>
            <Person mood="trocken" talk={yell(t) * 0.8} look={[-0.5, 0.6]} leftHand={DOWN_LEFT} rightHand={[0.42, 1.3 + Math.sin(t * 7) * 0.06, 0.3]} time={t} {...crew.oleg} />
            <Person position={[-0.95, 0, -0.9]} mood="wut" leftHand={fist(t, -1)} rightHand={fist(t, 1)} steam={false} time={t} {...concreted} />
          </Site>
        ),
      };
    }
    if (t < fly) return justinOkay(t, okay, <Chainsaw position={[0, 1.95, 0.1]} time={t} />);
    const p = (t - fly) / 1.25;
    const out = p < 0.55;
    const x = out ? mix(-2.4, 2.6, p / 0.55) : mix(2.6, -0.1, (p - 0.55) / 0.45);
    return {
      camera: out ? [0, 3.2, 8.4] : [0, 1.8, 4.6], target: out ? [0, 3.0, -1.2] : [0, 1.7, 0], shake: 0.06, lines: true, sign: out ? "RATSCH!" : "WUSCH!",
      view: (
        <Site time={t} tower={false}>
          {out ? <HighRise position={[0, 0, -1.4]} cut={p > 0.28 ? 0.35 : 0} /> : <HighRise position={[-1.5, 0, -2]} cut={0.35} />}
          {out ? <group scale={1.7}><Chainsaw position={[x / 1.7, 3.95 / 1.7, 0]} rotation={[0, 0, -t * 22]} time={t} /></group> : (
            <><Chainsaw position={[x * 1.1, 2.15, 0.35]} rotation={[0, 0, t * 22]} time={t} />
              <Person mood="panik" leftHand={[-0.3, 1.1, 0.35]} rightHand={[0.3, 1.1, 0.35]} swell={{eyes: 1.3}} look={[x / 2, 1]} time={t} {...crew.oleg} /></>
          )}
          {out && p > 0.28 ? <Debris position={[0, 3.8, -0.6]} t={(t - fly - 0.35) * 0.9} count={30} /> : null}
        </Site>
      ),
    };
  },

  hauab: (t, at) => {
    const okay = at("Okay") - 0.05;
    const smack = okay + 0.65;
    const hit = smack + 0.35;
    if (t < okay) {
      const go = at("Hau") - 0.05;
      return {
        camera: t < go ? [0, 1.6, 2.0] : mixVec([0, 1.65, 3.4], [0, 1.6, 2.9], ease(t, go, okay)), target: [0, 1.5, 0], shake: 0.06, lines: true,
        view: <Site time={t}><Person {...rage(t)} rightHand={t < go ? fist(t, 1) : [0.62, 1.15, 0.3]} {...crew.oleg} /></Site>,
      };
    }
    if (t < smack) return justinOkay(t, okay, <Sledge position={[0.42, 1.5, 0.2]} rotation={[0, 0, -0.3]} />);
    const q = Math.max(0, t - hit);
    return {
      camera: [0.25, 2.4, 8], target: [0.25, 2.2, -0.4], shake: q > 0 ? 0.14 * Math.exp(-q * 2.5) : 0, lines: q > 0, sign: q > 0 ? "PLONK!" : undefined,
      view: (
        <Site time={t} tower={false}>
          <HighRise position={[-0.35, 0, -0.9]} strut={q <= 0} cut={0.35} lean={-0.16 * ease(q, 0.15, 0.95)} />
          <Person position={[1.15, 0, 0.1]} rotation={-0.7} mood="stolz" leftHand={q > 0 ? [-0.4, 0.8, 0.5] : [-0.2, 1.7, -0.1]} rightHand={q > 0 ? [-0.15, 0.85, 0.5] : [0.1, 1.75, -0.1]} time={t} {...crew.justin} />
          <Sledge position={q > 0 ? [0.95, 0.7, 0.55] : [1.2, 1.75, 0.1]} rotation={q > 0 ? [0, 0, 1.4] : [0, 0, -0.5]} />
          {q > 0 ? <Strut position={[0.3 - q * 2.2, 0.6 + q * 3 - q * q * 2.4, 0.8 + q]} rotation={[q * 9, 0, q * 12]} /> : null}
          {q > 0 ? <Debris position={[0.5, 0.5, 0]} t={q * 0.7} count={18} /> : null}
        </Site>
      ),
    };
  },

  kran: (t, at) => {
    const wake = at("Mahlzeit") - 0.05;
    const grab = wake + 0.9;
    if (t < wake) {
      const hold = at("Halt") - 0.05;
      return {
        camera: t < hold ? [0, 1.65, 2.3] : mixVec([0.3, 2.2, 7.0], [0.3, 2.0, 6.0], ease(t, hold, wake)), target: t < hold ? [0, 1.5, 0] : [0, 1.9, 0], shake: 0.07, lines: true, sign: t < hold ? undefined : "KNIRSCH!",
        view: (
          <Site time={t} tower={false}>
            <HighRise position={[-0.9, 0, -0.9]} strut={false} cut={0.35} lean={-0.2 - t * 0.035} />
            <Person position={[t < hold ? 0 : 0.75, 0, t < hold ? 0 : 0.4]} mood="panik" talk={yell(t)} leftHand={t < hold ? fist(t, -1) : [-0.35, 1.75, 0]} rightHand={t < hold ? fist(t, 1) : [0.1, 1.85, 0]} swell={{eyes: 1.25}} time={t} {...crew.oleg} />
          </Site>
        ),
      };
    }
    if (t < grab) {
      return {
        sky: HIGH_SKY, camera: mixVec([0, 1.55, 3.8], [0, 1.55, 3.2], ease(t, wake, grab)), target: [0, 1.35, 0],
        view: <><Clouds time={t} speed={0.5} /><Cab><Person position={[0, 0.1, 0]} mood="stolz" talk={t < wake + 0.8 ? yell(t) * 0.5 : 0} legs={false} leftHand={[-0.42, 1.5, 0.35]} rightHand={[0.52, 0.98, 0.5]} time={t} {...crew.kalle} /></Cab><Beer position={[-0.42, 1.62, 0.5]} /></>,
      };
    }
    const lift = ease(t, grab + 0.3, grab + 1.1);
    return {
      camera: [0, 1.9, 6.4], target: [0, 1.7 + lift * 0.9, 0], shake: 0.05, lines: lift > 0, sign: lift > 0 ? "HOPPLA!" : undefined,
      view: (
        <Site time={t}>
          <HangingLoo anchor={[0, 5.85 + lift * 1.7, 0]} angle={Math.sin(t * 8) * 0.06 * lift} length={3} door />
          <Person position={[-0.98, 0, 0.5]} rotation={0.5} {...panic(t)} {...crew.oleg} />
        </Site>
      ),
    };
  },

  birne: (t, at) => {
    const yellAt = at("Ich") - 0.05;
    const first = at("Kacken") + 0.5;
    const b1 = at("Besetzt") - 0.05;
    const second = at("Besetzt") + 0.75;
    const b2 = at("Besetzt", 2) - 0.05;
    const third = at("Besetzt", 2) + 0.75;
    if (t < yellAt) {
      return {
        sky: HIGH_SKY, camera: mixVec([0, 1.5, 3.9], [0, 1.45, 3.1], ease(t, 0, yellAt)), target: [0, 1.3, 0],
        view: (
          <>
            <Clouds time={t} speed={5} />
            <group rotation={[0, 0, Math.sin(t * 3) * 0.08]}>
              <Loo door={false}><Throne time={t} mood="trocken" talk={yell(t) * 0.6} hands={[[-0.3, 0.95, 0.55], [0.3, 0.95, 0.55]]} /><Newspaper position={[0, 0.92, 0.6]} rotation={[-0.5, 0, 0]} /></Loo>
            </group>
          </>
        ),
      };
    }
    const scream = t < first || (t >= b1 && t < second) || (t >= b2 && t < third);
    if (scream) {
      const start = t < first ? yellAt : t < second ? b1 : b2;
      return {
        sky: HIGH_SKY, camera: mixVec([0, 1.75, 3.4], [0, 1.65, 2.3], ease(t, start, start + 0.4)), target: [0, 1.5, 0], shake: 0.12, lines: true,
        view: (
          <>
            <Clouds time={t} speed={9} />
            <group rotation={[0, 0, Math.sin(t * 6) * 0.16]}><Loo door={false}><Throne time={t} talk={yell(t)} mood={t < first ? "panik" : "wut"} hands={[[-0.46, 1.5, 0.45], [0.46, 1.5, 0.45]]} /></Loo></group>
          </>
        ),
      };
    }
    const n = t < b1 ? 0 : t < b2 ? 1 : 2;
    const start = [first, second, third][n];
    const crash = start + 0.22;
    const q = Math.max(0, t - crash);
    const p = clamp((t - start) / 0.22);
    return {
      camera: [0, 2.3, 7.2], target: [0, 1.9, 0], shake: q > 0 ? 0.2 : 0.02, lines: true, sign: q > 0 ? "BUMM!" : undefined, flash: q > 0 && q < 0.06 ? 0.8 : 0,
      view: (
        <>
          <Ground color="#8D959C" />
          <Skyline offset={n * 3} />
          {n === 0 ? <TownHall position={[0, 0, -0.6]} rotation={[0, 0, -q * 1.3]} /> : n === 1 ? <group rotation={[0, 0, q * 1.1]}><Cathedral position={[0, 0, -1]} size={0.9} time={t} /></group> : <Bridge position={[0, 0, 0]} broken={clamp(q * 2)} />}
          <HangingLoo anchor={[0, 7, 0.6]} angle={(n % 2 ? 1 : -1) * (mix(0.75, 0.1, p) + q * 0.15)} length={3.1}><Throne time={t} talk={yell(t)} /></HangingLoo>
          <Chopped t={q} sign={n % 2 ? 1 : -1} />
        </>
      ),
    };
  },

  norm: (t) => ({
    camera: mixVec([0.3, 1.5, 5.6], [0.3, 1.45, 5.0], ease(t, 0, 2.4)), target: [0.3, 1.3, 0],
    view: (
      <Site time={t}>
        <Skyline offset={1} />
        <Smoke position={[-1, 0.5, -1.5]} time={t} width={3} strength={0.7} />
        <Person position={[-0.35, 0, 0]} mood="trocken" talk={yell(t) * 0.5} leftHand={DOWN_LEFT} rightHand={[0.45, 1.1, 0.4]} time={t} {...concreted} />
        <Podest position={[0.6, 0, 0.35]} />
        <InspectorDuck position={[0.42, 0.82, 0.4]} size={1.75} rotation={-0.9} hop={Math.abs(Math.sin(t * 9)) * 0.03} lines={["RISSE ✓", "FEUER ✓", "WELT-", "UNTERGANG ✓"]} />
      </Site>
    ),
  }),

  kundin: (t, at) => {
    const wish = at("Ich") - 0.05;
    const plan = at("Gartenhäuschen") + 1.15;
    const drop = plan + 0.85;
    if (t < plan) {
      return {
        camera: t < wish ? mixVec([0.2, 2.3, 7.4], [0.2, 2.1, 6.4], ease(t, 0, wish)) : mixVec([0.1, 1.65, 3.1], [0, 1.6, 2.4], ease(t, wish, plan)), target: t < wish ? [0, 2.0, -0.5] : [0, 1.5, 0.3], shake: t < wish ? 0.03 : 0, lines: t < wish,
        view: (
          <Site time={t} tower={false}>
            <HighRise position={[-0.7, 0, -1.6]} strut={false} cut={0.35} lean={-0.24} />
            <Smoke position={[0, 3, -1.5]} time={t} width={2} strength={0.6} />
            <Customer position={[t < wish ? 0.7 : 0, 0, 0.4]} mood="panik" talk={yell(t)} leftHand={t < wish ? [-0.5, 1.5, 0.2] : [-0.42, 1.35, 0.3]} rightHand={t < wish ? [0.3, 1.3, 0.3] : [0.42, 1.35, 0.3]} time={t} />
          </Site>
        ),
      };
    }
    if (t < drop) {
      return {
        camera: mixVec([0, 1.5, 3.9], [0, 1.45, 3.2], ease(t, plan, drop)), target: [0, 1.4, 0.3], sign: t > plan + 0.3 ? "UPS." : undefined,
        view: (
          <Site time={t}>
            <Person mood="panik" look={[Math.sin(t * 6), -0.6]} leftHand={[-0.57, 0.8, 0.5]} rightHand={[0.57, 0.8, 0.5]} time={t} {...crew.oleg} />
            <Plan position={[0, 0.78, 0.55]} size={0.75} />
          </Site>
        ),
      };
    }
    const fall = clamp((t - drop) / 0.35);
    return {
      camera: [0, 1.9, 6.0], target: [0, 1.5, 0], shake: fall >= 1 ? 0.16 : 0, lines: true, sign: fall >= 1 ? "PLUMPS!" : undefined,
      view: <FrontGarden><Loo position={[0, (1 - fall * fall) * 5, -0.3]} rotation={[0, 0, (1 - fall) * 0.4]} />{fall >= 1 ? <Dust position={[0, 0, 0.3]} time={t} width={2.4} /> : null}</FrontGarden>,
    };
  },

  garten: (t, at) => {
    const cute = at("Wie") - 0.05;
    return {
      camera: t < cute ? mixVec([0, 1.9, 6.4], [0, 1.8, 5.6], ease(t, 0, cute)) : [0.05, 1.6, 2.9], target: t < cute ? [0, 1.45, 0] : [0.05, 1.45, 0.4], lines: t > cute,
      view: (
        <FrontGarden>
          <Loo position={[-0.25, 0, -0.5]} />
          <Customer position={[t < cute ? 0.6 : 0.15, 0, 0.6]} rotation={t < cute ? -0.4 : 0} mood="stolz" talk={yell(t) * 0.8} leftHand={[-0.16, 1.2, 0.36]} rightHand={[0.16, 1.2, 0.36]} time={t} />
          <Hearts time={t} />
        </FrontGarden>
      ),
    };
  },

  wer: (t, at) => {
    const answer = at("so") - 0.72;
    if (t < answer) {
      const step = t < at("war") - 0.05 ? 0 : t < at("das") - 0.05 ? 1 : 2;
      return {
        camera: ([[0, 1.7, 4.3], [0, 1.65, 3.0], [0, 1.6, 2.3]] as Vec3[])[step], target: [0, 1.45, 0.2], shake: 0.08, lines: true,
        view: (
          <FrontGarden>
            <Loo position={[-0.15, 0, -1.0]} door={false} />
            <Person position={[0, 0, 0.3]} {...rage(t)} {...crew.chef} skin={BLUE} helmet={BLUE} shirt="#6FA3EE" pants="#2C5FB3" />
            <LooSeat position={[0, 1.02, 0.36]} />
            <Steam time={t} />
          </FrontGarden>
        ),
      };
    }
    return {
      camera: mixVec([0, 1.7, 5.4], [0, 1.65, 4.7], ease(t, answer, answer + 1)), target: [0, 1.4, 0],
      view: (
        <FrontGarden>
          <Person position={[0, 0, 0.5]} mood="panik" talk={yell(t) * 0.7} look={[Math.sin(t * 6), 0.3]} leftHand={[-0.52, 1.15, 0.3]} rightHand={[0.52, 1.15, 0.3]} swell={{eyes: 1.2}} time={t} {...crew.oleg} />
          <Person position={[-0.85, 0, 0]} mood="trocken" leftHand={DOWN_LEFT} rightHand={[0.5, 1.2, 0.3]} look={[1, 0]} time={t} {...concreted} />
          <Person position={[0.85, 0, 0]} mood="stolz" leftHand={[-0.5, 1.2, 0.3]} rightHand={DOWN_RIGHT} look={[-1, 0]} time={t} {...crew.justin} />
        </FrontGarden>
      ),
    };
  },

  feuer: (t, at) => {
    const okay = at("Okay") - 0.05;
    const light = okay + 0.45;
    const bang = okay + 1.25;
    const kalle = at("Mahlzeit") - 0.05;
    const end = at("Mahlzeit") + 1.15;
    if (t < okay) {
      return {
        camera: mixVec([0, 1.65, 2.9], [0, 1.6, 1.9], ease(t, 0, okay)), target: [0, 1.45, 0.3], shake: 0.1, lines: true,
        view: (
          <FrontGarden>
            <Person position={[0, 0, 0.3]} {...rage(t)} {...crew.chef} skin={BLUE} helmet={BLUE} shirt="#6FA3EE" pants="#2C5FB3" />
            <LooSeat position={[0, 1.02, 0.36]} /><Steam time={t} />
          </FrontGarden>
        ),
      };
    }
    if (t < bang) {
      return {
        camera: t < light ? [0.15, 1.7, 4.6] : mixVec([0.1, 1.5, 4.6], [0.1, 1.45, 3.9], ease(t, light, bang)), target: t < light ? [0.1, 1.4, 0] : [0.1, 1.3, 0.3], sign: t > light ? "ZISCH!" : undefined,
        view: (
          <FrontGarden>
            <Person position={[-0.45, 0, 0.3]} mood="stolz" talk={t < light ? yell(t) * 0.8 : 0} leftHand={DOWN_LEFT} rightHand={[0.45, 0.85, 0.45]} look={[1, -0.5]} time={t} {...crew.justin} />
            <Limb from={[0, 0.87, 0.78]} to={[0.2, 0.78, 0.74]} radius={0.018} color="#FFFFFF" />
            <Firework position={[0.48, 0, 0.3]} lit={clamp((t - okay) / (bang - okay)) + 0.01} time={t} />
          </FrontGarden>
        ),
      };
    }
    if (t < kalle) {
      const q = t - bang;
      return {
        camera: [0, 2.4, 8], target: [0, 2.3, 0], shake: 0.25 * Math.exp(-q * 2), lines: true, sign: "KAWUMM!", flash: Math.max(0, 1 - q * 5),
        view: (
          <FrontGarden>
            <Explosion position={[0, 1.4, 0]} t={q * 0.75} size={3.6} />
            <Debris position={[0, 1, 0]} t={q} count={80} />
            <Confetti position={[0, 1, 0]} time={q + 0.4} force={1.8} />
            <Loo position={[0, 0.5 + q * 5, -0.6]} rotation={[q * 2, 0, q * 4]} />
            <Person position={[-1, 0.4 + q * 4.2, 0.6]} rotation={q * 5} {...panic(t)} {...crew.oleg} />
            <Person position={[1, 0.4 + q * 3.6, 0.6]} rotation={-q * 5} {...panic(t)} {...crew.justin} />
          </FrontGarden>
        ),
      };
    }
    if (t < end) {
      return {
        sky: HIGH_SKY, camera: mixVec([0, 1.5, 3.9], [0, 1.5, 3.2], ease(t, kalle, end)), target: [0, 1.35, 0],
        view: (
          <>
            <Clouds time={t} speed={7} />
            <group rotation={[0, 0, Math.sin(t * 3) * 0.14]}><Cab><Person position={[0, 0.1, 0]} mood="trocken" talk={t < kalle + 0.9 ? yell(t) * 0.5 : 0} legs={false} burnt leftHand={[-0.4, 1.15, 0.5]} rightHand={[0.3, 1.0, 0.5]} time={t} {...crew.kalle} /></Cab><Sandwich position={[-0.4, 1.32, 0.56]} burnt /></group>
          </>
        ),
      };
    }
    const q = t - end;
    const party = (x: number, y: number, i: number): Vec3 => [x + Math.sin(t * 1.4 + i) * 0.12, y + Math.sin(t * 2 + i * 2) * 0.18, 0];
    return {
      sky: "linear-gradient(#1B2A6B, #6FA8E8)", camera: mixVec([0, 2.2, 8.6], [0, 2.2, 7.4], ease(q, 0, 2.8)), target: [0, 2.1, 0], sign: q > 0.9 ? "FEIERABEND." : undefined,
      view: (
        <>
          <Clouds time={t} speed={3} />
          <Confetti position={[0, 1, -2]} time={t} force={2.4} />
          <group position={party(-0.85, 2.1, 0)} rotation={[0, 0, t * 1.1]}><Person position={[0, -1, 0]} {...panic(t)} burnt {...crew.oleg} /></group>
          <group position={party(0.85, 2.7, 1)} rotation={[0, 0, -t * 1.3]}><Person position={[0, -1, 0]} {...panic(t)} burnt {...crew.justin} /></group>
          <group position={party(-0.7, 0.55, 2)} rotation={[0, 0, -t]}><Person position={[0, -1, 0]} {...panic(t)} {...concreted} /></group>
          <group position={party(0.75, 0.8, 3)} rotation={[0, 0, t * 0.9]}><Person position={[0, -1, 0]} {...rage(t)} {...crew.chef} skin={BLUE} helmet={BLUE} /></group>
          <group position={[mix(-3.4, 0.05, ease(q, 0.2, 1.3)), mix(2.6, 1.25, ease(q, 0.2, 1.6)), 1.7]}>
            <group scale={1.15}><Parachute /></group><InspectorDuck position={[-0.15, 0, 0]} size={1.9} rotation={-0.5} lines={["ALLES", "NACH", "NORM ✓"]} />
          </group>
        </>
      ),
    };
  },
};

const Handle = ({position}: {position: Vec3}) => <group position={position}><Limb from={[-0.02, 0, 0]} to={[0.22, 0, 0]} radius={0.035} color="#C9A227" /><Ball position={[-0.04, 0, 0]} radius={0.055} color="#C9A227" /></group>;

const Sandwich = ({position, burnt = false}: {position: Vec3; burnt?: boolean}) => (
  <group position={position} rotation={[0, 0, 0.2]}>
    {[-0.07, 0.07].map((y) => <Ball key={y} position={[0, y, 0]} radius={0.17} scale={[1.2, 0.42, 0.9]} color={burnt ? "#2B2420" : "#D99A4E"} />)}
    <Ball position={[0, 0, 0]} radius={0.18} scale={[1.2, 0.3, 0.95]} color={burnt ? "#4A3A32" : "#B5523B"} />
  </group>
);

const Beer = ({position}: {position: Vec3}) => (
  <group position={position}>
    <mesh castShadow><cylinderGeometry args={[0.1, 0.1, 0.26, 24]} /><meshStandardMaterial color="#F2B51D" roughness={0.2} /></mesh>
    {[0, 1, 2, 3].map((i) => <Ball key={i} position={[Math.cos(i * 1.6) * 0.05, 0.15, Math.sin(i * 1.6) * 0.05]} radius={0.06} color="#FFFFFF" />)}
  </group>
);

const Podest = ({position}: {position: Vec3}) => (
  <group position={position}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0, 0.08 + i * 0.165, 0]} castShadow receiveShadow><boxGeometry args={[0.95 - (i % 2) * 0.06, 0.15, 0.5]} /><meshStandardMaterial color={i % 2 ? "#B5523B" : "#C9654B"} /></mesh>)}</group>
);

const Steam = ({time}: {time: number}) => (
  <group>{[-1, 1].map((s) => [0, 1, 2].map((i) => { const p = (time * 1.8 + i / 3) % 1; return <Ball key={`${s}${i}`} position={[s * (0.42 + p * 0.4), 1.5 + p * 0.4, 0.3]} radius={0.05 + p * 0.09} color="#FFFFFF" />; }))}</group>
);

const Hearts = ({time}: {time: number}) => (
  <group>{Array.from({length: 8}, (_, i) => { const p = (time * 0.6 + i / 8) % 1; return <group key={i} position={[Math.sin(i * 2.4) * 0.75, 1.0 + p * 1.8, 0.2]} scale={0.6 + p * 0.5}>{[-1, 1].map((s) => <Ball key={s} position={[s * 0.045, 0, 0]} radius={0.07} scale={[0.85, 1.25, 0.5]} rotation={[0, 0, s * 0.6]} color="#FF4D6D" />)}</group>; })}</group>
);

const Parachute = () => (
  <group>
    <mesh position={[0, 1.15, 0]} scale={[1, 0.7, 1]}><sphereGeometry args={[0.75, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#D1203A" side={2} /></mesh>
    {[-0.7, -0.25, 0.25, 0.7].map((x) => <Limb key={x} from={[x, 1.15, 0]} to={[0, 0.42, 0]} radius={0.008} color="#FFFFFF" />)}
  </group>
);
