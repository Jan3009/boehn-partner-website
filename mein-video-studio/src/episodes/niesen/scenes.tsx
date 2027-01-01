import type {ReactNode} from "react";
import {boleg, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Building, Ground, Ruins, Skyline, Tank} from "../../three/City";
import {Soldier} from "../../three/Dino";
import {Smoke} from "../../three/Garden";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Person, type PersonProps} from "../../three/Person";
import {Duck} from "../../three/Room";
import {Balloon, Barrier, Blast, Bus, BusInside, Feather, Mars, MoonFace, NoseIcicle, Saturn, Snow} from "../../three/Sneeze";
import {Debris, Earth, Explosion, Stars} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const LAP_LEFT: Vec3 = [-0.2, 0.66, 0.34];
const LAP_RIGHT: Vec3 = [0.2, 0.66, 0.34];
const SPACE = "linear-gradient(#05060F, #1A1D42)";
const FROST = "linear-gradient(#27496B, #B9DDF0)";
const TO_CAMERA: Vec3 = [0, -Math.PI / 2, 0];

const Passengers = ({time, staring}: {time: number; staring: boolean}) => {
  const people: [Vec3, string, string, [number, number]][] = [
    [[-0.8, 0, -2.1], "#8C7AD1", "#3B2A1C", [0.7, -0.1]],
    [[0.8, 0, -2.1], "#4FB88A", "#C58B3A", [-0.7, -0.1]],
    [[-0.8, 0, -0.95], "#D1495B", "#22252B", [1, 0]],
  ];
  return (
    <>
      {people.map(([position, shirt, hair, look], i) => (
        <Person key={shirt} position={position} sitting mood={staring ? "panik" : "trocken"} look={staring ? look : [0, 0]} leftHand={LAP_LEFT} rightHand={LAP_RIGHT} shirt={shirt} pants="#3A3F46" hair={hair} time={time + i * 0.9} />
      ))}
      <group position={[0.78, 0.48, -0.85]} scale={1.7}><Duck position={[0, 0, 0]} rotation={staring ? -2.2 : -Math.PI / 2} /></group>
    </>
  );
};

const Ride = ({time, staring = true, children, ...person}: {time: number; staring?: boolean; children?: ReactNode} & Pick<PersonProps, "mood" | "leftHand" | "rightHand" | "look" | "talk" | "swell" | "steam">) => (
  <BusInside time={time}>
    <Passengers time={time} staring={staring} />
    <Person {...oleg} {...person} sitting time={time} />
    {children}
  </BusInside>
);

const Puffs = ({time, speed = 0.3}: {time: number; speed?: number}) => (
  <group>
    {[[-2.2, 3.6, -3], [2.4, 2.6, -4], [0.3, 4.6, -5], [-3, 1.5, -5], [3, 4.4, -6]].map(([x, y, z], i) => (
      <group key={i} position={[((x + time * speed + 14) % 8) - 4, y, z]}>
        {[-0.45, 0, 0.45].map((dx) => <Ball key={dx} position={[dx, dx === 0 ? 0.13 : 0, 0]} radius={dx === 0 ? 0.42 : 0.3} color="#FFFFFF" roughness={1} />)}
      </group>
    ))}
  </group>
);

const Frozen = ({time, children}: {time: number; children?: ReactNode}) => (
  <>
    <Ground color="#DCEFF8" />
    <group position={[0, 0.02, 0]}><Ruins count={34} width={8} depth={5} z={-1.8} /></group>
    {Array.from({length: 11}, (_, i) => (
      <mesh key={i} position={[(i - 5) * 0.75 + (i % 2) * 0.2, 0.3, -2.4 - (i % 3)]} castShadow>
        <coneGeometry args={[0.22, 0.9 + (i % 4) * 0.35, 6]} />
        <meshStandardMaterial color="#A9DDF5" roughness={0.1} />
      </mesh>
    ))}
    <Snow time={time} />
    {children}
  </>
);

const shiver = (t: number, hand: Vec3): Vec3 => [hand[0] + Math.sin(t * 55) * 0.012, hand[1] + Math.cos(t * 49) * 0.012, hand[2]];

