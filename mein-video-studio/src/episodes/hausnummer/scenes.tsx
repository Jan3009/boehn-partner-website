import {clamp, ease, mix, mixVec, type SceneFunction, yell} from "../../scene-tools";
import {Ruins, Skyline, Tank, TownHall} from "../../three/City";
import {Counter, Fridge, Kitchen, WreckingBall} from "../../three/Dino";
import {Smoke} from "../../three/Garden";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Confetti} from "../../three/Party";
import {Person} from "../../three/Person";
import {Hammer, Sledge} from "../../three/Props";
import {Duck} from "../../three/Room";
import {crew, Dust, InspectorDuck} from "../../three/Site";
import {Bed, customer, DarkEyes, House, Lot, NightMap, Note, OpenFridge, SinkUnit, Socket, Street, Tub, Van} from "../../three/Street";
import {Debris, Explosion, Missile, Phone} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const EAR: Vec3 = [0.4, 1.36, 0.1];
const chefCold = {...crew.chef, smokes: undefined};

const fist = (t: number, side: number): Vec3 => [side * 0.46, 1.4 + Math.sin(t * 24) * 0.13 * side, 0.22];
const rage = (t: number) => ({mood: "wut", talk: yell(t), leftHand: fist(t, -1), rightHand: fist(t, 1), time: t}) as const;
const calm = (t: number) => ({leftHand: DOWN_LEFT, rightHand: DOWN_RIGHT, time: t}) as const;

const Cigar = ({position, turn}: {position: Vec3; turn: number}) => (
  <group position={position} rotation={[0, 0, turn]}>
    <Limb from={[-0.1, 0, 0]} to={[0.1, 0, 0]} radius={0.032} color="#7A4A26" />
    <mesh position={[0.13, 0, 0]}><sphereGeometry args={[0.04, 14, 10]} /><meshBasicMaterial color="#FF7A1A" /></mesh>
  </group>
);

const Zs = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position}>
    {[0, 1, 2].map((i) => {
      const p = (time * 0.5 + i / 3) % 1;
      const s = 0.08 + p * 0.14;
      return (
        <group key={i} position={[p * 0.5, p * 1.3, 0.3]} scale={s}>
          <Limb from={[-1, 1, 0]} to={[1, 1, 0]} radius={0.2} color="#FFFFFF" />
          <Limb from={[1, 1, 0]} to={[-1, -1, 0]} radius={0.2} color="#FFFFFF" />
          <Limb from={[-1, -1, 0]} to={[1, -1, 0]} radius={0.2} color="#FFFFFF" />
        </group>
      );
    })}
  </group>
);

/** Zimmer, dessen Wände nach außen kippen. */
const BedroomWalls = ({fall, half = 1.75}: {fall: number; half?: number}) => (
  <group>
    <Box size={[5, 0.1, 4]} position={[0, -0.04, 0]} color="#C79B6B" />
    <group position={[0, 0, -1.3]} rotation={[-fall * 1.5, 0, 0]}>
      <Box size={[5, 3.6, 0.12]} position={[0, 1.8, 0]} color="#9CC3B2" />
      <Box size={[0.9, 1.1, 0.14]} position={[0.9, 2.2, 0.02]} color="#FFFFFF" />
      <Box size={[0.76, 0.96, 0.16]} position={[0.9, 2.2, 0.03]} color="#8FC7E8" />
    </group>
    {[-1, 1].map((s) => <group key={s} position={[s * half, 0, 0]} rotation={[0, 0, -s * fall * 1.5]}><Box size={[0.12, 3.6, 2.6]} position={[0, 1.8, 0]} color="#8AB3A2" /></group>)}
  </group>
);

const Loner = ({time, children}: {time: number; children?: React.ReactNode}) => (
  <Lot>
    <Smoke position={[1.6, 0.2, -2]} time={time} width={1.5} strength={0.5} />
    {children}
  </Lot>
);

