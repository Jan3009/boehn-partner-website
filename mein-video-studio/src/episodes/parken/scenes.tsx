import {boleg, clamp, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Ground, Skyline} from "../../three/City";
import {Soldier} from "../../three/Dino";
import {Smoke} from "../../three/Garden";
import {BobbyCar, Carrier, Cathedral, ClosedShop, DriverCar, Europe, FallingCity, FlatPerson, Goal, Granny, hop, ItalyBoot, MonsterTruck, PaperPlane, ParkingLot, Sicily, SteamRoller} from "../../three/Parking";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Alien, bounce, Confetti} from "../../three/Party";
import {Person} from "../../three/Person";
import {Clouds, Debris, Explosion, Stars} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const WHEEL_LEFT: Vec3 = [-0.2, 0.95, 0.42];
const WHEEL_RIGHT: Vec3 = [0.2, 0.95, 0.42];
const SEA = "#2C8FC9";
const SPACE = "linear-gradient(#05060F, #1A1D42)";

const fist = (t: number, side: number): Vec3 => [side * 0.44, 1.45 + Math.sin(t * 24) * 0.13 * side, 0.2];
const rage = (t: number) => ({mood: "wut", talk: yell(t), leftHand: fist(t, -1), rightHand: fist(t, 1), time: t}) as const;
const panic = (t: number) => ({mood: "panik", leftHand: fist(t, -1), rightHand: fist(t, 1), time: t}) as const;

