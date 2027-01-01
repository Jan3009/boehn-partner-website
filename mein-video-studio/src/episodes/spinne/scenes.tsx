import type {ReactNode} from "react";
import {boleg, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Building, Desk, Flag, Flamethrower, Ground, Road, Ruins, Skyline, Slipper, Spider, Tank, TownHall, Tv, Vacuum} from "../../three/City";
import {Flames, Smoke} from "../../three/Garden";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Person, type PersonProps} from "../../three/Person";
import {FrontDoor} from "../../three/Props";
import {BackWall, Duck, Shell} from "../../three/Room";
import {Debris, Explosion, NewsStudio, Phone} from "../../three/Toilet";

const SPOT: Vec3 = [-0.5, 1.75, 0.02];
const OLEG: Vec3 = [0.35, 0, 0.6];
const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const FACING = -Math.PI / 2;
const ON_WALL: Vec3 = [Math.PI / 2, 0, 0];

const fist = (t: number, side: number): Vec3 => [side * 0.44, 1.45 + Math.sin(t * 24) * 0.13 * side, 0.2];
const world = (base: Vec3, hand: Vec3): Vec3 => [base[0] + hand[0], base[1] + hand[1], base[2] + hand[2]];

const Curtain = ({x, pull = 0}: {x: number; pull?: number}) => (
  <group position={[x, 0, 0.1]}>
    {[0, 1, 2, 3].map((i) => <Limb key={i} from={[i * 0.09, 2.5, 0]} to={[i * 0.09 - pull * (0.6 - i * 0.05), 0.7 + pull * 0.35, pull * 0.6]} radius={0.055} color={i % 2 ? "#C8553D" : "#D96C55"} />)}
  </group>
);

const LivingRoom = ({children, broken = false, rug = true}: {children?: ReactNode; broken?: boolean; rug?: boolean}) => (
  <>
    <Shell />
    <BackWall />
    <Tv position={[-1.25, 0, 0.35]} broken={broken} />
    {rug ? <Box size={[1.9, 0.03, 1.1]} position={[0.1, 0.015, 1.3]} color="#4F7CAC" /> : null}
    {children}
  </>
);

/** Ab dem Brand sitzt die Spinne unbemerkt auf seinem Kopf. */
const Victim = ({time, position = [0, 0, 0], ...rest}: Omit<PersonProps, "shirt" | "pants" | "hair"> & {time: number}) => (
  <group position={position}>
    <Person {...oleg} {...rest} time={time} />
    <Spider position={[0, 1.765 + Math.sin(time * 2.6) * 0.008, 0.06]} size={0.75} time={time} />
  </group>
);

const Wasteland = ({time, children}: {time: number; children?: ReactNode}) => (
  <>
    <Ground color="#8A7A66" />
    <Ruins count={60} width={9} depth={7} z={-1} />
    <Smoke position={[-1.3, 0.1, -1.6]} time={time} width={1.6} strength={0.35} />
    <Smoke position={[1.4, 0.1, -2]} time={time + 3} width={1.6} strength={0.35} />
    {children}
  </>
);

