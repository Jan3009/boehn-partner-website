import {Burp, Cloud, during, LEFT, Oleg, type Pose, rage, sipAt, speak} from "../../folk-tools";
import {clamp, ease, mix, type SceneFunction, yell} from "../../scene-tools";
import {Label, Train} from "../../three/Deposit";
import {CarRoof, Drive, Navi, Pedals, SchoolCar, StopSign, TrafficLight} from "../../three/Driving";
import {cast, Folk, type Look, PeakedCap} from "../../three/Folk";
import {Sausage} from "../../three/Garden";
import {Cow, Tree} from "../../three/Land";
import {Autobahn, Home, Lane} from "../../three/Moving";
import {Box, type Vec3} from "../../three/parts";
import {PoliceCar} from "../../three/Party";
import {InspectorDuck} from "../../three/Site";
import {Debris} from "../../three/Toilet";

const examiner: Look = {hair: "#2B2320", hairdo: "scheitel", glasses: true, nose: 1.15, belly: 0.3, shirt: "#5B6472", sleeves: "lang", trousers: "#3A3D44", outfit: "anzug"};

const UP = (t: number): Pose => ({left: [-0.3, 1.62 + Math.sin(t * 17) * 0.08, 0.2], right: [0.3, 1.62 - Math.sin(t * 17) * 0.08, 0.2], leftGrip: "offen", rightGrip: "offen"});
const WHEEL = (t: number): Pose => ({left: [-0.19, 1.0 + Math.sin(t * 9) * 0.05, 0.5], right: [0.19, 1.0 - Math.sin(t * 9) * 0.05, 0.5]});

/** Die drei Insassen: Oleg vorne links im Bild, Boleg am Steuer, Prüfer hinten. */
const Crew = ({t, oleg, boleg, pruefer, sip = 0}: {t: number; oleg?: Pose; boleg?: Pose; pruefer?: Pose; sip?: number}) => (
  <>
    <Folk look={examiner} position={[0, 0.42, -1.05]} sitting time={t} face="panik" {...UP(t)} {...pruefer} />
    <Oleg t={t} sip={sip} position={[-0.47, 0.13, -0.12]} sitting face="ruhig" {...oleg} />
    <Folk look={cast.boleg} position={[0.47, 0.13, -0.12]} sitting time={t} face="panik" {...WHEEL(t)} {...boleg} />
  </>
);

const rattle = (t: number, k = 1): Vec3 => [0, Math.abs(Math.sin(t * 19)) * 0.03 * k, 0];
const sway = (t: number): Vec3 => [0, 0, Math.sin(t * 7) * 0.025];

/** Kameras durch die Windschutzscheibe. */
const ALL = {camera: [0, 1.95, 4.7], target: [0, 1.52, 0]} satisfies {camera: Vec3; target: Vec3};
const ON_OLEG = {camera: [-0.42, 1.72, 2.75], target: [-0.45, 1.56, 0]} satisfies {camera: Vec3; target: Vec3};
const ON_BOLEG = {camera: [0.42, 1.72, 2.75], target: [0.45, 1.53, 0]} satisfies {camera: Vec3; target: Vec3};
const ON_EXAM = {camera: [0, 1.92, 0.42], target: [0, 1.76, -1], fov: 58} satisfies {camera: Vec3; target: Vec3; fov: number};

/** Rückt Oleg zur Seite, wenn die Kamera zwischen den Vordersitzen steht. */
const ASIDE: Pose = {position: [-0.95, 0.13, -0.12]};

const OnTrain = ({t, lift = 0, children}: {t: number; lift?: number; children: React.ReactNode}) => (
  <Drive time={t} speed={17} rails>
    <Train position={[0, 0.08, 4.4]} size={1.75} time={t} wagons={5} />
    <SchoolCar position={[0, 2.02 + lift + rattle(t)[1], -0.3]} rotation={[0, 0, Math.sin(t * 6) * 0.05]} bare>{children}</SchoolCar>
  </Drive>
);

