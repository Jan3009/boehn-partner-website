import type {ReactNode} from "react";
import {boleg, clamp, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Bucket, Downpour, DuckHelmet, Flames, Garden, Grill, HairDryer, Helicopter, Hose, Invoice, Sausage, Smoke, Spray} from "../../three/Garden";
import {Ball, Limb, type Vec3} from "../../three/parts";
import {Person} from "../../three/Person";
import {Duck} from "../../three/Room";

const OLEG: Vec3 = [0.35, 0, 0.3];
const BOLEG: Vec3 = [1.2, 0, 0.35];
const GRILL: Vec3 = [-0.5, 0, 0.55];
/** Hier steht die Ente auf dem Schlauch. */
const STAND: Vec3 = [-0.15, 0.11, 1.5];
const FACING = -Math.PI / 2;
const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];

const world = (base: Vec3, hand: Vec3): Vec3 => [base[0] + hand[0], base[1] + hand[1], base[2] + hand[2]];

const Burning = ({time, hedge = 0, fence = 0}: {time: number; hedge?: number; fence?: number}) => (
  <>
    {[-1.9, -1.35, -0.8, -0.25].map((x, i) => <Flames key={x} position={[x, 0.55, -0.95]} size={hedge * (1.3 + (i % 2) * 0.4)} time={time + i} />)}
    {[-1.5, -0.7, 0.1, 0.9, 1.7].map((x, i) => <Flames key={x} position={[x, 0.8, -1.6]} size={fence * (1.5 + (i % 2) * 0.5)} time={time + i * 2} />)}
    {hedge + fence > 0.5 ? <Smoke position={[-0.4, 1.3, -1.5]} time={time} width={3} strength={0.45} count={20} /> : null}
  </>
);

/** Schlauch vom linken Bildrand unter der Ente durch bis zur Düse. */
const GardenHose = ({end}: {end: Vec3}) => (
  <>
    <Hose points={[[-3, 0.035, 1.2], [-1.4, 0.035, 1.7], [-0.15, 0.035, 1.5], [0.6, 0.035, 1.3], [0.95, 0.3, 0.9], end]} />
    <Limb from={end} to={[end[0] - 0.08, end[1] + 0.06, end[2] - 0.06]} radius={0.045} color="#F2B632" />
  </>
);

const BurntGarden = ({time, children}: {time: number; children?: ReactNode}) => (
  <>
    <Garden burnt />
    <Smoke position={[-1, 0.2, -1.2]} time={time} width={2} strength={0.35} />
    <Smoke position={[1, 0.2, -1.5]} time={time + 3} width={2} strength={0.35} />
    {children}
  </>
);

