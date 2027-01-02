import type {ReactNode} from "react";
import {boleg, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Ground, Road, Skyline} from "../../three/City";
import {ArmyHelmet, Gust} from "../../three/Dino";
import {Smoke} from "../../three/Garden";
import {Cow} from "../../three/Mower";
import {Box, Limb, type Vec3} from "../../three/parts";
import {
  Alien, bounce, CampingChair, Confetti, Cracks, Dial, Googly, Notes, PartyMountain, Plug, PoliceCar, PowerPlant, Radio, Rings, Shards, Speaker, Splits, Sun, TeaCup, Teeth, Trumpet, Tuba, TwerkTower, Ufo, Volcano,
} from "../../three/Party";
import {Person} from "../../three/Person";
import {BackWall, Duck, NeighbourRoom, Shell} from "../../three/Room";
import {Debris, Explosion, MoonBall, Stars} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const FACING = -Math.PI / 2;
const SPACE = "linear-gradient(#05060F, #1A1D42)";
const VOID = "linear-gradient(#020206, #0B0C1C)";
const PARTY = ["linear-gradient(#FF4D9D, #FFD36E)", "linear-gradient(#5B5BFF, #7DF0FF)", "linear-gradient(#21B573, #F6F36B)", "linear-gradient(#B04DFF, #FF9F6E)"];

const party = (t: number) => PARTY[Math.floor((t * 164) / 60) % PARTY.length];
const fist = (t: number, side: number): Vec3 => [side * 0.44, 1.45 + Math.sin(t * 24) * 0.13 * side, 0.2];
/** Discoarme: abwechselnd hoch und runter. */
const disco = (t: number, side: number): Vec3 => [side * 0.45, 1.3 + Math.sin(t * 17.2) * side * 0.42, 0.22];

const Dancer = ({x, z, t, shirt, pants, hair, cap, helmet = false, phase = 0}: {x: number; z: number; t: number; shirt: string; pants: string; hair: string; cap?: string; helmet?: boolean; phase?: number}) => (
  <group position={[x, bounce(t + phase) * 0.16, z]} rotation={[0, Math.sin(t * 8.6 + phase) * 0.5, Math.sin(t * 8.6 + phase) * 0.14]}>
    <Person mood="stolz" leftHand={disco(t + phase, -1)} rightHand={disco(t + phase, 1)} shirt={shirt} pants={pants} hair={hair} cap={cap} running time={t + phase} />
    {helmet ? <ArmyHelmet position={[0, 1.58, 0.02]} /> : null}
  </group>
);

const Home = ({children}: {children?: ReactNode}) => <><Shell /><BackWall />{children}</>;

const Chilled = ({t, sip = 0, talk = 0}: {t: number; sip?: number; talk?: number}) => (
  <>
    <CampingChair position={[0, 0, 0]} />
    <Person position={[0, -0.02, 0]} mood="trocken" sitting talk={talk} look={[-0.7, 0]} leftHand={[-0.34, 0.68, 0.24]} rightHand={mixVec([0.3, 0.92, 0.36], [0.1, 1.16, 0.46], sip)} time={t} {...boleg} />
    <TeaCup position={mixVec([0.3, 1.04, 0.4], [0.05, 1.24, 0.5], sip)} time={t} />
  </>
);