export const SCENES: Record<string, SceneFunction> = {
  bus: (t, at) => {
    const doubt = at("Denkst") - 0.05;
    const tissue = at("Taschentuch") - 0.1;
    return {
      camera: t > doubt ? mixVec([0, 1.5, 1.9], [0, 1.47, 1.35], ease(t, doubt, doubt + 0.5)) : mixVec([0, 1.65, 4.0], [0, 1.55, 2.9], ease(t, 0, doubt)),
      target: t > doubt ? [0, 1.42, 0] : [0, 1.25, 0],
      lines: t > at("fertig") && t < doubt,
      view: (
        <Ride time={t} staring={false} mood={t > doubt ? "trocken" : "stolz"} leftHand={LAP_LEFT} rightHand={t > tissue && t < doubt ? [0.32, 1.4 + Math.sin(t * 16) * 0.05, 0.35] : LAP_RIGHT}>
          {t > tissue && t < doubt ? <Box size={[0.24, 0.26, 0.02]} position={[0.32, 1.55 + Math.sin(t * 16) * 0.05, 0.37]} rotation={[0, 0, Math.sin(t * 14) * 0.3]} color="#FFFFFF" /> : null}
        </Ride>
      ),
    };
  },

  halten: (t, at) => {
    const all = at("und") - 0.05;
    const hold = at("Also") - 0.05;
    const bad = at("Ganz") - 0.05;
    if (t > hold) {
      const press = ease(t, hold, bad + 0.6);
      return {
        camera: t > bad ? mixVec([0, 1.5, 2.1], [0, 1.47, 1.55], ease(t, bad, bad + 0.5)) : [0, 1.5, 2.5],
        target: [0, 1.38, 0],
        shake: 0.01 + press * 0.03,
        lines: t > bad,
        view: <Ride time={t} mood="panik" leftHand={[-0.06, 1.36, 0.47]} rightHand={[0.06, 1.36, 0.47]} swell={{cheeks: press * 0.35, eyes: 1 + press * 0.15}} />,
      };
    }
    return {
      camera: t > all ? mixVec([0, 1.5, 3.3], [0, 1.4, 2.5], ease(t, all, hold)) : mixVec([0, 1.5, 3.1], [0, 1.5, 2.7], ease(t, 0, all)),
      target: t > all ? [0, 0.86, 0] : [0, 1.3, 0],
      view: t > all ? (
        <BusInside time={t}>
          {[[-0.42, "#D1495B", "#22252B"], [0.42, "#4FB88A", "#C58B3A"]].map(([x, shirt, hair], i) => <Person key={shirt} position={[Number(x), 0, -0.6]} mood="trocken" leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} shirt={String(shirt)} pants="#3A3F46" hair={String(hair)} time={t + i} />)}
          <group position={[0, 0.46, 0.15]} scale={1.9}><Duck position={[0, 0, 0]} rotation={-Math.PI / 2} /></group>
        </BusInside>
      ) : <Ride time={t} mood="panik" look={[Math.sin(t * 6), 0]} leftHand={LAP_LEFT} rightHand={LAP_RIGHT} />,
    };
  },

  backen: (t, at) => {
    const eyes = ease(t, at("Augen") - 0.1, at("groß") + 0.1);
    const cheeks = ease(t, at("Backen") - 0.15, at("Backen") + 0.3);
    const head = ease(t, at("dein") - 0.1, at("Kopf") + 0.25);
    return {
      camera: mixVec([0, 1.5, 2.3], [0, 1.65, 3.0], head),
      target: [0, 1.43 + head * 0.15, 0],
      shake: 0.01 + head * 0.04,
      lines: head > 0,
      view: <Ride time={t} mood="panik" leftHand={[-0.38, 1.15, 0.35]} rightHand={[0.38, 1.15, 0.35]} swell={{eyes: 1 + eyes * 0.5, cheeks, head: 1 + head * 0.6}} />,
    };
  },

  platzt: (t, at) => {
    const outside = at("Und", 2) - 0.05;
    const boom = at("platzt") - 0.02;
    if (t < outside) {
      const grow = ease(t, 0, at("wächst") + 0.3) * 0.5 + ease(t, at("Und"), outside) * 0.5;
      return {
        camera: mixVec([0, 1.5, 3.4], [0, 1.6, 4.6], grow),
        target: [0, 1.35, 0],
        shake: 0.03,
        lines: true,
        view: <Ride time={t} mood="panik" leftHand={[-0.5 - grow * 0.55, 1.1, 0.25]} rightHand={[0.5 + grow * 0.55, 1.1, 0.25]} swell={{eyes: 1.4, cheeks: 1, head: 1.35, body: 1 + grow * 1.7}} />,
      };
    }
    const done = t > boom;
    return {
      camera: [0, 1.5, 8.4],
      target: [0, 1.35, 0],
      shake: done ? 0.12 * (1 - ease(t, boom, boom + 1)) : 0.05,
      flash: ease(t, boom - 0.03, boom + 0.02) * (1 - ease(t, boom + 0.06, boom + 0.25)),
      lines: true,
      view: (
        <>
          <Ground color="#8E949C" />
          <Skyline />
          {done ? (
            <>
              <Balloon position={[0, 0.5 + ease(t, boom, boom + 1.3) * 1.3, 0]} time={t} swell={{eyes: 1.4, cheeks: 1, head: 1.35, body: 2.7}} />
              <Explosion position={[0, 1.1, 0.7]} t={t - boom} size={2.3} />
              {Array.from({length: 22}, (_, i) => {
                const p = t - boom;
                const a = i * 2.4;
                return <Box key={i} size={[0.5, 0.34, 0.05]} position={[Math.cos(a) * p * (2 + (i % 3)), 1 + Math.sin(a) * p * 2.4 + p * 1.6 - p * p * 2.2, 0.6 + (i % 4) * 0.3]} rotation={[p * 8 + i, i, p * 6]} color={["#F2C230", "#F2C230", "#D1362F", "#A9DBF5"][i % 4]} />;
              })}
              {[-1, 1].map((side) => <Ball key={side} position={[side * (0.8 + (t - boom) * 1.3), 0.26 + Math.abs(Math.sin((t - boom) * 5)) * 0.7, 1]} radius={0.26} scale={[1, 1, 0.4]} color="#22252B" />)}
            </>
          ) : <Bus position={[0, 0, 0]} swell={ease(t, outside, boom) + Math.sin(t * 45) * 0.12} />}
        </>
      ),
    };
  },

  ballon: (t, at) => {
    const close = at("Mit") - 0.05;
    return {
      camera: t > close ? mixVec([0, 6.4, 4.4], [0, 6.35, 3.1], ease(t, close, close + 0.7)) : mixVec([0, 7.1, 9.5], [0, 6.7, 8.0], ease(t, 0, close)),
      target: t > close ? [0, 6.15, 0] : [0, 4.6, 0],
      view: (
        <>
          <Ground />
          <group position={[-0.8 + t * 0.1, 0, 0]}><Skyline /><group position={[0.4, 0, 2.6]}><Skyline height={0.7} /></group></group>
          <group position={[0, 2.6, 0]}><Puffs time={t} /></group>
          <Balloon position={[0, 4.25, 0]} time={t} mood={t > close ? "stolz" : "panik"} look={t > close ? [0, 0] : [0, -1]} />
        </>
      ),
    };
  },

  socke: (t, at) => {
    const says = at("Nimm") - 0.05;
    const hand: Vec3 = [0.3, 1.72 + Math.sin(t * 5) * 0.03, 0.2];
    return {
      camera: t > says ? mixVec([-0.15, 1.5, 2.9], [-0.15, 1.47, 2.2], ease(t, says, at("Nasenspray"))) : mixVec([0, 2.3, 10.4], [0, 2.4, 9.2], ease(t, 0, says)),
      target: t > says ? [-0.12, 1.42, 0.3] : [0, 2.35, 0],
      view: (
        <>
          <Ground />
          <Skyline />
          <Puffs time={t} />
          <Balloon position={[0.35, 2.75, 0]} time={t} look={[-0.3, -1]} />
          <Limb from={[-0.15 + hand[0], hand[1], 0.3 + hand[2]]} to={[0.24, 2.45 + Math.sin(t * 2.2) * 0.06, 0.1]} radius={0.055} color="#F7F4EC" />
          <Person position={[-0.15, 0, 0.3]} mood="trocken" look={t > says ? [0, 0.1] : [0.2, 1]} talk={t > says ? 0.15 + yell(t) * 0.5 : 0} leftHand={t > says ? [-0.36, 1.28, 0.38] : DOWN_LEFT} rightHand={hand} time={t} {...boleg} />
          {t > says ? <group position={[-0.53, 1.44, 0.7]}><Box size={[0.1, 0.18, 0.1]} color="#FFFFFF" /><Box size={[0.102, 0.07, 0.102]} position={[0, -0.01, 0]} color="#3E7CC2" /><Limb from={[0, 0.1, 0]} to={[0, 0.2, 0]} radius={0.022} color="#3E7CC2" /></group> : null}
        </>
      ),
    };
  },

  armee: (t, at) => {
    const general = at("Der") - 0.05;
    if (t > general) {
      const order = at("Keiner") - 0.05;
      return {
        camera: mixVec([0, 1.5, 3.3], [0, 1.5, 2.2], ease(t, order, order + 0.6)),
        target: [0, 1.38, 0],
        shake: 0.02,
        lines: t > order,
        sign: t > order ? "KITZELN VERBOTEN!" : undefined,
        view: (
          <>
            <Ground />
            <Skyline height={0.7} />
            <Tank position={[-0.9, 0, -2]} rotation={-0.8} />
            <Soldier position={[0, 0, 0]} time={t} mood="wut" talk={yell(t)} />
            {[-0.18, -0.1, -0.02].map((x, i) => <Ball key={x} position={[x, 0.95, 0.24]} radius={0.035} scale={[1, 1, 0.4]} color={["#E8C14D", "#D1203A", "#E8C14D"][i]} />)}
          </>
        ),
      };
    }
    return {
      camera: mixVec([0, 2.0, 9.6], [0, 1.9, 8.4], ease(t, 0, general)),
      target: [0, 2.1, 0],
      view: (
        <>
          <Ground />
          <Skyline height={0.8} />
          <Balloon position={[0, 2.5, -0.6]} time={t} look={[0, -1]} />
          <Tank position={[-0.95, 0, -0.4]} rotation={0.5} />
          <Soldier position={[-0.75, 0, 1.3]} time={t} look={[0.4, 1]} />
          <Soldier position={[0.75, 0, 1.3]} time={t + 1} look={[-0.4, 1]} />
          <Soldier position={[0, 0, 1.0]} time={t + 2} look={[0, 1]} />
          {[-1.15, 0, 1.15].map((x) => <Barrier key={x} position={[x, 0, 2.2]} width={1.05} />)}
        </>
      ),
    };
  },

  feder: (t, at) => {
    const no = at("Nein") - 0.05;
    const feather = at("Mit") - 0.05;
    if (t > no) {
      const near = ease(t, at("Wag"), at("Drecksvieh") + 0.4);
      return {
        camera: mixVec([0.08, 2.1, 5.8], [0.08, 2.05, 5.0], ease(t, no, at("Drecksvieh"))),
        target: [0, 1.95, 0],
        shake: 0.025,
        lines: true,
        view: (
          <>
            <Puffs time={t} />
            <Balloon position={[0, 0, 0]} time={t} mood="panik" talk={yell(t)} look={[0.9, 0]} />
            <group position={[mix(0.95, 0.68, near), 2.05 + Math.sin(t * 9) * 0.04, 0.95]}>
              <Duck position={[0, 0, 0]} rotation={Math.PI} />
              <Feather position={[-0.24, 0.2, 0.03]} rotation={[0, 0, Math.sin(t * 20) * 0.15]} size={0.6} />
            </group>
          </>
        ),
      };
    }
    const duckX = t > feather ? -0.12 : mix(-0.95, 0.12, ease(t, 0, at("Ente")));
    const flap = Math.sin(t * 22);
    return {
      camera: t > feather ? mixVec([0, 1.6, 2.7], [0, 1.6, 2.2], ease(t, feather, no)) : [0, 1.55, 3.2],
      target: [0, 1.6, 0],
      lines: t > at("Die"),
      view: (
        <>
          <Puffs time={t} speed={-1.6} />
          <group position={[duckX - 0.1, 1.5 + Math.sin(t * 7) * 0.05, 0]} rotation={[0, 0, Math.sin(t * 7) * 0.06]}>
            <Duck position={[0, 0, 0]} rotation={-0.5} />
            {[-1, 1].map((side) => <group key={side} position={[-0.04, 0.1, side * 0.12]} rotation={[side * flap * 0.9, 0, 0]}><Ball position={[0, 0, side * 0.13]} radius={0.15} scale={[0.7, 0.16, 1]} color="#F2B90F" /></group>)}
            {t > feather ? <Feather position={[0.21, 0.2, 0.12]} rotation={[0, Math.PI + 0.4, -0.5]} size={0.62} /> : null}
          </group>
        </>
      ),
    };
  },

  hatschi: (t, at) => {
    const ha = at("Ha") - 0.05;
    const haa = at("Haaa") - 0.05;
    const bang = at("Hatschi") - 0.02;
    if (t > bang) {
      const since = t - bang;
      return {
        camera: mixVec([0, 1.95, 3.0], [0, 1.9, 5.4], ease(since, 0, 0.7)),
        target: [0, 1.8, 0],
        shake: 0.16 * (1 - ease(since, 0.4, 2)),
        flash: 0.9 * (1 - ease(since, 0, 0.25)),
        lines: true,
        sign: since > 0.1 ? "HATSCHIII!" : undefined,
        view: (
          <>
            <Puffs time={t} speed={-4} />
            <Balloon position={[0, 0, 0]} time={t} mood="wut" steam={false} talk={1.4} swell={{eyes: 0.7, cheeks: Math.max(0, 1 - since * 1.5), head: 1.5, body: mix(2.7, 1.3, ease(since, 0, 1.8))}} />
            <Blast position={[0, 1.7, 0.6]} rotation={TO_CAMERA} time={t} reach={4.2} strength={0.65} />
          </>
        ),
      };
    }
    const pull = ease(t, ha, ha + 0.25) * 0.4 + ease(t, haa, haa + 0.5) * 0.6;
    return {
      camera: mixVec([0, 2.05, 4.4], [0, 2.1, 3.3], pull),
      target: [0, 2.0, 0],
      shake: pull * 0.05,
      lines: t > haa,
      view: (
        <>
          <Puffs time={t} />
          <Balloon position={[0, 0, 0]} time={t} mood="panik" look={t > ha ? [0, 1] : [0, -0.8]} talk={t > ha ? 0.4 + pull : 0} swell={{eyes: 1.25 + pull * 0.35, cheeks: 1 + pull * 0.35, head: 1.35 + pull * 0.2, body: 2.7 + pull * 0.3}} />
          <group position={[0.56 + pull * 0.25, 1.95, 0.9]}>
            <Duck position={[0, -0.16, 0]} rotation={Math.PI} />
            <Feather position={[-0.22, 0.04, 0.03]} rotation={[0, 0, Math.sin(t * 30) * 0.22]} size={0.78} />
          </group>
        </>
      ),
    };
  },

  weg: (t, at) => {
    const clouds = at("Die", 2) - 0.05;
    const moon = at("Der") - 0.05;
    if (t > moon) {
      const hit = at("Delle") - 0.1;
      const p = ease(t, moon, hit);
      return {
        sky: SPACE,
        camera: [0, 0, 6.8],
        target: [0, 0.1, 0],
        shake: t > hit ? 0.08 * (1 - ease(t, hit, hit + 0.6)) : 0,
        lines: t > hit,
        view: (
          <>
            <Stars />
            <MoonFace position={[0, 0.25, 0]} radius={1.05} dent={ease(t, hit, hit + 0.1)} time={t} />
            {t < hit ? <Ball position={[mix(-1.8, -0.5, p), mix(-2.4, 0.7, p), mix(3, 1, p)]} radius={0.22} color="#A6DE6B" roughness={0.15} /> : null}
            <Explosion position={[-0.5, 0.7, 1.1]} t={t - hit} size={0.7} />
          </>
        ),
      };
    }
    const sky = t > clouds;
    return {
      camera: sky ? [0, 3.6, 8] : [0.2, 1.6, 7.0],
      target: sky ? [0, 3.9, 0] : [0.1, 1.5, 0],
      shake: 0.07,
      lines: true,
      view: (
        <>
          <Ground />
          {sky ? Array.from({length: 7}, (_, i) => {
            const p = (t - clouds) * 3.4 - i * 0.35;
            return (
              <group key={i} position={[-1.6 + (i % 3) + p * 1.2, 2.6 + (i % 4) * 0.75, -i * 0.3]} rotation={[0, 0, -p * 1.4]}>
                {[-0.4, 0, 0.4].map((dx) => <Ball key={dx} position={[dx, dx === 0 ? 0.12 : 0, 0]} radius={dx === 0 ? 0.4 : 0.28} color="#FFFFFF" roughness={1} />)}
                {[-0.13, 0.13].map((dx) => <group key={dx}><Ball position={[dx, 0.18, 0.37]} radius={0.085} color="#FFFFFF" /><Ball position={[dx, 0.18, 0.445]} radius={0.035} color="#111111" /></group>)}
                <Ball position={[0, -0.02, 0.38]} radius={0.07} scale={[1, 1.3, 0.4]} color="#5A1414" />
              </group>
            );
          }) : (
            <>
              <Person position={[-0.8, 0, 0.3]} rotation={0.95} mood="wut" steam={false} talk={1.3} leftHand={[-0.45, 1.0, -0.1]} rightHand={[0.45, 1.0, -0.1]} time={t} {...oleg} swell={{eyes: 0.7}} />
              {Array.from({length: 6}, (_, i) => {
                const p = Math.max(0, t * 0.95 - i * 0.18);
                return <Building key={i} tone={i} position={[0.1 + i * 0.42 + p * 2.6, p * 1.5 + Math.sin(p * 2) * 0.3, -1.6 - (i % 3) * 0.8]} rotation={[p * 0.7, p, -p * 1.6]} size={[0.9, 1.3 + (i % 3) * 0.5, 0.9]} />;
              })}
              <Debris position={[0.8, 0.6, 0]} t={t} count={22} />
            </>
          )}
          <Blast position={sky ? [-2.4, 3.2, 1] : [-0.4, 1.25, 0.65]} time={t} reach={5} />
        </>
      ),
    };
  },

  erde: (t, at) => {
    const mars = at("Vorbei") - 0.05;
    const saturn = at("Vorbei", 2) - 0.05;
    const start = t > saturn ? saturn : t > mars ? mars : 0;
    const p = t - start;
    const launched = start > 0 ? 1 : ease(t, at("fliegt") - 0.15, at("Umlaufbahn") + 0.4);
    const spot: Vec3 = start > 0 ? [Math.sin(p * 5) * 0.12 - 0.3, -0.25 + Math.sin(p * 6) * 0.1, 1] : [mix(0, 0.3, launched), mix(-0.1, 0.5, launched), 0];
    return {
      sky: SPACE,
      camera: [0, 0, 6.6],
      target: [0, 0, 0],
      shake: 0.02 + launched * 0.05,
      lines: launched > 0,
      view: (
        <>
          <Stars />
          {start > 0 ? Array.from({length: 26}, (_, i) => {
            const x = 4 - ((t * 14 + i * 1.37) % 8);
            return <Limb key={i} from={[x, Math.sin(i * 2.4) * 2.8, -2]} to={[x + 0.8, Math.sin(i * 2.4) * 2.8, -2]} radius={0.01} color="#FFFFFF" />;
          }) : null}
          {start === mars ? <Mars position={[mix(2.7, -2.6, p / 1.5), 1.0, -0.6]} radius={0.72} /> : null}
          {start === saturn ? <Saturn position={[mix(3.1, -2.2, p / 1.9), 1.15, -0.8]} radius={0.72} /> : null}
          <Earth position={spot} radius={start > 0 ? 0.72 : 1.05} time={t * (4 + launched * 26)} />
          {launched > 0.05 ? <Blast position={[spot[0] - 0.6, spot[1] - 0.2, spot[2]]} rotation={[0, 0, Math.PI + 0.25]} time={t} reach={2.4} strength={0.9} /> : null}
          {[-1, 1].map((side) => (
            <group key={side} position={[spot[0] + side * (start > 0 ? 0.2 : 0.3), spot[1] + 0.12, spot[2] + (start > 0 ? 0.68 : 1.0)]} scale={start > 0 ? 0.7 : 1}>
              <Ball position={[0, 0, 0]} radius={0.2} color="#FFFFFF" />
              <Ball position={[0.03, 0, 0.17]} radius={0.06} color="#111111" />
            </group>
          ))}
          <Ball position={[spot[0], spot[1] - (start > 0 ? 0.22 : 0.33), spot[2] + (start > 0 ? 0.7 : 1.0)]} radius={start > 0 ? 0.1 : 0.14} scale={[1, 1.3, 0.4]} color="#5A1414" />
        </>
      ),
    };
  },

  kalt: (t, at) => {
    const cold = at("Es") - 0.05;
    const quiet = at("Und") - 0.05;
    return {
      sky: FROST,
      camera: t > quiet ? mixVec([0, 1.8, 5.4], [0, 2.1, 6.6], ease(t, quiet, quiet + 1.4)) : t > cold ? mixVec([0, 1.5, 2.4], [0, 1.47, 1.8], ease(t, cold, quiet)) : mixVec([0, 1.9, 5.0], [0, 1.7, 4.2], ease(t, 0, cold)),
      target: t > cold && t < quiet ? [0, 1.4, 0] : [0, 1.2, 0],
      view: (
        <Frozen time={t}>
          <Person position={[Math.sin(t * 50) * 0.008, 0, 0]} mood="panik" look={[t > quiet ? Math.sin(t * 3) : 0, 0]} leftHand={shiver(t, [0.16, 1.02, 0.34])} rightHand={shiver(t + 1, [-0.16, 0.92, 0.36])} time={t} {...oleg} />
          <NoseIcicle position={[0, 1.27, 0.41]} />
          <Ball position={[0, 1.765, 0.02]} radius={0.15} scale={[1.1, 0.4, 1]} color="#FFFFFF" roughness={1} />
        </Frozen>
      ),
    };
  },

  gesundheit: (t, at) => {
    const finally_ = at("Endlich") - 0.05;
    const says = at("Gesundheit") - 0.05;
    const tap = t < finally_ ? Math.abs(Math.sin(t * 12)) * 0.12 : 0;
    return {
      sky: FROST,
      camera: t > says ? mixVec([0.5, 1.5, 2.1], [0.5, 1.47, 1.65], ease(t, says, says + 0.5)) : t > finally_ ? [0.05, 1.5, 3.9] : mixVec([0, 1.5, 4.9], [0.05, 1.5, 4.1], ease(t, 0, finally_)),
      target: t > says ? [0.5, 1.42, 0] : [0.05, 1.2, 0],
      view: (
        <Frozen time={t}>
          <Person position={[-0.42, 0, 0]} mood="panik" look={[0.9, 0]} leftHand={shiver(t, [-0.3, 0.95, 0.25])} rightHand={shiver(t, [0.16, 0.95, 0.34])} time={t} {...oleg} />
          <NoseIcicle position={[-0.42, 1.27, 0.41]} />
          <Person position={[0.5, 0, -0.05]} mood="trocken" look={t > says ? [0, 0] : [-0.9, 0]} talk={t > says ? 0.15 + yell(t) * 0.5 : 0} leftHand={[-0.6, 1.12 + tap, 0.12]} rightHand={DOWN_RIGHT} cap="#D1362F" time={t + 1} {...boleg} />
          <Ball position={[0.5, 1.93, 0]} radius={0.08} color="#FFFFFF" roughness={1} />
          <Limb from={[0.34, 1.1, 0.08]} to={[0.66, 1.1, 0.08]} radius={0.07} color="#D1362F" />
        </Frozen>
      ),
    };
  },

  ende: (t, at) => {
    const swear = at("Scheiße") - 0.05;
    const another = at("noch") - 0.05;
    const grow = ease(t, swear + 0.3, another + 0.9);
    return {
      sky: FROST,
      camera: mixVec([0, 1.5, 3.2], [0, 1.58, 2.25], ease(t, swear, another + 0.6)),
      target: [0, 1.42 + grow * 0.08, 0],
      shake: grow * 0.06,
      lines: t > swear,
      flash: ease(t, another + 1.5, another + 1.9),
      view: (
        <Frozen time={t}>
          <Person mood="panik" look={[0, grow]} talk={t > swear ? yell(t) : 0.3} leftHand={[-0.42, 1.1 + grow * 0.3, 0.25]} rightHand={[0.42, 1.1 + grow * 0.3, 0.25]} swell={{eyes: 1 + grow * 0.45, cheeks: grow, head: 1 + grow * 0.35, body: 1 + grow * 0.5}} time={t} {...oleg} />
          <Smoke position={[0, 0, -1.5]} time={t} width={2} strength={0.2} />
        </Frozen>
      ),
    };
  },
};
