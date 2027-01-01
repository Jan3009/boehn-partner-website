import {boleg, courier, ease, mix, mixVec, oleg, type SceneFunction, yell} from "../../scene-tools";
import {Flames, Smoke} from "../../three/Garden";
import {Ball, Box, type Vec3} from "../../three/parts";
import {Person} from "../../three/Person";
import {Duck} from "../../three/Room";
import {
  Bathroom, Bedroom, Bottle, Brush, Clouds, Debris, Earth, Explosion, MeltedGarage, Missile, MoonBall, MoonGround,
  Newspaper, NewsStudio, Outhouse, Phone, Pigeon, Plane, Plunger, Rider, Stars, Toilet, ToiletRoll,
} from "../../three/Toilet";

const WC: Vec3 = [0.35, 0, -0.15];
const OLEG: Vec3 = [-0.42, 0, 0.15];
const DOWN_LEFT: Vec3 = [-0.34, 0.76, 0.18];
const DOWN_RIGHT: Vec3 = [0.34, 0.76, 0.18];
const GRIP_LEFT: Vec3 = [-0.29, 0.5, 0.05];
const GRIP_RIGHT: Vec3 = [0.29, 0.5, 0.05];
/** Schräg gedreht, damit man das Klo unter Oleg erkennt. */
const FLIGHT = -0.8;
const SPACE = "linear-gradient(#05060F, #1A1D42)";
const SKY = "linear-gradient(#3FA3DF, #CDEBFA)";

const wave = (t: number, side: number): Vec3 => [side * 0.45, 1.55 + Math.sin(t * 22) * 0.1 * side, 0.1];
const world = (base: Vec3, hand: Vec3): Vec3 => [base[0] + hand[0], base[1] + hand[1], base[2] + hand[2]];