export const SCENES: Record<string, SceneFunction> = {
  wand: (t, at) => {
    const person = at("Nur") - 0.05;
    const doubt = at("Denkst") - 0.05;
    return {
      camera: t > doubt ? mixVec([0.35, 1.5, 2.2], [0.35, 1.47, 1.7], ease(t, doubt, doubt + 0.5)) : t > person ? mixVec([0, 1.5, 4.2], [0, 1.5, 3.4], ease(t, person, doubt)) : mixVec([-0.5, 1.7, 2.6], [-0.5, 1.65, 1.0], ease(t, 0, at("Spinne"))),
      target: t > doubt ? [0.35, 1.42, 0.6] : t > person ? [0, 1.25, 0.4] : [-0.5, 1.68, 0],
      lines: t > at("fertig") && t < doubt,
      view: (
        <LivingRoom>
          <Spider position={SPOT} rotation={ON_WALL} time={t} />
          {t > person ? <Person position={OLEG} mood={t > doubt ? "trocken" : "stolz"} look={t > doubt ? [0, 0] : [-0.5, 0.2]} leftHand={t > doubt ? DOWN_LEFT : [-0.5, 1.4 + Math.sin(t * 12) * 0.03, 0.0]} rightHand={DOWN_RIGHT} time={t} {...oleg} /> : null}
        </LivingRoom>
      ),
    };
  },

  pantoffel: (t, at) => {
    const hit = at("zu") + 0.1;
    const miss = at("Daneben") - 0.05;
    const hole = at("Loch") - 0.05;
    const swing = ease(t, at("haust"), hit);
    if (t > miss) {
      return {
        camera: t > hole ? [-1.2, 1.0, 1.7] : mixVec([-1.0, 1.15, 3.0], [-1.1, 1.05, 2.5], ease(t, miss, hole)),
        target: [-1.2, 0.85, 0.35],
        shake: t < miss + 0.4 ? 0.05 : 0,
        lines: t < miss + 0.8,
        view: (
          <LivingRoom broken>
            <Slipper position={[-1.2, 0.9, 0.46]} rotation={[1.2, 0.3, 0.3]} />
            <Smoke position={[-1.2, 1.1, 0.4]} time={t} width={0.3} strength={0.45} count={9} />
            <Spider position={[-0.75, 1.5, 0.02]} rotation={ON_WALL} time={t} />
          </LivingRoom>
        ),
      };
    }
    const hand = mixVec([-0.1, 1.95, 0.3], [-0.72, 1.35, -0.2], swing);
    const shoe = world(OLEG, hand);
    return {
      camera: mixVec([0, 1.5, 4], [-0.05, 1.5, 3.1], ease(t, 0, hit)),
      target: [-0.05, 1.35, 0.4],
      shake: 0.03 * swing,
      lines: t > at("haust"),
      view: (
        <LivingRoom>
          <Spider position={mixVec(SPOT, [-0.75, 1.5, 0.02], ease(t, hit - 0.25, hit))} rotation={ON_WALL} time={t * 2} />
          <Person position={OLEG} mood={swing > 0 ? "wut" : "stolz"} talk={yell(t)} look={[-0.9, 0.2]} leftHand={hand} rightHand={DOWN_RIGHT} time={t} {...oleg} {...(swing > 0 ? {} : {talk: undefined})} />
          <Slipper position={[shoe[0], shoe[1] + 0.12, shoe[2] + 0.04]} rotation={[0.9 - swing * 1.4, 0, 0]} />
        </LivingRoom>
      ),
    };
  },

  sauger: (t, at) => {
    const rug = at("Teppich") - 0.1;
    const curtain = at("Die") - 0.05;
    const duck = at("Und") - 0.05;
    const gone = ease(t, at("Ente") + 0.15, at("Ente") + 0.55);
    const hand: Vec3 = [-0.35, 0.95, 0.42];
    const nozzle: Vec3 = [-0.35, 0.72, 1.35];
    if (t > duck) {
      const pull = ease(t, duck, at("Ente"));
      const x = mix(-1.15, -0.5, pull);
      return {
        camera: mixVec([-0.7, 1.1, 4.3], [-0.65, 1.0, 3.8], pull),
        target: [-0.65, 0.75, 1.2],
        shake: 0.03,
        lines: true,
        view: (
          <LivingRoom broken rug={false}>
            <Person position={OLEG} mood="panik" look={[-0.9, -0.7]} leftHand={hand} rightHand={DOWN_RIGHT} time={t} {...oleg} />
            <Vacuum position={[0.95, 0, 1.1]} nozzle={nozzle} />
            {gone < 0.97 ? <group position={[mix(x, -0.4, gone), 0.62, 1.35]} scale={[1.5 * (1 + pull * 0.4) * (1 - gone * 0.7), 1.5 * (1 - pull * 0.2) * (1 - gone * 0.9), 1.5 * (1 - gone * 0.9)]}><Duck position={[0, 0, 0]} rotation={Math.PI + Math.sin(t * 40) * 0.1} /></group> : null}
          </LivingRoom>
        ),
      };
    }
    const eaten = ease(t, rug, rug + 0.7);
    const sucked = ease(t, curtain, at("Gardine") + 0.5);
    return {
      camera: t > curtain ? [-0.3, 1.5, 4.1] : mixVec([0.1, 1.5, 4.4], [0, 1.35, 3.6], ease(t, 0, rug)),
      target: [-0.05, 1.1, 0.5],
      shake: 0.012 + 0.02 * eaten,
      view: (
        <LivingRoom broken rug={false}>
          <Spider position={[-0.2, 2.15, 0.02]} rotation={ON_WALL} time={t} />
          {eaten < 0.97 ? <Box size={[1.9 * (1 - eaten), 0.03 + eaten * 0.15, 1.1 * (1 - eaten * 0.85)]} position={[mix(0.1, nozzle[0], eaten), mix(0.015, nozzle[1], eaten), mix(1.3, nozzle[2], eaten)]} rotation={[0, eaten * 2, eaten * 0.8]} color="#4F7CAC" /> : null}
          {t > curtain && sucked < 0.97 ? <group scale={[1 - sucked * 0.5, 1, 1]}><Curtain x={-1.0} pull={sucked} /></group> : sucked < 0.5 ? <Curtain x={-1.0} /> : null}
          <Person position={OLEG} mood={t > curtain ? "panik" : "stolz"} look={[-0.6, -0.8]} leftHand={hand} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <Vacuum position={[0.95, 0, 1.1]} nozzle={nozzle} />
        </LivingRoom>
      ),
    };
  },

  flammen: (t, at) => {
    const weapon = at("Also") - 0.05;
    const show = at("Flammenwerfer") - 0.05;
    if (t < weapon) {
      return {
        camera: mixVec([-0.5, 1.6, 2.0], [-0.5, 1.5, 0.95], ease(t, 0, at("da"))),
        target: [-0.5, 1.68, 0],
        shake: 0.015,
        lines: t > at("Spinne"),
        view: <LivingRoom broken rug={false}><Spider position={SPOT} rotation={ON_WALL} time={t * 2} /></LivingRoom>,
      };
    }
    const hand: Vec3 = [-0.3, 1.0, 0.45];
    const gun = world(OLEG, hand);
    const fire = ease(t, show + 0.2, show + 0.5);
    return {
      camera: t > show ? [0, 1.3, 4.1] : [0.2, 1.5, 2.6],
      target: t > show ? [-0.02, 1.2, 0.6] : [0.2, 1.3, 0.6],
      shake: 0.03 * fire,
      lines: t > show,
      view: (
        <LivingRoom broken rug={false}>
          <Limb from={[0.25, 0.75, 0.32]} to={[0.25, 1.15, 0.32]} radius={0.12} color="#D1362F" />
          <Limb from={[0.5, 0.75, 0.32]} to={[0.5, 1.15, 0.32]} radius={0.12} color="#D1362F" />
          <Person position={OLEG} mood={t > show ? "wut" : "stolz"} {...(t > show ? {talk: yell(t)} : {})} leftHand={hand} rightHand={[0.1, 0.98, 0.5]} time={t} {...oleg} />
          <Flamethrower position={gun} />
          {fire > 0 ? <group position={[gun[0] - 0.55, gun[1] + 0.06, gun[2]]} rotation={[0, 0, Math.PI / 2]}><Flames position={[0, 0, 0]} size={fire * 2} time={t * 1.5} /></group> : null}
        </LivingRoom>
      ),
    };
  },

  brand: (t, at) => {
    const kitchen = at("Die") - 0.05;
    const knock = at("Boleg") - 0.05;
    const says = at("Grillst") - 0.05;
    if (t > knock) {
      const knocking = t < says;
      return {
        camera: t > says ? [0.15, 1.46, 2.2] : [0.1, 1.5, 3.9],
        target: t > says ? [0.15, 1.4, 0.7] : [0.05, 1.2, 0.3],
        view: (
          <>
            <FrontDoor />
            <Flames position={[-0.25, 2.25, -0.2]} size={1.3} time={t} />
            <Flames position={[0.3, 2.25, -0.2]} size={1.1} time={t + 2} />
            <Smoke position={[0, 2, 0]} time={t} width={1.6} strength={0.5} />
            <Person position={[0.15, 0.03, 0.7]} rotation={knocking ? 2.6 : 0} mood="trocken" talk={t > says ? 0.25 + yell(t) * 0.6 : 0} leftHand={DOWN_LEFT} rightHand={knocking ? [0.05, 1.3, 0.5 + Math.abs(Math.sin(t * 16)) * 0.12] : DOWN_RIGHT} time={t} {...boleg} />
          </>
        ),
      };
    }
    const inKitchen = t > kitchen;
    return {
      camera: inKitchen ? mixVec([0.2, 1.5, 4.2], [0.1, 1.5, 3.6], ease(t, kitchen, knock)) : mixVec([0, 1.6, 4.8], [0, 1.5, 4.1], ease(t, 0, kitchen)),
      target: [0, 1.15, 0.3],
      shake: 0.02,
      view: (
        <>
          {inKitchen ? (
            <>
              <Shell />
              <Box size={[4.4, 2.7, 0.1]} position={[0, 1.35, -0.05]} color="#BFDCE8" />
              <Box size={[0.8, 1.9, 0.6]} position={[-0.95, 0.95, 0.3]} color="#F4F4F2" />
              <Limb from={[-0.64, 1.1, 0.63]} to={[-0.64, 1.5, 0.63]} radius={0.018} color="#AEB4BB" />
              <Box size={[1.9, 0.85, 0.6]} position={[0.45, 0.42, 0.3]} color="#D9A25F" />
              <Box size={[1.95, 0.06, 0.65]} position={[0.45, 0.88, 0.3]} color="#F4EFE4" />
            </>
          ) : <LivingRoom broken rug={false} />}
          {[-1.1, -0.4, 0.5, 1.1].map((x, i) => <Flames key={x} position={[x, inKitchen ? 0.85 : 0.1, 0.5]} size={1.3 + (i % 2) * 0.6} time={t + i} />)}
          <Smoke position={[0, 1.4, 0.3]} time={t} width={2.6} strength={0.5} count={20} />
          <Victim position={[0.1, 0, 1.1]} mood="panik" look={[Math.sin(t * 7), 0]} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} />
        </>
      ),
    };
  },

  panzer: (t, at) => {
    const arrive = at("Du") - 0.05;
    if (t < arrive) {
      return {
        camera: mixVec([0, 1.55, 3.0], [0, 1.52, 1.75], ease(t, 0, at("Mistvieh"))),
        target: [0, 1.48, 0],
        shake: 0.025,
        lines: true,
        view: <Wasteland time={t}><Victim mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} /></Wasteland>,
      };
    }
    const roll = ease(t, arrive, arrive + 0.55);
    return {
      camera: [0.5, 0.75, 4.6],
      target: [0, 1.15, 0],
      shake: 0.03,
      lines: t > at("Panzer"),
      view: (
        <>
          <Ground />
          <Skyline />
          <Road />
          <Tank position={[mix(-2.2, 0, roll), 0, 0]} rotation={-0.75} time={t}>
            <Victim position={[-0.1, 0.25, 0]} rotation={0.75} legs={false} mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} />
          </Tank>
        </>
      ),
    };
  },

  bumm: (t, at) => {
    const shots = [1, 2, 3].map((n) => at("Bumm", n) - 0.05);
    const hits = [at("Das") - 0.05, at("Die") - 0.05, at("Das", 2) - 0.05];
    const n = t >= shots[2] ? 2 : t >= shots[1] ? 1 : 0;
    if (t < hits[n]) {
      const since = t - shots[n];
      return {
        camera: [0.4 + n * 0.2, 1.0, 4.8 - n * 0.3],
        target: [0.15, 1.15, 0],
        shake: 0.1 * (1 - ease(since, 0, 0.5)),
        lines: true,
        view: (
          <>
            <Ground />
            <Skyline offset={n * 3} />
            <Road />
            <Tank position={[0.02, 0, 0]} rotation={-0.45} recoil={Math.max(0.001, 1 - since / 0.6)}>
              <Victim position={[-0.1, 0.25, 0]} rotation={0.45} legs={false} mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} />
            </Tank>
          </>
        ),
      };
    }
    const since = t - hits[n];
    const standing = since < 0.18;
    return {
      camera: [0.1, 1.6, 5.2],
      target: [0, 1.15, -0.6],
      shake: 0.09 * (1 - ease(since, 0.1, 0.7)),
      view: (
        <>
          <Ground />
          {n === 1 ? <Skyline offset={2} /> : null}
          <Road z={n === 1 ? 0 : 1.3} width={n === 1 ? 2.2 : 1.2} />
          {n === 0 && standing ? <Building position={[0, 0, -0.8]} size={[1.9, 2, 1.4]} tone={0} /> : null}
          {n === 2 && standing ? <TownHall position={[0, 0, -0.8]} /> : null}
          {n === 1 && !standing ? <Ball position={[0, 0.02, 0]} radius={0.85} scale={[1, 0.06, 0.8]} color="#1A1714" roughness={1} /> : null}
          {standing ? null : <><Ruins count={26} width={2.6} depth={1.6} z={n === 1 ? 0.3 : -0.6} /><Smoke position={[0, 0.1, -0.5]} time={t} width={1.8} strength={0.55} /></>}
          <Explosion position={[0, 0.9, -0.1]} t={since - 0.05} size={2} />
          <Debris position={[0, 0.9, 0]} t={since - 0.1} />
        </>
      ),
    };
  },

  news: (t, at) => {
    const breaking = at("Irrer") - 0.05;
    return {
      camera: t > breaking ? mixVec([0.2, 2.1, 1.7], [0.22, 2.4, 1.0], ease(t, breaking, breaking + 1.6)) : mixVec([0, 1.6, 4.3], [0, 1.6, 3.7], ease(t, 0, breaking)),
      target: t > breaking ? [0.22, 2.55, -1.5] : [0.05, 1.5, 0],
      sign: t > breaking ? "EILMELDUNG" : undefined,
      view: (
        <NewsStudio
          time={t}
          banner="PANZER!"
          screen={
            <group position={[0.2 + Math.sin(t * 11) * 0.03, 2.0, -1.25]} scale={0.42}>
              <Tank position={[0, 0, 0]} rotation={-0.6} time={t} recoil={Math.max(0.001, 1 - (t % 0.9) / 0.6)}>
                <Victim position={[-0.1, 0.25, 0]} rotation={0.6} legs={false} mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} />
              </Tank>
              <Flames position={[-0.9, 0.3, -0.7]} size={1.6} time={t} />
            </group>
          }
        >
          {t > breaking ? null : <Person position={[-0.35, 0, 0.1]} mood="panik" talk={0.2 + yell(t * 0.8) * 0.6} leftHand={[-0.25, 0.92, 0.42]} rightHand={[0.25, 0.92, 0.42]} shirt="#26324A" pants="#26324A" hair="#7A3B1E" time={t} />}
        </NewsStudio>
      ),
    };
  },

  kanzler: (t, at) => {
    const call = at("Der") - 0.05;
    const asks = at("Haben") - 0.05;
    if (t < call) {
      return {
        camera: [0, 1.95, 2.8],
        target: [0, 1.85, 0],
        sign: "RING RING!",
        view: (
          <>
            <Ground color="#8A7A66" />
            <Ruins z={-2} />
            <Tank position={[0.1, 0, 0]} rotation={-0.6} time={0}>
              <Victim position={[-0.1, 0.25, 0]} rotation={0.6} legs={false} mood="panik" look={[0.8, 0]} leftHand={DOWN_LEFT} rightHand={[0.38, 1.35 + Math.sin(t * 50) * 0.01, 0.3]} time={t} />
            </Tank>
            <Phone position={[0.28, 1.72 + Math.sin(t * 50) * 0.01, 0.42]} rotation={[0, 0, Math.sin(t * 60) * 0.1]} />
          </>
        ),
      };
    }
    return {
      camera: t > asks ? mixVec([0, 1.5, 2.2], [0, 1.47, 1.6], ease(t, asks, asks + 0.8)) : mixVec([0, 1.5, 4.4], [0, 1.5, 3.8], ease(t, call, asks)),
      target: t > asks ? [0, 1.42, 0] : [0, 1.2, 0],
      view: (
        <>
          <Box size={[6, 4, 0.1]} position={[0, 2, -1.2]} color="#7A8CA3" />
          <Box size={[6, 0.1, 5]} position={[0, -0.05, 0.8]} color="#5B6B8A" />
          <Flag position={[-1.15, 0, -0.8]} />
          <Flag position={[0.72, 0, -0.8]} />
          <Person position={[0, 0, 0]} mood={t > asks ? "panik" : "trocken"} talk={t > asks ? 0.2 + yell(t) * 0.7 : 0} leftHand={[-0.3, 0.92, 0.4]} rightHand={[0.36, 1.38, 0.12]} shirt="#26324A" pants="#26324A" hair="#8D8780" glasses time={t} />
          <Box size={[0.09, 0.34, 0.03]} position={[0, 0.94, 0.27]} color="#D1203A" />
          <Phone position={[0.36, 1.45, 0.17]} rotation={[0, 0.5, 0.15]} />
          <Desk position={[0, 0, 0.72]} />
        </>
      ),
    };
  },

  sieg: (t, at) => {
    const win = at("Du", 2) - 0.05;
    const hop = t > win ? Math.abs(Math.sin(t * 9)) * 0.2 : 0;
    return {
      camera: t > win ? mixVec([0, 1.4, 3.8], [0, 1.45, 2.6], ease(t, win, at("geiler"))) : mixVec([0, 2.0, 3.2], [0, 2.6, 6.4], ease(t, 0, win)),
      target: t > win ? [0, 1.4, 0] : [0, 1.0, 0],
      lines: t > win,
      view: (
        <Wasteland time={t}>
          <Victim position={[0, hop, 0]} mood={t > win ? "stolz" : "trocken"} look={t > win ? [0, 0] : [Math.sin(t * 2.6), 0]} leftHand={t > win ? [-0.42, 1.65 + Math.sin(t * 18) * 0.05, 0.1] : DOWN_LEFT} rightHand={t > win ? [0.42, 1.65 - Math.sin(t * 18) * 0.05, 0.1] : DOWN_RIGHT} time={t} />
        </Wasteland>
      ),
    };
  },

  still: (t, at) => {
    const says = at("Er") - 0.05;
    return {
      camera: t > says ? mixVec([0.55, 1.5, 2.1], [0.55, 1.47, 1.55], ease(t, says, at("nicht"))) : mixVec([0, 1.5, 4.6], [0.05, 1.5, 3.7], ease(t, 0, says)),
      target: t > says ? [0.55, 1.42, 0] : [0, 1.2, 0],
      view: (
        <Wasteland time={t}>
          {t > says ? null : <Victim position={[-0.5, 0, 0]} mood="trocken" look={[0.9, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} />}
          <Person position={[0.55, 0, 0]} mood="trocken" look={t > says ? [-0.9, 0.9] : [-0.9, 0.7]} talk={t > says ? 0.15 + yell(t) * 0.4 : 0} leftHand={DOWN_LEFT} rightHand={t > at("Beweg") ? [0.2, 1.2, 0.5] : DOWN_RIGHT} time={t + 1} {...boleg} />
        </Wasteland>
      ),
    };
  },

  kopf: (t, at) => ({
    camera: mixVec([0, 1.75, 2.0], [0, 1.95, 1.05], ease(t, at("auf"), at("Kopf") + 0.1)),
    target: mixVec([0, 1.55, 0], [0, 1.74, 0], ease(t, at("auf"), at("Kopf") + 0.1)),
    lines: t > at("Kopf"),
    view: <Wasteland time={t}><Victim mood="panik" look={[0, 1]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} /></Wasteland>,
  }),

  schnapp: (t, at) => {
    const snap = at("schnapp") + 0.05;
    const rage = at("Das") - 0.05;
    const jump = ease(t, 0, snap);
    const hop = Math.sin(jump * Math.PI) * 0.5;
    const duck: Vec3 = [mix(-1.3, 0, jump), mix(0.9, 1.78, jump) + hop, 0.05];
    const munch = Math.abs(Math.sin(t * 15)) * 0.05;
    return {
      camera: t > rage ? mixVec([0, 1.6, 2.9], [0, 1.6, 2.2], ease(t, rage, at("Drecksvieh"))) : [-0.15, 1.75, 2.9],
      target: t > rage ? [0, 1.55, 0] : [-0.15, 1.7, 0],
      shake: t > rage ? 0.02 : 0,
      lines: t > rage || Math.abs(t - snap) < 0.35,
      view: (
        <Wasteland time={t}>
          <Person mood={t > rage ? "wut" : "panik"} {...(t > rage ? {talk: yell(t)} : {})} look={t > rage ? [0, 0.4] : [0, 1]} leftHand={t > rage ? fist(t, -1) : DOWN_LEFT} rightHand={t > rage ? fist(t, 1) : DOWN_RIGHT} time={t} {...oleg} />
          {t < snap ? <Spider position={[0, 1.765, 0.06]} size={0.75} time={t} /> : null}
          <group position={[duck[0], duck[1] + (t > snap ? munch : 0), duck[2]]} scale={1.15}>
            <Duck position={[0, 0, 0]} rotation={t < snap ? 0 : FACING} />
          </group>
          {t > snap ? [-1, 1].map((side) => <Limb key={side} from={[side * 0.03, 2.0 + munch, 0.27]} to={[side * 0.1, 1.94 + munch, 0.32]} radius={0.009} color="#2B2230" />) : null}
        </Wasteland>
      ),
    };
  },
};