export const SCENES: Record<string, SceneFunction> = {
  krieg: (t, at) => {
    const city = at("Mitten") - 0.05;
    const why = at("Wegen") - 0.05;
    if (t > why) {
      return {
        camera: mixVec([0, 1.65, 3.0], [0, 1.68, 1.9], ease(t, why, at("Parkplatz") + 0.2)), target: [0, 1.6, 0.4], shake: 0.1, lines: true, sign: t > at("Parkplatz") ? undefined : "HILFEEE!",
        view: <><Ground color="#6A7078" /><Carrier position={[0, 0, mix(-6.5, -4.6, ease(t, why, why + 1.5))]} time={t} size={1.35} /><DriverCar position={[0, 0, 0.4]} driver={{...panic(t), swell: {eyes: 1.3}, ...oleg}} /></>,
      };
    }
    const p = ease(t, -0.3, why);
    return {
      camera: t > city ? [0.9, 3.3, 7.4] : [0.1, 2.8, 7.2], target: t > city ? [0.25, 1.75, -0.4] : [0.1, 1.75, 0], shake: 0.13, lines: true,
      view: (
        <>
          <Ground color="#6A7078" />
          <FallingCity t={t + 0.35} />
          <Carrier position={[mix(1.35, 0.75, p), 0, mix(-4.0, -1.9, p)]} rotation={-0.4} time={t} size={1.15}><group position={[0, 1.9, 1.7]} scale={0.8}><Person {...rage(t)} {...boleg} cap="#FFFFFF" /></group></Carrier>
          <Debris position={[0, 1, 0]} t={(t % 1.2) + 0.1} count={36} />
          <DriverCar position={[-0.55, hop(t), 2.2]} rotation={0.15} driver={{...panic(t), ...oleg}} />
        </>
      ),
    };
  },

  luecke: (t, at) => {
    const gap = at("Die") - 0.05;
    const blink = at("Du") - 0.05;
    const on = Math.floor(t * 5) % 2 === 0;
    if (t < gap) {
      return {
        camera: mixVec([0, 1.6, 5.2], [0, 1.6, 4.6], ease(t, 0, gap)), target: [0, 1.3, 0], sign: "10 MIN VORHER",
        view: <ParkingLot neighbours={false}><DriverCar position={[0, hop(t), 0.3]} driver={{mood: "stolz", time: t, leftHand: WHEEL_LEFT, rightHand: WHEEL_RIGHT, ...oleg}} /></ParkingLot>,
      };
    }
    if (t < blink) {
      return {
        sky: "linear-gradient(#FFE9A8, #FFF9E3)", camera: mixVec([0, 3.0, 8.6], [0, 2.6, 7.2], ease(t, gap, blink)), target: [0, 1.2, 0],
        view: (
          <ParkingLot>
            <mesh position={[0, 3, 0]}><cylinderGeometry args={[0.45, 0.85, 6, 32, 1, true]} /><meshStandardMaterial color="#FFE680" emissive="#FFD23A" emissiveIntensity={0.7} transparent opacity={0.3} side={2} depthWrite={false} /></mesh>
            {Array.from({length: 12}, (_, i) => <Ball key={i} position={[Math.sin(i * 2.4 + t) * 0.7, (i * 0.37 + t * 0.6) % 3, Math.cos(i * 2.4) * 0.6]} radius={0.05} color="#FFF3B0" />)}
          </ParkingLot>
        ),
      };
    }
    return {
      camera: mixVec([0, 1.7, 2.6], [0, 1.68, 2.2], ease(t, blink, blink + 0.8)), target: [0, 1.5, 0.3],
      view: (
        <ParkingLot neighbours={false}>
          <DriverCar position={[0, 0, 0.3]} blink={on} driver={{mood: "stolz", swell: {eyes: 1.25}, time: t, leftHand: WHEEL_LEFT, rightHand: WHEEL_RIGHT, look: [0, 0.4], ...oleg}} />
          {[-1, 1].map((s) => <Ball key={s} position={[s * 0.12, 1.66 - ((t * 0.9 + (s > 0 ? 0.3 : 0)) % 0.6) * 0.4, 0.58]} radius={0.028} scale={[0.8, 1.3, 0.8]} color="#8FD6FF" roughness={0.05} />)}
          {[-0.62, 0.62].map((x) => <Ball key={x} position={[x, 1.2, 0.5]} radius={on ? 0.12 : 0.05} color="#FF8A00" />)}
        </ParkingLot>
      ),
    };
  },

  bobbycar: (t, at) => {
    const still = at("Boleg") - 0.05;
    const close = at("Mit") - 0.05;
    const slide = ease(t, -0.05, 0.3);
    return {
      camera: t > close ? mixVec([0, 1.1, 3.0], [0, 1.1, 2.3], ease(t, close, close + 0.5)) : mixVec([0, 1.9, 5.4], [0, 1.6, 4.4], ease(t, 0, close)),
      target: [0, t > close ? 0.95 : 0.9, 0.3], shake: t < still ? 0.1 : 0, lines: t < still, sign: t < still ? "ZACK!" : undefined,
      view: (
        <ParkingLot>
          <BobbyCar position={[mix(-3, 0, slide), 0, 0.3]} rotation={(1 - slide) * 5}>
            <group position={[0, 0.06, -0.18]} scale={0.85}><Person mood="trocken" sitting leftHand={[-0.14, 0.86, 0.38]} rightHand={[0.14, 0.86, 0.38]} time={t} {...boleg} /></group>
          </BobbyCar>
          {t < 1.2 ? <Smoke position={[-0.5, 0.1, 0.3]} time={t * 3} width={0.6} strength={0.6} count={10} /> : null}
        </ParkingLot>
      ),
    };
  },

  drauf: (t, at) => {
    const go = at("Du", 1) - 0.05;
    const land = at("drauf") - 0.02;
    if (t < go) {
      return {
        camera: mixVec([0, 1.7, 2.8], [0, 1.68, 1.7], ease(t, 0, at("Arschgeige") + 0.1)), target: [0, 1.62, 0.4], shake: 0.06, lines: true,
        view: <ParkingLot neighbours={false}><DriverCar position={[0, 0, 0.3]} driver={{...rage(t), ...oleg}} /></ParkingLot>,
      };
    }
    const down = ease(t, at("einfach"), land);
    const hit = t > land;
    return {
      camera: [0, 1.7, 5.4], target: [0, 1.3, 0], shake: hit ? 0.14 * (1 - ease(t, land, land + 0.4)) : 0.03, lines: true, flash: hit ? 0.5 * (1 - ease(t, land, land + 0.15)) : 0, sign: hit ? "RUMMS!" : undefined,
      view: (
        <ParkingLot>
          <DriverCar position={[0, mix(2.6, 0.32, down), 0.1]} driver={{...(hit ? {mood: "stolz", time: t, leftHand: WHEEL_LEFT, rightHand: WHEEL_RIGHT} as const : rage(t)), ...oleg}} />
          {hit ? (
            <>
              <Box size={[0.9, 0.16, 0.9]} position={[0, 0.1, 0.5]} color="#D1203A" />
              <group position={[0.62, 0.15, 1.15]} rotation={[0, 0, Math.sin(t * 14) * 0.35]}><Limb from={[0, 0, 0]} to={[0, 0.4, 0.05]} radius={0.06} color="#F0B48C" /><Ball position={[0, 0.5, 0.06]} radius={0.1} color="#F0B48C" /></group>
              <Smoke position={[0, 0.1, 0.9]} time={t * 2} width={1.2} strength={0.5} />
            </>
          ) : <BobbyCar position={[0, 0, 0.3]}><group position={[0, 0.06, -0.18]} scale={0.85}><Person mood="panik" sitting look={[0, 1]} leftHand={[-0.35, 1.5, 0.1]} rightHand={[0.35, 1.5, 0.1]} time={t} {...boleg} /></group></BobbyCar>}
        </ParkingLot>
      ),
    };
  },

  monster: (t, at) => {
    const truck = at("Mit") - 0.05;
    const crush = at("Und") - 0.05;
    const land = at("auf") + 0.1;
    if (t < crush) {
      const p = ease(t, 0, crush);
      return {
        camera: [0, 1.2, mix(6.6, 5.4, p)], target: [0, 1.75, 0], shake: 0.05 + p * 0.05, lines: t > truck, sign: t > truck ? "BRUMMM!" : undefined,
        view: <><Ground color="#6A7078" /><Skyline height={0.9} /><MonsterTruck position={[0, Math.abs(Math.sin(t * 9)) * 0.14, mix(-2.6, 0.3, p)]} time={t} driver={{mood: "stolz", time: t, leftHand: WHEEL_LEFT, rightHand: fist(t, 1), ...boleg}} /><Smoke position={[0, 0.1, mix(-4, -1, p)]} time={t * 2} width={2} strength={0.6} /></>,
      };
    }
    const down = clamp((t - crush) / (land - crush)) ** 2;
    const hit = ease(t, land, land + 0.1);
    return {
      camera: [0, 1.7, 6.6], target: [0, 1.75, 0], shake: hit ? 0.16 * (1 - ease(t, land, land + 0.5)) : 0.03, lines: true, flash: hit ? 0.5 * (1 - ease(t, land, land + 0.15)) : 0, sign: hit ? "KNIRSCH!" : undefined,
      view: (
        <ParkingLot>
          <DriverCar position={[0, 0, 0.5]} squash={mix(1, 0.38, hit)} driver={{mood: "panik", time: t, leftHand: fist(t, -1), rightHand: fist(t, 1), swell: {eyes: 1 + hit * 0.4}, ...oleg}} />
          <MonsterTruck position={[0, mix(4.2, 0.62, down), -0.75]} time={hit ? 0 : t} driver={{mood: "stolz", time: t, leftHand: WHEEL_LEFT, rightHand: fist(t, 1), ...boleg}} />
          {hit ? <Debris position={[0, 0.4, 1]} t={t - land} count={18} /> : null}
        </ParkingLot>
      ),
    };
  },

  walze: (t, at) => {
    const flat = at("Boleg") - 0.05;
    const nag = at("Und") - 0.05;
    if (t < flat) {
      const p = ease(t, 0, flat);
      return {
        camera: [0.6, 1.5, 6.2], target: [0, 1.35, 0], shake: 0.07, lines: true,
        view: (
          <>
            <Ground color="#6A7078" />
            <Skyline height={0.9} />
            <SteamRoller position={[0, 0, mix(-2.7, -0.7, p)]} time={t} driver={{...rage(t), ...oleg}} />
            <group position={[0, 0, 1.3]}><Person mood="panik" leftHand={fist(t, -1)} rightHand={fist(t, 1)} running time={t} {...boleg} /></group>
          </>
        ),
      };
    }
    return {
      camera: t > nag ? mixVec([0, 1.5, 3.4], [0, 1.5, 2.2], ease(t, nag, nag + 0.3)) : mixVec([0, 1.5, 4.6], [0, 1.4, 3.8], ease(t, flat, nag)), target: [0, t > nag ? 1.42 : 1.15, 0], shake: t > nag ? 0.03 : 0, lines: t > nag, sign: t > nag ? "BLA BLA BLA!" : undefined,
      view: (
        <>
          <Ground color="#6A7078" />
          <Skyline height={0.9} />
          <FlatPerson position={[0, 0, 0]} time={t} talk={t > nag ? yell(t) : 0} steam={false} leftHand={t > nag ? fist(t, -1) : [-0.55, 1.1, 0.1]} rightHand={t > nag ? fist(t, 1) : [0.55, 1.1, 0.1]} {...boleg} />
        </>
      ),
    };
  },

  flieger: (t, at) => {
    const throwIt = at("Und") - 0.05;
    const fold = ease(t, 0.2, at("Papierflieger") + 0.1);
    if (t < throwIt) {
      return {
        camera: mixVec([0, 1.6, 3.6], [0, 1.55, 3.1], ease(t, 0, throwIt)), target: [0, 1.4, 0.3], shake: 0.02, lines: fold < 1,
        view: (
          <>
            <Ground color="#6A7078" />
            <Skyline height={0.9} />
            <Person position={[0, 0, -0.3]} mood="stolz" look={[0, -0.3]} leftHand={[-0.35, 1.05 + Math.sin(t * 20) * 0.1 * (1 - fold), 0.5]} rightHand={[0.35, 1.05 - Math.sin(t * 20) * 0.1 * (1 - fold), 0.5]} time={t} {...oleg} />
            {fold < 0.55 ? <group position={[0, 0.75, 0.55]} rotation={[0, 0, fold * 9]} scale={0.45 * (1 - fold * 0.4)}><FlatPerson time={t * 2} leftHand={[-0.55, 1.1, 0.1]} rightHand={[0.55, 1.1, 0.1]} {...boleg} /></group> : <PaperPlane position={[0, 1.15, 0.7]} rotation={[0.35, 0.5, 0]} size={0.5} driver={{time: t, leftHand: DOWN_LEFT, rightHand: DOWN_RIGHT, talk: yell(t), ...boleg}} />}
          </>
        ),
      };
    }
    const s = t - throwIt;
    const loop = Math.max(0, s - 0.5);
    return {
      camera: [0, 1.9, 5.6], target: [0, 1.75, 0], shake: 0.03, lines: true, sign: s > 0.3 ? "TSCHÜÜÜSS!" : undefined,
      view: (
        <>
          <Ground />
          <Skyline height={0.9} />
          <Clouds time={t} />
          <PaperPlane position={[Math.sin(loop * 4) * 0.6, 1.4 + loop * 0.75 + Math.sin(loop * 7) * 0.2, 1.8 - s * 1.7]} rotation={[0.55, 0.3 + Math.sin(s * 5) * 0.5, Math.sin(loop * 6) * 0.9]} size={0.95} driver={{time: t, talk: yell(t), leftHand: fist(t, -1), rightHand: fist(t, 1), ...boleg}} />
        </>
      ),
    };
  },

  zurueck: (t, at) => {
    const ship = at("Mit") - 0.1;
    if (t < ship) {
      return {
        camera: mixVec([0, 1.5, 2.6], [0, 1.5, 2.1], ease(t, 0, ship)), target: [0, 1.4, 0], shake: 0.03 + t * 0.05,
        view: <><Ground color="#6A7078" /><Skyline height={0.9} /><Person mood={t > 0.5 ? "panik" : "stolz"} look={t > 0.5 ? [0, 0.3] : [0, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} /></>,
      };
    }
    const s = t - ship;
    const p = ease(s, 0, 2.2);
    return {
      camera: [0.2, 2.8, 7.2], target: [0.1, 1.8, 0], shake: 0.08 + p * 0.1, lines: true, sign: s > 1.3 ? "TUUUUT!" : undefined,
      view: (
        <>
          <Ground color="#6A7078" />
          <FallingCity t={s} />
          <Carrier position={[mix(2.2, 0.9, p), 0, mix(-5, -1.9, p)]} rotation={-0.4} time={t} size={1.1}><group position={[0, 1.9, 1.7]} scale={0.8}><Person {...rage(t)} {...boleg} cap="#FFFFFF" /></group></Carrier>
          <Debris position={[0, 1, 0]} t={Math.max(0, s - 0.4)} count={50} />
          <group position={[-0.5, 0, 2.3 + p * 0.3]}><Person {...panic(t)} running {...oleg} /></group>
        </>
      ),
    };
  },

  dom: (t, at) => {
    const park = at("Und") - 0.05;
    if (t < park) {
      const lift = ease(t, at("Kölner") - 0.2, at("Dom") + 0.1);
      return {
        camera: mixVec([0, 1.4, 5.6], [0, 1.5, 7.6], lift), target: mixVec([0, 1.5, 0], [0, 2.6, 0], lift), shake: 0.03 + lift * 0.05, lines: true,
        view: (
          <>
            <Ground />
            <Skyline height={0.6} />
            <Person position={[0, 0, 0.5]} mood="wut" talk={yell(t)} leftHand={[-0.42, mix(1.0, 1.95, lift), 0.1]} rightHand={[0.42, mix(1.0, 1.95, lift), 0.1]} time={t} {...oleg} />
            <Cathedral position={[0, mix(-3, 2.0, lift), 0.3]} time={0} size={0.95} />
            <Debris position={[0, 0.2, 0.6]} t={lift * 0.7} count={24} />
          </>
        ),
      };
    }
    const p = ease(t, park, at("ein") + 0.4);
    const hit = at("ein") + 0.4;
    const bump = t > hit;
    return {
      camera: [0.3, 1.9, 7.4], target: [0, 2.0, 0], shake: bump ? 0.12 * (1 - ease(t, hit, hit + 0.5)) : 0.03, lines: bump, sign: bump ? "PASST!" : Math.floor(t * 4) % 2 ? "PIEP!" : undefined,
      view: (
        <ParkingLot>
          <Cathedral position={[mix(0.75, 0, p), 0, mix(1.9, 0.1, p)]} rotation={mix(-0.9, 0, p)} size={1.05} time={t} reverse>
            <group position={[0, 0.9, 0.72]} scale={0.62}><Person mood="stolz" legs={false} look={[0.9, 0]} leftHand={WHEEL_LEFT} rightHand={[0.5, 1.25, 0.1]} time={t} {...oleg} /></group>
            <mesh position={[0, 1.55, 1.03]} rotation={[-0.5, 0, 0]}><torusGeometry args={[0.17, 0.03, 10, 28]} /><meshStandardMaterial color="#22252B" /></mesh>
          </Cathedral>
          {bump ? <Smoke position={[0, 0.1, 0.8]} time={t * 2} width={1.6} strength={0.5} /> : null}
        </ParkingLot>
      ),
    };
  },

  europa: (t, at) => {
    const crack = at("Knack") - 0.05;
    if (t < crack) {
      const push = Math.sin(t * 20) * 0.05 + ease(t, at("drückt"), crack) * 0.12 * Math.sin(t * 9);
      return {
        camera: [0, 2.0, mix(7.6, 6.9, ease(t, 0, crack))], target: [0, 1.7, 0], shake: 0.05 + t * 0.05, lines: true,
        view: (
          <>
            <Ground color="#6A7078" />
            <Skyline height={0.9} />
            <group position={[-1.1 + push, 0, -0.4]} rotation={[0, 0.9, 0]} scale={0.8}><Cathedral position={[0, 0, -0.5]} time={t} /></group>
            <group position={[2.3 + push, 0, -1]} rotation={[0, -0.95, 0]} scale={0.75}><Carrier position={[0, 0, -1]} time={t} /></group>
            <group position={[-0.5, 0, 1.6]} rotation={[0, 0.9, -0.12]}><Person {...rage(t)} leftHand={[-0.2, 1.2, 0.5]} rightHand={[0.2, 1.2, 0.5]} {...oleg} /></group>
            <group position={[0.5, 0, 1.6]} rotation={[0, -0.9, 0.12]}><Person {...rage(t)} leftHand={[-0.2, 1.2, 0.5]} rightHand={[0.2, 1.2, 0.5]} {...boleg} /></group>
          </>
        ),
      };
    }
    const drift = ease(t, at("Europa"), at("ab") + 0.5);
    return {
      sky: "linear-gradient(#1C6FA6, #3FA7D6)", camera: [0, 0.2, 7.2], target: [0, 0.2, 0], shake: 0.16 * (1 - ease(t, crack, crack + 0.6)) + 0.02, lines: true, flash: 0.7 * (1 - ease(t, crack, crack + 0.2)), sign: t < at("Europa") ? "KNACK!" : undefined,
      view: (
        <>
          <Europe position={[-drift * 0.55, 0.3 + Math.sin(t * 5) * 0.04, 0]} rotation={[-0.35, 0, drift * 0.28 + Math.sin(t * 6) * 0.03]} size={0.98} />
          <group position={[2.35 + drift * 0.6, 0.4, 0]} rotation={[-0.35, 0, 0]}><Box size={[1.6, 3.4, 0.3]} color="#C9A97A" /></group>
          {Array.from({length: 9}, (_, i) => <Limb key={i} from={[1.35 + (i % 2) * 0.16 + drift * 0.3, 2 - i * 0.42, 0.45]} to={[1.35 + ((i + 1) % 2) * 0.16 + drift * 0.3, 1.58 - i * 0.42, 0.45]} radius={0.035} color={drift > 0.1 ? "#CDEBFA" : "#22252B"} />)}
          <group position={[-0.1 - drift * 0.55, 0.45, 0.45]} scale={0.24}><Cathedral position={[-0.9, 0, 0]} time={t} /><group position={[1.2, 0, 0]} scale={0.6}><Carrier position={[0, 0, 0]} time={t} /></group></group>
          <Debris position={[1.4, 0.3, 0.5]} t={t - crack} count={30} />
        </>
      ),
    };
  },

  tor: (t, at) => {
    const kick = at("Sizilien") + 0.1;
    const goal = at("Tor") - 0.02;
    const cheer = at("Tooor") - 0.05;
    const back = ease(t, 0, at("tritt") + 0.05);
    const swing = -0.6 * back + 1.5 * ease(t, at("tritt") + 0.1, kick + 0.05) - 0.9 * ease(t, kick + 0.1, kick + 0.6);
    const fly = clamp((t - kick) / (goal - kick));
    if (t < cheer) {
      return {
        camera: mixVec([0, 1.5, 6.2], [0.3, 1.5, 6.8], fly), target: [0.1, 1.5, 0], shake: fly > 0 ? 0.08 : 0.02, lines: fly > 0, sign: t > kick && t < goal ? "WUMMS!" : undefined,
        view: (
          <>
            <Box size={[60, 0.3, 50]} position={[0, -0.15, -12]} color={SEA} />
            <Goal position={[0.85, 0, -2.2]} rotation={-0.3} bulge={fly >= 1 ? 0.5 : 0} />
            <ItalyBoot position={[-0.75, 2.5, 0]} swing={swing} time={t} size={0.95} />
            <Sicily position={fly > 0 ? mixVec([-0.1, 0.45, 0.3], [0.8, 0.85, -2.4], fly).map((v, i) => (i === 1 ? v + Math.sin(fly * Math.PI) * 1.1 : v)) as Vec3 : [-0.1, 0.45, 0.3]} spin={fly * 14} size={mix(1, 0.85, fly)} />
          </>
        ),
      };
    }
    return {
      sky: SPACE, camera: [0, 1.6, 6.4], target: [0, 1.65, 0], shake: 0.1, lines: true, sign: "1 : 0",
      view: (
        <>
          <Stars />
          <ItalyBoot position={[0.1, 3.1 + bounce(t) * 0.5, -0.6]} swing={Math.sin(t * 9) * 0.3} time={t} happy size={0.85} />
          {[-0.95, 0.95].map((x, i) => <Alien key={x} position={[x, bounce(t + i * 0.1) * 0.4, 0.7]} time={t} talk={1} />)}
          {[-0.5, 0.5].map((x, i) => <group key={x} position={[x, bounce(t + i * 0.2) * 0.4, 1.2]}><Person mood="panik" talk={yell(t)} leftHand={[-0.45, 1.7, 0.1]} rightHand={[0.45, 1.7, 0.1]} time={t} shirt={i ? "#2A7FC1" : "#D1203A"} pants="#FFFFFF" hair="#3B2A20" /></group>)}
          <group position={[0, bounce(t + 0.3) * 0.3, 0.4]}><Soldier position={[0, 0, 0]} time={t} talk={1} /></group>
          <Confetti position={[0, 0.8, 0.5]} time={t} count={110} force={1.1} />
        </>
      ),
    };
  },

  oma: (t, at) => {
    const comes = at("Da") - 0.05;
    const roll = at("Mit") - 0.05;
    const park = at("Und") - 0.05;
    const rude = at("ein") + 0.45;
    if (t < comes) {
      return {
        camera: mixVec([0, 2.0, 5.8], [0, 1.8, 5.2], ease(t, 0, comes)), target: [0, 1.05, 0],
        view: (
          <ParkingLot>
            {[-1, 1].map((s) => <group key={s} position={[s * 0.62, 0, 1.3]} rotation={[0, -s * 0.5, 0]}><Person burnt bald={s < 0} mood="stolz" leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...(s < 0 ? oleg : boleg)} /></group>)}
          </ParkingLot>
        ),
      };
    }
    if (t < park) {
      return {
        camera: t > roll ? mixVec([0.2, 1.3, 3.4], [0.2, 1.3, 2.9], ease(t, roll, park)) : [0, 1.5, 4.6], target: [0, 1.1, 0], sign: t > roll && Math.floor(t * 4) % 2 ? "PIEP!" : undefined,
        view: <><Ground color="#6A7078" /><Skyline height={0.9} /><Granny position={[t > roll ? 0 : mix(-1.6, 0, ease(t, comes, roll)), Math.abs(Math.sin(t * 7)) * 0.03, 0]} rotation={t > roll ? 0.25 : 0.9} time={t} /></>,
      };
    }
    if (t < rude) {
      const p = ease(t, park, at("ein") + 0.3);
      return {
        camera: [0, 1.8, 5.4], target: [0, 1.1, 0], sign: Math.floor(t * 4) % 2 ? "PIEP!" : undefined,
        view: (
          <ParkingLot>
            <Granny position={[0, 0, mix(2.2, 0, p)]} time={t} />
            {[-1, 1].map((s) => <group key={s} position={[s * 0.95, 0, 1.6]} rotation={[0, -s * 0.6, 0]}><Person burnt bald={s < 0} mood="panik" look={[-s * 0.9, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...(s < 0 ? oleg : boleg)} /></group>)}
          </ParkingLot>
        ),
      };
    }
    return {
      camera: mixVec([0.1, 1.5, 3.2], [0.16, 1.5, 2.7], ease(t, rude, rude + 0.3)), target: [0.16, 1.38, 0.1], sign: "MEINS.",
      view: <ParkingLot><Granny position={[0, 0, 0]} time={t} rude /></ParkingLot>,
    };
  },

  sonntag: (t, at) => {
    const want = at("Du") - 0.05;
    const day = at("Es") - 0.05;
    const shut = at("Alles") - 0.05;
    const pop = at("zu") + 0.45;
    const granny = pop + 0.95;
    if (t < want) {
      return {
        camera: mixVec([0, 1.5, 2.6], [0, 1.5, 2.1], ease(t, 0, want)), target: [0, 1.4, 0],
        view: <ParkingLot neighbours={false}><Person bald burnt mood="trocken" leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} /></ParkingLot>,
      };
    }
    if (t < day) {
      const p = ease(t, want, day);
      return {
        camera: [0, 1.6, 5.2], target: [0, 1.4, 0],
        view: <><Ground color="#A9AEB3" /><ClosedShop position={[0, 0, -2.4]} /><group position={[0, 0, mix(1.9, 0.2, p)]} rotation={[0, Math.PI - 0.5, 0]}><Person bald burnt mood="stolz" running leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} /></group></>,
      };
    }
    if (t < shut) {
      return {
        camera: mixVec([0, 1.95, 2.6], [0, 2.0, 1.8], ease(t, day, shut)), target: [0, 1.98, -2.2],
        view: <><Ground color="#A9AEB3" /><ClosedShop position={[0, 0, -2.4]} /></>,
      };
    }
    if (t < pop) {
      const grow = ease(t, at("zu"), pop);
      const twitch = Math.sin(t * 40) > 0.4 ? 0.25 : 0;
      return {
        camera: mixVec([0, 1.5, 2.5], [0, 1.52, 2.1], grow), target: [0, 1.45, 0], shake: 0.03 + grow * 0.12, lines: true,
        view: <><Ground color="#A9AEB3" /><ClosedShop position={[0, 0, -2.4]} /><Person bald mood="wut" talk={yell(t)} swell={{eyes: 1.1 + twitch + grow * 0.5, head: 1 + grow * 0.3, cheeks: grow * 0.6}} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} /></>,
      };
    }
    const s = t - pop;
    return {
      camera: mixVec([0, 1.5, 4.0], [0, 1.45, 4.4], ease(t, pop, granny)), target: [0, 1.3, 0], shake: 0.18 * (1 - ease(s, 0, 0.6)), lines: s < 0.7, flash: 0.9 * (1 - ease(s, 0, 0.2)), sign: t > granny ? "TJA." : s < 0.8 ? "BUMM!" : undefined,
      view: (
        <>
          <Ground color="#A9AEB3" />
          <ClosedShop position={[0, 0, -2.4]} />
          <Person position={[t > granny ? -0.4 : 0, 0, 0]} bald burnt mood="trocken" look={t > granny ? [0.9, 0] : [0, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <Explosion position={[0, 1.5, 0.3]} t={s} size={1.3} />
          {t < granny + 0.3 ? <Confetti position={[0, 1.4, 0]} time={s + 0.1} count={70} force={0.9} /> : null}
          {t > granny ? <Granny position={[mix(1.9, 0.5, ease(t, granny, granny + 0.45)), 0, 0.5]} rotation={-0.25} time={t} milk /> : null}
        </>
      ),
    };
  },
};
