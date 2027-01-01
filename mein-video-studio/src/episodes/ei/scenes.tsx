import type {ReactNode} from "react";
import {boleg, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Ground, Road, Ruins, Skyline, Tank, TownHall} from "../../three/City";
import {ArmyHelmet, Chainsaw, Counter, Dino, Egg, FireTruck, Fridge, Gust, Kitchen, Pot, Shell, WreckingBall} from "../../three/Dino";
import {Garden, Smoke} from "../../three/Garden";
import {Car} from "../../three/Mower";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Person, type PersonProps} from "../../three/Person";
import {Hammer} from "../../three/Props";
import {Duck} from "../../three/Room";
import {Debris, Explosion} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const FACING = -Math.PI / 2;
const TOP = 0.89;
const fist = (t: number, side: number): Vec3 => [side * 0.44, 1.45 + Math.sin(t * 24) * 0.13 * side, 0.2];

/** Küche mit Theke vorn, Oleg dahinter. */
const Cooking = ({t, person, children}: {t: number; person: Pick<PersonProps, "mood" | "leftHand" | "rightHand" | "talk" | "look">; children?: ReactNode}) => (
  <>
    <Kitchen />
    <Person position={[0, 0, 0]} time={t} {...oleg} {...person} />
    <Counter position={[0, 0, 0.75]} />
    {children}
  </>
);

/** Trümmerfeld mit Theke, auf der das Ei überlebt hat. */
const Remains = ({time, children}: {time: number; children?: ReactNode}) => (
  <>
    <Ground />
    <Ruins count={54} width={8} depth={5} z={-1.6} />
    <Smoke position={[-1.2, 0.1, -1.8]} time={time} width={1.5} strength={0.35} />
    {children}
  </>
);

const Spoon = ({hand, bent}: {hand: Vec3; bent: number}) => (
  <group position={hand} rotation={[0, 0, 0.5]}>
    <Limb from={[0, -0.06, 0]} to={[0, 0.2, 0]} radius={0.016} color="#C9CED4" />
    <Limb from={[0, 0.2, 0]} to={[-0.2 * bent, 0.2 + 0.18 * (1 - bent * 0.8), 0]} radius={0.016} color="#C9CED4" />
    <Ball position={[-0.25 * bent, 0.24 + 0.2 * (1 - bent * 1.4), 0]} radius={0.075} scale={[0.8, 1.1, 0.35]} color="#C9CED4" roughness={0.2} />
  </group>
);

const Soldier = ({position, time, mood = "panik", talk = 0, look}: {position: Vec3; time: number; mood?: PersonProps["mood"]; talk?: number; look?: [number, number]}) => (
  <group position={position}>
    <Person mood={mood} talk={talk} steam={false} look={look} leftHand={[-0.25, 1.05, 0.4]} rightHand={[0.25, 1.05, 0.4]} shirt="#5F7A4A" pants="#4C6139" hair="#3B2A1C" time={time} />
    <ArmyHelmet position={[0, 1.58, 0.02]} />
  </group>
);

