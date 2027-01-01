import type {ReactNode} from "react";
import {BackWall, DinnerTable, Duck, Jet, NeighbourRoom, Picture, Shell, Water} from "./three/Room";
import {Banknote, Coins, Drill, FrontDoor, Hammer, Nail, Parcel, Sledge, WallHole} from "./three/Props";
import {Ball, Limb, type Vec3} from "./three/parts";
import {Person} from "./three/Person";

export type Shot = {
  camera: Vec3;
  target: Vec3;
  fov?: number;
  view: ReactNode;
  /** Stärke des Kamerawackelns in Metern. */
  shake?: number;
  /** Großer Schriftzug oben im Bild. */
  sign?: string;
  /** Weißes Aufblitzen, 0 bis 1. */
  flash?: number;
  /** Speedlines am Bildrand. */
  lines?: boolean;
};

const hero = {shirt: "#F7F4EC", pants: "#3D5A80", hair: "#5A3420", moustache: true} as const;
const neighbour = {shirt: "#4F7D4A", pants: "#57483E", hair: "#C9C7C2", glasses: true} as const;
const courier = {shirt: "#2F6DB5", pants: "#26324A", hair: "#3B2A20", cap: "#2F6DB5"} as const;

/** Die eine Stelle in der Wand, um die sich alles dreht. */
const SPOT: Vec3 = [-0.3, 1.5, 0];

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number, from: number, to: number) => {
  const x = clamp((t - from) / (to - from));
  return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, x: number) => a + (b - a) * x;
const mixVec = (a: Vec3, b: Vec3, x: number): Vec3 => [mix(a[0], b[0], x), mix(a[1], b[1], x), mix(a[2], b[2], x)];

/** Mundbewegung beim Schreien. */
const yell = (t: number) => 0.5 + 0.5 * Math.sin(t * 26);

const Room = ({children, broken}: {children: ReactNode; broken?: boolean}) => (
  <>
    <Shell />
    <BackWall broken={broken} />
    {broken ? <NeighbourRoom /> : null}
    {children}
  </>
);

const NeighbourAtTable = ({t, talk = 0, look = [-0.5, 0.1]}: {t: number; talk?: number; look?: [number, number]}) => {
  const bite = talk > 0 ? 0 : Math.max(0, Math.sin(t * 2.2));
  const fork: Vec3 = [0.2, 1.0 + bite * 0.14, 0.44];
  return (
    <>
      <Person position={[0.1, 0.08, -1.45]} mood="trocken" sitting look={look} leftHand={[-0.25, 0.86, 0.42]} rightHand={fork} time={t} talk={talk} {...neighbour} />
      <Limb from={[0.3, fork[1] + 0.04, -1.0]} to={[0.22, fork[1] + 0.24, -0.96]} radius={0.012} color="#AEB4BB" />
      <DinnerTable position={[0.1, 0, -0.85]} />
    </>
  );
};