export const SCENES: Record<string, SceneFunction> = {
  hook: (t, at) => {
    const close = at("Zug") - 0.1;
    const oh = at("Oh") - 0.3;
    if (t < close) {
      return {camera: [mix(5.6, 4.6, t / close), 4.8, 11.9], target: [0.1, 2.6, 0.9], shake: 0.03, lines: true, view: <OnTrain t={t}><Crew t={t} pruefer={{...speak(t), ...UP(t), face: "panik", position: [0, 0.8, -1.05]}} boleg={UP(t + 1)} /></OnTrain>};
    }
    if (t < oh) {
      return {camera: [0, 3.96, 0.12], target: [0, 3.78, -1.3], fov: 58, shake: 0.03, lines: true, view: <OnTrain t={t}><Crew t={t} pruefer={{...rage(t), talk: t < at("runter") + 0.6 ? yell(t) : 0.1}} oleg={ASIDE} /></OnTrain>};
    }
    const talking = during(t, at("Oh"), at("links") + 0.55);
    return {camera: [-0.1, 3.9, 3.3], target: [-0.16, 3.55, -0.4], shake: 0.01, view: <OnTrain t={t}><Crew t={t} sip={talking ? 0 : ease(t, at("links") + 0.55, at("links") + 0.75)} oleg={{...speak(t, talking), left: t > at("Rechts") ? [-0.45, 1.25, 0.35] : LEFT, leftGrip: "zeigen"}} boleg={UP(t)} pruefer={{face: "wut"}} /></OnTrain>};
  },

  lehrer: (t, at) => {
    const talk = at("Ich") - 0.15;
    if (t < talk) {
      return {camera: [3.4, 2.7, 9.6], target: [0, 1.45, 0], view: <Drive time={t} speed={5}><SchoolCar position={rattle(t, 0.6)}><Crew t={t} sip={sipAt(t, 0.3, 1.5)} pruefer={{face: "ruhig", left: [-0.2, 0.95, 0.35], right: [0.2, 0.95, 0.35]}} /></SchoolCar></Drive>};
    }
    return {...ON_OLEG, view: <Drive time={t} speed={5}><SchoolCar position={rattle(t, 0.4)}><Crew t={t} oleg={{...speak(t, t < at("gestern") + 0.55), face: "stolz", left: [-0.3, 1.25, 0.4], leftGrip: "daumen"}} pruefer={{face: "genervt", left: [-0.2, 0.95, 0.35], right: [0.2, 0.95, 0.35]}} /></SchoolCar></Drive>};
  },

  bremse: (t, at) => {
    const calm = at("Bremse", 2) - 0.12;
    const floor = at("verkauft") + 0.1;
    if (t < calm) return {...ON_BOLEG, shake: 0.03, lines: true, view: <Drive time={t} speed={14}><SchoolCar position={rattle(t)} rotation={sway(t)}><Crew t={t} boleg={{...speak(t), ...WHEEL(t * 2), eyes: [0, -0.8]}} /></SchoolCar></Drive>};
    if (t < floor) return {...ON_OLEG, view: <Drive time={t} speed={14}><SchoolCar position={rattle(t)}><Crew t={t} oleg={{...speak(t), left: [-0.3, 1.2, 0.4], leftGrip: "offen"}} /></SchoolCar></Drive>};
    return {camera: [0, 1.05, 2.9], target: [0, 0.66, -0.2], shake: 0.02, view: <Pedals stomp={Math.max(0, Math.sin(t * 15))} />};
  },

  schild: (t, at) => {
    const boleg = at("Stopp") - 0.12;
    const oleg = at("Falsch") - 0.12;
    const hit = at("Vorschlag") + 0.65;
    const calmExam: Pose = {face: "genervt", left: [-0.2, 0.95, 0.35]};
    if (t < boleg) return {camera: [0.35, 2.05, 5.9], target: [0.3, 1.5, 0], view: <Drive time={t} speed={6}><StopSign position={[1.55, 0, 1.9 + (boleg - t) * 0.5]} rotation={[0, -0.15, 0]} /><SchoolCar position={rattle(t, 0.5)}><Crew t={t} pruefer={{...calmExam, ...speak(t, t < at("Schild") + 0.6), right: [0.5, 1.35, 0.4], rightGrip: "zeigen", eyes: [0.7, 0]}} boleg={{face: "ruhig", eyes: [0.6, 0]}} /></SchoolCar></Drive>};
    if (t < oleg) return {...ON_BOLEG, shake: 0.01, view: <Drive time={t} speed={6}><SchoolCar position={rattle(t, 0.5)}><Crew t={t} pruefer={calmExam} boleg={speak(t, t < at("Stopp") + 0.6)} /></SchoolCar></Drive>};
    if (t < hit) return {...ON_OLEG, view: <Drive time={t} speed={6}><SchoolCar position={rattle(t, 0.5)}><Crew t={t} pruefer={calmExam} oleg={{...speak(t, t < at("Vorschlag") + 0.6), face: "genervt", left: [-0.3, 1.2, 0.4], leftGrip: "offen"}} /></SchoolCar></Drive>};
    const f = t - hit;
    return {camera: [0.2, 2.0, 6.2], target: [0.1, 1.45, 0], shake: 0.1 * Math.exp(-f * 4), sign: "KLONG!", view: <Drive time={t} speed={12}><SchoolCar position={rattle(t)}><Crew t={t} boleg={UP(t)} oleg={{face: "stolz"}} /><StopSign position={[0.55, 0.85, 1.25]} rotation={[-0.55 + Math.sin(f * 20) * 0.1 * Math.exp(-f * 3), 0.1, -0.35]} /></SchoolCar><Debris position={[0.6, 0.6, 1.9]} t={f} count={16} /></Drive>};
  },

  rot: (t, at) => {
    const wide = at("Rot", 2) + 0.35;
    const oleg = at("Dunkelgrün") - 0.15;
    const on = <StopSign position={[0.75, 0.85, 1.25]} rotation={[-0.55, 0.1, -0.6]} />;
    if (t < wide) return {...ON_EXAM, shake: 0.03, lines: true, view: <Drive time={t} speed={15}><SchoolCar position={rattle(t)}><Crew t={t} oleg={ASIDE} pruefer={{...rage(t)}} /></SchoolCar></Drive>};
    if (t < oleg) return {camera: [2.6, 2.6, 9.2], target: [0.2, 1.7, 0], shake: 0.03, lines: true, view: <Drive time={t} speed={15}><TrafficLight position={[-1.35, 0, mix(2.6, 1.4, ease(t, wide, oleg))]} size={1.15} /><SchoolCar position={rattle(t)} rotation={sway(t)}><Crew t={t} pruefer={{talk: 0.8}} />{on}</SchoolCar></Drive>};
    return {...ON_OLEG, shake: 0.015, lines: true, view: <Drive time={t} speed={15}><SchoolCar position={rattle(t)}><Crew t={t} oleg={{...speak(t, t < at("Paragrafenfurz") + 0.9), face: "wut", left: [-0.25, 1.3, 0.45], leftGrip: "zeigen", eyes: [0.5, 0.2]}} pruefer={{face: "wut"}} /></SchoolCar></Drive>};
  },

  kalle: (t, at) => {
    const burp = at("Mahlzeit") + 0.95;
    const chew = Math.abs(Math.sin(t * 11));
    return {
      camera: [0, 2.0, 5.3], target: [0, 1.5, 0.4], shake: 0.02, sign: t > burp ? "RÜLPS!" : undefined,
      view: (
        <Drive time={t} speed={15}>
          <SchoolCar position={rattle(t)} rotation={sway(t)}>
            <Crew t={t} oleg={{eyes: [0.5, 0], face: "genervt"}} boleg={{...UP(t), talk: 0.5, eyes: [-0.6, 0]}} pruefer={{left: undefined, right: undefined}} />
            <Folk look={{...cast.kalle, smokes: undefined}} position={[0, 0.38, 1.1]} sitting time={t} face="ruhig" talk={during(t, at("Mahlzeit"), at("Mahlzeit") + 0.7) ? yell(t) * 0.8 : chew * 0.6} right={[0.22, 1.18, 0.42]} rightItem={<Sausage position={[-0.06, 0.08, 0.05]} size={1.2} />} left={[-0.35, 0.92, 0.35]} />
            <Burp t={t - burp} position={[0, 1.75, 1.6]} />
          </SchoolCar>
        </Drive>
      ),
    };
  },

  navi: (t, at) => {
    const oleg = at("Abkürzung") - 0.15;
    const jump = at("Abkürzung") + 0.7;
    if (t < oleg) return {camera: [0.05, 1.6, 2.75], target: [0, 1.42, 0.5], shake: 0.006, view: <Drive time={t} speed={12}><SchoolCar position={rattle(t, 0.4)}><Crew t={t} oleg={{eyes: [0.7, -0.1], face: "genervt"}} boleg={{eyes: [-0.7, -0.1]}} /><Navi position={[0, 1.44, 0.72]} talk={t < at("Vollidioten") + 0.8 ? yell(t) : 0} /></SchoolCar></Drive>};
    if (t < jump) return {...ON_OLEG, shake: 0.03, lines: true, view: <Drive time={t} speed={17}><SchoolCar position={rattle(t)} rotation={[0, 0, 0.09]}><Crew t={t} oleg={{...speak(t), face: "stolz", left: [0.5, 1.02, 0.5]}} boleg={{...UP(t), talk: 0.7}} /></SchoolCar></Drive>};
    const f = clamp((t - jump) / 1.55);
    const landed = t - jump - 1.55;
    const x = mix(-3.6, 1.2, f);
    return {
      camera: [0, 2.8, 14.2], target: [-0.3, 2.3, 0], shake: landed > 0 ? 0.13 * Math.exp(-landed * 4) : 0.015, sign: landed > 0 ? "RUMMS!" : during(f, 0.3, 0.8) ? "MUUUH?" : undefined, lines: landed < 0,
      view: (
        <Autobahn time={jump + 0.3} speed={1}>
          <Box size={[2.6, 0.12, 2.4]} position={[-2.9, 0.45, 1]} rotation={[0, 0, 0.36]} color="#B98750" />
          <Cow position={[0.2, 0, 1.1]} rotation={0.2} time={t} />
          <SchoolCar position={[x, Math.sin(f * Math.PI) * 3.0 + (f < 0.1 ? 0.4 : 0), 1]} rotation={[0, Math.PI / 2, 0]}><group /></SchoolCar>
          <group position={[x, Math.sin(f * Math.PI) * 3.0 + (f < 0.1 ? 0.4 : 0), 1]} rotation={[0, Math.PI / 2, 0]}><Crew t={t} boleg={{...UP(t), talk: 0.9}} pruefer={{...UP(t), talk: 0.9}} sip={1} /></group>
          {landed > 0 ? <Cloud t={t} position={[1.7, 0, 2]} size={1} /> : null}
        </Autobahn>
      ),
    };
  },

  polizei: (t, at) => {
    const answer = at("Machen") - 0.12;
    if (t < answer) return {camera: [0, 1.85, 3.9], target: [0, 1.6, 0], shake: 0.012, view: <Autobahn time={t} speed={13}><PoliceCar position={[0, 0, 0]} time={t} /><Folk look={{...cast.chef, shirt: "#2C4A7C", shirtPattern: "glatt"}} position={[-0.05, 0.42, 0.05]} {...speak(t, t < at("Führerschein") + 0.8)} face="wut" headItem={<PeakedCap position={[0, 0.27, 0]} color="#1E2A44" />} left={[-0.35, 1.0, 0.35]} right={[0.42, 1.35 + Math.sin(t * 8) * 0.05, 0.4]} rightGrip="offen" /></Autobahn>};
    return {...ON_OLEG, shake: 0.015, lines: true, view: <Drive time={t} speed={13}><SchoolCar position={rattle(t)}><Crew t={t} oleg={{...speak(t, t < at("Blaulichtbirne") + 1.1), face: "wut", left: [-0.42, 1.35 + Math.sin(t * 9) * 0.06, 0.35], leftGrip: "zeigen", eyes: [-0.6, 0]}} boleg={{eyes: [-0.6, 0]}} /></SchoolCar></Drive>};
  },

  tunnel: (t, at) => {
    const wide = at("Tunnel") + 0.65;
    const after = at("Jetzt") - 0.2;
    if (t < wide) return {...ON_BOLEG, shake: 0.04, lines: true, view: <Drive time={t} speed={17}><SchoolCar position={rattle(t)}><Crew t={t} boleg={{...speak(t), ...UP(t)}} /></SchoolCar></Drive>};
    if (t < after) {
      const f = t - wide;
      const x = 7.5 - f * 11;
      const cut = x < 2.0;
      const s = Math.max(0, (2.0 - x) / 11);
      return {
        camera: [0.9, 2.7, 10.6], target: [0, 1.75, 0], shake: cut ? 0.12 * Math.exp(-s * 2.5) : 0.03, sign: cut ? "RATSCH!" : undefined, lines: !cut,
        view: (
          <Autobahn time={t} speed={17}>
            <group position={[0, rattle(t)[1], 1]} rotation={[0, Math.PI / 2, 0]}>
              <SchoolCar bare={cut}><Crew t={t} boleg={{...UP(t), talk: 0.8, lean: [0.35, 0], left: [-0.19, 1.0, 0.5], right: [0.19, 1.0, 0.5]}} pruefer={{left: [-0.2, 1.1, 0.35], right: [0.2, 1.1, 0.35], talk: 0.8, lean: [0.45, 0]}} sip={1} /></SchoolCar>
              {cut ? <group position={[0, s * 6 - s * s * 4, -s * 8]} rotation={[-s * 4, 0, s * 2]}><CarRoof /></group> : null}
            </group>
            <group position={[x + 1, 0, 0]}>
              <Box size={[2.1, 1.7, 5.4]} position={[0, 3.0, 0.4]} color="#9A968E" /><Box size={[2.3, 0.25, 5.6]} position={[0, 3.9, 0.4]} color="#7C7871" /><Box size={[2.1, 2.3, 0.8]} position={[0, 1.1, -1.9]} color="#8A867E" />
              <Label lines={["HÖHE 2,10 m"]} size={[1.7, 0.5]} position={[0, 3.1, 3.13]} paper="#FFFFFF" ink="#C0202F" />
              <Tree position={[-0.4, 4.0, 0]} size={0.8} seed={4} /><Tree position={[0.6, 4.0, -0.6]} size={0.9} seed={9} kind="tanne" />
            </group>
            {cut ? <Debris position={[0, 2.2, 1.4]} t={s} count={30} /> : null}
          </Autobahn>
        ),
      };
    }
    const done = at("extra") + 0.7;
    return {...(t > at("Kostet") - 0.05 ? ON_OLEG : ALL), shake: 0.008, view: <Drive time={t} speed={12}><SchoolCar position={rattle(t, 0.6)} bare><Crew t={t} sip={ease(t, done, done + 0.2)} oleg={{...speak(t, t < done), face: "stolz", left: [-0.4, 1.4, 0.2], leftGrip: "offen"}} boleg={{face: "genervt", eyes: [-0.7, 0]}} pruefer={{face: "wut"}} /></SchoolCar></Drive>};
  },

  parken: (t, at) => {
    const land = at("Blyat") + 0.7;
    const park = land + 1.05;
    if (t < land) return {...ON_BOLEG, shake: 0.05, lines: true, view: <Drive time={t} speed={19}><SchoolCar position={rattle(t)} rotation={sway(t * 1.5)} bare><Crew t={t} boleg={{...speak(t), ...UP(t)}} /></SchoolCar></Drive>};
    if (t < park) {
      const f = t - land;
      const y = Math.max(0, 3.6 - 24 * f * f);
      return {camera: [5.0, 5.4, 14.5], target: [0, 2.7, 1.0], shake: y > 0 ? 0.02 : 0.12 * Math.exp(-(f - 0.39) * 4), lines: true, sign: y > 0 ? undefined : "KLONG!", view: <OnTrain t={t} lift={y}><Crew t={t} boleg={{...UP(t), talk: 0.9}} pruefer={{...UP(t), talk: 0.9}} /></OnTrain>};
    }
    const f = clamp((t - park) / 0.85);
    const s = t - park - 0.85;
    return {
      camera: [0.3, 3.3, 11.2], target: [0, 1.9, 0], shake: s > 0 ? 0.14 * Math.exp(-s * 4) : 0.02, lines: s < 0, sign: s > 0 ? "ZACK!" : undefined,
      view: (
        <Lane>
          <Home position={[-0.3, 0, -3.6]} />
          <SchoolCar position={[-2.35, 0, 0.8]} color="#3F78C0" school={false} /><SchoolCar position={[2.35, 0, 0.8]} color="#4E9A4B" school={false} />
          <SchoolCar position={[mix(-4, 0, f), mix(5.5, 0, f * f), 0.8]} rotation={[0, f * Math.PI * 4, (1 - f) * 0.5]} bare><Crew t={t} boleg={UP(t)} sip={s > 0 ? 1 : 0} /></SchoolCar>
          {s > 0 ? <Cloud t={t} position={[0, 0, 2.6]} size={0.9} /> : null}
        </Lane>
      ),
    };
  },

  ende: (t, at) => {
    const boleg = at("Und") - 0.2;
    const oleg = at("Ich") - 0.15;
    const last = at("keinen") + 0.75;
    const burp = last + 1.9;
    const fall = burp + 0.45;
    const broken = ease(t, fall, fall + 0.18);
    const set = (crew: React.ReactNode, more?: React.ReactNode) => <Lane><Home position={[-0.3, 0, -3.6]} /><SchoolCar position={[-2.35, 0, 0]} color="#3F78C0" school={false} /><SchoolCar position={[2.35, 0, 0]} color="#4E9A4B" school={false} /><SchoolCar bare broken={broken}>{crew}</SchoolCar>{more}</Lane>;
    if (t < boleg) return {...ON_EXAM, view: set(<Crew t={t} oleg={ASIDE} pruefer={{...speak(t, t < at("Bestanden") + 0.8), face: "genervt", left: [-0.08, 0.93, 0.42], leftGrip: "faust", leftItem: <><Label lines={["BESTANDEN", "leider"]} size={[0.42, 0.28]} position={[0.06, 0.17, 0.07]} paper="#FFFFFF" ink="#2F8F5B" /><Box size={[0.44, 0.3, 0.01]} position={[0.06, 0.17, 0.06]} color="#FFFFFF" /></>, right: [0.16, 0.95, 0.42], rightGrip: "faust"}} />)};
    if (t < oleg) return {...ON_BOLEG, view: set(<Crew t={t} boleg={{...speak(t, t < at("Fahrlehrer") + 0.8), face: "ruhig", eyes: [-0.7, 0]}} pruefer={{face: "ruhig", eyes: [-0.5, 0], left: [-0.2, 0.95, 0.35], right: [0.2, 0.95, 0.35]}} />)};
    if (t < last) return {...ON_OLEG, view: set(<Crew t={t} oleg={{...speak(t, t < at("keinen") + 0.6), face: "stolz", left: [-0.38, 1.3, 0.35], leftGrip: "offen"}} boleg={{eyes: [-0.7, 0]}} pruefer={{eyes: [-0.6, 0]}} />)};
    return {
      camera: [0.25, 2.8, 9.4], target: [0.15, 1.4, 0], shake: t > fall + 0.1 ? 0.1 * Math.exp(-(t - fall - 0.1) * 4) : 0, sign: t > fall + 0.1 ? "RUMMS!" : during(t, burp, burp + 0.45) ? "RÜLPS!" : undefined,
      view: set(
        <Crew t={t} sip={sipAt(t, last + 0.3, burp - 0.1)} oleg={{...speak(t, during(t, burp, burp + 0.45)), face: "stolz"}} boleg={{eyes: [-0.7, 0], ...(broken > 0 ? UP(t) : {})}} pruefer={{eyes: [-0.6, 0], ...(broken > 0 ? {} : {left: [-0.2, 1.55, 0.3] as Vec3, right: [0.2, 1.55, 0.3] as Vec3})}} />,
        <>
          <Burp t={t - burp} position={[-0.45, 1.55, 0.6]} />
          {broken > 0.5 ? <Cloud t={t} position={[0, 0, 1.7]} size={0.9} /> : null}
          <InspectorDuck position={[mix(2.6, 0.45, ease(t, last + 0.5, last + 1.5)), 0, 2.5]} size={1.5} rotation={Math.PI + 0.3} hop={t < last + 1.5 ? Math.abs(Math.sin(t * 10)) * 0.06 : 0} lines={["KNOLLE", "500 €"]} />
          <Folk look={{...cast.chef, shirt: "#2C4A7C", shirtPattern: "glatt"}} position={[1.15, 0, 1.75]} rotation={-0.4} time={t} face={broken > 0 ? "panik" : "wut"} eyes={[-0.6, 0]} headItem={<PeakedCap position={[0, 0.27, 0]} color="#1E2A44" />} left={[-0.4, 1.25, 0.4]} leftGrip="offen" right={[0.32, 0.85, 0.3]} />
        </>,
      ),
    };
  },
};
