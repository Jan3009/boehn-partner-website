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

/** t = Sekunden seit dem ersten Wort der Szene. */
export const SCENES: Record<string, (t: number) => Shot> = {
  nagel: (t) => {
    const hitting = t > 1.9;
    const swing = hitting ? Math.abs(Math.sin((t - 1.9) * 7.5)) : 0;
    const hand: Vec3 = hitting ? [-0.42, 1.28 + swing * 0.12, -0.1 + swing * 0.28] : [-0.42, 1.2, 0.2];
    return {
      camera: mixVec([0.3, 1.5, 4.7], [0.1, 1.5, 4.0], ease(t, 0, 3.4)),
      target: [0, 1.2, 0.4],
      view: (
        <Room>
          {t > 1.5 ? <Nail position={[SPOT[0], SPOT[1] + 0.12, 0.05]} /> : null}
          <Picture position={[0.86, 0.95 + Math.sin(t * 3) * 0.015, 0.75]} tilt={-0.06} />
          <Person position={[0.25, 0, 0.55]} mood="stolz" look={hitting ? [-0.9, 0.2] : [0, 0]} leftHand={hand} rightHand={[0.34, 0.8, 0.2]} time={t} {...hero} />
          <Hammer position={[0.25 + hand[0], hand[1], 0.55 + hand[2]]} rotation={[-0.5 + swing * 0.9, 0.3, 0.15]} />
        </Room>
      ),
    };
  },

  loch: (t) => {
    if (t < 1.45) {
      const fall = Math.max(0, t - 0.65);
      return {
        camera: [0.1, 1.62, 1.35],
        target: [SPOT[0], SPOT[1] - 0.02, 0],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.055} />
            <Nail position={[SPOT[0], SPOT[1] - 4.9 * fall * fall, fall * 0.35 + 0.03]} rotation={[mix(0, 0.5, ease(t, 0.2, 0.65)) + fall * 7, 0, 0]} />
          </Room>
        ),
      };
    }
    return {
      camera: mixVec([0.2, 1.55, 3.3], [0.2, 1.52, 2.9], ease(t, 1.45, 3.1)),
      target: [0.18, 1.42, 0.3],
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.055} />
          <Person position={[0.35, 0, 0.5]} mood="trocken" look={t < 2.3 ? [-1, 0.1] : [0, 0]} leftHand={[-0.34, 0.75, 0.15]} rightHand={[0.34, 0.75, 0.15]} time={t} {...hero} />
        </Room>
      ),
    };
  },

  wasser: (t) => {
    const burst = t > 3.5;
    const drilling = t > 2.4 && !burst;
    const jitter = drilling ? Math.sin(t * 90) * 0.012 : 0;
    const drill: Vec3 = burst ? [0.05, 0.9, 0.85] : mixVec([-0.1, 1.15, 0.95], [SPOT[0], SPOT[1] - 0.05, 0.46], ease(t, 1.7, 2.4));
    return {
      camera: burst ? [-0.15, 1.55, 4.4] : mixVec([0.2, 1.5, 4.2], [0, 1.5, 3.4], ease(t, 0, 2.6)),
      target: [0, 1.2, 0.4],
      shake: drilling ? 0.012 : burst ? 0.03 * (1 - clamp((t - 3.5) / 0.7)) : 0,
      view: (
        <Room>
          <WallHole position={SPOT} radius={burst ? 0.1 : 0.055} />
          {burst ? <Jet from={SPOT} level={0.02} time={t} /> : null}
          <Person position={[0.35, 0, 0.55]} mood={burst ? "panik" : "stolz"} look={t > 1.9 ? [-0.9, 0] : [0, 0]} leftHand={[drill[0] - 0.35 + jitter, drill[1] - 0.06, drill[2] - 0.45]} rightHand={burst ? [0.45, 1.65 + Math.sin(t * 18) * 0.05, 0.1] : [0.34, 0.8, 0.2]} time={t} {...hero} />
          <Drill position={[drill[0] + jitter, drill[1], drill[2]]} spin={t * 60} />
        </Room>
      ),
    };
  },

  finger: (t) => {
    const trapped = t > 3.5;
    return {
      camera: trapped ? mixVec([0.25, 1.52, 2.6], [0.25, 1.48, 1.75], ease(t, 3.5, 5.6)) : mixVec([0, 1.5, 4.1], [0.1, 1.5, 3.6], ease(t, 0, 3.5)),
      target: trapped ? [0.25, 1.4, 0.5] : [0.05, 1.2, 0.4],
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.1} />
          {t < 1.1 ? <Jet from={SPOT} level={0.08} time={t} /> : null}
          <Water level={0.08} />
          <Person position={[0.25, 0, 0.5]} mood={t < 1.1 ? "panik" : trapped ? "trocken" : "stolz"} look={t < 1.1 ? [-1, 0] : trapped ? [Math.sin((t - 3.5) * 2.6), 0] : [0, 0]} leftHand={mixVec([-0.4, 1.1, 0.2], [-0.55, 1.5, -0.42], ease(t, 0.7, 1.1))} rightHand={t > 2.2 && !trapped ? [0.42, 1.25, 0.28] : [0.32, 0.72, 0.15]} time={t} {...hero} />
          {t > 2.2 && !trapped ? <Limb from={[0.67, 1.3, 0.8]} to={[0.67, 1.42, 0.8]} radius={0.032} color="#F0B48C" /> : null}
        </Room>
      ),
    };
  },

  paket: (t) => {
    if (t < 1.0) {
      return {
        camera: mixVec([0.25, 1.5, 2.7], [0.25, 1.48, 2.3], ease(t, 0.3, 0.6)),
        target: [0.2, 1.4, 0.4],
        sign: t > 0.35 ? "DING DONG!" : undefined,
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.1} />
            <Water level={0.08} />
            <Person position={[0.25, 0, 0.5]} mood={t > 0.4 ? "panik" : "trocken"} look={t > 0.4 ? [1, 0] : [0, 0]} leftHand={[-0.55, 1.5, -0.42]} rightHand={[0.32, 0.72, 0.15]} time={t} {...hero} />
          </Room>
        ),
      };
    }
    if (t < 2.15) {
      return {
        camera: mixVec([0.35, 1.45, 4.1], [0.25, 1.45, 3.6], ease(t, 1, 2.2)),
        target: [0, 1.1, 0],
        view: (
          <>
            <FrontDoor />
            <Person position={[0, 0.03, 0.55]} mood="stolz" leftHand={[-0.29, 0.86, 0.36]} rightHand={[0.29, 0.86, 0.36]} time={t} {...courier} />
            <Parcel position={[0, 0.92, 0.95]} />
          </>
        ),
      };
    }
    return {
      camera: mixVec([0.25, 1.5, 2.5], [0.25, 1.46, 1.8], ease(t, 2.15, 4)),
      target: [0.25, 1.42, 0.5],
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.1} />
          <Person position={[0.25, 0, 0.5]} mood="panik" look={[Math.sin(t * 9) > 0 ? 1 : -1, 0]} leftHand={[-0.55, 1.5, -0.42]} rightHand={[0.32, 0.72, 0.15]} time={t} {...hero} />
        </Room>
      ),
    };
  },

  kaugummi: (t) => {
    if (t < 1.85) {
      const press = ease(t, 0.7, 1.3);
      const gum: Vec3 = mixVec([0.1, 1.38, 0.55], [SPOT[0], SPOT[1], 0.03], press);
      return {
        camera: [0.15, 1.6, 1.5],
        target: [SPOT[0] + 0.05, SPOT[1], 0],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.1} />
            <Ball position={gum} radius={0.12} scale={[1 + ease(t, 1.15, 1.4) * 0.35, 1 + ease(t, 1.15, 1.4) * 0.35, 1 - ease(t, 1.15, 1.4) * 0.45]} color="#FF7FB4" roughness={0.3} />
            {t < 1.5 ? (
              <>
                <Ball position={[gum[0] + 0.1, gum[1] - 0.05, gum[2] + 0.1]} radius={0.085} color="#F0B48C" />
                <Limb from={[gum[0] + 0.12, gum[1] - 0.07, gum[2] + 0.13]} to={[0.75, 1.0, 0.9]} radius={0.055} color="#F0B48C" />
              </>
            ) : null}
          </Room>
        ),
      };
    }
    const away = Math.max(0, t - 2.1);
    return {
      camera: [0, 1.5, 4.5],
      target: [0, 1.15, 0.4],
      view: (
        <Room>
          <Ball position={[SPOT[0], SPOT[1], 0.03]} radius={0.12} scale={[1.35 + Math.sin(t * 14) * 0.08, 1.35 + Math.sin(t * 14) * 0.08, 0.6 + away * 0.5]} color="#FF7FB4" roughness={0.3} />
          <Person position={[0.25 + away * 2.6, 0, 0.75]} rotation={1.35} mood="panik" leftHand={[-0.3, 0.95, 0.3 * Math.sin(t * 13)]} rightHand={[0.3, 0.95, -0.3 * Math.sin(t * 13)]} running time={t} {...hero} />
        </Room>
      ),
    };
  },

  ente: (t) => {
    const level = 0.62;
    const wave = Math.sin(t * 3) * 0.025;
    if (t < 4.0) {
      const enter = ease(t, 0.1, 1.1);
      return {
        camera: mixVec([-0.1, 1.6, 4.9], [0, 1.45, 4.3], ease(t, 0, 4)),
        target: [0, 1.0, 0.4],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.12} />
            <Jet from={SPOT} level={level} time={t} />
            <Picture position={[-0.82, 0.62 + wave, 1.0]} tilt={-0.3 + wave} />
            <Person position={[mix(1.9, 0.62, enter), 0, 0.55]} rotation={-0.25} mood={t > 1.3 ? "panik" : "stolz"} look={t > 1.6 ? [mix(-1, 0.4, ease(t, 1.8, 4)), -0.7] : [0, 0]} leftHand={[-0.29, 0.98, 0.36]} rightHand={[0.29, 0.98, 0.36]} time={t} {...hero} />
            <Parcel position={[mix(1.9, 0.62, enter) - 0.09, 1.04, 0.94]} rotation={-0.25} />
            <Duck position={[mix(-1.6, 0.75, clamp((t - 0.9) / 3)), level + wave, 1.75]} rotation={wave * 3} />
            <Water level={level} />
          </Room>
        ),
      };
    }
    return {
      camera: mixVec([0.1, 0.98, 2.75], [0.05, 0.92, 2.35], ease(t, 4, 5.7)),
      target: [0, 0.78, 1.5],
      view: (
        <Room>
          <Duck position={[0, level + wave, 1.5]} rotation={-Math.PI / 2 + Math.sin(t * 1.5) * 0.12} />
          <Water level={level} />
        </Room>
      ),
    };
  },

  hammer: (t) => {
    if (t < 3.05) {
      const close = t > 1.95;
      const tremble = close ? Math.sin(t * 40) * 0.006 : 0;
      return {
        camera: close ? mixVec([0.2, 1.5, 2.5], [0.2, 1.48, 1.9], ease(t, 1.95, 3.1)) : mixVec([0.1, 1.5, 4.5], [0.1, 1.5, 4.0], ease(t, 0, 2)),
        target: close ? [0.2, 1.42, 0.5] : [0, 1.2, 0.4],
        view: (
          <Room>
            <WallHole position={SPOT} radius={0.12} />
            <Person position={[0.2, 0, 0.6]} mood="stolz" look={[0, 0]} leftHand={[-0.2, 1.02 + tremble, 0.3]} rightHand={[0.2, 0.9 + tremble, 0.32]} time={t} {...hero} />
            <Sledge position={[0.22, 0.95 + tremble, 0.95]} rotation={[0, 0.5, 0.6]} />
            <Water level={0.3} />
          </Room>
        ),
      };
    }
    const raise = ease(t, 3.3, 4.2);
    const hit = ease(t, 4.55, 4.8);
    const lean = mix(0.2, -0.5, raise) + hit * 1.7;
    const hands: Vec3 = [0, mix(1.0, 1.55, raise) - hit * 0.45, mix(0.35, 0.05, raise) + hit * 0.42];
    return {
      camera: [0.5, 1.7, 4.3],
      target: [0, 1.25, 0.2],
      shake: t > 4.75 ? 0.06 : 0,
      flash: ease(t, 4.78, 4.95),
      view: (
        <Room>
          <WallHole position={SPOT} radius={0.12} />
          <group position={[-0.05, 0, 1.05]} rotation={[0, Math.PI - 0.25, 0]}>
            <Person mood="stolz" leftHand={[-0.08, hands[1] - 0.08, hands[2]]} rightHand={[0.08, hands[1] + 0.08, hands[2]]} time={t} {...hero} />
            <Sledge position={hands} rotation={[lean, 0, 0]} />
          </group>
          <Water level={0.3} />
        </Room>
      ),
    };
  },

  nachbar: (t) => ({
    camera: mixVec([0.4, 1.5, 4.5], [0.35, 1.4, 2.7], ease(t, 0.9, 3.2)),
    target: mixVec([-0.05, 1.12, -0.3], [0.15, 1.12, -1], ease(t, 0.9, 3.2)),
    flash: 1 - ease(t, -0.15, 0.45),
    shake: 0.05 * (1 - clamp((t + 0.15) / 0.6)),
    view: (
      <Room broken>
        <NeighbourAtTable t={t} />
        <Person position={[-0.62, 0, 0.6]} rotation={0.3} mood="panik" look={[0.2, 0]} leftHand={[-0.34, 0.72, 0.22]} rightHand={[0.34, 0.78, 0.25]} time={t} {...hero} />
        <Sledge position={[-0.28, 0.72, 0.85]} rotation={[0.3, 0.5, -2.5]} />
        <Dust t={t + 0.15} />
      </Room>
    ),
  }),

  blick: (t) => {
    const view = (
      <Room broken>
        <NeighbourAtTable t={0} look={[-0.4, 0.1]} />
        <Person position={[-0.9, 0, 1.0]} mood="panik" look={[0.9, 0.1]} leftHand={[-0.34, 0.72, 0.22]} rightHand={[0.34, 0.78, 0.25]} time={t} {...hero} />
        <Duck position={[0.55, 0.2, 0.75]} rotation={-Math.PI / 2 + (t > 3.3 ? Math.sin((t - 3.3) * 4) * 0.55 : 0)} />
      </Room>
    );
    if (t < 1.3) return {camera: [0.1, 1.5, mix(0.5, 0.25, ease(t, 0, 1.4))], target: [0.1, 1.45, -1.4], view};
    if (t < 2.7) return {camera: [-0.9, 1.5, mix(2.9, 2.6, ease(t, 1.3, 2.7))], target: [-0.9, 1.43, 1], view};
    return {camera: [0.5, 0.6, mix(2.1, 1.75, ease(t, 2.7, 4.8))], target: [0.55, 0.38, 0.75], view};
  },

  schief: (t) => {
    if (t < 1.25) {
      const talk = t > 1.05 ? 0.5 + 0.5 * Math.sin(t * 24) : 0;
      return {
        camera: [0.1, 1.48, 0.55],
        target: [0.1, 1.36, -1.4],
        view: (
          <Room broken>
            <NeighbourAtTable t={t} talk={talk} look={[0, 0]} />
          </Room>
        ),
      };
    }
    return {
      camera: mixVec([-0.7, 1.1, 3.1], [-0.72, 0.85, 2.3], ease(t, 1.25, 2.5)),
      target: [-0.75, 0.66, 0.8],
      view: (
        <Room broken>
          <NeighbourAtTable t={t} />
          <Picture position={[-0.75, 0.62, 0.85]} tilt={mix(0.22, 0.34, ease(t, 1.8, 1.95))} />
        </Room>
      ),
    };
  },

  essen: (t) => {
    const wide = t > 2.7;
    const chew = Math.max(0, Math.sin(t * 2.7 + 1));
    return {
      camera: wide ? mixVec([0.2, 1.7, 3.6], [0.35, 2.1, 6.2], ease(t, 2.7, 4.8)) : mixVec([0.0, 1.5, 2.9], [-0.1, 1.45, 2.4], ease(t, 0, 2.7)),
      target: wide ? [0, 1.1, -0.3] : [-0.33, 1.1, -1],
      view: (
        <Room broken>
          <NeighbourAtTable t={t} look={[-0.8, 0]} />
          <Person position={[-0.88, 0.08, -0.82]} rotation={1.15} mood="stolz" sitting look={[0.3, 0]} leftHand={[-0.2, 0.84, 0.4]} rightHand={[0.18, 0.95 + chew * 0.14, 0.42]} time={t} {...hero} />
          <Duck position={[-0.27, 0.76, -0.68]} rotation={-Math.PI / 2 + Math.sin(t * 2) * 0.3} />
        </Room>
      ),
    };
  },

  ende: (t) => {
    if (t < 2.6) {
      return {
        camera: mixVec([-0.5, 1.0, 3.6], [-0.65, 0.75, 2.7], ease(t, 0, 2.6)),
        target: [-0.7, 0.55, 0.8],
        view: (
          <Room broken>
            <NeighbourAtTable t={t} />
            <Picture position={[-0.75, 0.46, 0.85]} />
          </Room>
        ),
      };
    }
    if (t < 4.6) {
      return {
        camera: mixVec([-0.07, 1.45, 4.7], [-0.07, 1.42, 4.2], ease(t, 2.6, 4.6)),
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
    const coins = Math.floor(ease(t, 5.0, 6.6) * 7);
    return {
      camera: mixVec([-0.02, 1.12, 1.15], [-0.06, 1.05, 0.72], ease(t, 4.6, 8)),
      target: [-0.06, 0.94, -0.65],
      sign: t > 6.0 ? "MIETE BEZAHLT" : undefined,
      view: (
        <Room broken>
          <NeighbourAtTable t={0} look={[-0.2, -0.8]} />
          <Duck position={[-0.2, 0.76, -0.62]} rotation={-Math.PI / 2 + Math.sin(t * 2) * 0.25} />
          <Coins position={[0.12, 0.76, -0.56]} count={coins} />
          {t > 5.3 ? <Banknote position={[-0.2, mix(1.3, 0.83, ease(t, 5.3, 5.9)), -0.42]} rotation={[-0.3, 0, 0.1]} /> : null}
        </Room>
      ),
    };
  },
};