const Dust = ({t}: {t: number}) => (
  <>
    {Array.from({length: 26}, (_, i) => {
      const random = (n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;
      const grow = 0.16 + t * 0.12;
      const opacity = 0.75 * (1 - clamp(t / 1.6));
      if (opacity <= 0) return null;
      return (
        <mesh key={i} position={[(random(3.7) - 0.5) * 2.6, 0.2 + random(9.1) * 1.9 + t * 0.15, 0.2 + random(5.3) * 0.9 + t * 0.25]}>
          <sphereGeometry args={[grow + random(7.3) * 0.16, 16, 12]} />
          <meshStandardMaterial color="#E8DCC6" transparent opacity={opacity} depthWrite={false} roughness={1} />
        </mesh>
      );
    })}
  </>
);

/**
 * t = Sekunden seit dem ersten Wort der Szene,
 * at("Wort", n) = Zeitpunkt, zu dem das n-te Vorkommen des Wortes beginnt.
 */
type SceneFunction = (t: number, at: (word: string, n?: number) => number) => Shot;

export const SCENES: Record<string, SceneFunction> = {
  nagel: (t, at) => {
    const hit = at("Nagel") + 0.1;
    const done = at("fertig");
    const doubt = at("Denkst");
    const picture = <Picture position={[0.86, 0.95 + Math.sin(t * 9) * 0.03, 0.75]} tilt={-0.06} />;
    if (t > doubt - 0.05) {
      return {
        camera: mixVec([0.25, 1.5, 2.1], [0.25, 1.48, 1.7], ease(t, doubt, doubt + 0.5)),
        target: [0.25, 1.42, 0.5],
        view: (
          <Room>
            <Nail position={[SPOT[0], SPOT[1] + 0.12, 0.05]} />
            <Person position={[0.25, 0, 0.55]} mood="trocken" look={[-0.9, 0.1]} leftHand={[-0.34, 0.8, 0.2]} rightHand={[0.34, 0.8, 0.2]} time={t} {...hero} />
          </Room>
        ),
      };
    }
    const hitting = t > hit && t < done;
    const swing = hitting ? Math.abs(Math.sin((t - hit) * 13)) : 0;
    const hand: Vec3 = hitting ? [-0.42, 1.28 + swing * 0.14, -0.1 + swing * 0.32] : t >= done ? [-0.5, 1.72 + Math.sin(t * 22) * 0.06, 0.1] : [-0.42, 1.2 + Math.sin(t * 12) * 0.07, 0.2];
    return {
      camera: hitting ? [0.0, 1.55, 3.1] : mixVec([0.3, 1.5, 4.6], [0.15, 1.5, 3.7], ease(t, 0, 1.4)),
      target: [0.05, 1.25, 0.4],
      lines: t >= done,
      view: (
        <Room>
          {t > hit ? <Nail position={[SPOT[0], SPOT[1] + 0.12, 0.05]} /> : null}
          {picture}
          <Person position={[0.25, 0, 0.55]} mood="stolz" look={hitting ? [-0.9, 0.2] : [0, 0]} leftHand={hand} rightHand={[0.34, 0.8, 0.2]} time={t} {...hero} />
          <Hammer position={[0.25 + hand[0], hand[1], 0.55 + hand[2]]} rotation={[-0.5 + swing * 1.1, 0.3, 0.15]} />
        </Room>
      ),
    };
  },

  loch: (t, at) => {
    const drop = at("fällt");
    const cut = at("und");
    const hole = at("Loch");
    if (t < cut) {
      const fall = Math.max(0, t - drop);
      return {
        camera: mixVec([0.15, 1.62, 1.7], [-0.05, 1.58, 1.05], ease(t, 0, drop)),
        target: [SPOT[0], SPOT[1] - 0.02, 0],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.055} />
            <Nail position={[SPOT[0], SPOT[1] - 4.9 * fall * fall, fall * 0.35 + 0.03]} rotation={[Math.sin(t * 30) * 0.12 * ease(t, 0.2, drop) + fall * 9, 0, 0]} />
          </Room>
        ),
      };
    }
    return {
      camera: t > hole ? [0.28, 1.5, 1.75] : mixVec([0.2, 1.55, 3.3], [0.2, 1.52, 2.8], ease(t, cut, hole)),
      target: t > hole ? [0.28, 1.42, 0.4] : [0.18, 1.42, 0.3],
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.055} />
          <Person position={[0.35, 0, 0.5]} mood={t > hole ? "wut" : "trocken"} talk={t > hole ? yell(t) : 0} look={t > hole ? [0, 0] : [-1, 0.1]} leftHand={[-0.34, 0.75, 0.15]} rightHand={[0.34, 0.75, 0.15]} time={t} {...hero} />
        </Room>
      ),
    };
  },

  wasser: (t, at) => {
    const start = at("triffst");
    const boom = at("Wasserleitung");
    const burst = t > boom;
    const drilling = t > start && !burst;
    const jitter = drilling ? Math.sin(t * 90) * 0.016 : 0;
    const drill: Vec3 = burst ? [0.05, 0.9, 0.85] : mixVec([-0.1, 1.3, 0.95], [SPOT[0], SPOT[1] - 0.05, 0.46], ease(t, start - 0.35, start));
    return {
      camera: burst ? mixVec([-0.1, 1.5, 3.1], [-0.15, 1.55, 4.4], ease(t, boom, boom + 0.25)) : drilling ? mixVec([0.1, 1.55, 3.1], [0.1, 1.55, 2.5], ease(t, start, boom)) : mixVec([0.2, 1.5, 4.0], [0.1, 1.5, 3.2], ease(t, 0, start)),
      target: drilling ? [0.12, 1.42, 0.4] : [0, 1.25, 0.4],
      shake: drilling ? 0.018 : burst ? 0.05 * (1 - clamp((t - boom) / 0.8)) : 0,
      lines: t > at("genau") && t < boom + 0.5,
      view: (
        <Room>
          <WallHole position={SPOT} radius={burst ? 0.1 : 0.055} />
          {burst ? <Jet from={SPOT} level={0.02} time={t * 1.5} /> : null}
          <Person position={[0.35, 0, 0.55]} mood={burst ? "panik" : "stolz"} look={t > start ? [-0.9, 0] : [0, 0]} leftHand={[drill[0] - 0.35 + jitter, drill[1] - 0.06, drill[2] - 0.45]} rightHand={burst ? [0.45, 1.6 + Math.sin(t * 24) * 0.12, 0.1] : [0.34, 0.8, 0.2]} time={t} {...hero} />
          <Drill position={[drill[0] + jitter, drill[1], drill[2]]} spin={t * 60} />
        </Room>
      ),
    };
  },

  finger: (t, at) => {
    const plug = at("drauf");
    const happy = at("Klappt");
    const trap = at("Du");
    const idiot = at("du") - 0.05;
    const trapped = t > trap;
    const thumb = t > happy && !trapped;
    return {
      camera: t > idiot ? [0.25, 1.48, 1.5] : trapped ? mixVec([0.25, 1.52, 2.8], [0.25, 1.48, 2.0], ease(t, trap, idiot)) : thumb ? mixVec([0.2, 1.5, 3.2], [0.2, 1.5, 2.8], ease(t, happy, trap)) : mixVec([-0.1, 1.5, 4.0], [-0.1, 1.5, 3.0], ease(t, 0, plug)),
      target: trapped ? [0.25, 1.4, 0.5] : [0.1, 1.3, 0.4],
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.1} />
          {t < plug + 0.1 ? <Jet from={SPOT} level={0.08} time={t * 1.5} /> : null}
          <Water level={0.08} />
          <Person position={[0.25, 0, 0.5]} mood={t < plug + 0.1 ? "panik" : trapped ? "trocken" : "stolz"} look={t < plug ? [-1, 0] : trapped && t < idiot ? [Math.sin((t - trap) * 6), 0] : [0, 0]} leftHand={mixVec([-0.4, 1.1, 0.2], [-0.55, 1.5, -0.42], ease(t, plug - 0.2, plug))} rightHand={thumb ? [0.42, 1.25 + Math.sin(t * 16) * 0.03, 0.28] : [0.32, 0.72, 0.15]} time={t} {...hero} />
          {thumb ? <Limb from={[0.67, 1.3 + Math.sin(t * 16) * 0.03, 0.8]} to={[0.67, 1.42 + Math.sin(t * 16) * 0.03, 0.8]} radius={0.032} color="#F0B48C" /> : null}
        </Room>
      ),
    };
  },

  paket: (t, at) => {
    const ring = at("klingelt");
    const door = at("Das") - 0.05;
    const rage = at("Drei") - 0.05;
    const final = at("Drecksding") - 0.05;
    if (t >= door && t < rage) {
      const push = ease(t, at("Paket"), at("Paket") + 0.2);
      return {
        camera: mixVec([0.3, 1.45, 4.0], [0.1, 1.3, 2.5], push),
        target: mixVec([0, 1.15, 0], [0, 1.1, 0.5], push),
        lines: push > 0,
        view: (
          <>
            <FrontDoor />
            <Person position={[0, 0.03, 0.55]} mood="stolz" leftHand={[-0.29, 0.86 + Math.sin(t * 14) * 0.02, 0.36]} rightHand={[0.29, 0.86 + Math.sin(t * 14) * 0.02, 0.36]} time={t} {...courier} />
            <Parcel position={[0, 0.92 + Math.sin(t * 14) * 0.02, 0.95]} />
          </>
        ),
      };
    }
    const angry = t >= rage;
    const heard = t > ring;
    return {
      camera: t > final ? [0.25, 1.46, 1.55] : angry ? mixVec([0.25, 1.5, 2.9], [0.25, 1.46, 2.0], ease(t, rage, final)) : mixVec([0.25, 1.5, 2.9], [0.25, 1.48, 2.1], ease(t, ring - 0.1, ring + 0.1)),
      target: [0.25, 1.42, 0.5],
      sign: heard && !angry ? "DING DONG!" : undefined,
      shake: angry ? 0.012 : 0,
      lines: t > final,
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.1} />
          <Water level={0.08} />
          <Person position={[0.25, 0, 0.5]} mood={angry ? "wut" : heard ? "panik" : "trocken"} talk={angry ? yell(t) : 0} look={angry ? [0, 0] : heard ? [1, 0] : [0, 0]} leftHand={[-0.55, 1.5, -0.42]} rightHand={angry ? [0.42, 1.35 + Math.sin(t * 20) * 0.14, 0.25] : [0.32, 0.72, 0.15]} time={t} {...hero} />
        </Room>
      ),
    };
  },

  kaugummi: (t, at) => {
    const stuck = at("rein");
    const go = at("los") - 0.1;
    if (t < go) {
      const press = ease(t, stuck - 0.35, stuck);
      const flat = ease(t, stuck - 0.05, stuck + 0.12);
      const gum: Vec3 = mixVec([0.1, 1.38, 0.55], [SPOT[0], SPOT[1], 0.03], press);
      return {
        camera: mixVec([0.2, 1.6, 1.8], [0.0, 1.58, 1.2], press),
        target: [SPOT[0] + 0.05, SPOT[1], 0],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.1} />
            <Ball position={gum} radius={0.12} scale={[1 + flat * 0.35, 1 + flat * 0.35, 1 - flat * 0.45]} color="#FF7FB4" roughness={0.3} />
            {t < stuck + 0.15 ? (
              <>
                <Ball position={[gum[0] + 0.1, gum[1] - 0.05, gum[2] + 0.1]} radius={0.085} color="#F0B48C" />
                <Limb from={[gum[0] + 0.12, gum[1] - 0.07, gum[2] + 0.13]} to={[0.75, 1.0, 0.9]} radius={0.055} color="#F0B48C" />
              </>
            ) : null}
          </Room>
        ),
      };
    }
    const swing = Math.sin(t * 20);
    const sprint = t > at("Renn") - 0.05;
    if (sprint) {
      // Die Kamera rennt mit, die Wand fliegt vorbei.
      const offset = ((t * 5) % 1.6) - 0.8;
      return {
        camera: [0.9, 1.5, 3.3],
        target: [0.25, 1.15, 0.6],
        lines: true,
        shake: 0.015,
        view: (
          <>
            {[-4.4, 0, 4.4].map((x) => (
              <group key={x} position={[x - offset, 0, 0]}>
                <BackWall />
                <Limb from={[-2.2, -0.06, 1.5]} to={[2.2, -0.06, 1.5]} radius={0.05} color="#A96B35" />
              </group>
            ))}
            <mesh position={[0, -0.03, 1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[14, 3.4]} />
              <meshStandardMaterial color="#B9793F" roughness={0.8} />
            </mesh>
            <Person position={[0.2, 0, 0.75]} rotation={1.0} mood="panik" leftHand={[-0.3, 1.0 + swing * 0.15, 0.35 * swing]} rightHand={[0.3, 1.0 - swing * 0.15, -0.35 * swing]} running time={t * 1.5} {...hero} />
          </>
        ),
      };
    }
    const away = Math.max(0, t - go - 0.1);
    return {
      camera: [0, 1.5, 4.3],
      target: [0, 1.15, 0.4],
      view: (
        <Room>
          <Ball position={[SPOT[0], SPOT[1], 0.03]} radius={0.12} scale={[1.35 + Math.sin(t * 20) * 0.12, 1.35 + Math.sin(t * 20) * 0.12, 0.6 + away * 0.9]} color="#FF7FB4" roughness={0.3} />
          <Person position={[0.25 + away * 3.2, 0, 0.75]} rotation={1.2} mood="panik" leftHand={[-0.3, 0.95, 0.3 * swing]} rightHand={[0.3, 0.95, -0.3 * swing]} running time={t * 1.5} {...hero} />
        </Room>
      ),
    };
  },

  ente: (t, at) => {
    const level = 0.62;
    const wave = Math.sin(t * 5) * 0.03;
    const duck = at("Ente");
    const shock = at("Was") - 0.05;
    const stare = at("Du", 1) - 0.05;
    if (t >= stare) {
      return {
        camera: t > at("Ente", 2) ? [0.03, 0.88, 2.0] : mixVec([0.1, 0.98, 2.9], [0.05, 0.92, 2.5], ease(t, stare, at("Ente", 2))),
        target: [0, 0.78, 1.5],
        view: (
          <Room>
            <Duck position={[0, level + wave, 1.5]} rotation={-Math.PI / 2 + Math.sin(t * 2) * 0.12} />
            <Water level={level} />
          </Room>
        ),
      };
    }
    const enter = ease(t, 0.1, at("zurückkommst") + 0.25);
    const x = mix(1.9, 0.55, enter);
    const shocked = t > duck;
    return {
      camera: t > shock ? mixVec([0.55, 1.5, 2.6], [0.55, 1.48, 1.9], ease(t, shock, shock + 0.5)) : mixVec([-0.1, 1.6, 4.8], [0, 1.45, 3.9], ease(t, 0, shock)),
      target: t > shock ? [0.52, 1.35, 0.5] : [0, 1.0, 0.4],
      shake: t > shock ? 0.015 : 0,
      lines: t > shock,
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.12} />
          <Jet from={SPOT} level={level} time={t * 1.5} />
          <Picture position={[-0.82, 0.62 + wave, 1.0]} tilt={-0.3 + wave} />
          <Person position={[x, 0, 0.55]} rotation={t > shock ? 0 : -0.25} mood={shocked ? "panik" : "stolz"} look={shocked ? [-0.6, -0.8] : [0, 0]} leftHand={t > shock ? [-0.4, 1.6 + Math.sin(t * 22) * 0.08, 0.1] : [-0.29, 0.98, 0.36]} rightHand={t > shock ? [0.4, 1.6 - Math.sin(t * 22) * 0.08, 0.1] : [0.29, 0.98, 0.36]} time={t} {...hero} />
          {t > shock ? null : <Parcel position={[x - 0.09, 1.04, 0.94]} rotation={-0.25} />}
          {t > shock ? null : <Duck position={[mix(-1.5, 0.5, clamp((t - duck + 0.5) / 1.9)), level + wave, 1.75]} rotation={wave * 3} />}
          <Water level={level} />
        </Room>
      ),
    };
  },

  hammer: (t, at) => {
    const careful = at("Ganz") - 0.1;
    const swingStart = at("Mit") - 0.15;
    const smash = at("Vorschlaghammer") + 0.95;
    if (t < swingStart) {
      const close = t > careful;
      const tremble = close ? Math.sin(t * 45) * 0.006 : Math.sin(t * 16) * 0.03;
      return {
        camera: close ? mixVec([0.2, 1.5, 2.2], [0.2, 1.48, 1.55], ease(t, careful, swingStart)) : mixVec([0.1, 1.4, 4.2], [0.1, 1.45, 3.3], ease(t, 0, careful)),
        target: close ? [0.2, 1.42, 0.5] : [0.05, 1.25, 0.4],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.12} />
            <Person position={[0.2, 0, 0.6]} mood={close ? "stolz" : "wut"} talk={close ? 0 : yell(t)} leftHand={[-0.2, 1.02 + tremble, 0.3]} rightHand={[0.2, 0.9 + tremble, 0.32]} time={t} {...hero} />
            <Sledge position={[0.22, 0.95 + tremble, 0.95]} rotation={[0, 0.5, 0.6]} />
            <Water level={0.3} />
          </Room>
        ),
      };
    }
    const raise = ease(t, swingStart, smash - 0.25);
    const hit = ease(t, smash - 0.17, smash);
    const lean = mix(0.2, -0.6, raise) + hit * 1.8;
    const hands: Vec3 = [0, mix(1.0, 1.55, raise) - hit * 0.45, mix(0.35, 0.05, raise) + hit * 0.42];
    return {
      camera: mixVec([0.5, 1.6, 4.5], [0.4, 1.5, 3.7], ease(t, swingStart, smash)),
      target: [0, 1.3, 0.2],
      shake: t > smash - 0.05 ? 0.1 : 0.012,
      flash: ease(t, smash - 0.02, smash + 0.1),
      lines: true,
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.12} />
          <group position={[-0.05, 0, 1.05]} rotation={[0, Math.PI - 0.25, 0]}>
            <Person mood="wut" leftHand={[-0.08, hands[1] - 0.08, hands[2]]} rightHand={[0.08, hands[1] + 0.08, hands[2]]} time={t} {...hero} />
            <Sledge position={hands} rotation={[lean, 0, 0]} />
          </group>
          <Water level={0.3} />
        </Room>
      ),
    };
  },

  nachbar: (t, at) => {
    const eats = at("frisst") - 0.05;
    const push = ease(t, at("Nachbar"), at("Nachbar") + 0.3);
    return {
      camera: t > eats ? mixVec([0.1, 1.35, 1.2], [0.1, 1.25, 0.7], ease(t, eats, eats + 1)) : mixVec(mixVec([0.4, 1.5, 4.7], [0.35, 1.45, 4.2], ease(t, 0, 1)), [0.3, 1.4, 2.7], push),
      target: t > eats ? [0.1, 1.15, -1.3] : mixVec([-0.05, 1.12, -0.3], [0.15, 1.12, -1], push),
      flash: 1 - ease(t, -0.05, 0.25),
      shake: 0.07 * (1 - clamp((t + 0.05) / 0.5)),
      view: (
        <Room broken>
          <NeighbourAtTable t={t * 2.4} />
          <Person position={[-0.62, 0, 0.6]} rotation={0.3} mood="panik" look={[0.2, 0]} leftHand={[-0.34, 0.72, 0.22]} rightHand={[0.34, 0.78, 0.25]} time={t} {...hero} />
          <Sledge position={[-0.28, 0.72, 0.85]} rotation={[0.3, 0.5, -2.5]} />
          <Dust t={t * 1.6 + 0.1} />
        </Room>
      ),
    };
  },

  blick: (t, at) => {
    const second = at("Du") - 0.05;
    const third = at("Die") - 0.05;
    const depp = at("letzte") - 0.05;
    const view = (
      <Room broken>
        <NeighbourAtTable t={0} look={[-0.4, 0.1]} />
        <Person position={[-0.9, 0, 1.0]} mood="panik" look={[0.9, 0.1]} leftHand={[-0.34, 0.72, 0.22]} rightHand={[0.34, 0.78, 0.25]} time={t} {...hero} />
        <Duck position={[0.55, 0.2, 0.75]} rotation={-Math.PI / 2 + (t < depp ? 0.5 * (1 - ease(t, third, third + 0.5)) : 0)} />
      </Room>
    );
    if (t < second) return {camera: [0.1, 1.5, mix(0.6, 0.1, ease(t, 0, second))], target: [0.1, 1.45, -1.4], view};
    if (t < third) return {camera: [-0.9, 1.5, mix(3.0, 2.4, ease(t, second, third))], target: [-0.9, 1.43, 1], view};
    return {camera: [0.5, 0.5, t > depp ? 1.35 : mix(2.2, 1.7, ease(t, third, depp))], target: [0.55, 0.4, 0.75], view};
  },

  schief: (t, at) => {
    const speaks = at("Das");
    const crooked = at("hängt") - 0.05;
    if (t < crooked) {
      const close = t > speaks - 0.08;
      return {
        camera: close ? [0.1, 1.45, 0.1] : [0.1, 1.48, mix(1.2, 0.8, ease(t, 0, speaks))],
        target: close ? [0.1, 1.4, -1.4] : [0.1, 1.36, -1.4],
        view: (
          <Room broken>
            <NeighbourAtTable t={t} talk={close ? 0.3 + yell(t) * 0.7 : 0} look={[0, 0]} />
          </Room>
        ),
      };
    }
    return {
      camera: mixVec([-0.7, 1.1, 3.0], [-0.72, 0.8, 2.0], ease(t, crooked, crooked + 0.7)),
      target: [-0.75, 0.66, 0.8],
      view: (
        <Room broken>
          <NeighbourAtTable t={t} />
          <Picture position={[-0.75, 0.62, 0.85]} tilt={mix(0.15, 0.4, ease(t, at("schief"), at("schief") + 0.1))} />
        </Room>
      ),
    };
  },

  wut: (t, at) => {
    const which = at("Welches") - 0.05;
    const there = at("Da") - 0.05;
    const wall = at("Wand");
    const wave = Math.sin(t * 24) * 0.14;
    if (t >= there) {
      const back = ease(t, there, wall);
      return {
        camera: mixVec([-0.2, 1.5, 3.4], [0.1, 1.7, 5.4], back),
        target: [0, 1.25, 0],
        shake: 0.02,
        lines: t > wall,
        view: (
          <Room broken>
            <NeighbourAtTable t={t * 2} look={[-0.6, 0]} />
            <Person position={[-0.5, 0, 0.75]} mood="wut" talk={yell(t)} leftHand={[-0.45, 1.5 + wave, 0.1]} rightHand={[0.5, 1.5 - wave, -0.05]} time={t} {...hero} />
            <Duck position={[0.6, 0.2, 0.8]} rotation={-Math.PI / 2 - 0.8} />
          </Room>
        ),
      };
    }
    return {
      camera: t < which ? mixVec([-0.5, 1.5, 2.6], [-0.5, 1.46, 1.6], ease(t, 0, 0.18)) : [-0.3, 1.35, 1.75],
      target: [-0.5, 1.42, 0.6],
      shake: 0.03,
      lines: true,
      view: (
        <Room broken>
          <Person position={[-0.5, 0, 0.6]} mood="wut" talk={yell(t)} leftHand={[-0.42, 1.45 + wave, 0.2]} rightHand={[0.42, 1.45 - wave, 0.2]} time={t} {...hero} />
        </Room>
      ),
    };
  },

  essen: (t, at) => {
    const cut = at("Ihr") - 0.05;
    const wide = t > cut;
    const chew = Math.max(0, Math.sin(t * 8 + 1));
    return {
      camera: wide ? mixVec([0.2, 1.7, 3.4], [0.35, 2.1, 6.2], ease(t, cut, cut + 1.3)) : mixVec([0.0, 1.5, 2.9], [-0.1, 1.45, 1.9], ease(t, 0, cut)),
      target: wide ? [0, 1.1, -0.3] : [-0.33, 1.1, -1],
      view: (
        <Room broken>
          <NeighbourAtTable t={t * 3} look={[-0.8, 0]} />
          <Person position={[-0.88, 0.08, -0.82]} rotation={1.15} mood="stolz" sitting look={[0.3, 0]} leftHand={[-0.2, 0.84, 0.4]} rightHand={[0.18, 0.95 + chew * 0.16, 0.42]} time={t} {...hero} />
          <Duck position={[-0.27, 0.76 + Math.abs(Math.sin(t * 8)) * 0.05, -0.68]} rotation={-Math.PI / 2 + Math.sin(t * 4) * 0.3} />
        </Room>
      ),
    };
  },

  ende: (t, at) => {
    const floor = at("Steht") - 0.05;
    const duck = at("Und", 2) - 0.05;
    const pays = at("zahlt");
    if (t < floor) {
      return {
        camera: mixVec([-0.5, 1.0, 3.4], [-0.68, 0.62, 2.0], ease(t, 0, floor)),
        target: [-0.72, 0.5, 0.8],
        view: (
          <Room broken>
            <NeighbourAtTable t={t} />
            <Picture position={[-0.75, 0.46, 0.85]} />
          </Room>
        ),
      };
    }
    if (t < duck) {
      return {
        camera: mixVec([-0.07, 1.45, 4.9], [-0.07, 1.42, 4.1], ease(t, floor, duck)),
        target: [-0.1, 1.05, 0.3],
        view: (
          <Room broken>
            <Picture position={[-0.1, 0.46, 1.1]} />
            <Person position={[-0.55, 0, 0.5]} mood="stolz" look={[0.7, -0.7]} leftHand={[-0.3, 0.78, 0.18]} rightHand={[0.22, 0.98, 0.3]} time={t} {...hero} />
            <Person position={[0.42, 0, 0.5]} mood="trocken" look={[-0.7, -0.7]} leftHand={[-0.22, 0.98, 0.3]} rightHand={[0.3, 0.78, 0.18]} time={t + 1} {...neighbour} />
          </Room>
        ),
      };
    }
    const rent = at("Miete");
    const coins = Math.floor(ease(t, pays, rent + 0.2) * 9);
    const hop = Math.abs(Math.sin(t * 9)) * 0.05;
    return {
      camera: t > rent ? mixVec([-0.05, 1.05, 0.75], [-0.08, 1.0, 0.45], ease(t, rent, rent + 1.9)) : mixVec([-0.02, 1.12, 1.4], [-0.06, 1.05, 0.9], ease(t, duck, rent)),
      target: [-0.06, 0.94, -0.65],
      sign: t > rent ? "MIETE BEZAHLT" : undefined,
      view: (
        <Room broken>
          <NeighbourAtTable t={0} look={[-0.2, -0.8]} />
          <Duck position={[-0.2, 0.76 + hop, -0.62]} rotation={-Math.PI / 2 + Math.sin(t * 4) * 0.25} />
          <Coins position={[0.12, 0.76, -0.56]} count={coins} />
          {t > pays ? <Banknote position={[-0.2, mix(1.3, 0.83, ease(t, pays, pays + 0.35)), -0.42]} rotation={[-0.3, 0, 0.1]} /> : null}
        </Room>
      ),
    };
  },
};
