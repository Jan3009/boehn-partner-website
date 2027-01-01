import {boleg, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Building, Ground, Road, Ruins, Skyline} from "../../three/City";
import {Garden, Smoke} from "../../three/Garden";
import {Bathtub, Car, Clippings, Cow, Cup, Fish, FlyingMower, LuxuryMower, Mountain, Mower, MownPlain, ParkingSign, Puff, TallGrass} from "../../three/Mower";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Person} from "../../three/Person";
import {Hammer} from "../../three/Props";
import {Duck} from "../../three/Room";
import {Debris, Earth, Explosion, Stars} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const FACING = -Math.PI / 2;
const SPACE = "linear-gradient(#05060F, #1A1D42)";
const fist = (t: number, side: number): Vec3 => [side * 0.44, 1.45 + Math.sin(t * 24) * 0.13 * side, 0.2];

/** Umgebaut in der Einfahrt: Motor, zwei Motoren, Turbine. */
const Workshop = ({t, engines, turbine}: {t: number; engines: number; turbine: number}) => {
  const swing = Math.abs(Math.sin(t * 13));
  return (
    <>
      <Garden />
      <group position={[-0.25, 0, 0.9]} rotation={[0, -0.6, 0]} scale={1.15}><Mower engines={engines} turbine={turbine} time={turbine ? t : 0} /></group>
      <Person position={[0.45, 0, 0.1]} mood="stolz" look={[-0.7, -0.7]} leftHand={[-0.3, 1.15 + swing * 0.25, 0.4]} rightHand={DOWN_RIGHT} time={t} {...oleg} />
      <Hammer position={[0.15, 1.2 + swing * 0.25, 0.52]} rotation={[0.2, 0, 0.5 - swing * 0.7]} size={1.2} />
    </>
  );
};

