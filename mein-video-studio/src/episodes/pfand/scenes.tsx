import type {ReactNode} from "react";
import {boleg, clamp, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Building, Ground, Road, Skyline} from "../../three/City";
import {Gust, Soldier} from "../../three/Dino";
import {Smoke} from "../../three/Garden";
import {Car, Cow} from "../../three/Mower";
import {Automat, Bon, Checkout, Eaten, EiffelTower, Label, Market, MarketHouse, PfandBottle, Sack, SausageLoop, Stomach, Train, TvTower, Yacht} from "../../three/Deposit";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {Alien, bounce, Confetti, PartyMountain, Rings} from "../../three/Party";
import {Person} from "../../three/Person";
import {Coins} from "../../three/Props";
import {Duck} from "../../three/Room";
import {Blast} from "../../three/Sneeze";
import {Debris, Earth, MoonBall, Stars, ToiletRoll} from "../../three/Toilet";

const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const SPACE = "linear-gradient(#05060F, #1A1D42)";
const STOMACH = "linear-gradient(#8C2545, #D9587A)";
const SEA = "#2C8FC9";

const fist = (t: number, side: number): Vec3 => [side * 0.44, 1.45 + Math.sin(t * 24) * 0.13 * side, 0.2];
const manager = {shirt: "#FFFFFF", pants: "#26324A", hair: "#3B2A20", glasses: true} as const;
const chancellor = {shirt: "#26324A", pants: "#26324A", hair: "#8D8780", glasses: true} as const;
const police = {shirt: "#2A5CA8", pants: "#1D2B47", hair: "#3B2A1C", cap: "#1D2B47"} as const;

const Flying = ({position, spin, t, children}: {position: Vec3; spin: number; t: number; children?: ReactNode}) => (
  <group position={position} rotation={[0, 0, spin]}>
    <group position={[0, -0.95, 0]}>
      <Person mood="panik" leftHand={[-0.5, 1.5 + Math.sin(t * 30) * 0.15, 0.2]} rightHand={[0.5, 1.5 - Math.sin(t * 30) * 0.15, 0.2]} running time={t} {...oleg} />
      {children}
    </group>
  </group>
);