export const SCENES: Record<string, SceneFunction> = {
  bad: (t, at) => {
    const pump = at("Einmal") - 0.05;
    const done = at("fertig") - 0.05;
    const doubt = at("Denkst") - 0.05;
    const pumping = t > pump && t < done;
    const stroke = Math.abs(Math.sin(t * 11)) * 0.16;
    const hand: Vec3 = pumping ? [0.68, 1.0 + stroke, 0.02] : [0.42, 1.35 + Math.sin(t * 14) * 0.05, 0.25];
    const grip = world(OLEG, hand);
    return {
      camera: t > doubt ? mixVec([-0.42, 1.5, 1.9], [-0.42, 1.47, 1.4], ease(t, doubt, doubt + 0.5)) : t > done ? [-0.2, 1.5, 2.9] : pumping ? mixVec([0, 1.5, 3.6], [0, 1.35, 3.0], ease(t, pump, done)) : mixVec([0, 1.6, 5], [0, 1.45, 3.9], ease(t, 0, pump)),
      target: t > doubt ? [-0.42, 1.42, 0.2] : t > done ? [-0.2, 1.3, 0] : [0, 1.05, 0],
      lines: t > done && t < doubt,
      view: (
        <Bathroom>
          <Toilet position={WC} />
          <Person position={OLEG} mood={t > doubt ? "trocken" : "stolz"} look={pumping ? [0.9, -0.7] : [0, 0]} leftHand={DOWN_LEFT} rightHand={t > doubt ? DOWN_RIGHT : hand} time={t} {...oleg} />
          {t > doubt ? null : pumping ? <Plunger position={[WC[0] - 0.06, grip[1] - 0.58, WC[2] + 0.2]} /> : <Plunger position={[grip[0], grip[1] + 0.5, grip[2]]} rotation={[0, 0, Math.PI]} />}
        </Bathroom>
      ),
    };
  },

  cola: (t, at) => {
    const pour = at("Also") - 0.05;
    const mentos = at("Und") - 0.05;
    const view = (foam: number) => <Toilet position={WC} foam={foam} time={t} />;
    if (t < pour) {
      return {
        camera: mixVec([0.35, 1.75, 1.6], [0.35, 1.45, 1.0], ease(t, 0, pour)),
        target: [0.35, 0.42, -0.15],
        view: (
          <Bathroom>
            {view(0)}
            {Array.from({length: 7}, (_, i) => {
              const p = (t * 1.3 + i * 0.37) % 1;
              return <Ball key={i} position={[0.35 + Math.sin(i * 2.4) * 0.1, 0.41 + p * 0.06, -0.15 + Math.cos(i * 2.4) * 0.09]} radius={0.02 + p * 0.035} color="#A9D5E6" roughness={0.05} />;
            })}
          </Bathroom>
        ),
      };
    }
    if (t < mentos) {
      const hand: Vec3 = [0.5, 1.15, 0.05];
      const grip = world(OLEG, hand);
      return {
        camera: mixVec([0, 1.5, 3.6], [0.05, 1.4, 2.9], ease(t, pour, mentos)),
        target: [0, 1.05, 0],
        view: (
          <Bathroom>
            {view(0.15)}
            <Person position={OLEG} mood="stolz" look={[0.9, -0.6]} leftHand={DOWN_LEFT} rightHand={hand} time={t} {...oleg} />
            <Bottle position={[grip[0] + 0.08, grip[1] + 0.02, grip[2] + 0.08]} rotation={[0, 0, -2.1]} kind="cola" />
            {Array.from({length: 14}, (_, i) => {
              const p = (i / 14 + t * 2.4) % 1;
              return <Ball key={i} position={[mix(0.4, 0.38, p), mix(0.98, 0.45, p), mix(0.25, -0.1, p)]} radius={0.03} scale={[0.8, 1.6, 0.8]} color="#4A1D12" roughness={0.1} />;
            })}
          </Bathroom>
        ),
      };
    }
    const grow = ease(t, mentos + 0.3, mentos + 1.3);
    return {
      camera: mixVec([0.35, 1.5, 1.5], [0.35, 1.2, 1.9], grow),
      target: [0.35, 0.52, -0.15],
      shake: 0.02 * grow,
      lines: grow > 0.5,
      view: (
        <Bathroom>
          {view(0.15 + grow * 0.85)}
          {Array.from({length: 20}, (_, i) => {
            const p = (t - mentos) * 1.9 - i * 0.045;
            if (p < 0 || p > 1) return null;
            return <Ball key={i} position={[0.35 + Math.sin(i * 2.4) * 0.12, 1.5 - p * p * 1.05, -0.15 + Math.cos(i * 2.4) * 0.1]} radius={0.055} scale={[1, 0.55, 1]} color="#FFFFFF" roughness={0.3} />;
          })}
        </Bathroom>
      ),
    };
  },

  schnaps: (t, at) => {
    const fetch = at("Also") - 0.05;
    const label = at("Selbst") - 0.05;
    const garage = at("Der") - 0.05;
    if (t < fetch) {
      return {camera: [0.35, 1.5, 1.2], target: [0.35, 0.42, -0.15], view: <Bathroom><Toilet position={WC} /></Bathroom>};
    }
    if (t > garage) {
      return {
        camera: mixVec([0, 1.5, 4.9], [0, 1.45, 4.3], ease(t, garage, garage + 1.8)),
        target: [0.05, 1.15, 0],
        view: (
          <>
            <MeltedGarage time={t} />
            <Person position={[-0.42, 0, 0.7]} mood="trocken" look={[0.5, 0.1]} leftHand={DOWN_LEFT} rightHand={[0.34, 1.1, 0.3]} time={t} {...boleg} />
            <Bottle position={[-0.07, 1.2, 1.08]} kind="schnaps" />
          </>
        ),
      };
    }
    const hand: Vec3 = [0.36, 1.45 + Math.sin(t * 15) * 0.03, 0.35];
    const grip = world(OLEG, hand);
    const close = t > label;
    return {
      camera: close ? mixVec([0, 1.6, 1.7], [-0.02, 1.58, 1.45], ease(t, label, garage)) : mixVec([-0.2, 1.5, 3.6], [-0.15, 1.5, 2.5], ease(t, fetch, at("Schnaps"))),
      target: close ? [-0.1, 1.55, 0.4] : [-0.15, 1.4, 0.2],
      lines: !close && t > at("Schnaps"),
      view: (
        <Bathroom>
          <Toilet position={WC} />
          <Person position={OLEG} mood="stolz" look={[0.8, 0.2]} leftHand={DOWN_LEFT} rightHand={hand} time={t} {...oleg} />
          <Bottle position={[grip[0], grip[1] + 0.14, grip[2] + 0.04]} rotation={[0, t * 1.5, 0]} kind="schnaps" />
          <Smoke position={[grip[0], grip[1] + 0.42, grip[2]]} time={t} width={0.1} strength={0.4} count={7} />
        </Bathroom>
      ),
    };
  },

  sitzen: (t, at) => {
    const bad = at("Ganz") - 0.05;
    const idiot = at("Vollidiot") - 0.05;
    const rumble = ease(t, at("damit"), bad);
    const jitter = Math.sin(t * 70) * 0.012 * rumble;
    return {
      camera: t > idiot ? [0.35, 1.5, 1.35] : t > bad ? [0.35, 1.5, 2.1] : mixVec([0.3, 1.4, 3.9], [0.35, 1.25, 3.0], ease(t, 0, bad)),
      target: t > bad ? [0.35, 1.42, -0.1] : [0.35, 0.88, 0],
      shake: 0.025 * rumble,
      lines: t > bad,
      view: (
        <Bathroom>
          <Rider position={[WC[0] + jitter, 0, WC[2]]} trousers mood={t > bad ? "panik" : rumble > 0.4 ? "trocken" : "stolz"} look={rumble > 0.4 && t < bad ? [0, -1] : [0, 0]} leftHand={GRIP_LEFT} rightHand={GRIP_RIGHT} time={t} />
          <Smoke position={[0.35, 0.1, 0.1]} time={t * 1.6} width={0.9} strength={0.5 * rumble} />
        </Bathroom>
      ),
    };
  },

  start: (t, at) => {
    const two = at("Zwei") - 0.05;
    const one = at("Eins") - 0.05;
    const go = at("Das") - 0.05;
    const lift = at("hebt") - 0.05;
    const up = Math.max(0, t - lift);
    const thrust = t > go ? 0.6 + ease(t, go, lift) * 0.6 : 0;
    const y = (t > go ? 0.12 + ease(t, go, lift) * 0.25 : 0) + up * up * 2.2;
    const jitter = Math.sin(t * 75) * 0.015;
    const rider = (
      <Rider position={[WC[0] + jitter, y, WC[2]]} rotation={[0, t > go ? FLIGHT : 0, 0]} thrust={thrust} mood="panik" look={t > two && t < go ? [Math.sin(t * 9), 0] : [0, 0]} leftHand={t > go ? wave(t, -1) : GRIP_LEFT} rightHand={t > go ? wave(t, 1) : GRIP_RIGHT} time={t} />
    );
    return {
      camera: t > go ? mixVec([0.25, 1.1, 3.4], [0.2, 1.0, 4.6], ease(t, go, lift)) : t > one ? [0.35, 1.47, 1.15] : t > two ? [0.35, 1.5, 1.7] : [0.5, 0.35, 1.5],
      target: t > go ? [0.3, 1.15 + up * 0.5, 0] : t > two ? [0.35, 1.43, -0.1] : [0.35, 0.3, -0.15],
      shake: t > go ? 0.06 : 0.008,
      lines: t > go,
      view: (
        <Bathroom>
          {rider}
          {t < two ? <Flames position={[0.35, 0, 0.2]} size={0.35 + t * 0.3} time={t} /> : null}
          {t > go ? <Smoke position={[0.35, 0, 0.3]} time={t * 2.2} width={2.6} strength={0.75} count={26} /> : null}
        </Bathroom>
      ),
    };
  },

  decke: (t, at) => {
    const room = at("Und") - 0.05;
    const says = at("Er") - 0.05;
    const knock = at("Anklopfen") - 0.05;
    if (t < room) {
      const hit = at("durch");
      const y = mix(-1.3, 2.6, t / room);
      const broken = t > hit;
      return {
        camera: [0.1, 1.9, 4.2],
        target: [0, 1.75, 0],
        shake: broken ? 0.09 * (1 - ease(t, hit, room)) : 0.02,
        lines: true,
        view: (
          <>
            <Box size={[6, 2.2, 0.1]} position={[0, 0.7, -1]} color="#8FD3CF" />
            <Box size={[6, 3, 0.1]} position={[0, 3.5, -1]} color="#7C8FC2" />
            {broken ? [-1, 1].map((side) => <Box key={side} size={[2.3, 0.3, 2]} position={[side * 1.75, 1.95, 0]} rotation={[0, 0, side * 0.12]} color="#EADFCB" />) : <Box size={[6, 0.3, 2]} position={[0, 1.95, 0]} color="#EADFCB" />}
            <Rider position={[0, y, 0.1]} rotation={[0, FLIGHT, Math.sin(t * 9) * 0.08]} thrust={1.1} mood="panik" leftHand={wave(t, -1)} rightHand={wave(t, 1)} time={t} />
            <Debris position={[0, 2, -0.7]} t={t - hit} />
          </>
        ),
      };
    }
    const fly = (t - room) / (says - room);
    return {
      camera: t > knock ? [0.45, 1.25, 0.75] : t > says ? [0.45, 1.3, 1.7] : mixVec([0.05, 1.5, 4.2], [0.1, 1.5, 3.8], fly),
      target: t > says ? [0.45, 1.2, -0.9] : [0.05, 1.15, -0.3],
      shake: t < says ? 0.035 : 0,
      view: (
        <Bedroom>
          <Person position={[0.45, -0.22, -0.95]} mood="trocken" look={t > says ? [0, 0] : [-0.7, fly > 0.5 ? 0.8 : 0]} talk={t > knock ? yell(t) : 0} leftHand={[-0.3, 0.95, 0.35]} rightHand={[0.3, 0.95, 0.35]} time={t} {...boleg} cap="#5B7FC7" />
          <Ball position={[-0.55, 0, 0.55]} radius={0.5} scale={[1, 0.04, 0.8]} color="#14181C" roughness={1} />
          <Smoke position={[-0.55, 0, 0.55]} time={t} width={0.6} strength={0.5} />
          {t < says ? (
            <>
              <Rider position={[-0.5, mix(-1.4, 3.2, fly), 0.55]} rotation={[0, 0.8, 0]} thrust={1.1} mood="panik" look={[0.9, 0]} leftHand={wave(t, -1)} rightHand={wave(t, 1)} time={t} />
              <Debris position={[-0.55, 0.1, 0.6]} t={t - room} />
            </>
          ) : null}
        </Bedroom>
      ),
    };
  },

  himmel: (t, at) => {
    const plane = at("Dann") - 0.05;
    const pilot = at("Der") - 0.05;
    const naked = at("Du", 2) - 0.05;
    const pants = at("Hose") - 0.1;
    const sway = Math.sin(t * 6) * 0.1;
    if (t > pilot && t < naked) {
      return {
        camera: [0.1, 0.9, 2.6],
        target: [0.02, 0.72, 0],
        sky: SKY,
        view: (
          <>
            <Clouds time={t} speed={1.5} />
            <Plane position={[0, 0, 0]} time={t}>
              <Person position={[0, -0.55, 0]} legs={false} mood="stolz" look={[0, 0]} leftHand={[-0.3, 0.8, 0.2]} rightHand={[0.24, 1.62 + Math.sin(t * 9) * 0.02, 0.3]} time={t} {...courier} />
            </Plane>
          </>
        ),
      };
    }
    const shame = t > naked;
    return {
      sky: SKY,
      camera: t > pants ? [0.05, 1.15, 1.75] : shame ? [0, 1.5, 2.2] : [0, 0.9, 4.4],
      target: t > pants ? [0, 0.62, 0] : shame ? [0, 1.4, 0] : [0.05, 0.85, 0],
      shake: 0.02,
      lines: true,
      view: (
        <>
          <Clouds time={t} speed={6} />
          <Rider position={[shame ? 0 : -0.3, 0, 0]} rotation={[0, shame ? 0 : 0.8, shame ? sway * 0.4 : sway - 0.08]} thrust={1.1} mood="panik" look={shame ? [0, -1] : [0.9, 0]} leftHand={shame ? [-0.1, 0.72, 0.42] : wave(t, -1)} rightHand={shame ? [0.42, 1.5, 0.1] : wave(t, 1)} time={t} />
          {t < plane ? <Pigeon position={[0.65, mix(2.3, 0.1, t / plane), 0.5]} time={t} /> : null}
          {t >= plane && !shame ? (
            <Plane position={[0.9, mix(2.6, 0.6, ease(t, plane, pilot)), -1.1]} time={t}>
              <Person position={[0, -0.55, 0]} legs={false} mood="stolz" look={[-0.9, 0]} leftHand={[-0.3, 0.8, 0.2]} rightHand={[0.3, 0.8, 0.2]} time={t} {...courier} />
            </Plane>
          ) : null}
        </>
      ),
    };
  },

  news: (t, at) => {
    const breaking = at("Unbekanntes") - 0.05;
    return {
      camera: t > breaking ? mixVec([0.2, 2.1, 1.7], [0.22, 2.4, 1.1], ease(t, breaking, breaking + 1.4)) : mixVec([0, 1.6, 4.3], [0, 1.6, 3.7], ease(t, 0, breaking)),
      target: t > breaking ? [0.22, 2.6, -1.5] : [0.05, 1.5, 0],
      sign: t > breaking ? "EILMELDUNG" : undefined,
      shake: t > breaking ? 0.012 : 0,
      view: (
        <NewsStudio time={t}>
          {t > breaking ? null : <Person position={[-0.35, 0, 0.1]} mood="trocken" talk={0.2 + yell(t * 0.8) * 0.6} leftHand={[-0.25, 0.92, 0.42]} rightHand={[0.25, 0.92, 0.42]} shirt="#26324A" pants="#26324A" hair="#7A3B1E" time={t} />}
        </NewsStudio>
      ),
    };
  },

  raketen: (t, at) => {
    const defend = at("Du") - 0.05;
    const first = at("wehrst") + 0.15;
    const second = at("ab", 2) + 0.05;
    const pose = at("Mit") - 0.05;
    if (t < defend) {
      const p = ease(t, at("schießt"), defend - 0.1);
      return {
        sky: SKY,
        camera: [0, 0.7, 4.8],
        target: [0, 0.75, 0],
        shake: 0.02,
        lines: t > at("schießt"),
        view: (
          <>
            <Clouds time={t} speed={5} />
            <Rider position={[0, 0.15, 0]} rotation={[0, FLIGHT, Math.sin(t * 6) * 0.08]} thrust={1.1} mood="panik" look={[t % 0.6 < 0.3 ? -1 : 1, -0.3]} leftHand={wave(t, -1)} rightHand={wave(t, 1)} time={t} />
            <Missile position={[mix(-1.9, -0.72, p), mix(-1.2, 0.5, p), 0.3]} rotation={0.7} time={t} />
            <Missile position={[mix(1.9, 0.74, p), mix(-0.9, 1.1, p), 0.3]} rotation={Math.PI - 0.7} time={t} />
          </>
        ),
      };
    }
    const posing = t > pose;
    const swing = posing ? 0 : t < (first + second) / 2 ? mix(-1, 1, ease(t, first - 0.2, first)) : mix(1, -1, ease(t, second - 0.2, second));
    const hand: Vec3 = posing ? [0.34, 1.75, 0.15] : [-swing * 0.45, 1.15, 0.45];
    return {
      sky: SKY,
      camera: posing ? mixVec([0.1, 0.5, 3.4], [0.1, 0.55, 2.7], ease(t, pose, pose + 0.5)) : [0, 1.1, 3.6],
      target: posing ? [0.1, 1.3, 0] : [0, 1.0, 0],
      shake: posing ? 0.01 : 0.05,
      lines: true,
      view: (
        <>
          <Clouds time={t} speed={posing ? 2 : 5} />
          <Rider position={[0, 0.1, 0]} rotation={[0, posing ? 0.35 : 0, 0]} thrust={1.1} mood={posing ? "stolz" : "wut"} talk={posing ? 0 : yell(t)} leftHand={posing ? [-0.34, 0.75, 0.2] : DOWN_LEFT} rightHand={hand} time={t} />
          <Brush position={[hand[0], hand[1] + 0.12, hand[2]]} rotation={[0, 0, posing ? 0 : swing * 1.1]} />
          {t < first ? <Missile position={[mix(-1.6, -0.75, ease(t, defend, first)), 1.25, 0.35]} time={t} /> : null}
          {t < second ? <Missile position={[mix(1.9, 0.75, ease(t, defend, second)), 1.25, 0.35]} rotation={Math.PI} time={t} /> : null}
          <Explosion position={[-0.8, 1.3, 0.1]} t={t - first} />
          <Explosion position={[0.8, 1.3, 0.1]} t={t - second} />
          {posing ? <><Smoke position={[-0.9, 0.6, -0.6]} time={t} width={0.6} strength={0.5} /><Smoke position={[0.9, 0.6, -0.6]} time={t} width={0.6} strength={0.5} /></> : null}
        </>
      ),
    };
  },

  weltall: (t, at) => {
    const paper = at("Und") - 0.05;
    const empty = at("alle") - 0.1;
    return {
      sky: SPACE,
      camera: t > empty ? [0.05, 1.45, 1.5] : t > paper ? mixVec([0.2, 1.25, 2.9], [0.24, 1.25, 2.4], ease(t, paper, empty)) : mixVec([0, 1.1, 3.6], [0, 1.1, 5.4], ease(t, 0, paper)),
      target: t > empty ? [0, 1.42, 0] : t > paper ? [0.2, 1.2, 0.2] : [0, 0.9, 0],
      view: (
        <>
          <Stars />
          <Earth position={[-1.1, -2.9, -7]} radius={2.4} time={t} />
          <Rider position={[0, 0.1 + Math.sin(t * 1.5) * 0.06, 0]} rotation={[0, t > paper ? 0 : 0.75, Math.sin(t * 0.9) * 0.14]} mood={t > empty ? "trocken" : "panik"} look={t > empty ? [0, 0] : t > paper ? [0.9, 0] : [0, 0]} leftHand={[-0.5, 1.25 + Math.sin(t * 2) * 0.05, 0.15]} rightHand={[0.42, 0.95, 0.3]} time={t} />
          {t > paper && t < empty ? <ToiletRoll position={[0.48, 1.18 + Math.sin(t * 2) * 0.03, 0.42]} rotation={[t * 0.8, 0.5, t * 0.5]} empty /> : null}
        </>
      ),
    };
  },

  mond: (t, at) => {
    const crash = at("Mond") + 0.1;
    const p = ease(t, 0, crash) * 0.5 + (t / crash) * 0.5;
    const close = t > at("knallst") - 0.05 && t < at("auch");
    const y = mix(2.3, 0.2, Math.min(1, p));
    return {
      sky: SPACE,
      camera: close ? [0, y + 1.1, 2.2] : mixVec([0, 1.9, 6.4], [0, 1.0, 4.6], p),
      target: close ? [0, y + 0.95, 0] : [0, mix(1.9, 0.9, p), 0],
      shake: t > crash ? 0.12 : 0.03,
      lines: t > at("knallst"),
      flash: ease(t, crash, crash + 0.05) * (1 - ease(t, crash + 0.1, crash + 0.35)),
      view: (
        <>
          <Stars />
          <MoonBall position={[0, -4.1, -1]} radius={4} />
          {t < crash + 0.08 ? <Rider position={[0.1, y, 0]} rotation={[0.2, FLIGHT, Math.sin(t * 8) * 0.3]} mood="panik" leftHand={wave(t, -1)} rightHand={wave(t, 1)} time={t} /> : null}
          <Explosion position={[0.1, 0.2, 0.3]} t={t - crash} size={1.5} />
          {t > crash ? <Smoke position={[0.1, 0, 0.3]} time={t * 1.5} width={2.2} strength={0.7} count={24} /> : null}
        </>
      ),
    };
  },

  haus: (t, at) => {
    const joy = at("Endlich") - 0.05;
    const run = at("Du") - 0.05;
    const pull = at("du") - 0.05;
    const HOUSE: Vec3 = [0.55, 0, -0.6];
    const wreck = (
      <group position={[-1.1, -0.12, -0.9]} rotation={[0, 0.4, 0.5]}>
        <Toilet />
      </group>
    );
    if (t > joy && t < run) {
      return {
        sky: SPACE,
        camera: [-0.6, 1.48, 1.9],
        target: [-0.6, 1.42, 0.3],
        lines: true,
        view: <MoonGround time={t}><Person position={[-0.6, 0, 0.3]} mood="stolz" burnt look={[0.5, 0]} leftHand={wave(t, -1)} rightHand={wave(t, 1)} time={t} {...oleg} pants="#F48FB1" /></MoonGround>,
      };
    }
    const going = ease(t, run, pull);
    const pulling = t > pull;
    const shakeDoor = pulling ? Math.sin(t * 38) * 0.03 : 0;
    const hop = t > run && !pulling ? Math.abs(Math.sin((t - run) * 9)) * 0.35 : 0;
    const x = mix(-0.55, -0.08, going);
    return {
      sky: SPACE,
      camera: pulling ? [0.22, 1.5, 3.7] : t > run ? [0, 1.4, 4.2] : mixVec([0.1, 1.5, 5.2], [0.35, 1.4, 3.4], ease(t, 0.2, joy)),
      target: pulling ? [0.22, 1.15, 0] : t > run ? [0.05, 1.15, 0] : mixVec([0, 1.1, 0], [0.5, 1.1, -0.4], ease(t, 0.2, joy)),
      shake: pulling ? 0.02 : 0,
      view: (
        <MoonGround time={t}>
          {wreck}
          <Smoke position={[-1.1, 0.1, -0.9]} time={t} width={0.5} strength={0.35} />
          <Outhouse position={HOUSE} rattle={shakeDoor} />
          <Person position={[x, hop, 0.3]} rotation={t > run ? 0.7 : 0.3} mood={pulling ? "wut" : "panik"} talk={yell(t)} burnt look={[0.9, 0]} leftHand={pulling ? [0.0, 0.98, 0.3] : wave(t, -1)} rightHand={pulling ? [0.24 + shakeDoor, 0.98, 0.28] : wave(t, 1)} running={t > run && !pulling} time={t} {...oleg} pants="#F48FB1" />
        </MoonGround>
      ),
    };
  },

  besetzt: (t, at) => {
    const inside = at("Besetzt") - 0.1;
    if (t < inside) {
      return {
        sky: SPACE,
        camera: mixVec([0.45, 1.35, 1.9], [0.55, 1.35, 1.05], ease(t, 0, inside)),
        target: [0.55, 1.3, -0.1],
        view: <MoonGround time={t}><Outhouse position={[0.55, 0, -0.6]} /></MoonGround>,
      };
    }
    return {
      camera: mixVec([0, 1.0, 2.6], [0, 0.9, 2.1], ease(t, inside, inside + 0.25)),
      target: [0, 0.56, 0],
      lines: t < inside + 0.9,
      sign: "QUAK!",
      view: (
        <>
          {Array.from({length: 11}, (_, i) => <Box key={i} size={[0.28, 3, 0.08]} position={[(i - 5) * 0.29, 1.5, -0.65]} color={i % 2 ? "#B9793F" : "#A96B35"} />)}
          <Box size={[4, 0.1, 3]} position={[0, -0.05, 0.5]} color="#7C4B22" />
          <Toilet />
          <group position={[0, 0.46, 0]} rotation={[0, -Math.PI / 2, 0]} scale={1.35}>
            <Duck position={[0, Math.abs(Math.sin(t * 14)) * 0.02, 0]} />
          </group>
          <Newspaper position={[0, 0.5, 0.36]} rotation={[-0.25, 0, Math.sin(t * 20) * 0.015]} />
        </>
      ),
    };
  },

  ende: (t, at) => {
    const line = at("Dein") - 0.05;
    const last = at("verstopft") + 0.65;
    if (t > last) {
      return {
        sky: SPACE,
        camera: mixVec([0, 1.5, 2.2], [0, 1.47, 1.35], ease(t, last, last + 0.35)),
        target: [0, 1.42, 0.3],
        shake: 0.02,
        lines: true,
        view: (
          <MoonGround time={t}>
            <Person position={[0, 0, 0.3]} mood="wut" talk={yell(t)} burnt leftHand={wave(t, -1)} rightHand={[0.36, 1.38, 0.12]} time={t} {...oleg} pants="#F48FB1" />
            <Phone position={[0.36, 1.45, 0.47]} rotation={[0, 0.5, 0.15]} />
          </MoonGround>
        ),
      };
    }
    return {
      camera: t > line ? mixVec([-0.15, 1.5, 2.4], [-0.15, 1.47, 1.6], ease(t, line, line + 1.3)) : mixVec([0.1, 1.6, 5], [0, 1.5, 3.8], ease(t, 0, line)),
      target: t > line ? [-0.15, 1.42, 0.2] : [0.05, 1.2, 0],
      view: (
        <Bathroom hole>
          <Ball position={[WC[0], 0, WC[2]]} radius={0.3} scale={[1, 0.05, 1]} color="#14181C" roughness={1} />
          {Array.from({length: 15}, (_, i) => <Box key={i} size={[0.2, 0.11, 0.13]} position={[WC[0] + Math.sin(i * 2.4) * (0.3 + i * 0.04), 0.06, WC[2] + 0.1 + Math.cos(i * 2.4) * (0.25 + i * 0.03)]} rotation={[0, i, i * 0.2]} color={i % 3 ? "#EADFCB" : "#FFFFFF"} radius={0.012} />)}
          <Smoke position={[WC[0], 0.05, WC[2]]} time={t} width={0.4} strength={0.35} />
          <Person position={[-0.15, 0, 0.2]} mood="trocken" talk={t > line && t < at("verstopft") + 0.5 ? 0.2 + yell(t) * 0.6 : 0} look={t > line ? [0, 0] : [0.7, -0.8]} leftHand={[-0.38, 0.95, 0.25]} rightHand={[0.36, 1.38, 0.12]} time={t} {...boleg} />
          <Phone position={[0.21, 1.45, 0.38]} rotation={[0, 0.5, 0.15]} />
          <Plunger position={[-0.53, 0.45, 0.48]} />
        </Bathroom>
      ),
    };
  },
};