export const SCENES: Record<string, SceneFunction> = {
  rasen: (t, at) => {
    const doubt = at("Denkst") - 0.05;
    const push = Math.sin(t * 5) * 0.05;
    if (t > doubt) {
      return {
        camera: mixVec([0, 1.5, 2.0], [0, 1.47, 1.45], ease(t, doubt, doubt + 0.5)),
        target: [0, 1.42, 0.3],
        view: <><Garden /><Person position={[0, 0, 0.3]} mood="trocken" leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} /></>,
      };
    }
    return {
      camera: mixVec([0, 1.7, 5.6], [-0.15, 1.5, 4.5], ease(t, 0, doubt)),
      target: [-0.18, 1.05, 0.4],
      lines: t > at("fertig"),
      view: (
        <>
          <Garden />
          <TallGrass />
          <group position={[push, 0, 0.5]} rotation={[0, -0.5, 0]}>
            <group position={[0.35, 0, 0]}><Mower time={t * 0.2} /></group>
            <Person position={[-0.72, 0, 0]} rotation={1.0} mood="stolz" leftHand={[-0.1, 0.96, 0.36]} rightHand={[0.28, 0.96, 0.3]} time={t} {...oleg} />
          </group>
        </>
      ),
    };
  },

  neu: (t, at) => {
    const big = at("Größer") - 0.05;
    const loud = at("Lauter") - 0.05;
    const cup = at("Mit") - 0.05;
    const rage = at("Dieser") - 0.05;
    if (t > rage) {
      return {
        camera: mixVec([0, 1.5, 2.5], [0, 1.47, 1.6], ease(t, rage, at("Angeber"))),
        target: [0, 1.42, 0.3],
        shake: 0.02,
        lines: true,
        view: <><Garden /><Person position={[0, 0, 0.3]} mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} /></>,
      };
    }
    const noisy = t > loud && t < cup;
    return {
      camera: t > cup ? mixVec([0.55, 1.35, 2.6], [0.52, 1.2, 1.9], ease(t, cup, at("Getränkehalter") + 0.2)) : noisy ? [0.1, 1.2, 3.6] : t > big ? [0, 0.6, 3.9] : mixVec([0, 1.5, 5.6], [0, 1.4, 4.6], ease(t, 0, big)),
      target: t > cup ? [0.48, 1.02, 0.5] : t > big ? [0, 1.15, 0] : [0, 1.15, 0],
      shake: noisy ? 0.06 : 0,
      lines: t > big,
      view: (
        <>
          <Garden />
          <LuxuryMower time={t} />
          <Person position={[0, 0.32, -0.35]} mood="trocken" sitting look={[0, 0]} leftHand={[-0.15, 0.72, 0.62]} rightHand={[0.15, 0.72, 0.62]} time={t} {...boleg} />
          {noisy ? <Smoke position={[0, 0.5, -0.9]} time={t * 2} width={1.8} strength={0.6} count={20} /> : null}
          {t > cup ? <Cup position={[0.46, 0.86, 0.45]} time={t} /> : null}
        </>
      ),
    };
  },

  umbau: (t, at) => {
    const one = at("Motorradmotor") - 0.1;
    const two = at("zwei") - 0.1;
    const jet = at("eine") - 0.05;
    const size = ease(t, jet, at("Flugzeugturbine") + 0.1);
    return {
      camera: t > jet ? mixVec([0, 1.3, 3.0], [-0.05, 1.3, 4.4], size) : t > two ? [0.05, 1.2, 3.7] : t > one ? [0.05, 1.2, 3.9] : mixVec([0, 1.5, 4.6], [0, 1.4, 3.7], ease(t, 0, one)),
      target: [0.05, 1.05, 0.5],
      shake: 0.01 + size * 0.03,
      lines: t > jet,
      view: <Workshop t={t} engines={t > two ? 2 : t > one ? 1 : 0} turbine={size * 0.95} />,
    };
  },

  schnur: (t, at) => {
    const nothing = at("Nichts") - 0.05;
    const again = at("Du", 2) - 0.05;
    const oh = at("Ach") - 0.05;
    const pull = t < nothing ? ease(t, at("ziehst"), at("Schnur")) : t > again ? ease(t, at("ziehst", 2), at("nochmal")) : 0;
    const hand: Vec3 = [-0.28 + pull * 0.55, 0.95 + pull * 0.45, 0.45 - pull * 0.2];
    const world: Vec3 = [0.5 + hand[0], hand[1], 0.1 + hand[2]];
    const on = t > oh;
    if (on) {
      return {
        camera: t > at("Scheiße") - 0.05 ? [0.5, 1.48, 1.55] : [0.1, 1.3, 3.0],
        target: t > at("Scheiße") - 0.05 ? [0.5, 1.42, 0.1] : [0, 1.05, 0.5],
        shake: 0.05,
        lines: true,
        view: (
          <>
            <Garden />
            <group position={[-0.25, 0, 0.9]} rotation={[0, -0.6, 0]}><Mower engines={2} turbine={0.95} thrust={0.35 + (t - oh) * 0.5} time={t} /></group>
            <Person position={[0.5, 0, 0.1]} mood="panik" look={[-0.8, -0.3]} leftHand={[-0.42, 1.6 + Math.sin(t * 24) * 0.08, 0.1]} rightHand={[0.42, 1.6 - Math.sin(t * 24) * 0.08, 0.1]} time={t} {...oleg} />
            <Smoke position={[0, 0.1, 0.3]} time={t * 2} width={2.4} strength={0.55} count={20} />
          </>
        ),
      };
    }
    return {
      camera: t > nothing && t < again ? [0.15, 1.35, 3.4] : [0.05, 1.45, 3.9],
      target: [0.15, 1.1, 0.5],
      view: (
        <>
          <Garden />
          <group position={[-0.25, 0, 0.9]} rotation={[0, -0.6, 0]}><Mower engines={2} turbine={0.95} time={0} /></group>
          <Person position={[0.5, 0, 0.1]} mood={t > nothing ? (t > again ? "wut" : "trocken") : "stolz"} {...(t > again ? {talk: yell(t)} : {})} look={[-0.7, -0.6]} leftHand={hand} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <Limb from={[-0.05, 0.7, 0.85]} to={world} radius={0.012} color="#FFFFFF" />
          {t > nothing && t < again ? <Puff position={[-0.5, 0.9, 0.6]} time={t} /> : null}
        </>
      ),
    };
  },

  los: (t, at) => {
    const fence = at("Zaun") - 0.1;
    const house = at("Haus") - 0.1;
    const second = at("Bolegs") - 0.05;
    const inHouse = t > second;
    const hit = inHouse ? house : fence;
    const gone = t > hit;
    return {
      camera: inHouse ? [0.3, 1.5, 6.4] : mixVec([0.2, 1.3, 4.8], [0.2, 1.4, 5.6], ease(t, 0, 1)),
      target: [0, 1.15, 0],
      shake: gone ? 0.08 : 0.04,
      lines: true,
      view: (
        <>
          <MownPlain offset={t * 11} />
          <group position={[0.35, 0, 0.3]}><FlyingMower time={t} mood="panik" look={[0.5, 0]} /></group>
          <Clippings time={t} />
          {!inHouse ? Array.from({length: 12}, (_, i) => (gone ? null : <Box key={i} size={[0.05, 1.2, 0.2]} position={[mix(7, 1.1, Math.min(1, t / fence)), 0.6, -1.6 + i * 0.25]} color={i % 2 ? "#F4E7CF" : "#EAD9BA"} />)) : gone ? null : <Building position={[mix(5, 1.7, ease(t, second, house)), 0, -0.6]} size={[1.9, 2.2, 1.6]} />}
          {gone ? <Debris position={[0.8, 0.9, 0.4]} t={t - hit} count={34} /> : null}
          {inHouse ? <Explosion position={[1.0, 1.1, -0.4]} t={t - house} size={1.5} /> : null}
        </>
      ),
    };
  },

  wanne: (t, at) => {
    const says = at("Es") - 0.05;
    return {
      camera: t > says ? mixVec([0, 1.3, 2.6], [0, 1.28, 2.0], ease(t, says, says + 0.5)) : mixVec([0.1, 1.7, 5.4], [0.05, 1.5, 4.2], ease(t, 0, says)),
      target: t > says ? [0, 1.15, 0] : [0, 0.95, 0],
      view: (
        <>
          <MownPlain />
          <Ruins count={34} width={4.5} depth={3} z={-0.6} />
          <Smoke position={[0.9, 0.1, -1]} time={t} width={1.5} strength={0.4} />
          <Person position={[0, -0.22, -0.05]} legs={false} mood="trocken" talk={t > says ? 0.2 + yell(t) * 0.5 : 0} leftHand={[-0.42, 0.98, 0.3]} rightHand={[0.36, 1.35, 0.2]} time={t} {...boleg} shirt="#F0B48C" cap="#F06BA8" />
          <Limb from={[0.36, 1.1, 0.18]} to={[0.3, 1.5, 0.2]} radius={0.02} color="#C58B4E" />
          <Ball position={[0.29, 1.56, 0.2]} radius={0.08} scale={[0.7, 1.4, 0.7]} color="#FFFFFF" />
          <Bathtub position={[0, 0, 0.1]} time={t} />
        </>
      ),
    };
  },

  bremse: (t, at) => {
    const none = at("Da") - 0.05;
    const idiot = at("Vollidiot") - 0.05;
    return {
      camera: t > none ? mixVec([-0.6, 1.6, 3.6], [-0.55, 1.55, 2.6], ease(t, none, idiot)) : [0.2, 1.4, 5.6],
      target: t > none ? [-0.35, 1.1, -0.2] : [0, 1.1, 0],
      shake: 0.05,
      lines: true,
      view: (
        <>
          <MownPlain offset={t * 13} />
          <group position={[0.35, 0, 0.3]}><FlyingMower time={t} mood="panik" look={t > none ? [0.9, 0.3] : [0.5, 0]} /></group>
          <Clippings time={t} />
        </>
      ),
    };
  },

  bayern: (t, at) => {
    const country = at("Du", 2) - 0.05;
    const inBavaria = t > country;
    const time = inBavaria ? t - country : t;
    return {
      camera: [0.2, 1.7, 6.2],
      target: [0, 1.35, 0],
      shake: 0.045,
      lines: true,
      view: (
        <>
          {inBavaria ? (
            <>
              <MownPlain offset={t * 11} />
              {[-4, 0, 4].map((x, i) => <Ball key={x} position={[x - (time * 1.2), -0.6, -6]} radius={2.3} scale={[1.5, 0.9, 1]} color={i % 2 ? "#5DA34F" : "#6DB35E"} roughness={1} />)}
            </>
          ) : <><Ground color="#8CCB6E" /><Skyline offset={t * 6} height={0.7} /><Road z={0.2} offset={t * 11} width={3} /></>}
          <group position={[0.35, 0, 0.3]}><FlyingMower time={t} mood="panik" look={[0.5, 0]} /></group>
          {[0, 1, 2, 3].map((i) => {
            const p = time * 1.15 - i * 0.28;
            if (p < 0 || p > 1.25) return null;
            const spot: Vec3 = [mix(1.3, -1.4, p) + (i % 2) * 0.3, 0.6 + Math.sin(Math.min(1, p) * Math.PI) * 2.1, -0.5 - (i % 2) * 0.8];
            const spin: Vec3 = [p * 4, i, p * 6];
            return inBavaria ? <Cow key={i} position={spot} rotation={spin} /> : <Car key={i} position={spot} rotation={spin} color={["#3E7CC2", "#F2C230", "#D1495B", "#FFFFFF"][i]} />;
          })}
          <Clippings time={t} color={inBavaria ? "#6DB35E" : "#565B63"} />
        </>
      ),
    };
  },

  berg: (t, at) => {
    const slice = at("Spitze") - 0.05;
    const parked = at("Jetzt") - 0.05;
    const cut = Math.max(0, Math.min(1, (t - slice) / 0.8));
    if (t > parked) {
      return {
        camera: mixVec([0, 4.3, 3.2], [0.05, 4.0, 2.5], ease(t, parked, parked + 1.4)),
        target: [0, 2.95, -1],
        view: (
          <>
            <Ground />
            {[-4, 4].map((x) => <Mountain key={x} position={[x, -0.6, -6]} cut={0} />)}
            <Mountain position={[0, 0, -1]} cut={1} />
            <group position={[0, 2.63, -1]} scale={0.42}>
              <ParkingSign position={[0.1, 0, -1.7]} />
              <Car position={[-1.0, 0, 0]} rotation={[0, 1.3, 0]} color="#D1495B" />
              <Car position={[0, 0, 0.1]} rotation={[0, 1.57, 0]} color="#F2C230" />
              <Car position={[1.0, 0, 0]} rotation={[0, 1.8, 0]} color="#3E7CC2" />
            </group>
          </>
        ),
      };
    }
    return {
      camera: [0, 2.6, 7.4],
      target: [0, 2.0, -1],
      shake: t > slice ? 0.06 : 0.02,
      lines: t > slice,
      view: (
        <>
          <Ground />
          {[-4.2, 4.2].map((x) => <Mountain key={x} position={[x, -0.6, -6]} cut={0} />)}
          <Mountain position={[0, 0, -1.4]} cut={cut} />
          <FlyingMower position={[mix(-3.6, 2.9, Math.min(1, t / (slice + 0.7))), mix(1.1, 2.9, ease(t, 0, slice)), 0.4]} rotation={-0.3} scale={0.72} time={t} mood="panik" />
        </>
      ),
    };
  },

  meer: (t, at) => {
    const fish = at("Die") - 0.05;
    if (t > fish) {
      return {
        camera: mixVec([0, 0.95, 4.6], [0, 0.85, 3.9], ease(t, fish, fish + 0.8)),
        target: [0, 0.45, 0],
        view: (
          <>
            <Box size={[30, 0.3, 30]} position={[0, -0.05, -8]} color="#2F83D6" />
            <Fish position={[-0.52, 0.42, 0]} color="#F28A3A" time={t} />
            <Fish position={[0.06, 0.55, -0.35]} color="#8C7AD1" time={t} />
            <Fish position={[0.55, 0.36, 0.1]} color="#4FB88A" time={t} />
          </>
        ),
      };
    }
    return {
      camera: [0.2, 1.6, 5.9],
      target: [0, 1.15, 0],
      shake: 0.045,
      lines: t > at("Egal"),
      view: (
        <>
          <Box size={[40, 0.3, 40]} position={[0, -0.1, -10]} color="#2F83D6" />
          {Array.from({length: 22}, (_, i) => <Ball key={i} position={[((i * 1.7 - t * 9 + 200) % 14) - 7, 0.03, -5 + (i % 7) * 1.1]} radius={0.3} scale={[1.8, 0.25, 0.5]} color="#7FC0F2" />)}
          <group position={[0.35, 0.1, 0.3]}><FlyingMower time={t} mood={t > at("Egal") && t < at("Du") ? "wut" : "panik"} talk={t > at("Egal") && t < at("Du") ? yell(t) : 0} look={[0.5, 0]} /></group>
          <Clippings time={t} color="#BFE6F8" />
        </>
      ),
    };
  },

  welt: (t, at) => {
    const back = at("Und") - 0.05;
    const crash = at("krachst");
    if (t < back) {
      const angle = Math.PI * 0.8 - (t / back) * Math.PI * 1.9;
      const r = 1.72;
      return {
        sky: SPACE,
        camera: [0, 0.3, 10],
        target: [0, 0.2, 0],
        view: (
          <>
            <Stars />
            <Earth position={[0, 0, 0]} radius={1.3} time={t * 3} />
            <group position={[Math.cos(angle) * r * 0.82, Math.sin(angle) * r, 0.5]} rotation={[0, 0, angle - Math.PI / 2]} scale={0.34}>
              <FlyingMower time={t} rotation={-0.3} mood="panik" />
            </group>
          </>
        ),
      };
    }
    const hit = t > crash;
    return {
      camera: [0.1, 1.6, 5.2],
      target: [0, 1.1, 0.2],
      shake: hit ? 0.1 * (1 - ease(t, crash, crash + 1)) : 0.03,
      lines: true,
      flash: ease(t, crash - 0.03, crash + 0.03) * (1 - ease(t, crash + 0.08, crash + 0.3)),
      view: (
        <>
          <MownPlain />
          {hit ? (
            <>
              <Explosion position={[0, 0.8, 0.3]} t={t - crash} size={1.8} />
              <Debris position={[0, 0.5, 0.5]} t={t - crash} count={36} />
              <Smoke position={[0, 0, 0.3]} time={t} width={2} strength={0.6} count={22} />
              <Person position={[0, -0.25, 0.1]} mood="panik" burnt legs={false} leftHand={[-0.42, 1.6, 0.1]} rightHand={[0.42, 1.6, 0.1]} time={t} {...oleg} />
            </>
          ) : <group position={[mix(-3, -0.2, ease(t, back, crash)), mix(1.8, 0.1, ease(t, back, crash)), 0.3]} rotation={[0, 0, -0.35]}><FlyingMower time={t} mood="panik" /></group>}
        </>
      ),
    };
  },

  platt: (t, at) => {
    const proud = at("Du") - 0.05;
    return {
      camera: t > proud ? mixVec([0, 1.45, 3.0], [0, 1.45, 2.0], ease(t, proud, at("Bolle"))) : mixVec([0, 2.0, 4.2], [0, 3.1, 7.5], ease(t, 0, proud)),
      target: t > proud ? [0, 1.38, 0] : [0, 1.0, 0],
      lines: t > proud,
      view: (
        <>
          <MownPlain />
          <Person mood="stolz" burnt look={t > proud ? [0, 0] : [Math.sin(t * 3), 0]} leftHand={[-0.3, 0.72, 0.05]} rightHand={[0.3, 0.72, 0.05]} time={t} {...oleg} />
          <group position={[-0.95, 0.05, -0.7]} rotation={[0, 0.5, 0.5]}><Mower engines={2} turbine={1} time={0} /></group>
          <Smoke position={[-0.95, 0.5, -0.7]} time={t} width={0.5} strength={0.4} count={9} />
        </>
      ),
    };
  },

  halm: (t, at) => {
    const points = at("Er") - 0.05;
    const blade = at("Ein") - 0.05;
    const x = mix(2.0, 0.55, ease(t, 0, points - 0.1));
    return {
      camera: t > blade ? mixVec([0.05, 0.75, 2.6], [0.05, 0.5, 1.75], ease(t, blade, blade + 0.9)) : t > points ? [0, 1.4, 5.0] : mixVec([0, 1.5, 5.4], [0, 1.5, 4.2], ease(t, 0, points)),
      target: t > blade ? [0.05, 0.3, 0.9] : t > points ? [0, 1.0, 0.2] : [0, 1.1, 0],
      view: (
        <>
          <MownPlain />
          <Person position={[-0.6, 0, 0]} mood={t > points ? "panik" : "stolz"} burnt look={t > points ? [0.7, -1] : [0.8, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <Person position={[x, 0, 0]} mood="trocken" look={t > points ? [-0.7, -1] : [-0.8, 0]} leftHand={t > points ? [-0.38, 0.85, 0.5] : DOWN_LEFT} rightHand={DOWN_RIGHT} running={t < points - 0.1} time={t} {...boleg} shirt="#F7F4EC" pants="#F7F4EC" cap="#F06BA8" />
          <Limb from={[x, 0.72, 0.24]} to={[x + 0.06, 0.5, 0.26]} radius={0.03} color="#9CC4E4" />
          <Limb from={[0.05, 0, 0.9]} to={[0.07 + Math.sin(t * 2) * 0.01, 0.45, 0.9]} radius={0.018} color="#3F8F3A" />
        </>
      ),
    };
  },

  ente: (t, at) => {
    const rage = at("Und", 2) - 0.05;
    const close = at("keinen") - 0.05;
    const sway = Math.sin(t * 2.4) * 0.05;
    return {
      camera: t > close ? mixVec([0, 0.95, 2.9], [0, 0.9, 2.2], ease(t, close, close + 0.5)) : t > rage ? [0.15, 1.25, 3.6] : mixVec([0, 0.95, 3.1], [0, 0.9, 2.5], ease(t, 0, rage)),
      target: t > close || t < rage ? [0, 0.85, 0.7] : [0.1, 1.05, 0.3],
      shake: t > rage && t < close ? 0.025 : 0,
      lines: t > rage,
      view: (
        <>
          <MownPlain />
          <Limb from={[0, 0, 0.7]} to={[sway, 0.45, 0.7]} radius={0.018} color="#3F8F3A" />
          <group position={[sway, 0.52, 0.7]} rotation={[0, 0, -sway * 0.8]}><Duck position={[0, 0, 0]} rotation={FACING} /></group>
          <Person position={[0.25, 0, -0.9]} rotation={-0.2} mood="wut" talk={yell(t)} burnt look={[-0.6, -0.7]} leftHand={[-0.4, 1.0 + Math.sin(t * 22) * 0.1, 0.45]} rightHand={fist(t, 1)} time={t} {...oleg} />
        </>
      ),
    };
  },
};