export const SCENES: Record<string, SceneFunction> = {
  weg: (t, at) => {
    const single = at("Eine") - 0.05;
    const cent = at("Fünfundzwanzig") - 0.05;
    const walk = ease(t, 0, single);
    return {
      camera: t > cent ? mixVec([0.1, 1.45, 2.1], [0.08, 1.45, 1.7], ease(t, cent, cent + 0.3)) : t > single ? [0.3, 1.35, 1.6] : mixVec([0, 1.5, 4.6], [0, 1.4, 3.6], walk),
      target: t > cent ? [0.08, 1.38, 0] : t > single ? [0.3, 1.3, 0.3] : [0, 1.1, 0],
      sign: t > cent ? "0,25 €" : undefined,
      view: (
        <Market>
          <Person position={[0, t < single ? bounce(t) * 0.05 : 0, t < single ? mix(-0.8, 0, walk) : 0]} mood="stolz" look={t > single && t < cent ? [1, -0.3] : [0, 0]} leftHand={DOWN_LEFT} rightHand={[0.42, t > cent ? 1.25 : 1.1, 0.35]} running={t < single} time={t} {...oleg} />
          <PfandBottle position={[0.44, (t > cent ? 1.42 : 1.27), t < single ? mix(-0.38, 0.42, walk) : 0.42]} size={1.05} />
        </Market>
      ),
    };
  },

  spuckt: (t, at) => {
    const shout = at("Nimm") - 0.05;
    if (t > shout) {
      return {
        camera: mixVec([0, 1.5, 2.6], [0, 1.47, 1.5], ease(t, shout, at("Scheißflasche") + 0.1)), target: [0, 1.43, 0.3], shake: 0.06, lines: true,
        view: <Market><Person position={[0, 0, 0.2]} mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} /></Market>,
      };
    }
    const out1 = at("spuckt");
    const inn = at("steckst");
    const out2 = at("spuckt", 2);
    const inside = t < out1 ? 1 : t < inn ? 1 - ease(t, out1, out1 + 0.22) : t < out2 ? ease(t, inn + 0.05, inn + 0.4) : 1 - ease(t, out2, out2 + 0.18);
    const spit = Math.max(1 - Math.abs(t - out1 - 0.1) * 5, 1 - Math.abs(t - out2 - 0.1) * 5, 0);
    return {
      camera: mixVec([0.1, 1.5, 4.2], [0.0, 1.45, 4.0], ease(t, 0, shout)),
      target: [0.05, 1.15, 0],
      shake: spit * 0.06,
      lines: spit > 0.2,
      sign: spit > 0.1 ? "PFFT!" : undefined,
      view: (
        <Market>
          <Automat position={[-0.42, 0, -0.5]} time={t} open={spit * 0.6} look={[1, -0.3]} mood={t > out2 ? "satt" : "trocken"} />
          <Person position={[0.5, 0, 0.45]} rotation={-0.5} mood={t > out2 ? "wut" : t > inn ? "trocken" : "panik"} look={[-0.9, 0]} leftHand={inside < 0.5 || t < inn + 0.4 ? [-0.3, 1.05, 0.45] : DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <PfandBottle position={mixVec([0.02, 1.2, 0.95], [-0.42, 1.06, -0.1], inside)} rotation={[0, 0, 1.2 * inside + (1 - inside) * Math.sin(t * 12) * 0.2]} size={inside > 0.95 ? 0.001 : 1} />
        </Market>
      ),
    };
  },

  noe: (t, at) => {
    const no = at("Nö") - 0.05;
    const behind = at("Hinter") - 0.05;
    const sacks = at("Mit") - 0.05;
    if (t < behind) {
      return {
        camera: t > no ? [0, 1.45, 1.9] : mixVec([0, 1.45, 3.2], [0, 1.45, 2.6], ease(t, 0, no)), target: [0, 1.4, 0], sign: t > no ? "NÖ." : undefined,
        view: <Market><Automat time={t} mood="satt" open={t > no && t < no + 0.3 ? 0.35 : 0} look={t > no ? [0, 0.2] : [0, 0]} /></Market>,
      };
    }
    const back = ease(t, sacks, sacks + 0.45);
    return {
      camera: mixVec([0, 1.5, 2.6], [0, 1.9, 6.6], back), target: mixVec([0, 1.35, 0], [0, 1.9, 0], back), shake: back * 0.04, lines: t > sacks,
      view: (
        <Market>
          {t > sacks ? Array.from({length: 46}, (_, i) => {
            const row = Math.floor(i / 7);
            return <Sack key={i} position={[((i % 7) - 3) * 0.48 + (row % 2) * 0.2, row * 0.5 + Math.abs(Math.sin(t * 9 + i)) * 0.03, -0.9 + (i % 2) * 0.25 + (row === 0 ? 0.1 : 0)]} size={1.1} />;
          }) : null}
          <Person mood="trocken" look={[0, 0]} leftHand={[-0.42, 0.85, 0.25]} rightHand={[0.42, 0.85, 0.25]} time={t} {...boleg} />
          {[-0.46, 0.46].map((x) => <Sack key={x} position={[x, 0.2, 0.32]} size={0.95} />)}
        </Market>
      ),
    };
  },

  tritt: (t, at) => {
    const counter = at("Der") - 0.05;
    const hit = at("tritt") + 0.05;
    const swing = t < counter ? ease(t, at("trittst"), at("trittst") + 0.18) * (1 - ease(t, at("Automaten") + 0.2, counter)) : 0;
    const kick = ease(t, hit, hit + 0.12);
    const fly = clamp((t - hit - 0.1) / 0.7);
    const bump = t < counter ? Math.max(0, 1 - Math.abs(t - at("trittst") - 0.25) * 5) : 0;
    return {
      camera: t > counter ? [0, 1.45, 5.3] : mixVec([0, 1.4, 5.6], [0, 1.35, 5.0], ease(t, 0, counter)),
      target: [0, 1.15, 0],
      shake: bump * 0.08 + (kick > 0 ? 0.12 * (1 - fly) : 0),
      lines: bump > 0 || kick > 0,
      flash: kick > 0 ? 0.6 * (1 - ease(t, hit + 0.05, hit + 0.25)) : 0,
      sign: kick > 0 ? "ZACK!" : bump > 0.1 ? "BONG!" : undefined,
      view: (
        <Market>
          <Automat position={[-0.85 - bump * 0.06, 0, -0.1]} rotation={1.15} time={t} mood={t > counter ? "wut" : "trocken"} look={[0.2, 0]} kick={t > counter ? kick : undefined} open={t > counter ? 0.35 : 0} />
          {fly > 0 ? <Flying position={[0.55 + fly * 2.2, 1.0 + fly * 1.6, 0.4 + fly]} spin={-fly * 7} t={t} /> : (
            <group position={[0.45, 0, 0.3]} rotation={[0, -0.95, 0]}>
              <group rotation={[-swing * 0.35, 0, 0]}>
                <Person legs={swing < 0.05} mood={t > counter ? "panik" : "wut"} talk={t > counter ? 0 : yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} />
                {swing >= 0.05 ? (
                  <>
                    <Limb from={[-0.13, 0.5, 0]} to={[-0.13, 0.1, 0]} radius={0.075} color="#F0B48C" />
                    <Limb from={[0.13, 0.5, 0]} to={mixVec([0.13, 0.1, 0], [0.13, 0.65, 0.7], swing)} radius={0.075} color="#F0B48C" />
                    <Ball position={mixVec([0.13, 0.08, 0.05], [0.13, 0.68, 0.78], swing)} radius={0.11} scale={[0.9, 1.2, 0.8]} color="#7A4A2A" />
                  </>
                ) : null}
              </group>
            </group>
          )}
        </Market>
      ),
    };
  },

  flug: (t, at) => {
    const paper = at("durchs") - 0.05;
    const belt = at("aufs") - 0.05;
    const beep = at("Piep") - 0.05;
    if (t < paper) {
      const p = ease(t, 0.1, paper);
      const hit = at("Wursttheke");
      return {
        camera: [0, 1.5, 4.2], target: [0, 1.3, 0], shake: t > hit ? 0.1 : 0.03, lines: true,
        view: (
          <Market>
            <Box size={[3, 0.8, 0.8]} position={[0, 0.4, -0.4]} color="#FFFFFF" />
            <Label lines={["WURST"]} size={[1.3, 0.34]} position={[0, 2.2, -1.1]} paper="#D1203A" ink="#FFFFFF" />
            <Flying position={[mix(-1.5, 0.35, p), mix(1.8, 1.35, p), 0.2]} spin={-1.3 - p * 2} t={t} />
            {Array.from({length: 22}, (_, i) => {
              const s = Math.max(0, t - hit);
              const a = i * 2.4;
              return <Limb key={i} from={[-0.9 + (i % 8) * 0.25 + Math.cos(a) * s * 2, 0.9 + (i % 3) * 0.1 + s * (2.4 + (i % 4) * 0.5) - s * s * 3, -0.2 + s * (i % 5) * 0.5]} to={[-0.72 + (i % 8) * 0.25 + Math.cos(a) * s * 2, 0.9 + (i % 3) * 0.1 + Math.sin(a + s * 14) * 0.18 * Math.min(1, s * 9) + s * (2.4 + (i % 4) * 0.5) - s * s * 3, -0.2 + s * (i % 5) * 0.5]} radius={0.06} color={["#B5432F", "#D9826B", "#8E3524"][i % 3]} />;
            })}
          </Market>
        ),
      };
    }
    if (t < belt) {
      const s = t - paper;
      return {
        camera: [0, 1.5, 4.2], target: [0, 1.4, 0], shake: 0.08, lines: true,
        view: (
          <Market>
            {Array.from({length: 35}, (_, i) => {
              const x = (i % 5) - 2;
              const y = Math.floor(i / 5);
              const k = Math.max(0, s - 0.12);
              return <ToiletRoll key={i} position={[x * 0.34 * (1 + k * 2), 0.25 + y * 0.34 + k * ((i % 4) * 0.9) - k * k, -0.3 + k * ((i % 3) + 1) * 1.1]} rotation={[k * 8 + i * (k ? 1 : 0), k * 6, 0]} />;
            })}
            <Flying position={[mix(-1.4, 0.6, clamp(s / 0.8)), 1.45, 0.3]} spin={-1.5 - s * 8} t={t}><SausageLoop position={[0, 1.02, 0]} size={1.05} /></Flying>
          </Market>
        ),
      };
    }
    if (t < beep) {
      const p = ease(t, belt, at("Kassenband") + 0.15);
      return {
        camera: [0, 1.9, 4.0], target: [0, 0.95, 0], shake: p > 0.9 ? 0.07 : 0.02, lines: true,
        view: (
          <Market>
            <Box size={[3.4, 0.75, 0.9]} position={[0, 0.37, 0]} color="#C9CED4" />
            {Array.from({length: 12}, (_, i) => <Box key={i} size={[0.24, 0.05, 0.8]} position={[-1.7 + ((i * 0.3 + t * 1.2) % 3.5), 0.77, 0]} color={i % 2 ? "#22252B" : "#3A3F47"} />)}
            <Flying position={[mix(-1.4, -0.3, p), mix(2.4, 1.1, p), 0]} spin={-1.57 - (1 - p) * 4} t={t}><SausageLoop position={[0, 1.02, 0]} size={1.05} /></Flying>
          </Market>
        ),
      };
    }
    return {
      camera: mixVec([0, 1.5, 2.6], [0, 1.52, 1.75], ease(t, beep, beep + 0.3)), target: [0, 1.45, 0], sign: t < at("Drei") ? "PIEP!" : undefined, flash: 0.5 * (1 - ease(t, beep, beep + 0.15)),
      view: (
        <Market>
          <Person mood="trocken" look={[0, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          <SausageLoop position={[0, 1.02, 0.02]} size={1.05} />
          <group rotation={[-0.3, 0, 0.08]} position={[0, 1.69, 0.27]}><Box size={[0.36, 0.17, 0.012]} color="#FFE24A" /><Label lines={["3,99 €"]} size={[0.34, 0.15]} position={[0, 0, 0.012]} paper="#FFE24A" ink="#D1203A" /></group>
          <Box size={[2, 0.02, 0.02]} position={[0, 1.3 + Math.sin(t * 9) * 0.2, 0.42]} color="#FF2A2A" />
        </Market>
      ),
    };
  },

  zug: (t, at) => {
    const stuff = at("Du") - 0.05;
    const train = at("Mit") - 0.1;
    if (t < stuff) {
      return {
        camera: mixVec([0, 1.5, 2.8], [0, 1.47, 1.45], ease(t, 0, at("Blechkiste"))), target: [0, 1.42, 0], shake: 0.05, lines: true,
        view: <Market><Person mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={fist(t, 1)} time={t} {...oleg} /><SausageLoop position={[0, 1.02, 0.02]} size={1.05} /></Market>,
      };
    }
    if (t < train) {
      const push = ease(t, stuff, at("rein"));
      return {
        camera: [0.1, 1.5, 3.6], target: [0, 1.2, 0], shake: 0.04, lines: true,
        view: (
          <Market>
            <Automat position={[-0.42, 0, -0.5]} time={t} look={[1, 0]} mood="wut" open={0.1} />
            <Person position={[0.5, 0, 0.4]} rotation={-0.6} mood="wut" talk={yell(t)} look={[-0.9, 0]} leftHand={mixVec([-0.1, 1.1, 0.35], [-0.35, 1.1, 0.5], push)} rightHand={fist(t, 1)} time={t} {...oleg} />
            <PfandBottle position={mixVec([0.2, 1.2, 0.85], [-0.3, 1.08, 0.15], push)} rotation={[0.4, 0, 1]} />
          </Market>
        ),
      };
    }
    const p = ease(t, train, at("Güterzug") + 0.65);
    return {
      camera: [0.7, 1.5, 5.6], target: [0, 1.5, 0], shake: 0.06 + p * 0.1, lines: true, sign: p < 0.35 ? "TUUUUT!" : undefined,
      view: (
        <>
          <Ground />
          <Skyline height={0.8} />
          {[-0.45, 0.45].map((x) => <Box key={x} size={[0.07, 0.06, 30]} position={[x, 0.03, -8]} color="#8D959C" />)}
          <Train position={[0, 0, mix(-5, 0.4, p)]} time={t}>
            <PfandBottle position={[0, 0.45, 1.15]} rotation={[Math.PI / 2, 0, 0]} size={1.3} />
            <group position={[0, 0.85, -0.1]}><Person mood="wut" talk={yell(t)} leftHand={fist(t, -1)} rightHand={[0.45, 1.7, 0.1]} time={t} {...oleg} cap="#26324A" /></group>
          </Train>
          <Debris position={[0, 1, mix(-4, 1, p)]} t={t - train} count={30} />
        </>
      ),
    };
  },

  ruelps: (t, at) => {
    const burp = at("Und") - 0.05;
    const bon = at("Pfand") - 0.05;
    if (t < burp) {
      const p = ease(t, at("frisst") - 0.15, at("Zug") + 0.3);
      return {
        camera: [0, 1.5, 5.4], target: [0, 1.45, 0], shake: 0.08, lines: true, sign: t > at("frisst") ? "HAPPS!" : undefined,
        view: (
          <Market>
            <Automat position={[0, 0, -0.8]} size={1.35} time={t} open={1 - ease(t, at("Zug") + 0.25, burp) * 0.9} mood="wut" />
            <Eaten p={p} from={[0.4, 0.2, 2.2]} to={[0, 1.3, -0.1]} spin={0}><Train rotation={Math.PI - 0.5} time={t} wagons={1} size={0.8} /></Eaten>
          </Market>
        ),
      };
    }
    if (t < bon) {
      const s = t - burp;
      const gas = at("rülpst") - 0.05;
      return {
        camera: [0, 1.5, 4.7], target: [0, 1.35, 0], shake: t > gas ? 0.15 : 0.02, lines: t > gas, sign: t > gas ? "RÖÖÖLPS!" : undefined,
        view: (
          <Market>
            <Automat position={[0, 0, -0.9]} size={1.3} time={t} open={t > gas ? 0.9 : 0} mood="satt" />
            {t > gas ? <><Gust from={[0, 1.4, 0]} t={t - gas} /><Blast position={[0, 1.4, 0]} time={t - gas} reach={3} /></> : null}
            {[-0.68, 0.68].map((x, i) => (
              <group key={x} position={[x, 0, 0.9]} rotation={[t > gas ? 0.28 : 0, 0, 0]}>
                <Person bald={t > gas} mood="panik" leftHand={t > gas ? [-0.4, 1.3, 0.6] : DOWN_LEFT} rightHand={t > gas ? [0.4, 1.3, 0.6] : DOWN_RIGHT} time={t} {...(i ? boleg : oleg)} />
                {t > gas ? [-1, 0, 1].map((n) => <Limb key={n} from={[n * 0.1 + n * s * 0.4, 1.8 + s * 0.9, 0.2 + s * 1.4]} to={[n * 0.14 + n * s * 0.4, 1.92 + s * 0.9, 0.25 + s * 1.4]} radius={0.01} color="#5A3420" />) : null}
              </group>
            ))}
          </Market>
        ),
      };
    }
    return {
      camera: mixVec([0, 1.6, 3.2], [0, 1.6, 2.6], ease(t, bon, bon + 0.4)), target: [0, 1.62, 0.2],
      view: (
        <Market>
          <Person bald mood="trocken" look={[0, 0.9]} leftHand={[-0.3, 1.9, 0.2]} rightHand={[0.3, 1.9, 0.2]} time={t} {...oleg} />
          <Bon position={[0, 1.98, 0.28]} rotation={[0.05, 0, 0.04]} size={0.95} lines={["PFANDBON", "0,08 €"]} />
        </Market>
      ),
    };
  },

  hunger: (t, at) => {
    const shop = at("Er") - 0.05;
    const boss = at("Er", 2) - 0.05;
    const wave = at("Der") - 0.05;
    const grow = ease(t, 0, at("Hunger") + 0.3);
    if (t < shop) {
      return {
        camera: mixVec([0, 1.5, 4.5], [0, 1.6, 6.2], grow), target: mixVec([0, 1.2, 0], [0, 2.1, 0], grow), shake: 0.03 + grow * 0.08, lines: true, sign: t > at("Hunger") ? "HUNGER!" : undefined,
        view: <><Ground /><Skyline height={0.8} /><Automat size={mix(1, 1.9, grow)} time={t} mood="wut" open={grow} /><Smoke position={[0, 0.1, 0.9]} time={t * 2} width={1.6} strength={0.5} /></>,
      };
    }
    if (t < wave) {
      const first = t < boss;
      const p = first ? ease(t, shop + 0.1, at("Supermarkt") + 0.35) : ease(t, boss + 0.15, at("Filialleiter") + 0.6);
      return {
        camera: [0, 1.7, 7.2], target: [0, 2.1, 0], shake: 0.06, lines: true, sign: p > 0.9 ? "HAPPS!" : undefined,
        view: (
          <>
            <Ground />
            <Skyline height={0.8} />
            <Automat position={[0, 0, -0.6]} size={1.95} time={t} mood="wut" open={p > 0.95 ? 0.15 : 1} look={[0, -0.8]} />
            <Eaten p={p} from={first ? [0, 0, 1.9] : [0, 0.1, 2.4]} to={[0, 2.05, 0.3]} spin={first ? 0.5 : 0.35}>
              {first ? <MarketHouse size={1.1} /> : <><Person mood="panik" leftHand={[-0.5, 1.6, 0.1]} rightHand={[0.5, 1.6, 0.1]} running time={t} {...manager} /><Box size={[0.09, 0.34, 0.03]} position={[0, 0.9, 0.25]} color="#D1203A" /></>}
            </Eaten>
          </>
        ),
      };
    }
    return {
      camera: mixVec([0, 1.35, 3.0], [0, 1.25, 2.3], ease(t, wave, at("noch"))), target: [0, 1.28, 0.3], sign: t > at("winkt") ? "HUHU!" : undefined,
      view: (
        <>
          <Ground />
          <Skyline height={0.8} />
          <Automat time={t} mood="satt" open={0.75} look={[0, -1]} />
          <group position={[0.03, 0.98, 0.5]} rotation={[0, 0, Math.sin(t * 15) * 0.4]}>
            <Limb from={[0, -0.1, 0]} to={[0, 0.22, 0.16]} radius={0.06} color="#FFFFFF" />
            <Ball position={[0, 0.32, 0.2]} radius={0.085} color="#F0B48C" />
            {[-0.08, -0.03, 0.03, 0.08].map((x) => <Limb key={x} from={[x * 0.7, 0.36, 0.2]} to={[x * 1.3, 0.48, 0.2]} radius={0.021} color="#F0B48C" />)}
          </group>
        </>
      ),
    };
  },

  paris: (t, at) => {
    const paris = at("Er", 2) - 0.05;
    const pick = at("Den") - 0.05;
    if (t < pick) {
      const berlin = t < paris;
      const start = berlin ? 0.05 : paris;
      const p = (i: number) => ease(t, start + i * 0.05, (berlin ? at("Berlin") + 0.35 : at("Paris") + 0.15) + i * 0.05);
      return {
        camera: [0, 1.6, 8.2], target: [0, 2.5, 0], shake: 0.09, lines: true, sign: berlin ? "TSCHÜSS BERLIN!" : "AU REVOIR!",
        view: (
          <>
            <Ground />
            <Skyline height={0.45} />
            <Automat position={[0, 0, -1]} size={2.5} time={t} mood="wut" open={1} />
            {[[-1.4, 1.6], [1.4, 1.4], [-0.7, 2.6], [0.8, 2.5]].map(([x, z], i) => <Eaten key={i} p={p(i)} from={[x, 0, z]} to={[0, 2.65, 0.2]} spin={0.6}><Building position={[0, 0, 0]} size={[0.8, 1.5, 0.7]} tone={i + (berlin ? 0 : 2)} /></Eaten>)}
            {berlin ? <Eaten p={p(3)} from={[0, 0, 2.2]} to={[0, 2.65, 0.2]} spin={0.4}><TvTower size={0.9} /></Eaten> : null}
          </>
        ),
      };
    }
    const poke = Math.sin(t * 16) * 0.05;
    return {
      camera: mixVec([0.1, 1.4, 4.3], [0.05, 1.35, 3.1], ease(t, pick, at("Zahnstocher"))), target: [0.05, 1.3, 0.3], shake: 0.02, lines: t > at("Zahnstocher"),
      view: (
        <>
          <Ground />
          <Skyline height={0.3} />
          <Automat time={t} mood="satt" open={0.8} look={[0.4, -0.8]} />
          <EiffelTower position={[0.72 + poke, 0.72 + poke, 1.0]} rotation={[-0.35, 0, 0.98]} size={0.38} />
          <Limb from={[0.6, 0.6, 0.1]} to={[0.78 + poke, 0.72 + poke, 0.95]} radius={0.07} color="#16432B" />
          <Ball position={[0.76 + poke, 0.74 + poke, 1.0]} radius={0.13} color="#FFFFFF" />
        </>
      ),
    };
  },

  mond: (t, at) => {
    const no = at("Kein") - 0.05;
    const spit = at("Und") - 0.05;
    const car = at("Genau") - 0.05;
    if (t < car) {
      const p = t < no ? ease(t, 0.1, at("Mond") + 0.25) : 1;
      const out = ease(t, at("spuckt"), at("aus") + 0.3);
      return {
        sky: SPACE, camera: t > no && t < spit ? [0, 1.45, 2.9] : [0, 1.4, 5.6], target: [0, 1.4, 0], shake: t > spit ? 0.07 : 0.02, lines: t < no || t > spit, sign: t > spit ? "PFFFT!" : t > no ? "KEIN PFAND!" : undefined,
        view: (
          <>
            <Stars />
            <Automat position={[0, Math.sin(t * 3) * 0.04, -0.4]} size={1.2} time={t} mood={t < no || t > spit ? "wut" : "trocken"} open={t < no ? (p > 0.95 ? 0 : 1) : t > spit ? 1 : 0} />
            <Eaten p={p} from={[-0.9, 2.9, 0.6]} to={[0, 1.25, 0.2]}><MoonBall position={[0, 0, 0]} radius={0.75} /></Eaten>
            {t > at("spuckt") ? <group position={mixVec([0, 1.25, 0.3], [0.9, 0.7, 4.3], out)}><MoonBall position={[0, 0, 0]} radius={mix(0.1, 0.5, out)} /></group> : null}
          </>
        ),
      };
    }
    const land = at("Auto") - 0.05;
    const fall = clamp((t - car) / (land - car)) ** 2;
    const hit = t > land;
    return {
      camera: [0, 1.5, 5.2], target: [0, 1.25, 0], shake: hit ? 0.16 * (1 - ease(t, land, land + 0.5)) : 0.01, lines: true, flash: hit ? 0.7 * (1 - ease(t, land, land + 0.15)) : 0, sign: hit ? "PLATT." : undefined,
      view: (
        <>
          <Ground />
          <Road z={0} />
          <Skyline height={0.8} />
          <group position={[-0.35, 0, 0]} scale={hit ? [1.15, 0.1, 1.15] : 0.9}><Car position={[0, 0, 0]} color="#F08A24" /></group>
          <MoonBall position={[-0.4, hit ? 0.98 : mix(5.5, 1.3, fall), 0]} radius={0.85} />
          <Person position={[0.58, 0, 0.9]} mood={hit ? "panik" : "stolz"} look={hit ? [-1, 0] : [0, 0]} leftHand={hit ? [-0.35, 1.5, 0.25] : DOWN_LEFT} rightHand={hit ? [0.35, 1.5, 0.25] : DOWN_RIGHT} time={t} {...boleg} />
          {hit ? <Debris position={[-0.25, 0.3, 0.3]} t={t - land} count={30} /> : null}
        </>
      ),
    };
  },

  magen: (t, at) => {
    const inside = at("Und") - 0.05;
    const queue = at("Steht") - 0.05;
    const only = at("Und", 2) - 0.05;
    if (t < inside) {
      const p = ease(t, at("frisst"), at("Erde") + 0.3);
      return {
        sky: SPACE, camera: [0, 1.5, 6.4], target: [0, 1.5, 0], shake: 0.1, lines: true, sign: p > 0.97 ? "HAPPS!" : undefined,
        view: (
          <>
            <Stars />
            <Automat position={[0, 0, -0.8]} size={1.5} time={t} mood="wut" open={p > 0.97 ? 0.1 : 1} look={[0, -0.5]} />
            <Eaten p={p} from={[0, 0.3, 2.0]} to={[0, 1.55, 0]} spin={0.4}><Earth position={[0, 0, 0]} radius={1.05} time={t} /></Eaten>
          </>
        ),
      };
    }
    if (t < queue) {
      return {
        sky: STOMACH, camera: mixVec([0, 1.5, 2.4], [0, 1.5, 2.0], ease(t, inside, queue)), target: [0, 1.4, 0],
        view: <Stomach time={t}><Person bald mood="panik" look={[Math.sin(t * 9), 0.3]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} /></Stomach>,
      };
    }
    if (t < only) {
      const p = ease(t, queue, only);
      const wave = (i: number): Vec3 => [Math.sin(i * 1.05) * 0.85, 0, 1.2 - i * 0.95];
      const arms = {leftHand: DOWN_LEFT, rightHand: DOWN_RIGHT, mood: "trocken", time: t} as const;
      return {
        sky: STOMACH, camera: mixVec([0, 2.0, 4.4], [0, 3.2, 6.0], p), target: mixVec([0, 1.2, 0], [0, 1.0, -1], p),
        view: (
          <Stomach time={t}>
            <Person position={wave(0)} {...arms} bald {...oleg} />
            <Person position={wave(1)} {...arms} {...boleg} />
            <Cow position={[wave(2)[0], 0, wave(2)[2]]} rotation={[0, -1.2, 0]} />
            <Person position={wave(3)} {...arms} {...chancellor} />
            <Alien position={wave(4)} time={t} />
            <Person position={wave(5)} {...arms} {...police} />
            <Soldier position={wave(6)} time={t} mood="trocken" />
            <Person position={wave(7)} {...arms} {...manager} />
            {Array.from({length: 9}, (_, i) => <Person key={i} position={wave(8 + i)} {...arms} shirt={["#D1203A", "#F2C230", "#2A7FC1", "#8E5BB5"][i % 4]} pants="#3D4450" hair={["#3B2A20", "#C9A24A", "#8A3B1E"][i % 3]} />)}
          </Stomach>
        ),
      };
    }
    return {
      sky: STOMACH, camera: mixVec([0, 1.9, 4.6], [0, 1.8, 6.0], ease(t, only, at("Kasse"))), target: [0, 1.4, 0], lines: t > at("offen"), shake: t > at("offen") ? 0.04 : 0, sign: t > at("eine") ? "EINE!" : undefined,
      view: (
        <Stomach time={t}>
          {[-1.0, 1.0].map((x) => <Checkout key={x} position={[x, 0, 0]} />)}
          <Checkout position={[0, 0, 0.1]} open />
          <Person position={[0, 0, -0.9]} mood="trocken" leftHand={[-0.25, 0.95, 0.5]} rightHand={[0.25, 0.95 + Math.max(0, Math.sin(t * 2)) * 0.1, 0.5]} time={t} shirt="#D1203A" pants="#3D4450" hair="#C9A24A" />
        </Stomach>
      ),
    };
  },

  bing: (t, at) => {
    const turn = at("die") - 0.1;
    const bing = at("Bing") - 0.05;
    const puke = at("Der") - 0.05;
    if (t < turn) {
      return {
        sky: STOMACH, camera: mixVec([0, 1.5, 2.6], [0, 1.47, 1.75], ease(t, 0, at("Dreh"))), target: [0, 1.4, 0],
        view: <Stomach time={t}><Person mood="trocken" talk={t > at("Dreh") ? 0.2 + yell(t) * 0.4 : 0} look={[-0.5, 0]} leftHand={DOWN_LEFT} rightHand={[0.42, 1.2, 0.35]} time={t} {...boleg} /></Stomach>,
      };
    }
    if (t < puke) {
      const flip = ease(t, at("um") - 0.15, at("um") + 0.2);
      const done = t > bing;
      return {
        sky: STOMACH, camera: [0.08, 1.45, 3.0], target: [0.08, 1.38, 0], flash: done ? 0.9 * (1 - ease(t, bing, bing + 0.25)) : 0, sign: done ? "BING!" : undefined, lines: done,
        view: (
          <Stomach time={t}>
            <Person bald mood={done ? "panik" : "trocken"} look={done ? [0, 0] : [0.7, -0.2]} leftHand={DOWN_LEFT} rightHand={[0.36, 1.05, 0.5]} time={t} {...oleg} />
            <PfandBottle position={[0.36, 1.25, 0.6]} rotation={[0, 0, flip * Math.PI]} size={1.1} />
            {done ? <Rings position={[0.3, 1.25, 0.6]} time={t} size={0.4} reach={1} color="#FFE24A" /> : null}
          </Stomach>
        ),
      };
    }
    const shoot = (i: number, speed: number): {position: Vec3; scale: number} => {
      const p = (t * speed + i * 0.137) % 1;
      const a = i * 2.4;
      return {position: [Math.cos(a) * p * 1.7, 1.35 + Math.sin(a) * p * 1.9 + p * 0.3, 0.2 + p * 2.6], scale: 0.1 + p * 0.5};
    };
    return {
      sky: SPACE, camera: [0, 1.5, 6.2], target: [0, 1.5, 0], shake: 0.14, lines: true, sign: "BLÖÖÖÖRGH!",
      view: (
        <>
          <Stars />
          <Automat position={[0, 0, -0.8]} size={1.45} time={t} mood="satt" open={1} />
          {Array.from({length: 18}, (_, i) => (
            <group key={i} {...shoot(i, 1.5)} rotation={[t * 5 + i, t * 4, i]}>
              {i % 6 === 0 ? <Cow position={[0, 0, 0]} /> : i % 6 === 1 ? <Building position={[0, -0.7, 0]} size={[0.8, 1.5, 0.7]} tone={i} /> : i % 6 === 2 ? <PartyMountain position={[0, -0.8, 0]} time={t} size={0.9} /> : i % 6 === 3 ? <Train time={t} wagons={0} size={0.9} /> : i % 6 === 4 ? <EiffelTower position={[0, -1, 0]} size={0.8} /> : <MarketHouse size={0.8} />}
            </group>
          ))}
          <Confetti position={[0, 1.3, 0.2]} time={t * 1.6} count={60} />
        </>
      ),
    };
  },

  ente: (t, at) => {
    const money = at("Achtzig") - 0.05;
    const wind = at("Ein") - 0.05;
    const gone = at("Weg") - 0.05;
    const who = at("Und", 2) - 0.05;
    const duck = at("Die") - 0.05;
    const plop = at("Ente") + 1.75;
    const lines = ["PFANDBON", "80.000.000.000 €"];
    if (t < who) {
      const rich = t > money;
      const blow = ease(t, at("Windstoß"), gone + 0.1);
      const empty = t > gone;
      return {
        camera: empty ? [0, 1.48, 1.9] : rich ? mixVec([0, 1.6, 2.9], [0, 1.65, 2.4], ease(t, money, money + 0.3)) : [0, 1.6, 3.2],
        target: [0, empty ? 1.36 : 1.64, 0.1],
        shake: rich && t < wind ? 0.06 : 0,
        lines: rich && t < wind,
        sign: empty ? "WEG." : undefined,
        view: (
          <>
            <Ground />
            <Skyline height={0.8} />
            <Person bald mood={empty ? "trocken" : rich && t < wind ? "stolz" : "panik"} swell={rich && t < wind ? {eyes: 1.35} : {}} look={empty ? [0, 0] : t > wind ? [0.8, 0.8] : [0, 0.9]} leftHand={[-0.32, 1.9, 0.2]} rightHand={[0.32, 1.9, 0.2]} time={t} {...oleg} />
            {empty ? null : <Bon position={[blow * 1.6, 2.0 + blow * 0.9, 0.28]} rotation={[0.05 + blow * 3, blow * 2, blow * 2]} size={1.05} lines={lines} />}
            {rich && t < wind ? <Confetti position={[0, 0.8, -0.6]} time={t} count={60} /> : null}
          </>
        ),
      };
    }
    const bob = Math.sin(t * 3) * 0.04;
    const catching = t < duck;
    const caught = ease(t, who, at("ihn") + 0.1);
    const done = t > plop;
    return {
      camera: catching ? [0.35, 1.3, 3.0] : mixVec([0.3, 1.25, 2.4], [0.1, 1.35, 5.0], ease(t, duck, at("Ente") + 0.5)),
      target: catching ? [0.3, 1.2, 0] : mixVec([0.3, 1.05, 0], [0.1, 1.15, 0], ease(t, duck, at("Ente") + 0.5)),
      shake: t > duck && t < at("Ente") + 0.4 ? 0.05 : 0,
      lines: t > duck && !done,
      sign: done ? "25 CENT!" : t > at("Ente") + 0.45 ? "QUAK!" : undefined,
      view: (
        <>
          <Box size={[60, 0.3, 50]} position={[0, -0.15, -12]} color={SEA} />
          {Array.from({length: 14}, (_, i) => <Limb key={i} from={[((i * 1.9 + t * 0.6) % 7) - 3.5, 0.02, 1.8 - (i % 7) * 1.1]} to={[((i * 1.9 + t * 0.6) % 7) - 3.1, 0.02, 1.8 - (i % 7) * 1.1]} radius={0.025} color="#CDEBFA" />)}
          <Yacht position={[0, bob - 0.02, -0.2]} rotation={-0.35}>
            <group position={[0.3, 0.58, 0.05]} rotation={[0, -0.8, 0]} scale={1.9}>
              <Duck position={[0, 0, 0]} />
              {catching ? null : [-1, 1].map((side) => <Ball key={side} position={[0.168, 0.25, side * 0.045]} radius={0.04} scale={[0.5, 0.8, 1]} color="#111114" roughness={0.05} />)}
            </group>
            {catching ? null : <><Coins position={[0.95, 0.6, 0.1]} count={14} /><Coins position={[-0.15, 0.6, 0.25]} count={10} /></>}
          </Yacht>
          <Bon position={mixVec([-1.2, 2.5, 0.8], [0.62, 1.0, 0.72], caught)} rotation={[(1 - caught) * 5, (1 - caught) * 4, (1 - caught) * 3 - 0.1]} size={0.6} lines={lines} />
          {t > at("Ente") + 0.3 ? (
            <group position={[-0.45, mix(-1.6, -0.78, ease(t, at("Ente") + 0.3, at("Ente") + 0.8)) + bob, 0.95]}>
              <Person bald mood={done ? "trocken" : "panik"} look={done ? [0, 0] : [0.8, 0.4]} leftHand={[-0.42, 1.3, 0.2]} rightHand={[0.42, 1.3, 0.2]} time={t} {...oleg} />
              {done ? <PfandBottle position={[0, 1.9, 0]} /> : t > plop - 0.4 ? <PfandBottle position={[0, mix(4.2, 1.9, clamp((t - plop + 0.4) / 0.4)), 0]} /> : null}
            </group>
          ) : null}
          {t > duck && !done ? <Confetti position={[0.3, 0.8, -1]} time={t} count={70} /> : null}
        </>
      ),
    };
  },
};
