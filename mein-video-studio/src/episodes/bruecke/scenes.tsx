import {clamp, ease, mix, mixVec, type SceneFunction, yell} from "../../scene-tools";
import {TownHall} from "../../three/City";
import {Label} from "../../three/Deposit";
import {Beer, cast, Folk, type FolkProps, SoftSmoke} from "../../three/Folk";
import {Limousine, Rock} from "../../three/Land";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {GAP, Gorge, Yard} from "../../three/Places";
import {InspectorDuck} from "../../three/Site";

type Pose = Partial<FolkProps>;

const LEFT: Vec3 = [-0.36, 0.7, 0.14];
const MOUTH: Vec3 = [0.07, 1.36, 0.5];
const HOLD: Vec3 = [0.27, 0.98, 0.36];

const during = (t: number, from: number, to: number) => t >= from && t < to;

/** Kopf und Mund bewegen sich nur, während gesprochen wird. */
const speak = (t: number, active = true): Pose =>
  active
    ? {talk: yell(t) * 0.9, head: [Math.sin(t * 11) * 0.06, Math.sin(t * 4.3) * 0.08, Math.sin(t * 6.1) * 0.05], time: t}
    : {talk: 0, head: [Math.sin(t * 1.7) * 0.02, Math.sin(t * 1.1) * 0.05, 0], time: t};

const rage = (t: number): Pose => ({
  ...speak(t),
  face: "wut",
  lean: [0.1 + Math.sin(t * 13) * 0.05, Math.sin(t * 7) * 0.04],
  left: [-0.48, 1.38 + Math.sin(t * 19) * 0.12, 0.24],
  right: [0.48, 1.38 - Math.sin(t * 19) * 0.12, 0.24],
});

/** Oleg hat immer ein Bier dabei; `sip` führt es zum Mund. */
const Oleg = ({t, sip = 0, ...rest}: {t: number; sip?: number} & Pose) => (
  <Folk look={cast.oleg} time={t} left={LEFT} {...rest} right={rest.right ?? mixVec(HOLD, MOUTH, sip)} head={sip > 0.2 ? [-0.22 * sip, 0, 0] : rest.head} rightItem={<Beer tilt={sip} />} />
);

/** Bürgermeister sitzt auf dem Dach seiner kippelnden Limousine. */
const Stuck = ({t, tilt = -0.27, position = [-0.75, 0.05, 0.1], scream = true}: {t: number; tilt?: number; position?: Vec3; scream?: boolean}) => (
  <group position={position} rotation={[0, 0, tilt + Math.sin(t * 3.4) * 0.045]}>
    <Limousine position={[0, 0, 0]} />
    <Folk look={cast.mayor} position={[-0.1, 0.52, 0.1]} sitting face="panik" {...speak(t, scream)} lean={[0, 0.2 + Math.sin(t * 5) * 0.1]} left={[-0.46, 1.55 + Math.sin(t * 15) * 0.12, 0.12]} right={[0.46, 1.55 - Math.sin(t * 15) * 0.12, 0.12]} leftGrip="offen" rightGrip="offen" />
  </group>
);

/** Gliedermaßstab in Bolegs Händen, reicht natürlich nicht. */
const FoldingRule = ({length = 5}: {length?: number}) => (
  <group>
    {Array.from({length}, (_, i) => <Box key={i} size={[0.24, 0.035, 0.012]} position={[0.11 + i * 0.215, 0.06 + (i % 2) * 0.03, 0.05]} rotation={[0, 0, i % 2 ? -0.14 : 0.14]} color={i % 2 ? "#F2C230" : "#FFF3D0"} radius={0.004} />)}
  </group>
);

const Menu = ({position = [0, 0, 0], rotation = [0, 0, 0], size = 1, bitten = false}: {position?: Vec3; rotation?: Vec3; size?: number; bitten?: boolean}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Label lines={["SPEISEKARTE", "Döner mit alles", "6,50 €"]} size={[0.66, 0.5]} position={[0, 0, 0.008]} paper="#FFF3D0" ink="#B01E22" />
    <Box size={[0.68, 0.52, 0.01]} color="#E9D9AE" radius={0.004} />
    {bitten ? [[-0.28, 0.24], [-0.2, 0.3], [-0.34, 0.16], [-0.12, 0.27]].map(([x, y], i) => <Box key={x} size={[0.05, 0.04, 0.008]} position={[x, y, 0.05]} rotation={[0, 0, i]} color="#FFF3D0" radius={0.003} />) : null}
  </group>
);