export const SCENES: Record<string, SceneFunction> = {
  radio: (t, at) => {
    const quiet = at("Ganz") - 0.05;
    const doubt = at("Denkst") - 0.05;
    const sway = Math.sin(t * 8.6) * 0.06;
    return {
      camera: t > doubt ? mixVec([0, 1.5, 2.5], [0, 1.47, 1.9], ease(t, doubt, doubt + 0.5)) : t > quiet ? mixVec([0.3, 1.2, 2.6], [0.42, 1.1, 1.9], ease(t, quiet, doubt)) : mixVec([0.1, 1.6, 5.0], [0.05, 1.45, 3.9], ease(t, 0, quiet)),
      target: t > doubt ? [0, 1.42, 0.5] : t > quiet ? [0.38, 1.0, 0.7] : [0.05, 1.15, 0.4],
      view: (
        <Home>
          <Person position={[t > doubt ? 0 : -0.35 + sway, 0, 0.5]} mood={t > doubt ? "trocken" : "stolz"} look={t > doubt ? [0, 0] : [0.7, -0.4]} leftHand={DOWN_LEFT} rightHand={t > quiet && t < doubt ? [0.42, 0.98, 0.3] : DOWN_RIGHT} time={t} {...oleg} />
          {t > doubt ? null : <><Box size={[0.75, 0.75, 0.45]} position={[0.55, 0.37, 0.65]} color="#8A5A33" /><Radio position={[0.55, 0.75, 0.68]} size={0.8} time={t} /><Notes position={[0.6, 1.1, 0.7]} time={t} count={4} /></>}
        </Home>
      ),
    };
  },

  leiser: (t, at) => {
    const shout = at("Leiser") - 0.05;
    const echo = at("Leiser", 2) - 0.05;
    const rage = at("Fick") - 0.05;
    if (t < echo) {
      const knock = Math.abs(Math.sin(t * 15)) * 0.1;
      return {
        camera: t > shout ? mixVec([0, 1.5, 2.1], [0, 1.47, 1.5], ease(t, shout, shout + 0.3)) : mixVec([0, 1.5, 4.0], [0, 1.45, 3.3], ease(t, 0, shout)),
        target: [0, t > shout ? 1.42 : 1.2, 0],
        shake: t > shout ? 0.03 : 0.01,
        lines: t > shout,
        view: (
          <>
            <group position={[0, 0, 0.3]}><NeighbourRoom /></group>
            <Person position={[0, 0, 0]} mood={t > shout ? "wut" : "trocken"} {...(t > shout ? {talk: yell(t)} : {})} cap="#6FA8DC" leftHand={DOWN_LEFT} rightHand={[0.42, 1.45, 0.25 + knock]} time={t} {...boleg} />
          </>
        ),
      };
    }
    const mad = t > rage;
    return {
      camera: mad ? mixVec([0, 1.5, 2.9], [0, 1.47, 1.75], ease(t, rage, at("recht"))) : mixVec([0, 1.5, 2.1], [0, 1.47, 1.7], ease(t, echo, rage)),
      target: [0, 1.42, 0.5 - 0.2],
      shake: mad ? 0.05 : 0,
      lines: mad,
      view: <Home><Person position={[0, 0, 0.3]} mood={mad ? "wut" : "trocken"} {...(mad ? {talk: yell(t)} : {})} leftHand={mad ? fist(t, -1) : DOWN_LEFT} rightHand={mad ? fist(t, 1) : DOWN_RIGHT} time={t} {...oleg} /></Home>,
    };
  },

  zehn: (t, at) => {
    const windows = at("Die") - 0.05;
    const crash = at("platzen") - 0.05;
    const teeth = at("Bolegs") - 0.05;
    if (t < windows) {
      return {camera: [0, 0, 4.6], target: [0, 0, 0], shake: 0.03, lines: true, view: <Dial position={[0, 0.1, 0]} value={mix(2, 10, ease(t, 0.05, at("zehn") + 0.1))} />};
    }
    if (t < teeth) {
      const broken = t > crash;
      return {
        camera: mixVec([0, 1.5, 4.4], [0, 1.5, 3.6], ease(t, windows, teeth)),
        target: [0, 1.4, 0],
        shake: broken ? 0.1 : 0.05,
        lines: true,
        view: (
          <>
            <Box size={[5, 4.5, 0.2]} position={[0, 1.5, -0.2]} color="#E8C9A0" />
            {[[-0.48, 2.05], [0.48, 2.05], [-0.48, 0.85], [0.48, 0.85]].map(([x, y], i) => (
              <group key={i} position={[x, y, 0]}>
                <Box size={[0.8, 1.0, 0.12]} position={[0, 0, -0.06]} color="#FFFFFF" />
                <Box size={[0.66, 0.86, 0.14]} position={[0, 0, -0.06]} color={broken ? "#1B2430" : "#9BDCF7"} />
                {broken ? <Shards position={[0, 0, 0.1]} t={t - crash} count={24} /> : null}
              </group>
            ))}
            {broken ? <Rings position={[0, 1.4, 0]} time={t} reach={2.4} size={1.4} /> : null}
          </>
        ),
      };
    }
    return {
      camera: mixVec([0.08, 1.15, 3.0], [0.1, 1.05, 2.4], ease(t, teeth, at("Glas"))),
      target: [0.08, 0.98, 0],
      shake: 0.02,
      lines: t > at("Gebiss"),
      view: (
        <>
          <Box size={[5, 4, 0.1]} position={[0, 1.5, -0.9]} color="#8FB9AA" />
          <Box size={[1.5, 0.72, 0.8]} position={[0, 0.36, 0]} color="#8A5A33" />
          <group position={[-0.36, 0.72, -0.12]} rotation={[0, 0, Math.sin(t * 17) * 0.1]}>
            <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.17, 0.14, 0.4, 32, 1, true]} /><meshStandardMaterial color="#CBEFFB" transparent opacity={0.45} side={2} /></mesh>
            <mesh position={[0, 0.11, 0]}><cylinderGeometry args={[0.15, 0.13, 0.2, 32]} /><meshStandardMaterial color="#6CC7EC" transparent opacity={0.7} /></mesh>
          </group>
          <Teeth position={[0.14, 0.74, 0.14]} time={t} />
          <Notes position={[0.1, 1.2, -0.3]} time={t} />
        </>
      ),
    };
  },

  tuba: (t, at) => {
    const mad = at("Ach") - 0.05;
    const blast = at("Tuba") - 0.05;
    if (t < mad) {
      const puff = t > blast ? bounce(t) : 0;
      return {
        camera: mixVec([0, 1.5, 4.0], [-0.05, 1.45, 3.0], ease(t, 0, blast)),
        target: [-0.05, 1.25, 0],
        shake: t > blast ? 0.06 : 0,
        lines: t > blast,
        sign: t > blast ? "TUUUT!" : undefined,
        view: (
          <>
            <NeighbourRoom />
            <Person position={[0.05, 0, 0]} mood="trocken" cap="#6FA8DC" leftHand={[-0.2, 0.9, 0.42]} rightHand={[0.28, 0.98, 0.42]} swell={{cheeks: puff * 0.55}} time={t} {...boleg} />
            <Tuba position={[0.03, 0.95, 0.42]} puff={puff} />
            {t > blast ? <Rings position={[-0.55, 1.5, 0.5]} rotation={[-0.5, -0.9, 0]} time={t} size={0.8} reach={1.6} color="#FFD76A" /> : null}
          </>
        ),
      };
    }
    const gone = ease(t, mad + 0.15, mad + 0.75);
    return {
      camera: mixVec([0, 1.55, 2.5], [0, 1.5, 1.75], ease(t, at("du") - 0.1, at("Drecksack") + 0.2)),
      target: [0, 1.48, 0.3],
      shake: 0.03,
      lines: t > at("du"),
      view: (
        <Home>
          <Person position={[0, 0, 0.3]} bald mood={t > at("du") - 0.1 ? "wut" : "trocken"} {...(t > at("du") - 0.1 ? {talk: yell(t)} : {})} look={gone < 1 ? [0.5, 1] : [0, 0]} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} />
          {gone < 1 ? [-1, 0, 1].map((n) => <group key={n} position={[n * 0.06 + gone * (0.5 + n * 0.15), 1.8 + gone * 0.5, 0.33]} rotation={[0, 0, -gone * (5 + n)]}><Limb from={[0, 0, 0]} to={[n * 0.05, 0.12, 0]} radius={0.008} color="#5A3420" /></group>) : null}
        </Home>
      ),
    };
  },

  boxen: (t, at) => {
    const all = at("Alle") - 0.05;
    const plug = at("Du", 2) - 0.05;
    const connect = at("Atomkraftwerk") + 0.35;
    if (t > plug) {
      const live = t > connect;
      return {
        camera: mixVec([0.1, 1.5, 5.6], [0, 1.45, 4.5], ease(t, plug, connect)),
        target: [0, 1.25, -0.6],
        shake: live ? 0.12 : 0.02,
        lines: true,
        flash: live ? 0.6 * (1 - ease(t, connect, connect + 0.2)) : 0,
        view: (
          <>
            <Ground />
            <PowerPlant position={[0, 0, -2]} glow={live ? 0.6 + yell(t) * 0.8 : 0} />
            <Smoke position={[-0.75, 2, -2]} time={t} width={0.6} strength={0.5} />
            <Smoke position={[0.75, 2, -2]} time={t + 2} width={0.6} strength={0.5} />
            <Plug position={[0.3, 0.62, mix(1.1, -0.68, ease(t, plug, connect))]} />
            <Person position={[-0.3, 0, mix(1.2, 0, ease(t, plug, connect))]} rotation={live ? 0 : 0.5} bald mood="wut" talk={yell(t)} leftHand={live ? fist(t, -1) : [-0.1, 0.85, 0.35]} rightHand={live ? fist(t, 1) : [0.4, 0.72, 0.2]} running={!live} time={t} {...oleg} />
          </>
        ),
      };
    }
    const tower = ease(t, all, all + 0.4);
    return {
      camera: mixVec([0, 1.5, 4.6], [0, 1.3, 9.4], tower),
      target: mixVec([0, 1.25, 0], [0, 2.25, 0], tower),
      shake: 0.02 + tower * 0.03,
      lines: t > all,
      view: (
        <>
          <Ground />
          <Skyline height={0.7} />
          {t > all ? [-1, 0, 1].map((x) => [0, 1, 2, 3].map((y) => <Speaker key={`${x}${y}`} position={[x * 1.08, y * 1.55, -1]} size={1.18} time={t + x * 0.1} />)) : null}
          <Person position={[0, 0, 0.5]} rotation={t > all ? 0 : 0.5} bald mood="stolz" leftHand={t > all ? [-0.42, 1.65, 0.1] : [-0.2, 1.68, -0.1]} rightHand={t > all ? [0.42, 1.65, 0.1] : [0.2, 1.68, -0.1]} running={t < all} time={t} {...oleg} />
          {t < all ? <><Speaker position={[0, 1.78 + bounce(t) * 0.05, 0.4]} size={0.85} time={t} rotation={0.5} /><Speaker position={[0.06, 2.88 + bounce(t) * 0.08, 0.4]} size={0.6} time={t} rotation={0.3} /></> : null}
        </>
      ),
    };
  },

  bumm: (t, at) => {
    const street = at("Die") - 0.05;
    const towers = at("Die", 2) - 0.05;
    const cows = at("Die", 3) - 0.05;
    const jump = bounce(t);
    if (t < street) {
      return {
        sky: party(t), camera: [0, 1.4, 3.0], target: [0, 1.4, 0], shake: 0.14, lines: true, flash: 0.9 * (1 - ease(t, 0, 0.2)),
        view: <><Speaker position={[0, 0.1, 0]} size={2} time={t} /><Rings position={[0, 1, 0.6]} time={t} reach={1.8} size={1.5} /></>,
      };
    }
    if (t < towers) {
      return {
        sky: party(t), camera: [0, 1.9, 6.0], target: [0, 1.1, 0], shake: 0.05, lines: true,
        view: (
          <>
            <Ground />
            {Array.from({length: 9}, (_, i) => <Box key={i} size={[0.72, 0.2, 2.6]} position={[(i - 4) * 0.74, 0.1 + bounce(t + i * 0.06) * 0.8, 0.3]} rotation={[0, 0, Math.sin(t * 17 + i) * 0.14]} color={i % 2 ? "#565B63" : "#686E78"} />)}
            <Skyline height={0.7} />
            <group position={[0, 0.3 + bounce(t) * 1.3, 0.4]}><Googly position={[0, 0.72, 0.66]} size={1.1} /><Box size={[1.2, 0.5, 1.1]} position={[0, 0.5, 0]} color="#F2C230" radius={0.15} /><Box size={[0.9, 0.42, 0.9]} position={[0, 0.9, -0.1]} color="#F2C230" radius={0.15} /></group>
          </>
        ),
      };
    }
    if (t < cows) {
      return {
        sky: party(t), camera: mixVec([0, 1.3, 7.4], [0, 1.0, 5.6], ease(t, towers, cows)), target: [0, 0.72, 0], shake: 0.04, lines: true,
        view: <><Ground /><Road z={1.3} /><TwerkTower position={[-1.3, 0, -0.7]} tone={1} time={t + 0.1} height={2.8} /><TwerkTower position={[1.3, 0, -0.7]} tone={4} time={t + 0.2} height={2.4} /><TwerkTower position={[0, 0, 0]} tone={0} time={t} /></>,
      };
    }
    return {
      sky: party(t), camera: [0, 1.7, 6.2], target: [0, 1.7, 0], shake: 0.04, lines: true,
      view: (
        <>
          <Ground />
          {[[-0.8, 0.7], [0.75, 1.1], [-0.55, 2.0], [0.8, 2.5], [-0.1, 3.1], [0.05, 0.3]].map(([x, y], i) => <Cow key={i} position={[x + Math.sin(t * 8.6 + i) * 0.15, y + bounce(t + i * 0.05) * 0.5, -0.4 + (i % 2) * 0.6]} rotation={[Math.sin(t * 8.6 + i) * 0.4, -0.7 + Math.sin(t * 5 + i), Math.sin(t * 17.2 + i) * 0.5 + jump * 0.2]} />)}
          <Notes position={[0, 0.8, 1]} time={t * 1.5} count={8} color="#FFFFFF" />
        </>
      ),
    };
  },

  tanz: (t, at) => {
    const army = at("Die", 2) - 0.05;
    const chancellor = at("Der") - 0.05;
    if (t > chancellor) {
      const split = ease(t, at("Spagat") - 0.15, at("Spagat") + 0.25);
      const rip = at("Ratsch") - 0.05;
      const ripped = t > rip;
      const hop = bounce(t) * 0.16 * (1 - split);
      return {
        sky: party(t),
        camera: ripped ? mixVec([0, 0.9, 5.2], [0, 0.7, 4.5], ease(t, rip, rip + 0.3)) : mixVec([0, 1.4, 4.9], [0, 1.1, 4.3], split),
        target: [0, mix(1.15, 0.38, split), 0],
        shake: ripped ? 0.06 * (1 - ease(t, rip, rip + 0.5)) : 0.02,
        lines: t > at("Spagat"),
        sign: ripped ? "RATSCH!" : undefined,
        view: (
          <>
            <Ground />
            <Skyline height={0.7} />
            <group position={[0, mix(hop, -0.4, split), 0]} rotation={[0, 0, Math.sin(t * 8.6) * 0.1 * (1 - split)]}>
              <Person mood={ripped ? "panik" : "stolz"} legs={split < 0.5} running={split < 0.5} leftHand={mixVec(disco(t, -1), [-0.5, 1.6, 0.1], split)} rightHand={mixVec(disco(t, 1), [0.5, 1.6, 0.1], split)} shirt="#26324A" pants="#26324A" hair="#8D8780" glasses time={t} />
              <Box size={[0.09, 0.34, 0.03]} position={[0, 0.9, 0.25]} color="#D1203A" />
            </group>
            {split >= 0.5 ? <Splits ripped={ripped} /> : null}
            {ripped ? <Shards position={[0, 0.3, 0.3]} t={t - rip} color="#26324A" count={22} spread={1.6} /> : null}
          </>
        ),
      };
    }
    const soldiers = t > army;
    const dance = t > (soldiers ? at("Und", 2) : at("Und")) - 0.1;
    const colors = soldiers ? {shirt: "#5F7A4A", pants: "#4C6139", hair: "#3B2A1C"} : {shirt: "#2A5CA8", pants: "#1D2B47", hair: "#3B2A1C", cap: "#1D2B47"};
    return {
      sky: dance ? party(t) : undefined,
      camera: dance ? [0, 1.4, 4.9] : mixVec([0, 1.5, 5.8], [0, 1.4, 4.9], ease(t, soldiers ? army : 0, (soldiers ? army : 0) + 0.8)),
      target: [0, 1.15, 0],
      shake: dance ? 0.03 : 0.01,
      lines: dance,
      view: (
        <>
          <Ground />
          <Skyline height={0.8} />
          {soldiers ? null : <PoliceCar position={[0, 0, -1.3]} time={dance ? t : 0} />}
          {[-0.68, 0.68, 0].map((x, i) => dance ? <Dancer key={x} x={x} z={i === 2 ? 0.5 : -0.2} t={t} phase={0} helmet={soldiers} {...colors} /> : (
            <group key={x} position={[x, 0, i === 2 ? 0.5 : -0.2]}><Person mood="wut" steam={false} leftHand={DOWN_LEFT} rightHand={[0.3, 1.2, 0.5]} running time={t} {...colors} />{soldiers ? <ArmyHelmet position={[0, 1.58, 0.02]} /> : null}</group>
          ))}
        </>
      ),
    };
  },

  berge: (t, at) => {
    const volcano = at("Der") - 0.05;
    if (t > volcano) {
      const burst = at("kotzt") - 0.05;
      return {
        sky: party(t), camera: mixVec([0, 1.9, 7.4], [0, 1.7, 6.4], ease(t, volcano, burst)), target: [0, 1.5, 0], shake: t > burst ? 0.09 : 0.03, lines: t > burst,
        view: <><Ground /><Volcano position={[0, 0, 0]} time={t} />{t > burst ? <Confetti position={[0, 1.8, 0]} time={t} count={170} force={1.5} /> : null}{[-1.9, 1.9].map((x) => <PartyMountain key={x} position={[x, 0, -2.5]} time={t} size={1.1} />)}</>,
      };
    }
    return {
      sky: party(t), camera: [0, 3.2, 7.4], target: [0, 1.1, 0], shake: 0.07, lines: true,
      view: (
        <>
          <Ground />
          {Array.from({length: 6}, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + t * 2.6;
            return <PartyMountain key={i} position={[Math.cos(a) * 1.25, 0, Math.sin(a) * 1.7]} time={t + (i % 2) * 0.18} size={0.72} color={["#7D8794", "#8C7B6B", "#6F8A78"][i % 3]} />;
          })}
          <Confetti position={[0, 0.2, 0]} time={t} count={40} force={0.9} />
        </>
      ),
    };
  },

  aliens: (t, at) => {
    const paper = at("Mit") - 0.05;
    const says = at("Ruhestörung") - 0.05;
    const land = ease(t, 0, at("Aliens"));
    if (t < paper) {
      return {
        camera: [0, 1.4, 6.8], target: [0, 1.8, 0], shake: 0.03, lines: true,
        view: (
          <>
            <Ground />
            <Skyline height={0.7} />
            <Ufo position={[0, mix(4.6, 2.35, land), -0.3]} time={t} />
            <mesh position={[0, 1.15, -0.3]}><cylinderGeometry args={[0.5, 1.2, 2.3, 32, 1, true]} /><meshStandardMaterial color="#F4FF8A" transparent opacity={0.3 * land} side={2} /></mesh>
            {t > at("landen") ? [-0.6, 0.6, 0].map((x, i) => <Alien key={x} position={[x, mix(1.2, 0, ease(t, at("landen"), at("Aliens"))), i === 2 ? 0.3 : -0.3]} time={t + i} />) : null}
          </>
        ),
      };
    }
    return {
      camera: t > says ? mixVec([0.05, 1.3, 2.4], [0.05, 1.28, 1.95], ease(t, says, says + 0.6)) : mixVec([0, 1.35, 3.9], [0.05, 1.3, 2.7], ease(t, paper, says)),
      target: [0.05, 1.18, 0],
      view: <><Ground /><Skyline height={0.7} /><Ufo position={[0, 3.0, -2.5]} time={t} /><Alien position={[0, 0, 0]} time={t} clipboard talk={t > says ? yell(t) * 0.8 : 0} /></>,
    };
  },

  elf: (t, at) => {
    const dial = at("Du") - 0.05;
    const aliens = at("Die") - 0.05;
    const moon = at("Der") - 0.05;
    const sun = at("Die", 2) - 0.05;
    const quits = at("Ich") - 0.05;
    if (t < dial) {
      return {
        camera: mixVec([0, 1.5, 2.3], [0, 1.47, 1.5], ease(t, 0, dial)), target: [0, 1.43, 0], shake: 0.02 + t * 0.05, lines: true,
        view: <><Ground /><Skyline height={0.7} /><Person bald mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} /></>,
      };
    }
    if (t < aliens) {
      return {camera: mixVec([0, -0.3, 5.0], [0.05, -0.6, 4.2], ease(t, dial, at("elf"))), target: [0.05, -0.55, 0], shake: 0.09, lines: true, view: <Dial position={[0, 0.1, 0]} value={mix(9.6, 11, ease(t, at("auf"), at("elf") + 0.1))} />};
    }
    if (t < moon) {
      const pop = at("platzen") - 0.05;
      const grow = ease(t, aliens, pop);
      return {
        sky: party(t), camera: [0, 1.3, 5.2], target: [0, 1.15, 0], shake: t > pop ? 0.12 : 0.05, lines: true,
        view: (
          <>
            <Ground />
            <Skyline height={0.7} />
            {[-0.68, 0, 0.68].map((x, i) => t > pop ? (
              <group key={x}><Explosion position={[x, 1, 0]} t={t - pop} size={0.9} /><Shards position={[x, 1, 0.2]} t={t - pop} color="#7BD46A" count={26} spread={1.8} /></group>
            ) : <group key={x} position={[x, 0, 0]} rotation={[0, 0, Math.sin(t * 50 + i) * 0.08]} scale={[1 + grow * 0.35, 1 + grow * 0.1, 1 + grow * 0.3]}><Alien position={[0, 0, 0]} time={t} talk={1} /></group>)}
          </>
        ),
      };
    }
    if (t < sun) {
      const pop = at("platzt") - 0.05;
      return {
        sky: SPACE, camera: [0, 0, 6.2], target: [0, 0, 0], shake: t > pop ? 0.14 : 0.04, lines: true, flash: t > pop ? 0.7 * (1 - ease(t, pop, pop + 0.18)) : 0,
        view: (
          <>
            <Stars />
            {t > pop ? <><Explosion position={[0, 0, 0]} t={t - pop} size={2.2} /><Debris position={[0, 0, 0.5]} t={t - pop} count={40} /><Shards position={[0, 0, 0.5]} t={t - pop} color="#E4E0D2" count={50} spread={3.4} /></> : (
              <group scale={1 + Math.sin(t * 60) * 0.05}><MoonBall position={[0, 0, 0]} radius={1.05} /><Googly position={[0, 0.2, 1.0]} size={1.8} /></group>
            )}
          </>
        ),
      };
    }
    const packed = t > quits;
    const leave = ease(t, at("kündige") + 0.25, at("kündige") + 0.8);
    return {
      sky: SPACE,
      camera: [0.1, 0.35, 8],
      target: [0.1, 0.35, 0],
      sign: packed ? "TSCHÜSS!" : undefined,
      view: <><Stars /><Sun position={[leave * 3.6, 0.1 + (packed ? bounce(t) * 0.12 : 0), 0]} time={t} packed={packed} talk={packed ? yell(t) * 0.8 : 0} /></>,
    };
  },

  dunkel: (t, at) => {
    const show = at("Nur") - 0.05;
    const blink = t < at("Alles", 2) ? 0 : 1;
    if (t < show) {
      return {
        sky: "#000000",
        camera: [0, 0, 3.4],
        target: [0, 0, 0],
        view: <>{[-0.38, 0.38].map((x, i) => (t % 1.1 > 0.98 ? null : <Googly key={x} position={[x, 0, 0]} size={0.75} look={blink ? [i ? -1 : 1, 0] : [0, 0]} />))}</>,
      };
    }
    return {
      sky: VOID,
      camera: mixVec([0, 1.5, 4.9], [0, 1.6, 6.6], ease(t, show, at("Weltall") + 0.5)),
      target: [0, 1.15, 0],
      view: (
        <>
          <Stars />
          <Person position={[-0.5, Math.sin(t * 1.5) * 0.05, 0]} bald burnt mood="panik" look={[0.6, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <group position={[0.52, 0.05, 0]}><Chilled t={t} /></group>
        </>
      ),
    };
  },

  geht: (t, at) => {
    const says = at("Geht") - 0.05;
    return {
      sky: VOID,
      camera: mixVec([0, 1.35, 3.2], [0, 1.45, 1.9], ease(t, 0, says)),
      target: [0, 1.32, 0],
      view: <><Stars /><Chilled t={t} sip={t > says ? 0 : ease(t, 0.2, 0.7) * (1 - ease(t, 1.1, says))} talk={t > says ? 0.15 + yell(t) * 0.4 : 0} /></>,
    };
  },

  ente: (t, at) => {
    const show = at("Trompete") - 0.1;
    const blow = at("raus") + 0.75;
    const burst = blow + 1.5;
    const since = t - blow;
    if (t > burst) {
      const after = t - burst;
      return {
        sky: "#FFFFFF",
        camera: mixVec([0, 0.55, 3.0], [0, 0.5, 3.6], ease(after, 0.3, 1.6)),
        target: [0, 0.35, 0],
        shake: 0.15 * (1 - ease(after, 0, 0.6)),
        flash: 0.9 * (1 - ease(after, 0, 0.2)),
        sign: after > 0.75 ? "UPS." : undefined,
        view: (
          <>
            <Duck position={[-0.05, 0.1, 0]} rotation={FACING} />
            <Trumpet position={[-0.42, 0.06, 0.2]} rotation={[0, 0, 0.1]} size={0.9} />
            {after < 1.3 ? <><Shards position={[0, 0.3, 0.6]} t={after} color="#11132B" count={90} spread={3.6} /><Shards position={[0, 0.3, 0.3]} t={after * 0.8} color="#2A2D66" count={50} spread={3} /></> : null}
          </>
        ),
      };
    }
    if (since > 0) {
      const power = ease(since, 0, 1.4);
      return {
        sky: since > 0.5 ? party(t) : VOID,
        camera: mixVec([0, 0.55, 2.8], [0, 0.6, 4.8], power),
        target: [0, 0.4, 0],
        shake: 0.05 + power * 0.14,
        lines: true,
        sign: "TRÖÖÖÖT!",
        view: (
          <>
            <Stars />
            <group position={[-0.22, 0, 0]} scale={1 + Math.sin(t * 60) * 0.04 + power * 0.3}>
              <Duck position={[0, 0.1, 0]} rotation={FACING} />
              <Trumpet position={[0, 0.31, 0.2]} rotation={[0, FACING + 1, 0.15]} size={0.9} blow={1} />
            </group>
            <Rings position={[0.45, 0.48, 0.6]} rotation={[-0.15, 1, 0]} time={t * 1.4} size={0.7} reach={1.3} color="#FFE24A" />
            <Person position={[-0.5 - power * 0.25, -0.65 + power * 0.45, -1.2]} bald burnt mood="panik" leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} />
            <group position={[0.5 + power * 0.2, -0.6 + power * 0.6, -1.2]} rotation={[0, 0, -power * 0.5]}><Chilled t={t} /></group>
            {power > 0.35 ? <group position={[0.3, 1.05, 0]}><Cracks z={1.2} grow={ease(since, 0.6, 1.4)} /></group> : null}
            {since < 0.6 ? <Gust from={[0.9, 0.3, 1]} t={since} color="#FFF3C4" /> : null}
          </>
        ),
      };
    }
    const out = ease(t, show, show + 0.3);
    return {
      sky: VOID,
      camera: mixVec([0, 0.6, 3.3], [0.2, 0.5, 2.9], ease(t, 0, show + 0.4)),
      target: [0, 0.35, 0],
      view: (
        <>
          <Stars />
          <Duck position={[0, 0.1, 0]} rotation={FACING} />
          {out > 0 ? <Trumpet position={[mix(-0.35, 0, out), mix(-0.25, 0.31, out), 0.2]} rotation={[0, FACING + 1, 0.15 * out]} size={0.9 * out} /> : null}
        </>
      ),
    };
  },
};