export const SCENES: Record<string, SceneFunction> = {
  wurst: (t, at) => {
    const show = at("Wurst") - 0.1;
    const doubt = at("Denkst") - 0.05;
    const shown = t > show;
    const hand: Vec3 = shown ? [-0.38, 1.45 + Math.sin(t * 16) * 0.05, 0.3] : [-0.4, 1.0 + Math.sin(t * 12) * 0.05, 0.3];
    const sausage = world(OLEG, [hand[0], hand[1] + 0.34, hand[2] + 0.03]);
    return {
      camera: t > doubt ? mixVec([0.35, 1.5, 2.0], [0.35, 1.47, 1.5], ease(t, doubt, doubt + 0.5)) : shown ? mixVec([0.1, 1.5, 3.6], [0.1, 1.5, 3.0], ease(t, show, doubt)) : mixVec([0.1, 1.7, 5.4], [0.05, 1.5, 4.2], ease(t, 0, show)),
      target: t > doubt ? [0.35, 1.42, 0.4] : [0.02, 1.15, 0.3],
      lines: t > at("fertig") && t < doubt,
      view: (
        <>
          <Garden />
          <Grill position={GRILL} />
          <Person position={OLEG} mood={t > doubt ? "trocken" : "stolz"} leftHand={t > doubt ? DOWN_LEFT : hand} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          {t > doubt ? null : (
            <>
              <Limb from={world(OLEG, hand)} to={sausage} radius={0.014} color="#AEB4BB" />
              <Sausage position={sausage} rotation={[0, 0, 0.2]} />
            </>
          )}
        </>
      ),
    };
  },

  kohle: (t, at) => {
    const blow = at("Du") - 0.05;
    const fan = at("Du", 2) - 0.05;
    const nothing = at("Nichts") - 0.05;
    const grill = (
      <Grill position={GRILL}>
        <Sausage position={[0, 0.91, 0]} rotation={[0, 0.5, 0]} />
      </Grill>
    );
    if (t < blow || t > nothing) {
      const late = t > nothing;
      return {
        camera: late ? [-0.5, 1.5, 1.45] : mixVec([-0.35, 1.75, 2.1], [-0.45, 1.6, 1.6], ease(t, 0, blow)),
        target: [-0.5, 0.85, 0.55],
        view: <><Garden />{grill}</>,
      };
    }
    const fanning = t > fan;
    const wave = Math.sin(t * 28) * 0.16;
    const plate: Vec3 = [-0.5, 1.15 + wave, 0.3];
    return {
      camera: fanning ? mixVec([-0.05, 1.5, 3.3], [-0.05, 1.45, 2.8], ease(t, fan, nothing)) : mixVec([-0.05, 1.5, 2.6], [-0.05, 1.45, 2.2], ease(t, blow, fan)),
      target: [-0.05, 1.15, 0.4],
      shake: 0.008,
      view: (
        <>
          <Garden />
          {grill}
          <Person position={[0.25, 0, 0.25]} rotation={-0.6} mood={fanning ? "wut" : "panik"} talk={yell(t)} look={[-0.4, -0.9]} leftHand={fanning ? plate : DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />
          {fanning ? (
            <Ball position={[-0.33, 1.2 + wave, 0.42]} radius={0.2} scale={[1, 0.08, 1]} color="#FFFFFF" />
          ) : (
            Array.from({length: 8}, (_, i) => {
              const p = (i / 8 + t * 1.8) % 1;
              return <Ball key={i} position={[mix(0.02, -0.5, p), mix(1.2, 0.92, p) + Math.sin(i * 5) * 0.04, mix(0.55, 0.6, p)]} radius={0.02 + p * 0.03} color="#FFFFFF" />;
            })
          )}
        </>
      ),
    };
  },

  foehn: (t, at) => {
    const ignite = at("Kohle");
    const melt = at("Föhn", 2);
    const hedge = at("verdammte");
    const burning = t > ignite;
    const hot = t > melt - 0.05;
    const wide = t > at("Und", 3) - 0.05;
    const hand: Vec3 = hot ? [-0.42, 1.4 + Math.sin(t * 25) * 0.05, 0.3] : [-0.34, 1.05 + Math.sin(t * 40) * 0.01, 0.3];
    const dryer = world(OLEG, [hand[0], hand[1] + 0.08, hand[2]]);
    return {
      camera: wide ? mixVec([0, 1.6, 3.6], [-0.25, 1.7, 5.2], ease(t, hedge - 0.2, hedge + 0.3)) : hot ? [0.1, 1.5, 2.3] : burning ? [0, 1.45, 3.3] : mixVec([0.1, 1.5, 4.2], [0, 1.45, 3.5], ease(t, 0, at("Föhn"))),
      target: wide ? [-0.3, 1.15, -0.2] : hot ? [0.12, 1.4, 0.4] : [0.02, 1.15, 0.4],
      shake: wide ? 0.03 : burning ? 0.014 : 0,
      lines: t > hedge,
      view: (
        <>
          <Garden />
          <Grill position={GRILL} glow={burning ? 1 : 0}>
            <Sausage position={[0, 0.91, 0]} rotation={[0, 0.5, 0]} />
            {burning ? <Flames position={[0, 0.84, -0.05]} size={0.9 + ease(t, melt, hedge) * 0.5} time={t} /> : null}
          </Grill>
          <Person position={OLEG} mood={hot ? "panik" : "stolz"} look={wide ? [-1, 0.2] : hot ? [-0.8, 0] : [-0.8, -0.4]} leftHand={hand} rightHand={hot ? [0.45, 1.55 + Math.sin(t * 23) * 0.08, 0.1] : DOWN_RIGHT} time={t} {...oleg} />
          <HairDryer position={dryer} />
          {hot ? <Flames position={[dryer[0], dryer[1] + 0.12, dryer[2]]} size={0.55} time={t} /> : null}
          <Burning time={t} hedge={ease(t, hedge - 0.1, hedge + 0.25)} />
        </>
      ),
    };
  },

  schlauch: (t, at) => {
    const aim = at("Aber") - 0.05;
    const reveal = at("denn") - 0.05;
    const close = at("Ente") - 0.05;
    const nozzle: Vec3 = [-0.2, 1.1 + Math.sin(t * 20) * 0.02, 0.45];
    const end = world(OLEG, nozzle);
    const drip = Math.max(0, t - at("nichts"));
    const view = (
      <>
        <Garden />
        <Burning time={t} hedge={1} />
        <Person position={OLEG} mood={t < aim ? "stolz" : "trocken"} look={t > reveal ? [-0.5, -1] : t > aim ? [-0.3, -0.9] : [0, 0]} leftHand={nozzle} rightHand={[0.3, 0.9, 0.35]} time={t} {...oleg} />
        <GardenHose end={end} />
        {drip > 0 && drip < 0.5 ? <Ball position={[end[0] - 0.08, end[1] - 4.9 * drip * drip, end[2]]} radius={0.03} color="#8FD6F5" roughness={0.1} /> : null}
        <Duck position={STAND} rotation={FACING} />
      </>
    );
    if (t > reveal) {
      return {
        camera: t > close ? [-0.15, 0.55, 2.75] : mixVec([0.1, 1.3, 4.2], [-0.1, 0.75, 3.3], ease(t, reveal, close)),
        target: [-0.15, 0.3, 1.5],
        view,
      };
    }
    return {
      camera: t > aim ? mixVec([0.2, 1.5, 2.9], [0.2, 1.45, 2.3], ease(t, aim, reveal)) : mixVec([0.1, 1.6, 5], [0.15, 1.5, 3.7], ease(t, 0, aim)),
      target: [0.2, 1.28, 0.4],
      view,
    };
  },

  vieh: (t, at) => {
    const beast = at("Drecksvieh") - 0.05;
    const duck = at("Die") - 0.05;
    const stays = at("bleibt") - 0.05;
    const point: Vec3 = [-0.35, 0.95 + Math.sin(t * 22) * 0.1, 0.45];
    return {
      camera: t > stays ? [-0.15, 0.42, 2.25] : t > duck ? mixVec([-0.15, 0.55, 3], [-0.15, 0.5, 2.65], ease(t, duck, stays)) : t > beast ? [0.35, 1.45, 1.55] : mixVec([0.2, 1.5, 3.2], [0.3, 1.45, 2.5], ease(t, 0, beast)),
      target: t > duck ? [-0.15, 0.29, 1.5] : [0.33, 1.4, 0.4],
      shake: t < duck ? 0.016 : 0,
      lines: t < duck,
      view: (
        <>
          <Garden />
          <Burning time={t} hedge={1} />
          <Person position={OLEG} mood="wut" talk={yell(t)} look={[-0.3, -0.5]} leftHand={point} rightHand={[0.4, 1.3 - Math.sin(t * 22) * 0.1, 0.2]} time={t} {...oleg} />
          <GardenHose end={[0.75, 0.05, 0.9]} />
          <Duck position={STAND} rotation={FACING + 0.5 * (1 - ease(t, duck + 0.2, duck + 0.6))} />
        </>
      ),
    };
  },

  eimer: (t, at) => {
    const cut = at("Mit") - 0.05;
    const joy = at("Endlich") - 0.05;
    const inside = at("Da") - 0.05;
    const x = mix(2.4, BOLEG[0], ease(t, 0, at("Nachbar") + 0.3));
    const pail: Vec3 = [x, 0.88, 0.82];
    return {
      camera: t > inside ? mixVec([1.2, 1.75, 1.75], [1.2, 1.6, 1.35], ease(t, inside, at("Kartoffelsalat"))) : t > joy ? [0.35, 1.48, 1.9] : t > cut ? mixVec([1.15, 1.35, 3], [1.15, 1.25, 2.3], ease(t, cut, joy)) : mixVec([0.7, 1.6, 4.8], [0.8, 1.5, 4.1], ease(t, 0, cut)),
      target: t > inside ? [1.2, 0.95, 0.8] : t > joy ? [0.35, 1.42, 0.4] : t > cut ? [1.18, 1.15, 0.5] : [0.75, 1.1, 0.3],
      lines: t > joy && t < inside,
      view: (
        <>
          <Garden />
          <Burning time={t} hedge={1} fence={0.35} />
          <Person position={OLEG} mood={t > joy ? "stolz" : "panik"} look={[0.9, 0]} leftHand={[-0.42, 1.6 + Math.sin(t * 20) * 0.08, 0.1]} rightHand={[0.36, 1.6 - Math.sin(t * 20) * 0.08, 0.1]} time={t} {...oleg} />
          <Person position={[x, 0, BOLEG[2]]} mood="trocken" look={[-0.4, 0]} leftHand={[-0.2, 0.9, 0.4]} rightHand={[0.2, 0.9, 0.4]} running={t < at("Nachbar") + 0.3} time={t} {...boleg} />
          <Bucket position={pail} />
        </>
      ),
    };
  },

  salat: (t, at) => {
    const idiot = at("Vollidiot") - 0.05;
    const says = at("Er") - 0.05;
    const line = at("Da") - 0.05;
    const wave = Math.sin(t * 24) * 0.12;
    return {
      camera: t > line ? [1.2, 1.46, 1.55] : t > says ? [1.2, 1.5, 2.3] : t > idiot ? [0.35, 1.46, 1.5] : mixVec([0.75, 1.55, 3.9], [0.7, 1.5, 3.3], ease(t, 0, idiot)),
      target: t > says ? [1.2, 1.38, 0.4] : t > idiot ? [0.35, 1.42, 0.4] : [0.75, 1.15, 0.4],
      shake: t < says ? 0.02 : 0,
      lines: t < says,
      view: (
        <>
          <Garden />
          <Burning time={t} hedge={1} fence={0.5} />
          <Person position={OLEG} rotation={t < idiot ? 0.35 : 0} mood="wut" talk={yell(t)} look={t < idiot ? [0.7, 0] : [0, 0]} leftHand={[-0.42, 1.45 + wave, 0.2]} rightHand={[0.36, 1.45 - wave, 0.2]} time={t} {...oleg} />
          <Person position={BOLEG} mood="trocken" talk={t > line ? 0.25 + yell(t) * 0.6 : 0} look={t > line ? [0, 0] : [-0.8, 0]} leftHand={[-0.2, 0.9, 0.4]} rightHand={[0.2, 0.9, 0.4]} time={t} {...boleg} />
          <Bucket position={[1.2, 0.88, 0.82]} />
        </>
      ),
    };
  },

  zaun: (t, at) => {
    const up = at("und") - 0.05;
    const reveal = at("kreist") - 0.05;
    const angle = t * 1.6;
    return {
      camera: t > up ? mixVec([0.2, 1.3, 3.4], [0.1, 1.1, 5.6], ease(t, up, reveal)) : mixVec([0, 1.5, 3.8], [0, 1.45, 2.6], ease(t, 0, at("Gartenzaun"))),
      target: t > up ? mixVec([0.3, 1.5, 0], [0.1, 2.15, -0.4], ease(t, up, reveal)) : [0, 1.25, -1.5],
      shake: 0.015,
      lines: t > at("verfickte") && t < up,
      view: (
        <>
          <Garden />
          <Burning time={t} hedge={1} fence={1} />
          {t > up ? (
            <>
              <Person position={OLEG} mood="panik" look={[-0.2, 1]} leftHand={[-0.42, 1.65 + Math.sin(t * 20) * 0.08, 0.1]} rightHand={[0.42, 1.65 - Math.sin(t * 20) * 0.08, 0.1]} time={t} {...oleg} />
              <Helicopter position={[0.1 + Math.cos(angle) * 0.45, 3.35 - ease(t, up, reveal) * 0.1, -0.5 + Math.sin(angle) * 0.4]} rotation={0.35} time={t} />
            </>
          ) : null}
        </>
      ),
    };
  },

  wasser: (t, at) => {
    const pour = at("Wasser") - 0.1;
    const you = at("Genau") - 0.05;
    const still = at("Das") - 0.05;
    const flood = clamp((t - pour) * 3) * (t < still - 0.3 ? 1 : 0);
    if (t < you) {
      return {
        camera: mixVec([0.2, 1.3, 5.6], [0.25, 1.4, 5], ease(t, 0, you)),
        target: [0.2, 2.1, -0.1],
        shake: 0.02,
        view: (
          <>
            <Garden />
            <Burning time={t} hedge={1} fence={1} />
            <Person position={OLEG} mood="panik" look={[0, 1]} leftHand={[-0.42, 1.6, 0.1]} rightHand={[0.42, 1.6, 0.1]} time={t} {...oleg} />
            <Helicopter position={[0.35, 3.3, 0.2]} rotation={0.3} time={t} />
            {flood > 0 ? <Downpour position={[0.35, 2.85 - flood * 2.85, 0.35]} top={flood * 2.85} time={t} /> : null}
          </>
        ),
      };
    }
    const rage = t > still;
    return {
      camera: rage ? mixVec([0.2, 1.5, 2.2], [0.1, 1.65, 4.6], ease(t, still, at("weiter"))) : mixVec([0.35, 1.5, 2.6], [0.35, 1.45, 2], ease(t, you, still)),
      target: rage ? [0.1, 1.25, 0] : [0.35, 1.35, 0.4],
      shake: 0.025,
      lines: rage,
      view: (
        <>
          <Garden />
          <Burning time={t} hedge={1.1} fence={1.15} />
          <Person position={OLEG} mood={rage ? "wut" : "trocken"} talk={rage ? yell(t) : 0} leftHand={rage ? [-0.45, 1.5 + Math.sin(t * 24) * 0.12, 0.1] : DOWN_LEFT} rightHand={rage ? [0.45, 1.5 - Math.sin(t * 24) * 0.12, 0.1] : DOWN_RIGHT} time={t} {...oleg} />
          {flood > 0 ? <Downpour position={[0.35, 0, 0.35]} top={3} time={t} width={1.1} /> : null}
          <Ball position={[0.35, 0, 0.5]} radius={0.75} scale={[1, 0.02, 0.7]} color="#6EC3EA" roughness={0.05} />
        </>
      ),
    };
  },

  aus: (t, at) => {
    const steps = at("geht");
    const fire = at("Feuer") - 0.1;
    const off = ease(t, steps, at("Schlauch") + 0.2);
    const duck: Vec3 = [STAND[0] + off * 0.42, mix(STAND[1], 0.05, off) + Math.abs(Math.sin(off * Math.PI * 3)) * 0.07, STAND[2] + off * 0.25];
    if (t < fire) {
      return {
        camera: t > at("Einfach") - 0.05 ? [0.27, 0.5, 2.75] : mixVec([0, 0.65, 3.4], [0.05, 0.6, 3.1], ease(t, 0, fire)),
        target: t > at("Einfach") - 0.05 ? [0.27, 0.25, 1.75] : [0, 0.3, 1.6],
        view: (
          <>
            <Garden />
            <Burning time={t} hedge={1} fence={1} />
            <GardenHose end={[0.75, 0.05, 0.9]} />
            <Duck position={duck} rotation={off > 0 && off < 1 ? 0 : FACING} />
          </>
        ),
      };
    }
    const nozzle: Vec3 = [-0.25, 1.1, 0.4];
    const end = world(OLEG, nozzle);
    const left = 1 - ease(t, fire + 0.15, at("aus") + 0.1);
    return {
      camera: mixVec([0, 1.6, 4.4], [0, 1.6, 4.9], ease(t, fire, fire + 1)),
      target: [0, 1.15, 0],
      view: (
        <>
          <Garden burnt={left < 0.3} />
          <Burning time={t} hedge={left} fence={left} />
          {left < 0.9 ? <Smoke position={[-0.3, 0.3, -1.2]} time={t} width={3} strength={0.6} count={24} /> : null}
          <Person position={OLEG} mood="panik" look={[-0.8, 0]} leftHand={nozzle} rightHand={[0.25, 1.0, 0.4]} time={t} {...oleg} />
          <GardenHose end={end} />
          <Spray from={end} to={[-0.8, 0.7, -1.3]} time={t} />
          <Duck position={duck} rotation={FACING} />
        </>
      ),
    };
  },

  weg: (t, at) => {
    const fence = at("Der", 2) - 0.05;
    const brows = at("Deine") - 0.05;
    const close = at("Augenbrauen") - 0.05;
    return {
      camera: t > close ? [0.35, 1.5, 1.45] : t > brows ? [0.35, 1.5, 2.3] : t > fence ? mixVec([1.2, 1.1, 1.2], [0.5, 1.1, 1.2], ease(t, fence, brows)) : mixVec([0.1, 1.9, 5.2], [0.1, 1.7, 4.4], ease(t, 0, fence)),
      target: t > brows ? [0.35, 1.45, 0.4] : t > fence ? [mix(1.2, 0.5, ease(t, fence, brows)), 0.6, -1.7] : [0, 0.9, 0],
      view: (
        <BurntGarden time={t}>
          <Grill position={GRILL} />
          {t > fence && t < brows ? null : <Person position={OLEG} mood="trocken" burnt look={t > close ? [0, 0.9] : [0, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />}
        </BurntGarden>
      ),
    };
  },

  roh: (t, at) => {
    const rage = at("Die") - 0.05;
    const cut = at("innen") - 0.05;
    const hand: Vec3 = [-0.3, 1.15, 0.42];
    const sausage = world(OLEG, [hand[0], hand[1] + 0.28, hand[2]]);
    if (t < rage) {
      return {
        camera: mixVec([-0.4, 1.6, 2.1], [-0.48, 1.45, 1.4], ease(t, 0, rage)),
        target: [-0.5, 0.88, 0.55],
        view: (
          <BurntGarden time={t}>
            <Grill position={GRILL}>
              <Sausage position={[0, 0.91, 0]} rotation={[0, 0.3, 0]} look="verkohlt" size={1.3} />
              <Smoke position={[0, 0.9, 0]} time={t} width={0.2} strength={0.3} count={6} />
            </Grill>
          </BurntGarden>
        ),
      };
    }
    return {
      camera: t > cut ? mixVec([0.16, 1.5, 2.3], [0.16, 1.48, 2.05], ease(t, cut, cut + 0.5)) : [0.25, 1.5, 2.3],
      target: t > cut ? [0.2, 1.42, 0.6] : [0.25, 1.4, 0.4],
      shake: 0.018,
      lines: t > at("roh"),
      view: (
        <BurntGarden time={t}>
          <Person position={OLEG} mood="wut" burnt talk={yell(t)} look={[-0.5, -0.1]} leftHand={hand} rightHand={[0.42, 1.4 + Math.sin(t * 22) * 0.12, 0.2]} time={t} {...oleg} />
          <Limb from={world(OLEG, hand)} to={sausage} radius={0.014} color="#AEB4BB" />
          <Sausage position={sausage} rotation={[0, -1.1, 0]} look={t > cut ? "halbiert" : "verkohlt"} size={1.5} />
        </BurntGarden>
      ),
    };
  },

  gas: (t, at) => {
    const line = at("Nächstes") - 0.05;
    return {
      camera: t > line ? [0.7, 1.46, 1.5] : mixVec([0.5, 1.6, 4.4], [0.65, 1.5, 2.8], ease(t, 0, line)),
      target: t > line ? [0.7, 1.4, 0.3] : [0.6, 1.2, 0.2],
      view: (
        <BurntGarden time={t}>
          {t > line ? null : <Person position={[-0.15, 0, 0.3]} mood="trocken" burnt look={[0.9, 0]} leftHand={DOWN_LEFT} rightHand={DOWN_RIGHT} time={t} {...oleg} />}
          <Person position={[0.7, 0, 0.3]} mood="trocken" talk={t > line ? 0.25 + yell(t) * 0.6 : 0} look={t > line ? [0, 0] : [-0.6, 0]} leftHand={[-0.2, 0.9, 0.4]} rightHand={[0.2, 0.9, 0.4]} time={t + 1} {...boleg} />
          <Bucket position={[0.7, 0.88, 0.77]} />
          <Smoke position={[0.7, 0.3, 0.9]} time={t} width={1.6} strength={0.3 * (1 - ease(t, line - 0.2, line))} />
        </BurntGarden>
      ),
    };
  },

  ende: (t, at) => {
    const bill = at("schickt") - 0.05;
    const paper = at("Rechnung") - 0.05;
    const shown = ease(t, bill, bill + 0.25);
    const close = ease(t, paper, paper + 0.35);
    const hop = Math.abs(Math.sin(t * 9)) * 0.04;
    return {
      camera: mixVec(mixVec([0, 0.75, 3.5], [0, 0.6, 2.9], ease(t, 0, bill)), [0.1, 0.42, 3.25], close),
      target: mixVec([0, 0.4, 1.5], [0.13, 0.3, 1.5], close),
      view: (
        <BurntGarden time={t}>
          <Person position={[0.35, 0, -0.1]} mood="panik" burnt look={[-0.3, -1]} leftHand={[-0.4, 1.5, 0.1]} rightHand={[0.4, 1.5, 0.1]} time={t} {...oleg} />
          <group position={[-0.12, 0.05 + hop, 1.5]} rotation={[0, FACING + 0.15, 0]}>
            <Duck position={[0, 0, 0]} />
            <DuckHelmet />
          </group>
          {shown > 0 ? <Invoice position={[0.24, mix(-0.3, 0.37, shown), 1.6]} rotation={[-0.08, 0, -0.06]} /> : null}
        </BurntGarden>
      ),
    };
  },
};