const Hall = ({position, turn = 0}: {position: Vec3; turn?: number}) => <group position={position} rotation={[0, 0, turn]}><group scale={[0.95, 1, 1.3]}><TownHall position={[0, 0, 0]} /></group></group>;

const Cloud = ({t, position, size = 1}: {t: number; position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    {Array.from({length: 7}, (_, i) => <SoftSmoke key={i} position={[(i - 3) * 0.42, 0, 0.3 - (i % 2) * 0.5]} time={t * 2.2 + i * 0.13} size={2.8} strength={2.6} color="#CDB58E" />)}
  </group>
);

const Burp = ({t, position}: {t: number; position: Vec3}) =>
  t < 0 || t > 1 ? null : <group position={[position[0], position[1], position[2] + t * 0.35]}><SoftSmoke position={[0, 0, 0]} time={t} size={0.9 + t} strength={1.6 * (1 - t)} color="#9BD04A" /></group>;

const sipAt = (t: number, from: number, to: number) => ease(t, from, from + 0.25) * (1 - ease(t, to - 0.2, to));

export const SCENES: Record<string, SceneFunction> = {
  haengt: (t, at) => {
    const built = at("gebaut");
    const oh = at("Oh");
    if (t < at("Scheißbrücke")) {
      const p = ease(t, 0, 1.5);
      return {
        camera: [0.6, 2.4, mix(11.8, 10.4, p)], target: [0.3, mix(0.1, 0.35, p), 0], shake: 0.03, lines: true,
        view: (
          <Gorge>
            <Stuck t={t} />
            <Folk look={cast.chef} position={[1.25, 0, 0.75]} rotation={-0.45} {...rage(t)} />
            <Oleg t={t} position={[1.95, 0, 0.3]} rotation={-0.4} face="ruhig" eyes={[-0.6, 0]} sip={sipAt(t, 0.2, 1.3)} />
          </Gorge>
        ),
      };
    }
    if (t < oh - 0.3) {
      return {
        camera: [1.2, 1.62, 3.5], target: [1.22, 1.42, 0.5], shake: t < built + 0.5 ? 0.03 : 0.008, lines: true,
        view: <Gorge><Folk look={cast.chef} position={[1.25, 0, 0.75]} rotation={-0.05} {...rage(t)} talk={t < built + 0.6 ? yell(t) : 0.1} /></Gorge>,
      };
    }
    const talking = during(t, oh, at("kurz") + 0.45);
    return {
      camera: [1.55, 1.62, 4.25], target: [0.95, 1.28, 0.3],
      view: (
        <Gorge>
          <Stuck t={t} position={[-0.75, 0.05, -0.1]} />
          <Oleg t={t} position={[1.3, 0, 0.75]} rotation={t < at("Brücke") ? 0.05 : -0.12} {...speak(t, talking)} face="ruhig" eyes={[t < at("Brücke") ? 0.1 : -0.9, 0]} left={t > at("Brücke") - 0.1 ? [-0.62, 1.28, 0.3] : LEFT} leftGrip={t > at("Brücke") - 0.1 ? "zeigen" : "faust"} sip={talking ? 0 : ease(t, at("kurz") + 0.5, at("kurz") + 0.7)} />
        </Gorge>
      ),
    };
  },

  vorher: (t, at) => {
    const chef = at("Chef");
    if (t < chef - 0.1) {
      return {
        camera: [0.5 - t * 0.25, 2.6, 11.5 - t * 0.7], target: [0, 0.1, 0],
        view: (
          <Gorge>
            <group position={[1.45, 0, -1.0]}><Limb from={[-0.5, 0, 0]} to={[-0.5, 1.9, 0]} radius={0.04} color="#8A6238" /><Limb from={[0.5, 0, 0]} to={[0.5, 1.9, 0]} radius={0.04} color="#8A6238" /><Label lines={["NEUE BRÜCKE", "Pfusch & Söhne", "Hält schon."]} size={[1.5, 1]} position={[0, 2.1, 0.06]} paper="#F2D9A0" ink="#7A1D12" /></group>
            <Folk look={cast.kalle} position={[-1.6, 0, 0.4]} rotation={0.5} sitting time={t} left={[-0.3, 0.85, 0.3]} right={[0.2, 1.3, 0.4]} />
            <Box size={[0.5, 0.5, 0.4]} position={[-1.65, 0.28, 0.25]} color="#C0202F" />
            <Folk look={cast.boleg} position={[1.15, 0, 0.5]} rotation={-0.9} time={t} lean={[0.25, 0]} left={[-0.1, 1.0, 0.5]} right={[0.2, 1.0, 0.45]} />
          </Gorge>
        ),
      };
    }
    const talking = t < at("Meter") + 0.5;
    const look = ease(t, at("Meter") + 0.45, at("Meter") + 0.6);
    return {
      camera: [1.0, 1.65, 4.0], target: [0.88, 1.3, 0.3],
      view: (
        <Gorge>
          <Folk look={cast.boleg} position={[1.15, 0, 0.4]} rotation={-0.35 + look * 0.3} {...speak(t, talking)} face="genervt" eyes={[look ? 0 : -0.7, look ? 0 : -0.5]} left={[-0.5, 1.02 + Math.sin(t * 7) * 0.05, 0.3]} leftItem={<group rotation={[0, 0, Math.PI - 0.25 - Math.sin(t * 6) * 0.08]}><FoldingRule length={4} /></group>} right={[0.36, 1.12, 0.3]} rightGrip="offen" />
        </Gorge>
      ),
    };
  },

  auge: (t, at) => {
    const eye = at("Mit") - 0.15;
    if (t < eye) {
      return {
        camera: [0.05, 1.55, 4.3], target: [0, 1.25, 0], shake: 0.015, lines: true,
        view: (
          <Yard>
            <Folk look={cast.chef} position={[-0.43, 0, 0]} rotation={0.45} {...rage(t)} eyes={[0.7, 0.1]} right={[0.5, 1.2 + Math.sin(t * 15) * 0.06, 0.36]} rightGrip="zeigen" />
            <Oleg t={t} position={[0.5, 0, 0.05]} rotation={-0.25} face="ruhig" eyes={[-0.7, 0]} sip={sipAt(t, 0.3, 1.4)} />
          </Yard>
        ),
      };
    }
    const free = at("Auge", 2) - 0.1;
    const talking = during(t, eye, at("kostenlos") + 0.6);
    const p = ease(t, eye, free);
    return {
      camera: [0.3, 1.62, mix(2.9, 2.4, p)], target: [0.44, 1.42, 0],
      view: (
        <Yard>
          <Oleg t={t} position={[0.45, 0, 0.05]} {...speak(t, talking)} face="stolz" wink={t < free ? -1 : undefined} eyes={[0, t < free ? 0.2 : 0]} left={t < free ? [-0.33, 1.36, 0.46] : [-0.5, 1.15, 0.3]} leftGrip={t < free ? "daumen" : "offen"} sip={talking ? 0 : ease(t, at("kostenlos") + 0.6, at("kostenlos") + 0.8)} />
        </Yard>
      ),
    };
  },

  hammer: (t, at) => {
    const thanks = at("Danke") - 0.55;
    if (t < thanks) {
      const close = t > at("Glashammer") - 0.05;
      return {
        camera: close ? [-0.35, 1.55, 2.3] : [0.05, 1.5, 3.3], target: [-0.3, 1.4, 0], shake: 0.02, lines: true,
        view: (
          <Yard>
            <Folk look={cast.chef} position={[-0.35, 0, 0]} rotation={close ? 0.05 : 0.3} {...rage(t)} talk={t < at("Garantie") + 0.6 ? yell(t) : 0.1} right={[0.42, 1.3 + Math.sin(t * 17) * 0.08, 0.42]} rightGrip="zeigen" />
            {t > at("Garantie") - 0.1 ? <SoftSmoke position={[-0.65, 1.6, 0]} time={t * 2} size={1.1} strength={1.4} /> : null}
            {t > at("Garantie") - 0.1 ? <SoftSmoke position={[-0.03, 1.6, 0]} time={t * 2 + 0.4} size={1.1} strength={1.4} /> : null}
          </Yard>
        ),
      };
    }
    const talking = during(t, at("Danke"), at("Chef") + 0.5);
    return {
      camera: [0.45, 1.6, 2.7 - (t - thanks) * 0.15], target: [0.45, 1.42, 0],
      view: (
        <Yard>
          <Oleg t={t} position={[0.45, 0, 0.05]} {...speak(t, talking)} face="stolz" head={[0.05, 0, 0.16]} eyes={[-0.3, 0.3]} left={[0.02, 1.08, 0.36]} leftGrip="offen">
            <Ball position={[-0.13, 1.47 - ((t * 0.5) % 1) * 0.2, 0.29]} radius={0.022} scale={[0.8, 1.3, 0.8]} color="#9ADAF5" roughness={0.1} />
          </Oleg>
        </Yard>
      ),
    };
  },

  plan: (t, at) => {
    const menu = at("Speisekarte");
    const insult = at("du") - 0.05;
    const blyat = at("Blyat") - 0.15;
    const meal = at("Mahlzeit") - 0.25;
    if (t < at("Das") - 0.08) {
      return {
        camera: [0.05, 1.55, 4.1], target: [0.02, 1.27, 0],
        view: (
          <Yard>
            <Folk look={cast.boleg} position={[-0.48, 0, 0]} rotation={0.3} face="panik" time={t} eyes={[0.8, 0]} left={[-0.2, 1.02, 0.42]} right={[0.2, 1.02, 0.42]} rightItem={<Menu position={[-0.2, 0.06, 0.06]} rotation={[-0.25, 0, 0]} size={0.75} />} />
            <Oleg t={t} position={[0.5, 0, 0.05]} rotation={-0.25} {...speak(t)} face="wut" eyes={[-0.8, 0]} left={[-0.55, 1.28 + Math.sin(t * 15) * 0.05, 0.3]} leftGrip="zeigen" />
          </Yard>
        ),
      };
    }
    if (t < insult) {
      const close = t > menu - 0.15;
      return {
        camera: close ? [-0.45, 1.3, 2.3] : [-0.45, 1.6, 2.9], target: close ? [-0.45, 1.2, 0.4] : [-0.45, 1.36, 0],
        view: (
          <Yard>
            <Folk look={cast.boleg} position={[-0.45, 0, 0]} {...speak(t)} face="wut" left={[-0.24, 1.1, 0.42]} right={[0.24, 1.1, 0.42]} rightItem={<Menu position={[-0.24, 0.06, 0.08]} rotation={[0, 0, Math.sin(t * 20) * 0.03]} />} />
          </Yard>
        ),
      };
    }
    if (t < blyat) {
      return {
        camera: [0.02, 1.55, 3.5], target: [0.02, 1.34, 0], shake: 0.02, lines: true,
        view: (
          <Yard>
            <Folk look={cast.boleg} position={[-0.42, 0, 0]} rotation={0.4} {...rage(t)} talk={t < at("Betonbirne") + 0.6 ? yell(t) : 0.1} right={[0.44, 1.35, 0.4]} rightGrip="zeigen" eyes={[0.6, 0]} />
            <Oleg t={t} position={[0.42, 0, 0.1]} rotation={-0.35} face="ruhig" eyes={[-0.6, 0]} sip={sipAt(t, insult + 0.2, blyat)} />
          </Yard>
        ),
      };
    }
    if (t < meal) {
      const think = t < at("Darum") - 0.1;
      const slap = ease(t, blyat, blyat + 0.12);
      return {
        camera: [0.4, 1.62, think ? 2.3 : 2.75], target: [0.43, 1.42, 0], shake: think && slap > 0.9 ? 0.02 : 0,
        view: (
          <Yard>
            <Oleg t={t} position={[0.45, 0, 0.05]} {...speak(t, t < at("alles") + 0.6)} face={think ? "panik" : "stolz"} left={think ? mixVec(LEFT, [-0.16, 1.56, 0.4], slap) : [-0.34, 1.42 + Math.sin(t * 9) * 0.04, 0.42]} leftGrip={think ? "offen" : "zeigen"} eyes={[0, think ? 0.5 : 0]} />
          </Yard>
        ),
      };
    }
    const chew = Math.abs(Math.sin(t * 12));
    return {
      camera: [0, 1.5, 3.0], target: [0, 1.3, 0], sign: during(t, at("Mahlzeit") + 0.75, 99) ? "RÜLPS!" : undefined,
      view: (
        <Yard>
          <Folk look={{...cast.kalle, smokes: undefined}} position={[0, 0, 0]} time={t} face="genervt" talk={chew * 0.8} head={[chew * 0.05, 0, 0]} left={[-0.3, 0.86, 0.34]} leftGrip="offen" right={[0.28, 1.22, 0.42]} rightItem={<Menu bitten position={[-0.1, 0.02, 0.08]} rotation={[0, 0, 0.35]} size={0.75} />} />
          <Burp t={t - at("Mahlzeit") - 0.75} position={[0, 1.38, 0.35]} />
        </Yard>
      ),
    };
  },

  aussicht: (t, at) => {
    const answer = at("Das") - 0.12;
    const view = at("Das", 2) - 0.05;
    const done = at("Aussicht") + 0.75;
    if (t < answer) {
      return {
        camera: [1.9, 1.75, 4.9], target: [1.35, 1.2, 0.3],
        view: (
          <Gorge>
            <Folk look={cast.mayor} position={[0.98, 0, 0.55]} rotation={-0.25} {...speak(t)} face="genervt" eyes={[-0.7, -0.6]} left={[-0.55, 1.0, 0.36]} leftGrip="zeigen" right={[0.34, 0.8, 0.26]} />
            <Folk look={cast.chef} position={[1.85, 0, 0.5]} rotation={-0.3} face="panik" time={t} eyes={[-0.7, 0]} left={[-0.14, 0.95, 0.4]} right={[0.14, 0.95, 0.4]} />
          </Gorge>
        ),
      };
    }
    if (t < done) {
      const p = ease(t, view, view + 0.3);
      return {
        camera: [1.75, 1.62, mix(2.9, 3.4, p)], target: [1.75, 1.38, 0.5],
        view: (
          <Gorge>
            <Folk look={cast.chef} position={[1.8, 0, 0.5]} {...speak(t, t < at("Aussicht") + 0.65)} face={p > 0.5 ? "stolz" : "ruhig"} left={mixVec([-0.3, 1.1, 0.4], [-0.56, 1.5, 0.15], p)} right={mixVec([0.3, 1.1, 0.4], [0.56, 1.5, 0.15], p)} leftGrip="offen" rightGrip="offen" />
          </Gorge>
        ),
      };
    }
    return {
      camera: [1.05, 1.62, 2.9], target: [1.0, 1.4, 0.5],
      view: <Gorge><Folk look={cast.mayor} position={[1.0, 0, 0.55]} time={t} face="stolz" eyes={[-0.8, 0.1]} head={[Math.sin((t - done) * 9) * 0.1 + 0.05, -0.15, 0]} left={[-0.3, 0.75, 0.2]} right={[0.08, 1.24, 0.34]} /></Gorge>,
    };
  },

  anlauf: (t, at) => {
    const answer = at("Mit") - 0.2;
    const drive = at("Anlauf") + 0.85;
    if (t < answer) {
      return {
        camera: [1.5, 1.7, 4.4], target: [1.42, 1.24, 0.3],
        view: (
          <Gorge>
            <Folk look={cast.mayor} position={[0.98, 0, 0.55]} rotation={0.3} {...speak(t, t < at("rüber") + 0.5)} face="ruhig" eyes={[0.7, 0]} left={[-0.45, 1.1, 0.34]} leftGrip="offen" right={[0.34, 0.8, 0.26]} />
            <Folk look={cast.chef} position={[1.92, 0, 0.5]} rotation={-0.3} face="ruhig" time={t} eyes={[-0.7, 0]} left={[-0.28, 0.85, 0.34]} right={[0.28, 0.85, 0.34]} />
          </Gorge>
        ),
      };
    }
    if (t < drive) {
      return {
        camera: [1.85, 1.6, 2.5 - (t - answer) * 0.12], target: [1.85, 1.42, 0.5],
        view: <Gorge><Folk look={cast.chef} position={[1.85, 0, 0.5]} {...speak(t, during(t, at("Mit"), at("Anlauf") + 0.55))} face="ruhig" left={[-0.3, 0.8, 0.3]} right={[0.3, 0.8, 0.3]} /></Gorge>,
      };
    }
    const p = clamp((t - drive) / 0.75);
    const hit = drive + 0.75;
    const x = mix(-6.5, -0.75, p * p * 0.4 + p * 0.6);
    const tilt = -0.27 * ease(t, hit - 0.16, hit + 0.06);
    return {
      camera: [0.6, 2.3, mix(11.5, 9.2, ease(t, hit - 0.2, hit + 0.4))], target: [0.1, 0.75, 0], shake: t > hit ? 0.09 * Math.exp(-(t - hit) * 4) : 0.015, lines: t < hit + 0.3, sign: during(t, hit, hit + 0.7) ? "KRACK!" : undefined,
      view: (
        <Gorge>
          {t < hit + 0.15 ? <><Limousine position={[x, 0.05, 0.1]} rotation={[0, 0, tilt]} />{[0, 1, 2].map((i) => <SoftSmoke key={i} position={[x - 1.7 - i * 0.4, 0.15, 0.2]} time={t * 3 + i * 0.3} size={1.6} strength={1.4} />)}</> : <Stuck t={t} />}
          <Folk look={cast.chef} position={[1.5, 0, 0.6]} rotation={-0.5} face={t > hit ? "panik" : "stolz"} time={t} left={t > hit ? [-0.3, 1.3, 0.3] : [-0.5, 1.45 + Math.sin(t * 16) * 0.1, 0.2]} leftGrip="offen" />
          <Oleg t={t} position={[2.15, 0, 0.3]} rotation={-0.45} face="ruhig" eyes={[-0.6, 0]} sip={ease(t, hit + 0.3, hit + 0.55)} />
        </Gorge>
      ),
    };
  },

  viel: (t, at) => {
    const push = at("Dann") - 0.1;
    if (t < push) {
      const wide = t > at("Hier") - 0.05;
      return {
        camera: wide ? [3.1, 2.3, 9.4] : [1.75, 1.62, 3.5], target: wide ? [2.75, 0.85, 0] : [1.75, 1.4, 0.5], shake: 0.008,
        view: (
          <Gorge>
            <Hall position={[3.7, 0, -0.1]} />
            {Array.from({length: 8}, (_, i) => <Rock key={i} seed={i} position={[2.35 + (i % 4) * 0.14, 0.08 + Math.floor(i / 4) * 0.13, 0.45 + (i % 3) * 0.13]} size={[0.14, 0.11, 0.13]} color="#D8C7A3" />)}
            <Folk look={cast.justin} position={[1.75, 0, 0.75]} {...speak(t)} face="panik" left={[-0.44, 1.62 + Math.sin(t * 13) * 0.1, 0.2]} leftGrip="offen" right={wide ? [0.6, 1.25, 0.3] : [0.44, 1.62 - Math.sin(t * 13) * 0.1, 0.2]} rightGrip={wide ? "zeigen" : "offen"} eyes={[wide ? 0.7 : 0, 0]} />
          </Gorge>
        ),
      };
    }
    const insult = t > at("Pissnelken") - 0.1;
    return {
      camera: [-1.9, 1.6, insult ? 2.3 : 3.0], target: [-1.9, 1.42, 0.5], shake: 0.025, lines: true,
      view: <Gorge><Folk look={cast.chef} position={[-1.9, 0, 0.5]} {...rage(t)} talk={t < at("Pissnelken") + 0.7 ? yell(t) : 0.1} left={[-0.2, 1.36, 0.42]} right={[0.2, 1.36, 0.42]} leftGrip="offen" rightGrip="offen" /></Gorge>,
    };
  },

  schieben: (t, at) => {
    const go = at("Blyat") + 0.1;
    const jerk = (from: number) => ease(t, from, from + 0.18) * 0.12;
    const slide = jerk(at("Raz") + 0.15) + jerk(at("Dwa") + 0.15) + ease(t, go, go + 1.3) * 1.75;
    const tip = ease(t, go + 1.0, go + 2.2);
    const x = 2.9 - slide;
    const strain = Math.sin(t * 20) * 0.02;
    const pushing = {left: [-0.2, 1.15, 0.55] as Vec3, right: [0.2, 1.15, 0.55] as Vec3, leftGrip: "offen", rightGrip: "offen", lean: [0.45 + strain, 0] as [number, number], walk: slide * 9, rotation: -Math.PI / 2 + 0.5} as const;
    const close = t < go;
    return {
      camera: close ? [3.9, 1.9, 6.0] : [1.9, 2.4, 11.2], target: close ? [3.75, 1.0, 0.3] : [1.35, 0.55, 0], shake: t > go ? 0.035 : 0.01, lines: close, sign: during(t, go + 1.1, 99) ? "KNIRSCH!" : undefined,
      view: (
        <Gorge>
          <Stuck t={t} />
          <Hall position={[x, 0, -0.1]} turn={tip * 0.38} />
          <Folk look={cast.oleg} time={t} position={[x + 1.5, 0, 1.0]} {...speak(t, t < go + 0.6)} {...pushing} face="wut" />
          <Folk look={cast.boleg} time={t} position={[x + 1.85, 0, 0.35]} {...pushing} face="panik" />
          <Folk look={cast.kalle} time={t} position={[x + 2.3, 0, 0.95]} rotation={-0.5} face="genervt" left={[-0.3, 0.86, 0.3]} right={[0.62, 1.1, 0.2]} rightGrip="offen" />
          <Cloud t={t} position={[x - 0.6, 0, 0.9]} size={0.4 + slide * 0.2} />
        </Gorge>
      ),
    };
  },

  gefeuert: (t, at) => {
    const answer = at("Sagen") - 0.25;
    const fall = at("sind", 2) + 0.75;
    if (t < answer) {
      return {
        camera: [-0.5, 2.3, 4.7], target: [-0.45, 1.85, 0], shake: 0.02, lines: true,
        view: (
          <Gorge>
            <Hall position={[1.25, 0.1, -0.35]} turn={0.38 + Math.sin(t * 4) * 0.02} />
            <group position={[-0.75, 0.05, 0.1]} rotation={[0, 0, -0.27 + Math.sin(t * 4) * 0.05]}>
              <Limousine position={[0, 0, 0]} />
              <Folk look={cast.mayor} position={[0.1, 0.52, 0.1]} sitting {...rage(t)} talk={t < at("Arschgeige") + 0.65 ? yell(t) : 0.2} right={[0.52, 1.3, 0.36]} rightGrip="zeigen" lean={[0.08, 0.26]} />
            </group>
          </Gorge>
        ),
      };
    }
    if (t < fall) {
      return {
        camera: [-2.1, 1.6, 2.6], target: [-2.1, 1.42, 0.5],
        view: <Gorge><Folk look={cast.chef} position={[-2.1, 0, 0.5]} {...speak(t, during(t, at("Sagen"), at("sind", 2) + 0.4))} face="ruhig" eyes={[0.5, 0]} left={[-0.3, 0.8, 0.3]} right={[0.34, 1.3, 0.38]} rightGrip="offen" /></Gorge>,
      };
    }
    const f = t - fall;
    const wait = 0.35;
    const g = Math.max(0, f - wait);
    const y = -Math.min(3.6, 3.4 * g * g);
    const crash = g > 1.02;
    return {
      camera: [0.5, 2.3, 10.8], target: [0.1, 0.15, 0], shake: crash ? 0.12 * Math.exp(-(g - 1.02) * 3) : 0.01, sign: crash ? "RUMMS!" : undefined, lines: g > 0 && !crash,
      view: (
        <Gorge>
          <Stuck t={t} position={[-0.75 + g * 0.6, 0.05 + y, 0.1]} tilt={-0.27 - g * 0.5} />
          <Hall position={[1.25 - g * 0.9, 0.1 + y, -0.35]} turn={0.38 + g * 0.35} />
          <Folk look={cast.chef} position={[-2.1, 0, 0.6]} rotation={0.4} face="ruhig" time={t} right={[0.46, 1.5 + Math.sin(t * 12) * 0.08, 0.2]} rightGrip="offen" eyes={[0.5, -0.3]} />
          <Oleg t={t} position={[2.1, 0, 0.5]} rotation={-0.4} face="ruhig" eyes={[-0.5, -0.5]} sip={sipAt(t, fall + 0.1, fall + 1.5)} />
          <Cloud t={t} position={[0, crash ? -0.9 + (g - 1.02) * 2.4 : -5, 0.6]} size={crash ? 1.3 + (g - 1.02) : 0.01} />
        </Gorge>
      ),
    };
  },

  zu: (t, at) => {
    const gap = at("Lücke") - 0.1;
    const last = at("schön") + 0.75;
    const burp = last + 1.25;
    const sink = ease(t, burp + 0.45, burp + 0.6) * 0.28;
    const plug = (
      <group position={[0, -sink, 0]}>
        <group scale={[1, 1, 2.35]}><Box size={[GAP * 2 + 0.06, 0.16, 1.15]} position={[0, -0.07, 0]} color="#B5523B" /><Box size={[GAP * 2, 1.4, 1.05]} position={[0, -0.8, 0]} color="#E9D8B4" /></group>
        <Label lines={["RATHAUS"]} size={[1.1, 0.26]} position={[0, -0.42, 1.25]} paper="#F7F1E1" ink="#1B1208" />
        {[-0.5, 0.5].map((x) => <Box key={x} size={[0.3, 0.45, 0.04]} position={[x, -0.95, 1.24]} color="#8FC7E8" />)}
        <group position={[0.3, -0.15, -0.95]} rotation={[0, 0, 1.15]}><Limousine position={[0.5, -0.3, 0]} /></group>
        {/* Der Bürgermeister steckt bis zum Hals im Dach. */}
        <Folk look={cast.mayor} position={[-0.4, -1.18, 0.55]} time={t} face={t > burp ? "panik" : "genervt"} eyes={[t > last ? 0.7 : 0.3, 0.3]} />
        {Array.from({length: 7}, (_, i) => <Rock key={i} seed={i} position={[-0.4 + Math.cos(i * 0.9) * 0.3, 0.02, 0.55 + Math.sin(i * 0.9) * 0.28]} size={[0.07, 0.05, 0.07]} color="#B5523B" />)}
      </group>
    );
    if (t < gap) {
      return {
        camera: [1.35, 1.6, 2.9], target: [1.3, 1.4, 0.5],
        view: <Gorge>{plug}<Oleg t={t} position={[1.3, 0, 0.6]} {...speak(t, t < at("Chef") + 0.4)} face="ruhig" eyes={[-0.4, -0.4]} /><Cloud t={t} position={[0, 0.2, -0.6]} size={0.8} /></Gorge>,
      };
    }
    const duck = ease(t, last, last + 1.3);
    const sign = during(t, burp, burp + 0.45) ? "RÜLPS!" : t > burp + 0.5 ? "KNACKS." : undefined;
    return {
      camera: [0.35, 2.2, 6.6], target: [0.3, 0.72, 0.3], sign, shake: t > burp + 0.5 ? 0.06 * Math.exp(-(t - burp - 0.5) * 5) : 0,
      view: (
        <Gorge>
          {plug}
          <Oleg t={t} position={[1.15, 0, 0.35]} rotation={-0.2} {...speak(t, t < at("schön") + 0.5)} face={t > burp + 0.5 ? "panik" : "stolz"} eyes={[t > burp + 0.5 ? -0.7 : 0, t > burp + 0.5 ? -0.6 : 0]} left={t < last ? [-0.58, 1.05, 0.35] : LEFT} leftGrip="offen" sip={sipAt(t, last - 0.1, burp - 0.1)} />
          <Folk look={cast.chef} position={[-1.15, 0, -0.1]} rotation={0.35} time={t} face={t > burp + 0.5 ? "panik" : "stolz"} eyes={[0.5, -0.2]} right={[0.34, 1.3, 0.4]} rightGrip={t > burp ? "offen" : "daumen"} />
          <group position={[mix(1.9, 0.17, duck), 0, 1.0]} scale={1.4}><InspectorDuck position={[0, 0, 0]} rotation={Math.PI + 0.5} hop={Math.abs(Math.sin(t * 11)) * 0.05 * (duck < 1 && duck > 0 ? 1 : 0)} lines={["MAUT", "5 €"]} /></group>
          <Burp t={t - burp} position={[1.05, 1.36, 0.75]} />
          {t > burp + 0.5 ? <Cloud t={t} position={[0, -0.1, 0.9]} size={0.6} /> : null}
        </Gorge>
      ),
    };
  },
};