export const SCENES: Record<string, SceneFunction> = {
  bett: (t, at) => {
    const bed = at("Warum") - 0.05;
    const close = at("Bett") - 0.05;
    if (t < bed) {
      return {
        camera: mixVec([0, 2.3, 6.8], [0, 2.0, 5.6], ease(t, -0.15, 0.8)), target: [0, 1.25, 0], shake: 0.09, lines: true,
        view: (
          <Loner time={t}>
            <Bed position={[0, 0, 0]} time={t} />
            <Debris position={[0, 1.2, -1.5]} t={t + 0.3} count={60} />
            <Person position={[0.25, 0, -0.95]} {...rage(t)} {...crew.chef} />
            <Person position={[1.05, 0, -1.25]} mood="panik" {...calm(t)} look={[-1, 0]} {...crew.boleg} />
            <Person position={[-0.85, 0, -1.25]} mood="panik" {...calm(t)} look={[1, 0]} {...crew.oleg} />
          </Loner>
        ),
      };
    }
    if (t < close) {
      return {
        camera: mixVec([0, 1.75, 4.9], [0, 1.7, 4.2], ease(t, bed, close)), target: [0, 1.45, 0], shake: 0.04, lines: true,
        view: (
          <Loner time={t}>
            <Person position={[-0.42, 0, 0.3]} {...rage(t)} rightHand={[0.38, 1.1, 0.5]} look={[1, 0]} {...crew.chef} />
            <Person position={[0.5, 0, 0.1]} mood="panik" leftHand={[-0.4, 1.15, 0.25]} rightHand={[0.4, 1.15, 0.25]} look={[-1, 0]} time={t} {...crew.justin} />
          </Loner>
        ),
      };
    }
    return {
      camera: mixVec([-0.2, 1.35, 4.6], [-0.45, 1.25, 3.6], ease(t, close, close + 0.9)), target: [-0.4, 1.05, 0], sign: t > at("Bett") + 0.35 ? "CHRRRR!" : undefined,
      view: <Loner time={t}><Bed position={[0.15, 0, 0]} time={t} /><Zs position={[-0.65, 1.15, 0.2]} time={t} /></Loner>,
    };
  },

  vorher: (t, at) => {
    const chef = at("Hausnummer") - 0.05;
    const ask = at("Alles", 2) - 0.05;
    const all = at("Alles", 3) - 0.05;
    const grin = at("Scheiße") + 0.55;
    if (t < chef) {
      const p = ease(t, -0.1, 0.9);
      return {
        camera: [0, 2.3, 9.2], target: [0, 1.9, 0], sign: "3 STD VORHER",
        view: <Street><House position={[0, 0, -2.4]} number="6" /><Van position={[mix(-4.5, -0.2, p), Math.abs(Math.sin(t * 22)) * 0.05 * (1 - p), 1.5]} bumper={clamp((t - 0.95) / 0.25)} /></Street>,
      };
    }
    if (t < ask) {
      return {
        camera: mixVec([0.1, 1.75, 4.9], [0.1, 1.7, 4.3], ease(t, chef, ask)), target: [0.1, 1.5, 0],
        view: (
          <Street>
            <House position={[0.4, 0, -2.6]} number="6" />
            <Person position={[-0.42, 0, 0.3]} mood="stolz" talk={yell(t) * 0.8} leftHand={DOWN_LEFT} rightHand={t > at("Alles") ? [0.35, 1.75, 0.1] : [0.3, 1.1, 0.4]} time={t} {...crew.chef} />
            <Person position={[0.6, 0, 0.1]} mood="stolz" leftHand={[-0.24, 1.0, 0.45]} rightHand={[0.24, 1.0, 0.45]} time={t} {...crew.justin} />
            <Note position={[0.6, 1.0, 0.68]} turn={0} size={0.72} />
          </Street>
        ),
      };
    }
    if (t < all) {
      return {
        camera: [0, 1.65, 2.7], target: [0, 1.52, 0],
        view: <Street><House position={[0, 0, -2.6]} /><Person mood="stolz" talk={yell(t) * 0.6} swell={{eyes: 1.25}} leftHand={[-0.25, 1.05, 0.4]} rightHand={[0.25, 1.05, 0.4]} time={t} {...crew.oleg} /></Street>,
      };
    }
    if (t < grin) {
      return {
        camera: mixVec([0, 1.65, 2.9], [0, 1.6, 1.9], ease(t, all, grin)), target: [0, 1.5, 0], shake: 0.1, lines: true,
        view: <Street><Person {...rage(t)} {...crew.chef} /></Street>,
      };
    }
    return {
      camera: mixVec([0, 1.7, 5.6], [0, 1.7, 5.0], ease(t, grin, grin + 0.7)), target: [0, 1.6, 0], shake: 0.03, sign: "YEAH!", lines: true,
      view: (
        <Street>
          <House position={[0, 0, -3]} number="6" />
          <Person mood="stolz" swell={{eyes: 1.3}} leftHand={[-0.45, 1.6, 0.15]} rightHand={[0.45, 1.6, 0.15]} time={t} {...crew.oleg} />
          <Sledge position={[0.45, 1.6, 0.2]} rotation={[0, 0, -0.35]} /><Sledge position={[-0.45, 1.6, 0.2]} rotation={[0, 0, 0.35]} />
        </Street>
      ),
    };
  },

  kuehl: (t, at) => {
    const nice = at("Nette") - 0.05;
    const kalle = at("Mahlzeit") - 0.15;
    if (t < nice) {
      return {
        camera: mixVec([0.25, 1.7, 4.8], [0.25, 1.65, 4.1], ease(t, 0, nice)), target: [0.25, 1.4, 0],
        view: <><Kitchen fridge={false} /><Fridge position={[0.95, 0, 0]} /><Person position={[-0.15, 0, 0.5]} mood="trocken" talk={yell(t) * 0.6} leftHand={DOWN_LEFT} rightHand={[0.55, 1.2, 0.35]} time={t} {...crew.boleg} /></>,
      };
    }
    if (t < kalle) {
      return {
        camera: [0, 1.65, 2.8], target: [0, 1.5, 0],
        view: <><Kitchen /><Person mood="stolz" talk={yell(t) * 0.8} leftHand={[-0.4, 1.35, 0.35]} rightHand={[0.4, 1.35, 0.35]} swell={{eyes: 1.2}} time={t} {...crew.chef} /></>,
      };
    }
    return {
      camera: mixVec([0, 1.6, 5.2], [0, 1.55, 4.1], ease(t, kalle, kalle + 1.2)), target: [0, 1.35, 0], sign: t > at("Mahlzeit") + 1.0 ? "RÜLPS!" : undefined,
      view: (
        <>
          <Kitchen fridge={false} />
          <OpenFridge position={[0, 0, 0]}>
            <Person position={[0, 0.2, -0.05]} sitting mood="trocken" talk={yell(t) * 0.5} leftHand={[-0.34, 1.2, 0.45]} rightHand={[0.34, 1.05, 0.45]} time={t} {...crew.kalle} />
            <Box size={[0.9, 0.45, 0.5]} position={[0, 0.35, -0.15]} color="#F2B85C" />
            <group position={[-0.34, 1.48, 0.45]} rotation={[0, 0, 0.3]}><Limb from={[-0.02, 0, 0]} to={[0.02, 0.22, 0]} radius={0.1} color="#C8683C" /><Limb from={[0, -0.16, 0]} to={[0, 0, 0]} radius={0.035} color="#FFF3D6" /></group>
            {[-0.5, 0.5].map((x) => <Ball key={x} position={[x, 0.2, 0.35]} radius={0.1} color={x < 0 ? "#D1203A" : "#4E9A4B"} />)}
          </OpenFridge>
          <Person position={[-1.15, 0, -0.2]} mood="trocken" {...calm(t)} look={[1, 0]} {...crew.boleg} />
        </>
      ),
    };
  },

  leise: (t, at) => {
    const chef = at("Dann") - 0.05;
    const tap = at("leise") + 0.8;
    const crash = tap + 1.25;
    if (t < chef) {
      return {
        camera: mixVec([0.1, 1.7, 5.8], [0.1, 1.65, 5.2], ease(t, 0, chef)), target: [0.05, 1.3, 0],
        view: (
          <>
            <BedroomWalls fall={0} /><Bed position={[0.1, 0, -0.5]} time={t} /><Zs position={[-0.7, 1.2, 0]} time={t} />
            <Person position={[0.55, 0, 0.75]} mood="panik" talk={yell(t) * 0.4} leftHand={[-0.45, 0.95, 0.1]} rightHand={[0.12, 1.24, 0.42]} look={[-1, -0.3]} time={t} {...crew.oleg} />
          </>
        ),
      };
    }
    if (t < tap) {
      return {
        camera: mixVec([0, 1.65, 2.8], [0, 1.6, 2.1], ease(t, chef, tap)), target: [0, 1.5, 0],
        view: <><BedroomWalls fall={0} /><Person mood="trocken" talk={t < tap - 0.35 ? yell(t) * 0.4 : 0} leftHand={DOWN_LEFT} rightHand={[0.1, 1.26, 0.44]} time={t} {...crew.chef} /></>,
      };
    }
    const q = t - crash;
    const fall = ease(q, 0, 0.55);
    const knock = tap + 0.45;
    return {
      camera: [0, 1.9, 7.4], target: [0, 1.5, 0], shake: q > 0 ? 0.2 * Math.exp(-q * 2) : 0, lines: q > 0, sign: q > 0 ? "KRACH!" : t > knock && t < knock + 0.5 ? "tipp." : undefined,
      view: (
        <>
          <Street houses={false} />
          <BedroomWalls fall={fall * fall} half={1.5} />
          <Bed position={[-0.2, 0.03, -0.3]} time={t} /><Zs position={[-1, 1.2, 0]} time={t} />
          <Person position={[0.75, 0, 0.6]} mood={q > 0.1 ? "panik" : "trocken"} leftHand={DOWN_LEFT} rightHand={[0.42, 1.3, 0.25]} look={[1, 0]} time={t} {...crew.oleg} />
          <Hammer position={[1.17, 1.3, 0.9]} rotation={[0, 0, t > knock && t < knock + 0.2 ? -0.75 : 0.15]} size={1.2} />
          {q > 0.3 ? <><Dust position={[0, 0, -2]} time={t} width={5} /><Debris position={[0, 1.5, -1.5]} t={q - 0.2} count={70} /></> : null}
        </>
      ),
    };
  },

  telefon: (t, at) => {
    const chef = at("Wir") - 0.1;
    if (t < chef) {
      const close = t > at("Ich") - 0.05;
      return {
        camera: close ? [0, 1.65, 2.5] : mixVec([0, 1.75, 4.6], [0, 1.7, 4.0], ease(t, 0, chef)), target: [0, 1.45, 0], shake: 0.02,
        view: <><Kitchen /><Person mood="wut" steam={close} talk={yell(t) * 0.8} leftHand={[-0.45, 1.1 + Math.sin(t * 11) * 0.12, 0.35]} rightHand={EAR} time={t} {...customer} /><Phone position={[0.38, 1.42, 0.16]} rotation={[0, 0, 0.2]} /></>,
      };
    }
    const q = t - chef;
    const fly = (from: number): Vec3 => [mix(2.6, -2.8, clamp((q - from) / 0.95)), 1.9 + Math.sin(clamp((q - from) / 0.95) * Math.PI) * 0.9, -0.9];
    return {
      camera: mixVec([0, 1.75, 5.2], [0, 1.7, 4.6], ease(q, 0, 2)), target: [0, 1.55, 0],
      view: (
        <Loner time={t}>
          <SinkUnit position={fly(0.15)} rotation={[q * 3, 0, q * 7]} />
          <group position={fly(1.0)} rotation={[q * 2, 0, q * 5]}><Tub position={[0, 0, 0]} /></group>
          <Person mood="stolz" talk={q < 1.7 ? yell(t) * 0.8 : 0} leftHand={[-0.42, 1.0, 0.2]} rightHand={EAR} time={t} {...crew.chef} /><Phone position={[0.38, 1.42, 0.16]} rotation={[0, 0, 0.2]} />
        </Loner>
      ),
    };
  },

  kueche: (t, at) => {
    const mine = at("meiner") - 0.05;
    const chef = at("Küche") + 0.75;
    if (t < chef) {
      return {
        camera: t < mine ? mixVec([0, 1.7, 3.6], [0, 1.65, 3.0], ease(t, 0, mine)) : mixVec([0, 1.6, 2.2], [0, 1.58, 1.7], ease(t, mine, chef)), target: [0, 1.48, 0],
        view: <><Kitchen /><Person mood="trocken" brows={-0.045} talk={t < chef - 0.15 ? yell(t) * 0.6 : 0} leftHand={DOWN_LEFT} rightHand={EAR} time={t} {...customer} /><Phone position={[0.38, 1.42, 0.16]} rotation={[0, 0, 0.2]} /></>,
      };
    }
    const q = t - chef;
    const drop = Math.max(0, q - 0.55);
    return {
      camera: mixVec([0, 1.6, 2.9], [0, 1.55, 2.3], ease(q, 0, 1.2)), target: [0, 1.4, 0],
      view: (
        <Loner time={t}>
          <Person mood="panik" swell={{eyes: 1 + ease(q, 0.1, 0.6) * 0.5}} leftHand={DOWN_LEFT} rightHand={EAR} time={0.4} {...chefCold} /><Phone position={[0.38, 1.42, 0.16]} rotation={[0, 0, 0.2]} />
          <Cigar position={[0.1, 1.2 - drop * drop * 2.6, 0.42]} turn={-drop * 5} />
        </Loner>
      ),
    };
  },

  zettel: (t, at) => {
    const show = at("Zettel") + 0.75;
    const face = show + 1.45;
    if (t < show) {
      return {
        camera: mixVec([0, 1.75, 4.9], [0.15, 1.65, 4.1], ease(t, 0, show)), target: [0.05, 1.45, 0],
        view: (
          <Loner time={t}>
            <Person position={[-0.5, 0, 0.3]} mood="trocken" brows={-0.04} talk={yell(t) * 0.45} look={[1, 0]} leftHand={DOWN_LEFT} rightHand={[0.45, 1.0, 0.4]} time={t} {...chefCold} />
            <Person position={[0.6, 0, 0.2]} mood="stolz" swell={{eyes: 1.15}} look={[-1, 0]} leftHand={[-0.24, 1.0, 0.45]} rightHand={[0.24, 1.0, 0.45]} time={t} {...crew.justin} />
            <Note position={[0.6, 1.0, 0.78]} turn={0} size={0.72} />
          </Loner>
        ),
      };
    }
    if (t < face) {
      const turn = ease(t, show + 0.45, show + 1.1);
      return {
        camera: mixVec([0, 1.5, 2.6], [0, 1.5, 2.2], ease(t, show, face)), target: [0, 1.48, 0], sign: undefined,
        view: (
          <Loner time={t}>
            <Note position={[0, 1.72, 0.5]} turn={turn} size={1.0} />
            {[-1, 1].map((s) => { const a = Math.PI * turn; return <Ball key={s} position={[s * 0.33 * Math.cos(a), 1.72 + s * 0.33 * Math.sin(a), 0.54]} radius={0.085} color="#F0B48C" />; })}
          </Loner>
        ),
      };
    }
    return {
      camera: mixVec([0, 1.65, 3.6], [0, 1.6, 2.8], ease(t, face, face + 0.7)), target: [0, 1.5, 0], sign: "OH.",
      view: (
        <Loner time={t}>
          <Person position={[-0.42, 0, 0]} mood="panik" swell={{eyes: 1.5}} {...calm(0.4)} look={[0, 0]} {...chefCold} />
          <Person position={[0.45, 0, -0.1]} mood="stolz" {...calm(t)} swell={{eyes: 1.2}} {...crew.justin} />
        </Loner>
      ),
    };
  },

  haus: (t, at) => {
    const sell = at("Glückwunsch") - 0.05;
    const kitchen = at("offene") - 0.05;
    const mine = at("verficktes") - 0.05;
    if (t < sell) {
      return {
        camera: t < mine ? [0, 2.1, 6.0] : mixVec([-0.1, 1.65, 3.2], [-0.1, 1.62, 2.5], ease(t, mine, sell)), target: [-0.1, t < mine ? 1.2 : 1.5, 0], shake: 0.11, lines: true,
        view: <Loner time={t}><Bed time={t} awake person={{talk: t < sell - 0.4 ? yell(t) : 0, swell: {eyes: 1.35}, leftHand: [-0.45, 1.5, 0.2], rightHand: [0.45, 1.5, 0.2]}} /></Loner>,
      };
    }
    if (t < kitchen) {
      return {
        camera: mixVec([0, 1.65, 3.1], [0, 1.6, 2.6], ease(t, sell, kitchen)), target: [0, 1.5, 0],
        view: <Loner time={t}><Confetti position={[0, 0.8, -0.8]} time={t} count={60} /><Person mood="stolz" brows={0.03} swell={{eyes: 1.25}} talk={yell(t) * 0.9} leftHand={[-0.5, 1.45, 0.3]} rightHand={[0.5, 1.45, 0.3]} time={t} {...chefCold} /></Loner>,
      };
    }
    return {
      camera: mixVec([0, 2.4, 7.4], [0, 2.3, 6.6], ease(t, kitchen, kitchen + 1.5)), target: [0, 1.25, 0], sign: t > at("Küche") + 0.45 ? "TADAAA!" : undefined,
      view: (
        <Loner time={t}>
          <group position={[-0.55, 0, -1.3]} scale={0.8}><Counter position={[0, 0, 0]} /></group>
          <Fridge position={[1.05, 0, -1.3]} />
          <Person position={[-1.0, 0, 0]} mood="stolz" talk={t < at("Küche") + 0.5 ? yell(t) * 0.8 : 0} leftHand={DOWN_LEFT} rightHand={[0.5, 1.4, -0.1]} time={t} {...chefCold} />
          <Tub position={[0.6, 0, 0.6]}><group position={[0, 0.62, 0.05]} scale={1.9}><Duck position={[0, Math.sin(t * 5) * 0.02, 0]} rotation={-0.5} /></group></Tub>
        </Loner>
      ),
    };
  },

  polizist: (t, at) => {
    const stare = at("Polizist") + 0.75;
    const offer = at("Dann") - 0.05;
    const blink = at("Beamtenrabatt") + 1.0;
    const cop = {cap: "#2A4E8A"};
    if (t < stare) {
      return {
        camera: mixVec([-0.2, 1.7, 3.4], [-0.2, 1.62, 2.5], ease(t, 0, stare)), target: [-0.2, 1.5, 0], shake: 0.1, lines: true,
        view: <Loner time={t}><Bed time={t} awake person={{...cop, mood: "wut", talk: yell(t), rightHand: [0.4, 1.35, 0.4]}} /><Star position={[0.18, 1.55, 0.52]} /></Loner>,
      };
    }
    if (t < offer) {
      return {
        camera: [0, 1.9, 5.9], target: [0, 1.3, 0],
        view: (
          <Loner time={t}>
            <Bed position={[0.35, 0, -0.4]} time={t} awake person={{...cop, mood: "wut", steam: false, time: 0.3}} />
            <Person position={[-1.0, 0, 0.3]} mood="panik" {...calm(0.4)} look={[1, 0]} {...chefCold} />
            <InspectorDuck position={[0.9, 0, 0.9]} size={1.5} rotation={-1.2} />
          </Loner>
        ),
      };
    }
    if (t < blink) {
      return {
        camera: mixVec([0, 1.65, 3.0], [0, 1.6, 2.3], ease(t, offer, blink)), target: [0, 1.5, 0], sign: t > at("zehn") ? "-10 %" : undefined,
        view: <Loner time={t}><Person mood="stolz" brows={0.03} talk={t < blink - 0.2 ? yell(t) * 0.8 : 0} leftHand={[-0.42, 1.35, 0.35]} rightHand={[0.42, 1.35, 0.35]} swell={{eyes: 1.2}} time={t} {...chefCold} /></Loner>,
      };
    }
    const shut = t > blink + 0.45 && t < blink + 0.62;
    return {
      camera: [-0.25, 1.6, 2.1], target: [-0.25, 1.52, 0],
      view: <Loner time={t}><Bed time={0} awake person={{...cop, mood: "trocken", time: shut ? 2.85 : 0.5, leftHand: [-0.3, 0.9, 0.35], rightHand: [0.3, 0.9, 0.35]}} /></Loner>,
    };
  },

  neun: (t, at) => {
    const chef = at("So") - 0.05;
    const all = at("Alles") - 0.05;
    const boom = at("raus") + 0.55;
    const wide = boom + 1.1;
    if (t < chef) {
      return {
        camera: mixVec([0, 2.3, 9.2], [0, 2.2, 8.4], ease(t, 0, chef)), target: [0, 1.9, 0], sign: "10 MIN SPÄTER",
        view: <Street><House position={[0, 0, -2.4]} number="9" color="#F2C9A1" roof="#3E7C6B" /><Van position={[-0.2, 0, 1.5]} bumper={1} /></Street>,
      };
    }
    if (t < boom) {
      return {
        camera: t < all ? mixVec([0, 1.7, 3.6], [0, 1.65, 3.0], ease(t, chef, all)) : [0, 2.2, 8.0], target: [0, t < all ? 1.5 : 1.7, 0], shake: t < all ? 0 : 0.06, lines: t > all,
        view: (
          <Street>
            <House position={[0, 0, -2.6]} number="9" color="#F2C9A1" roof="#3E7C6B" />
            {t > all ? <><Tank position={[-1.05, 0, 1.5]} rotation={0.9} time={t} /><Missile position={[1.15, 1.0, 1.2]} rotation={2.1} time={t} /><WreckingBall anchor={[1.1, 5, -0.4]} angle={0.5 + Math.sin(t * 5) * 0.1} length={2.2} /></> : null}
            <Person position={[0, 0, t < all ? 0 : 0.6]} mood="stolz" talk={yell(t) * (t < all ? 0.7 : 1)} leftHand={t < all ? DOWN_LEFT : [-0.44, 1.65, 0.1]} rightHand={t < all ? DOWN_RIGHT : [0.44, 1.65, 0.1]} time={t} {...crew.chef} />
          </Street>
        ),
      };
    }
    const q = t - boom;
    if (t < wide) {
      const fall = ease(q, 0.1, 0.6);
      return {
        camera: [0, 2.5, 8.8], target: [0, 1.9, 0], shake: 0.26 * Math.exp(-q * 1.6), lines: true, sign: "KAWUMM!", flash: Math.max(0, 1 - q * 6),
        view: (
          <Street houses={false}>
            <House position={[0, 0, -2.6]} number="9" color="#F2C9A1" roof="#3E7C6B" fall={fall} />
            <House position={[-3.9, 0, -2.6]} color="#A9C7B5" fall={ease(q, 0.35, 0.8)} /><House position={[3.9, 0, -2.6]} color="#E8A598" fall={ease(q, 0.5, 0.95)} />
            {[-1.6, 0, 1.6].map((x, i) => <Explosion key={x} position={[x, 1.3, -1]} t={(q - i * 0.15) * 0.8} size={2.2} />)}
            <Debris position={[0, 1, -0.5]} t={q} count={90} />
          </Street>
        ),
      };
    }
    const r = t - wide;
    return {
      camera: [0, 3.0, 9.2], target: [0, 2.1, 0], shake: 0.14, lines: true, sign: "RUMMS!",
      view: (
        <>
          <Street houses={false} /><Ruins count={90} width={9} depth={5} z={-1} />
          <group rotation={[0, 0, 0]}><TownHall position={[0.6, 0, -1.6]} rotation={[0, 0, -ease(r, 0.1, 0.8) * 1.3]} /></group>
          <Explosion position={[0.4, 1.4, -0.8]} t={r * 0.7} size={3} /><Debris position={[0, 1.4, 0]} t={r + 0.1} count={90} />
          <Dust position={[0, 0, 0.5]} time={t} width={6} />
        </>
      ),
    };
  },

  dose: (t, at) => {
    const offer = at("Steckdose") + 0.8;
    const plug = at("Das") - 0.05;
    const map = at("so") + 0.75;
    const dark = map + 1.7;
    const Crater = ({children}: {children: React.ReactNode}) => (
      <><Skyline height={0.01} /><Box size={[40, 0.3, 40]} position={[0, -0.15, -8]} color="#8D7B66" /><Ruins count={80} width={9} depth={6} z={-1.5} /><Smoke position={[-1, 0, -2]} time={t} width={4} strength={0.6} count={20} />{children}</>
    );
    if (t < offer) {
      return {
        camera: mixVec([0, 1.8, 5.4], [0, 1.65, 3.2], ease(t, 0, offer)), target: [0, 1.4, 0],
        view: <Crater><Person mood="trocken" brows={0.05} burnt talk={t < offer - 0.3 ? yell(t) * 0.4 : 0} leftHand={DOWN_LEFT} rightHand={[0.3, 0.9, 0.35]} time={t} {...customer} /><Phone position={[0.3, 0.95, 0.44]} /></Crater>,
      };
    }
    if (t < map) {
      const put = ease(t, offer + 0.35, plug - 0.1);
      const spark = t > plug - 0.1;
      return {
        camera: t < plug ? mixVec([0, 1.7, 5.0], [0.05, 1.6, 4.5], ease(t, offer, plug)) : mixVec([0.2, 1.65, 3.4], [0.2, 1.6, 2.8], ease(t, plug, map)), target: [0.15, t < plug ? 1.2 : 1.4, 0], shake: spark ? 0.04 : 0, sign: spark && t < plug + 0.5 ? "BZZZT!" : undefined,
        view: (
          <Crater>
            <Person position={[-0.75, 0, -0.2]} mood="trocken" burnt {...calm(t)} look={[1, -0.3]} {...customer} />
            <Person position={[0.3, 0, 0.2]} mood={spark ? "panik" : "stolz"} talk={spark && t < map - 0.3 ? yell(t) * 0.7 : 0} leftHand={spark ? [-0.45, 1.25, 0.25] : [-0.2, mix(1.3, 0.75, put), 0.48]} rightHand={spark ? [0.45, 1.25, 0.25] : [0.2, mix(1.3, 0.75, put), 0.48]} swell={{eyes: 1.2}} time={t} {...crew.oleg} />
            <Socket position={[0.3, mix(1.3, 0.28, put), 0.95]} size={1.15} />
            {spark ? Array.from({length: 14}, (_, i) => { const p = (t * 3 + i / 14) % 1; return <mesh key={i} position={[0.3 + Math.cos(i * 2.4) * p * 0.6, 0.3 + Math.abs(Math.sin(i * 1.7)) * p * 0.9, 1.05]}><sphereGeometry args={[0.045 * (1 - p) + 0.01, 8, 6]} /><meshBasicMaterial color={i % 2 ? "#FFF27A" : "#7FE3FF"} /></mesh>; }) : null}
          </Crater>
        ),
      };
    }
    if (t < dark) {
      return {
        sky: "linear-gradient(#050816, #101B3C)", camera: mixVec([0, 0.3, 9.4], [0, 0.3, 8.4], ease(t, map, dark)), target: [0, 0.1, 0],
        view: <NightMap off={clamp((t - map - 0.4) / 0.95) * 1.1} time={t} />,
      };
    }
    const q = t - dark;
    return {
      sky: "#000000", camera: [0, 0, 5], target: [0, 0, 0], sign: q > 1.1 ? "TJA." : undefined,
      view: (
        <>
          <DarkEyes position={[-0.5, 0.25, 0]} closed={q < 0.15 || (q > 0.7 && q < 0.8)} look={[1, 0]} />
          <DarkEyes position={[0.5, 0.05, 0]} closed={q < 0.35 || (q > 1.0 && q < 1.1)} look={[-1, 0]} />
          <DarkEyes position={[-0.1, -0.55, 0]} size={0.55} closed={q < 0.6} look={[0, 0.3]} />
          <mesh position={[0.72, -0.32, 0.3]}><sphereGeometry args={[0.035 + Math.sin(q * 6) * 0.008, 12, 10]} /><meshBasicMaterial color="#FF6A1A" /></mesh>
        </>
      ),
    };
  },
};

const Star = ({position}: {position: Vec3}) => (
  <group position={position}>
    {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2 + Math.PI / 2; return <Limb key={i} from={[0, 0, 0]} to={[Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0]} radius={0.035} color="#FFD21F" />; })}
  </group>
);