export const SCENES: Record<string, SceneFunction> = {
  topf: (t, at) => {
    const doubt = at("Denkst") - 0.05;
    const salt = at("Salz") - 0.15;
    if (t > doubt) {
      return {
        camera: mixVec([0, 1.5, 1.9], [0, 1.47, 1.3], ease(t, doubt, doubt + 0.5)),
        target: [0, 1.42, 0],
        view: <><Kitchen /><Person mood="trocken" leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} /></>,
      };
    }
    const shake = t > salt ? Math.sin(t * 30) * 0.05 : 0;
    const hand: Vec3 = t > salt ? [0.28, 1.5 + shake, 0.5] : [0.35, 1.3, 0.3];
    return {
      camera: mixVec([0, 1.7, 4.6], [0, 1.6, 3.6], ease(t, 0, doubt)),
      target: [0, 1.15, 0.3],
      lines: t > at("fertig"),
      view: (
        <Cooking t={t} person={{mood: "stolz", look: [0, -0.5], leftHand: [-0.42, 1.0, 0.45], rightHand: hand}}>
          <Pot position={[0, TOP, 0.75]} time={t} />
          <Egg position={[0, TOP + 0.13 + Math.sin(t * 9) * 0.01, 0.75]} size={0.55} />
          <Smoke position={[0, TOP + 0.35, 0.7]} time={t} width={0.3} strength={0.25} count={7} />
          {t > salt ? (
            <>
              <Limb from={[hand[0] - 0.02, hand[1] + 0.16, hand[2]]} to={[hand[0] - 0.1, hand[1] - 0.02, hand[2] + 0.03]} radius={0.05} color="#FFFFFF" />
              {Array.from({length: 12}, (_, i) => <Ball key={i} position={[0.1 + Math.sin(i * 2.4) * 0.07, 1.42 - ((t * 1.6 + i * 0.09) % 0.4), 0.6 + Math.cos(i * 2) * 0.05]} radius={0.01} color="#FFFFFF" />)}
            </>
          ) : null}
        </Cooking>
      ),
    };
  },

  loeffel: (t, at) => {
    const nothing = at("Nichts") - 0.05;
    const bentView = at("Der") - 0.05;
    const knock = t < nothing ? Math.abs(Math.sin(t * 11)) : 0;
    const hand: Vec3 = t > bentView ? [0.24, 1.38, 0.5] : t < nothing ? [0.32, 1.12 + knock * 0.3, 0.55] : [0.42, 1.15, 0.4];
    return {
      camera: t > bentView ? mixVec([0.05, 1.5, 3.0], [0.08, 1.45, 2.4], ease(t, bentView, at("krumm"))) : t > nothing ? [0, 1.45, 2.9] : [0, 1.5, 3.4],
      target: t > bentView ? [0.06, 1.38, 0.1] : t > nothing ? [0, 1.12, 0.75] : [0, 1.2, 0.3],
      shake: t < nothing ? 0.02 : 0,
      lines: t > at("scheiß"),
      view: (
        <Cooking t={t} person={{mood: t > bentView ? "wut" : t > nothing ? "trocken" : "stolz", look: t > bentView ? [0.6, -0.2] : [0, -0.8], leftHand: [-0.42, 1.0, 0.45], rightHand: hand, ...(t > bentView ? {talk: yell(t)} : {})}}>
          <Egg position={[0, TOP, 0.85]} size={0.72} />
          <Spoon hand={[hand[0] - 0.02, hand[1] + 0.05, hand[2] + 0.06]} bent={t > nothing ? 1 : 0} />
        </Cooking>
      ),
    };
  },

  hammer: (t, at) => {
    const breaks = at("zerbricht") - 0.05;
    const saw = at("Dann") - 0.05;
    const cries = at("Die", 1) - 0.05;
    if (t > cries) {
      return {
        camera: mixVec([0.15, 1.45, 3.9], [0.2, 1.4, 3.1], ease(t, cries, at("weint"))),
        target: [0.18, 1.25, 0.6],
        view: (
          <Cooking t={t} person={{mood: "trocken", look: [0.5, -0.8], leftHand: DOWN_LEFT, rightHand: DOWN_RIGHT}}>
            <Egg position={[-0.45, TOP, 0.8]} size={0.72} />
            <Chainsaw position={[0.25, 1.06, 0.95]} time={t} sad />
          </Cooking>
        ),
      };
    }
    if (t > saw) {
      const cut = Math.sin(t * 40) * 0.015;
      return {
        camera: mixVec([0, 1.45, 3.4], [0, 1.4, 2.9], ease(t, saw, cries)),
        target: [0, 1.2, 0.4],
        shake: 0.05,
        lines: true,
        view: (
          <Cooking t={t} person={{mood: "wut", talk: yell(t), look: [0, -0.6], leftHand: [0.22, 1.28, 0.62], rightHand: [0.48, 1.12, 0.6]}}>
            <Egg position={[-0.3, TOP, 0.85]} size={0.8} wobble={cut * 3} />
            <Chainsaw position={[0.3, 1.12 + cut, 0.85]} time={t} />
            {Array.from({length: 16}, (_, i) => {
              const p = (t * 2.5 + i * 0.13) % 1;
              return <Ball key={i} position={[-0.1 - p * Math.cos(i) * 0.7, 1.15 + p * Math.sin(i * 1.7) * 0.7, 0.95]} radius={0.025 * (1 - p)} color={i % 2 ? "#FFD23C" : "#FF8A1E"} />;
            })}
          </Cooking>
        ),
      };
    }
    const blow = t < breaks ? Math.abs(Math.sin(t * 8)) : 0;
    const hand: Vec3 = [0.36, 1.2 + blow * 0.45, 0.5];
    return {
      camera: [0, 1.55, 3.5],
      target: [0, 1.25, 0.3],
      shake: blow < 0.2 && t < breaks ? 0.05 : 0,
      lines: t > breaks,
      view: (
        <Cooking t={t} person={{mood: t > breaks ? "panik" : "wut", ...(t > breaks ? {} : {talk: yell(t)}), look: [0.3, -0.5], leftHand: [-0.42, 1.0, 0.45], rightHand: hand}}>
          <Egg position={[0, TOP, 0.85]} size={0.72} />
          {t > breaks ? (
            <>
              <Limb from={[hand[0], hand[1] - 0.08, hand[2] + 0.06]} to={[hand[0] - 0.04, hand[1] + 0.22, hand[2] + 0.06]} radius={0.028} color="#B97A3F" />
              <Debris position={[0.05, 1.5, 0.7]} t={t - breaks} count={14} />
            </>
          ) : <Hammer position={[hand[0] - 0.03, hand[1] + 0.05, hand[2] + 0.06]} rotation={[0, 0, 0.3 + (1 - blow) * 0.9]} size={1.3} />}
        </Cooking>
      ),
    };
  },

  birne: (t, at) => {
    const fetch = at("Du") - 0.05;
    if (t < fetch) {
      return {
        camera: mixVec([0, 1.5, 2.3], [0, 1.47, 1.5], ease(t, 0, fetch)),
        target: [0, 1.42, 0],
        shake: 0.03,
        lines: true,
        view: <><Kitchen /><Person mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} /></>,
      };
    }
    const swing = mix(1.25, 0.05, ease(t, at("Abrissbirne") - 0.1, at("Abrissbirne") + 0.55));
    return {
      camera: [0, 1.7, 6.6],
      target: [0, 1.6, 0],
      shake: 0.02,
      lines: true,
      view: (
        <>
          <Garden />
          <WreckingBall anchor={[0.35, 4.4, 0.6]} angle={swing} />
          <Person position={[-0.75, 0, 1.2]} mood="wut" talk={yell(t)} look={[0.6, 0.5]} leftHand={fist(t, -1)} rightHand={[0.4, 1.7, 0.15]} time={t} {...oleg} />
        </>
      ),
    };
  },

  kratzer: (t, at) => {
    const egg = at("Das", 2) - 0.05;
    if (t < egg) {
      return {
        camera: [0, 1.7, 5.4],
        target: [0, 1.2, -0.4],
        shake: 0.1 * (1 - ease(t, 0, 0.8)),
        lines: true,
        view: (
          <>
            <Ground />
            <Ruins count={40} width={4} depth={3} />
            <WreckingBall anchor={[0.35, 4.4, 0]} angle={-Math.sin(t * 2.2) * 0.5} />
            <Explosion position={[0, 1.2, 0.4]} t={t + 0.05} size={2.2} />
            <Debris position={[0, 1, 0.5]} t={t + 0.05} count={34} />
            <Smoke position={[0, 0, -0.5]} time={t} width={2.4} strength={0.5} />
          </>
        ),
      };
    }
    const close = at("nicht") - 0.05;
    return {
      camera: t > close ? mixVec([-0.05, 1.3, 3.4], [-0.05, 1.25, 2.9], ease(t, close, close + 0.5)) : [0, 1.35, 3.9],
      target: t > close ? [-0.05, 1.12, 0.6] : [0, 1.15, 0.4],
      shake: 0.02,
      lines: true,
      view: (
        <Remains time={t}>
          <Counter position={[0, 0, 0.75]} />
          <Egg position={[-0.3, TOP, 0.85]} size={0.9} />
          <Ball position={[-0.24, TOP + 0.3, 1.03]} radius={0.018} scale={[1, 1, 0.3]} color="#FFFFFF" roughness={0} />
          <Person position={[0.25, 0, 0.05]} mood="wut" burnt talk={yell(t)} look={[-0.7, -0.6]} leftHand={[-0.2, 1.2, 0.5]} rightHand={fist(t, 1)} time={t} {...oleg} />
        </Remains>
      ),
    };
  },

  boleg: (t, at) => {
    const asks = at("Hart") - 0.05;
    return {
      camera: t > asks ? mixVec([0, 1.55, 2.5], [0, 1.52, 1.9], ease(t, asks, asks + 0.6)) : mixVec([0, 1.6, 4.6], [0, 1.55, 3.6], ease(t, 0, asks)),
      target: [0, 1.38, 0],
      view: (
        <>
          <Ground />
          <Skyline height={0.6} />
          <Person position={[0, mix(-0.7, 0.05, ease(t, 0, 0.45)), 0]} mood="trocken" talk={t > asks ? 0.2 + yell(t) * 0.5 : 0} leftHand={[-0.3, 1.12, 0.34]} rightHand={[0.3, 1.12, 0.34]} time={t} {...boleg} />
          {Array.from({length: 13}, (_, i) => <Box key={i} size={[0.22, 1.1, 0.05]} position={[(i - 6) * 0.25, 0.55, 0.3]} color={i % 2 ? "#F4E7CF" : "#EAD9BA"} />)}
          <Box size={[3.4, 0.1, 0.04]} position={[0, 0.85, 0.26]} color="#D9C39C" />
        </>
      ),
    };
  },

  knack: (t, at) => {
    const happy = at("Endlich") - 0.05;
    const crack = ease(t, at("knack") - 0.05, at("allein"));
    return {
      camera: t > happy ? mixVec([0, 1.5, 3.3], [0, 1.45, 2.6], ease(t, happy, happy + 0.8)) : mixVec([-0.25, 1.35, 2.9], [-0.3, 1.25, 2.2], ease(t, 0, happy)),
      target: t > happy ? [0, 1.25, 0.3] : [-0.33, 1.18, 0.85],
      lines: t > happy,
      view: (
        <Remains time={t}>
          <Counter position={[0, 0, 0.75]} />
          <Egg position={[-0.35, TOP, 0.85]} size={0.95} crack={crack} wobble={crack > 0 ? Math.sin(t * 32) * 0.06 : 0} />
          <Person position={[0.2, 0, 0]} mood={t > happy ? "stolz" : "panik"} burnt look={[-0.8, -0.7]} leftHand={t > happy ? [-0.3, 1.55, 0.35] : DOWN_LEFT} rightHand={t > happy ? [0.38, 1.55, 0.3] : DOWN_RIGHT} time={t} {...oleg} />
          {t > happy ? <><Limb from={[-0.1, 1.5, 0.38]} to={[-0.1, 1.85, 0.38]} radius={0.016} color="#C9CED4" /><Box size={[0.09, 0.14, 0.02]} position={[-0.1, 1.9, 0.38]} color="#C9CED4" /><Limb from={[0.58, 1.5, 0.33]} to={[0.58, 1.95, 0.33]} radius={0.018} color="#C9CED4" /></> : null}
        </Remains>
      ),
    };
  },

  dino: (t, at) => {
    const shows = at("Da") - 0.05;
    const up = ease(t, shows, shows + 0.3);
    return {
      camera: t > shows ? mixVec([-0.1, 1.5, 4.1], [-0.12, 1.45, 3.4], ease(t, shows, at("Dinosaurier"))) : mixVec([0, 1.45, 4.0], [-0.1, 1.4, 3.4], ease(t, 0, shows)),
      target: t > shows ? [-0.08, 1.35, 0.5] : [-0.05, 1.25, 0.4],
      shake: t > shows ? 0.02 : 0,
      lines: t > shows,
      view: (
        <Remains time={t}>
          <Counter position={[0, 0, 0.75]} />
          <Person position={[0.32, 0, -0.1]} mood="panik" burnt look={[-0.9, -0.5]} leftHand={t > shows ? [-0.38, 1.6, 0.15] : DOWN_LEFT} rightHand={t > shows ? [0.38, 1.6, 0.15] : DOWN_RIGHT} time={t} {...oleg} />
          {t > shows ? (
            <>
              <Dino position={[-0.38, mix(TOP - 0.35, TOP - 0.02, up), 0.85]} size={0.46} time={t} hat />
              <Shell position={[-0.38, TOP, 0.85]} size={1.2} />
            </>
          ) : <Egg position={[-0.38, TOP, 0.85]} size={0.95} crack={1} wobble={Math.sin(t * 34) * 0.1} />}
        </Remains>
      ),
    };
  },

  mama: (t, at) => {
    const says = at("Er", 3) - 0.05;
    const spin = Math.sin(t * 5) * 0.25;
    return {
      camera: t > says ? mixVec([0, 1.45, 2.6], [0, 1.43, 2.1], ease(t, says, at("Mama"))) : mixVec([0, 1.35, 3.1], [0, 1.35, 2.4], ease(t, 0, says)),
      target: [0, 1.33, 0.5],
      view: (
        <Remains time={t}>
          <Counter position={[0, 0, 0.55]} />
          <Dino position={[0, TOP, 0.6]} size={0.48} rotation={t > says ? 0 : spin} time={t} open={t > at("Mama") - 0.05 ? 0.3 + yell(t) * 0.5 : 0} hat />
          {t > says ? null : [-1, 1].map((side) => <group key={side} position={[side * 0.42, 1.55 + ((t * 0.5 + side * 0.2) % 0.5), 0.5]} scale={0.8}><Ball position={[-0.045, 0, 0]} radius={0.06} color="#F0476B" /><Ball position={[0.045, 0, 0]} radius={0.06} color="#F0476B" /><mesh position={[0, -0.07, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.095, 0.13, 20]} /><meshStandardMaterial color="#F0476B" /></mesh></group>)}
        </Remains>
      ),
    };
  },

  frisst: (t, at) => {
    const carAt = at("Dann", 2) - 0.05;
    const tower = at("Und") - 0.05;
    if (t > tower) {
      const grow = ease(t, tower, at("Hochhaus"));
      return {
        camera: mixVec([0, 1.0, 6.0], [0, 1.1, 9.0], grow),
        target: mixVec([0, 1.3, 0], [0, 2.3, 0], grow),
        shake: 0.03,
        lines: true,
        view: (
          <>
            <Ground />
            <Skyline height={0.75} />
            <Dino position={[0.3, 0, -0.9]} size={mix(1, 2.35, grow)} time={t} open={yell(t) * 0.8} />
            <Person position={[-0.62, 0, 1.5]} mood="panik" look={[0.6, 1]} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} />
          </>
        ),
      };
    }
    const car = t > carAt;
    const start = car ? carAt : 0;
    const gulp = ease(t, start + 0.25, (car ? at("Auto") : at("Kühlschrank")) + 0.35);
    const size = car ? 1.25 : 0.85;
    const mouth: Vec3 = [-0.25, size * 1.08, size * 0.5];
    const chew = gulp > 0.98 ? 0.15 + Math.abs(Math.sin(t * 18)) * 0.3 : 1;
    const spot = mixVec(car ? [0.9, 0.05, 1] : [0.9, 0, 0.6], mouth, gulp);
    return {
      camera: [0.1, 1.3, 5.4],
      target: [0.1, 1.05, 0.2],
      shake: 0.02,
      lines: true,
      view: (
        <>
          <Ground />
          <Skyline height={0.8} />
          <Dino position={[-0.25, 0, 0]} size={size} rotation={0.25 * (1 - gulp)} time={t} open={chew} />
          {gulp < 0.98 ? (car ? <group scale={1}><Car position={spot} rotation={[gulp * 2, gulp * 2, gulp * 3]} color="#3E7CC2" /></group> : <Fridge position={spot} rotation={[gulp, 0, gulp * 2]} size={mix(0.9, 0.3, gulp)} />) : null}
        </>
      ),
    };
  },

  stadt: (t, at) => {
    const fart = at("pupst") - 0.05;
    const turned = at("Er", 2) - 0.05;
    if (t < turned) {
      return {
        camera: [0, 1.0, 7.8],
        target: [0, 2.1, 0],
        shake: 0.03 + 0.05 * Math.abs(Math.sin(t * 7)),
        lines: true,
        view: (
          <>
            <Ground />
            <Skyline height={0.8} />
            <Road z={0.8} offset={t} />
            <Dino position={[mix(-0.9, 0.4, t / turned), 0, -0.5]} size={2.15} time={t} walking open={0.4} />
            <Car position={[-0.7, 0, 1.3]} color="#F2C230" />
            <Car position={[0.8, 0, 1.5]} rotation={[0, 2.6, 0]} color="#D1495B" />
            <Debris position={[0, 0.3, 0.9]} t={(t % 0.9) + 0.05} count={16} />
          </>
        ),
      };
    }
    const fly = ease(t, at("Rathaus") - 0.1, at("weg") + 0.5);
    return {
      camera: [0, 1.5, 8.8],
      target: [0.1, 1.75, 0],
      shake: t > fart ? 0.06 : 0,
      lines: t > fart,
      view: (
        <>
          <Ground />
          <Skyline height={0.6} />
          <Dino position={[-0.75, 0, 0]} size={1.75} rotation={-1.15} time={t} happy={t > fart} open={t > fart ? 0.35 : 0} />
          <Gust from={[0.15, 0.95, 0.1]} t={t - fart} />
          <group position={[1.05 + fly * 3.2, fly * 3.5, -0.3]} rotation={[fly * 2, fly * 2, -fly * 5]} scale={0.62}><TownHall position={[0, 0, 0]} /></group>
        </>
      ),
    };
  },

  armee: (t, at) => {
    const points = at("Und") - 0.05;
    const you = at("dich") - 0.15;
    if (t > you) {
      return {
        camera: mixVec([0, 1.5, 2.3], [0, 1.47, 1.6], ease(t, you, you + 0.5)),
        target: [0, 1.42, 0],
        sign: "ICH?!",
        view: <><Ground /><Skyline height={0.6} /><Person mood="panik" leftHand={[-0.08, 1.02, 0.42]} rightHand={DOWN_RIGHT} time={t} {...oleg} /></>,
      };
    }
    if (t > points) {
      return {
        camera: mixVec([0, 2.6, 7.2], [0, 2.9, 5.6], ease(t, points, you)),
        target: [0, 2.35, 0],
        view: <><Ground /><Skyline height={0.7} /><Dino position={[0.1, 0, -0.5]} size={2.2} time={t} point={[-0.28, 0.9, 0.75]} /></>,
      };
    }
    return {
      camera: mixVec([0, 1.5, 4.4], [0, 1.5, 3.2], ease(t, 0, points)),
      target: [0, 1.3, 0.2],
      shake: 0.02,
      lines: t > at("Wem"),
      view: (
        <>
          <Ground />
          <Skyline height={0.7} />
          <Tank position={[-0.9, 0, -1.5]} rotation={-0.9} />
          <Soldier position={[-0.62, 0, -0.5]} time={t + 1} look={[0.4, 1]} />
          <Soldier position={[0.62, 0, -0.5]} time={t + 2} look={[-0.4, 1]} />
          <Soldier position={[0, 0, 0.3]} time={t} mood="wut" talk={yell(t)} />
        </>
      ),
    };
  },

  baeuerchen: (t, at) => {
    const burp = at("Bäuerchen") - 0.05;
    const ladder = at("Mit") - 0.05;
    const pat = Math.abs(Math.sin(t * 9));
    return {
      camera: t > ladder ? mixVec([0, 2.0, 7.4], [0.1, 1.9, 9.2], ease(t, ladder, ladder + 0.9)) : t > burp ? [0.05, 2.7, 6.9] : mixVec([0, 2.3, 8.2], [0.05, 2.6, 7.1], ease(t, 0, burp)),
      target: t > ladder ? [0.1, 1.95, 0] : [0.05, 2.6, 0],
      shake: t > burp ? 0.02 : 0,
      view: (
        <>
          <Ground />
          <Skyline height={0.7} />
          <Dino position={[-0.55, 0, -0.5]} size={2.05} rotation={-0.35} time={t} happy open={t > burp ? 0.25 + Math.abs(Math.sin(t * 5)) * 0.75 : 0} />
          <FireTruck position={[1.55, 0, 0.3]} rotation={Math.PI} lift={1.37} length={2.1} />
          <Person position={[0.72, 2.0, 0.4]} rotation={-0.3} mood={t > burp ? "trocken" : "panik"} look={[-0.9, 0.3]} leftHand={[-0.5, 1.15 + pat * 0.2, 0.05]} rightHand={[0.34, 0.8, 0.2]} time={t} {...oleg} />
          {t > burp ? <Gust from={[-0.9, 2.35, 0.9]} t={(t - burp) * 0.7} color="#B9E07A" /> : null}
        </>
      ),
    };
  },

  ende: (t, at) => {
    const shows = at("Der") - 0.05;
    const duck = at("Das") - 0.05;
    const wobble = at("Und", 2) - 0.05;
    if (t > duck) {
      const wild = t > wobble ? Math.sin(t * 36) * 0.16 : 0;
      return {
        camera: mixVec([0, 1.5, 3.3], [0, 1.42, 2.5], ease(t, wobble, wobble + 1)),
        target: [0, 1.25, 0.3],
        shake: t > wobble ? 0.02 : 0,
        lines: t > wobble,
        sign: t > wobble + 0.7 ? "KNACK!" : undefined,
        view: (
          <>
            <Ground />
            <Skyline height={0.6} />
            <Counter position={[0, 0, 0.3]} />
            <Egg position={[0.26, TOP, 0.5]} size={0.85} wobble={wild} crack={ease(t, wobble + 0.5, wobble + 1.1)} />
            <group position={[-0.28, TOP + 0.03, 0.5]} scale={1.05}><Duck position={[0, 0, 0]} rotation={t > wobble ? FACING + 1.1 : FACING} /></group>
            <Person position={[0, 0, -0.3]} mood="panik" burnt look={[0.3, -0.9]} leftHand={[-0.36, 1.55, 0.2]} rightHand={[0.36, 1.55, 0.2]} time={t} {...oleg} />
          </>
        ),
      };
    }
    return {
      camera: t > shows ? mixVec([0, 1.5, 3.1], [0, 1.45, 2.4], ease(t, shows, duck)) : mixVec([0, 1.5, 3.6], [0, 1.5, 3.1], ease(t, 0, shows)),
      target: [0, 1.28, 0],
      view: (
        <>
          <Ground />
          <Skyline height={0.6} />
          <Person mood="trocken" leftHand={DOWN_LEFT} rightHand={mixVec(DOWN_RIGHT, [0.12, 0.92, 0.55], ease(t, shows, shows + 0.3))} time={t} {...boleg} />
          {t > shows + 0.1 ? <Egg position={[0.1, 0.96, 0.6]} size={0.62} /> : null}
        </>
      ),
    };
  },
};
