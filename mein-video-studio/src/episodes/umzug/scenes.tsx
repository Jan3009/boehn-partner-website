import {Burp, Cloud, during, LEFT, Oleg, rage, sipAt, speak} from "../../folk-tools";
import {clamp, ease, mix, type SceneFunction, yell} from "../../scene-tools";
import {Label} from "../../three/Deposit";
import {cast, Folk, type FolkProps, PeakedCap} from "../../three/Folk";
import {Sausage} from "../../three/Garden";
import {Decor, Lounge, Piano, Sofa, Vase} from "../../three/Home";
import {Digger, Rock} from "../../three/Land";
import {Autobahn, Home, Junk, Lane, Lorry} from "../../three/Moving";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {PoliceCar, Shards} from "../../three/Party";
import {InspectorDuck} from "../../three/Site";
import {Roof, Tub} from "../../three/Street";
import {Debris} from "../../three/Toilet";

const naked = {...cast.boleg, shirt: "#E9AE86", shirtPattern: "glatt", sleeves: "ohne", outfit: "nackt"} as const;

/** Boleg sitzt bis zur Brust im Schaum. */
const Bather = ({position = [0, 0, 0], rotation = 0, ...pose}: {position?: Vec3; rotation?: number} & Partial<Omit<FolkProps, "position" | "rotation" | "look">>) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Tub position={[0, 0, 0]} />
    <Folk look={naked} position={[0.05, -0.36, 0]} {...pose} />
  </group>
);

const flail = (t: number): Partial<FolkProps> => ({left: [-0.46, 1.5 + Math.sin(t * 16) * 0.1, 0.2], right: [0.46, 1.5 - Math.sin(t * 16) * 0.1, 0.2], leftGrip: "offen", rightGrip: "offen"});

/** Der beladene Tieflader: Haus hinten, Wanne vorn. */
const Loaded = ({t, bare = false, pose}: {t: number; bare?: boolean; pose: Partial<FolkProps>}) => (
  <Lorry position={[0, Math.abs(Math.sin(t * 15)) * 0.025, 0]}>
    <Home position={[-1.55, 0.72, 0]} size={0.74} bare={bare} rotation={[0, 0, Math.sin(t * 5) * 0.02]} />
    <Bather position={[0.72, 0.72, 0.45]} rotation={0.15} {...pose} />
  </Lorry>
);

const Ropes = ({top, corners}: {top: Vec3; corners: Vec3[]}) => <>{corners.map((c) => <Limb key={c.join()} from={top} to={c} radius={0.022} color="#3A2A1C" />)}<Limb from={top} to={[top[0], top[1] + 6, top[2]]} radius={0.03} color="#3A2A1C" /></>;

const Wreck = ({position}: {position: Vec3}) => (
  <group position={position}>
    {Array.from({length: 14}, (_, i) => <Box key={i} size={[0.5 + (i % 3) * 0.2, 0.05, 0.16]} position={[Math.sin(i * 2.4) * 0.65, 0.08 + (i % 5) * 0.09, Math.cos(i * 2.4) * 0.35]} rotation={[i, i * 1.7, (i % 4) * 0.35]} color="#3A2018" />)}
    {Array.from({length: 16}, (_, i) => <Box key={i} size={[0.07, 0.03, 0.2]} position={[Math.sin(i * 1.9) * 0.95, 0.05 + (i % 3) * 0.05, 0.25 + Math.cos(i * 1.9) * 0.5]} rotation={[0.3, i, 0.2]} color={i % 3 ? "#FFFDF2" : "#14100E"} radius={0.008} />)}
    {[0, 1, 2, 3].map((i) => <Limb key={i} from={[-0.3 + i * 0.2, 0.3, 0]} to={[-0.5 + i * 0.35, 0.85 + (i % 2) * 0.2, 0.1]} radius={0.008} color="#D9B45A" />)}
  </group>
);

export const SCENES: Record<string, SceneFunction> = {
  hook: (t, at) => {
    const near = at("auf") - 0.05;
    const oh = at("Oh") - 0.3;
    if (t < near) {
      return {camera: [mix(6.6, 5.6, t / near), 3.3, mix(11.2, 9.8, t / near)], target: [-0.1, 1.7, 0], shake: 0.02, lines: true, view: <Autobahn time={t} speed={16}><Loaded t={t} pose={{...speak(t), face: "panik", ...flail(t)}} /></Autobahn>};
    }
    if (t < oh) {
      return {camera: [0.1, 1.5, 3.3], target: [0.05, 1.15, 0], shake: 0.025, lines: true, view: <group position={[0, 0, 0]}><group position={[0, -0.72, -1.5]}><Autobahn time={t} speed={16} /></group><Box size={[7, 0.22, 2.3]} position={[0, -0.01, 0]} color="#4A4E54" /><Bather {...speak(t, t < at("Autobahn") + 0.75)} face="panik" {...flail(t)} /></group>};
    }
    const talking = during(t, at("Oh"), at("mitnehmen") + 0.55);
    return {
      camera: [0.1, 1.5, 4.4], target: [0.06, 1.1, 0], shake: 0.006,
      view: (
        <group>
          <group position={[0, -0.72, -1.8]}><Autobahn time={t} speed={16} /></group>
          <Box size={[7, 0.22, 2.3]} position={[0, -0.01, 0]} color="#4A4E54" />
          <Bather position={[-0.46, 0, 0]} rotation={0.2} time={t} face="genervt" eyes={[0.9, 0]} left={[-0.3, 0.95, 0.3]} right={[0.3, 0.95, 0.3]} />
          <Oleg t={t} position={[0.55, -0.1, 0.1]} rotation={-0.15} {...speak(t, talking)} face="ruhig" eyes={[t > at("Du") ? -0.7 : 0, 0]} left={t > at("alles") - 0.1 ? [-0.5, 1.25, 0.3] : LEFT} leftGrip="offen" sip={talking ? 0 : ease(t, at("mitnehmen") + 0.55, at("mitnehmen") + 0.75)} />
        </group>
      ),
    };
  },

  klavier: (t, at) => {
    const warn = at("Vorsicht") - 0.15;
    const calm = at("Ganz") - 0.12;
    const snap = at("Profis") + 0.6;
    const hung = (sway: number) => <group position={[0.75, 3.3, 0.5]} rotation={[0, 0, sway]}><Piano position={[0, -0.6, 0]} rotation={[0, -0.15, 0]} /><Ropes top={[0, 1.5, 0]} corners={[[-0.7, 0.6, 0], [0.7, 0.6, 0]]} /></group>;
    if (t < warn) {
      return {camera: [0.2, 2.6, 11.2], target: [0.1, 2.0, 0], view: <Lane><Home position={[-0.4, 0, -2]} />{hung(Math.sin(t * 2.6) * 0.1)}<Folk look={cast.boleg} position={[-1.1, 0, 1.2]} rotation={0.4} face="panik" time={t} left={[-0.1, 1.3, 0.4]} right={[0.15, 1.3, 0.4]} eyes={[0.5, 0.9]} /><Folk look={cast.justin} position={[1.9, 0, 1.0]} rotation={-0.3} face="ruhig" time={t} left={[-0.2, 1.65, 0.25]} right={[0.1, 1.5, 0.3]} /></Lane>};
    }
    if (t < calm) {
      return {camera: [-0.45, 1.6, 3.1], target: [-0.45, 1.4, 1.2 - 1.2], shake: 0.012, view: <Lane><Home position={[-0.4, 0, -2.6]} /><Folk look={cast.boleg} position={[-0.45, 0, 0.1]} {...speak(t)} face="panik" eyes={[0.3, 0.8]} left={[-0.42, 1.4 + Math.sin(t * 14) * 0.06, 0.3]} right={[0.5, 1.55, 0.3]} leftGrip="offen" rightGrip="zeigen" /></Lane>};
    }
    if (t < snap) {
      return {camera: [0.3, 1.6, 2.8], target: [0.3, 1.42, 0], view: <Lane><Home position={[-0.4, 0, -2.6]} /><Folk look={cast.chef} position={[0.3, 0, 0.1]} {...speak(t)} face="stolz" left={[-0.45, 1.2, 0.35]} right={[0.45, 1.2, 0.35]} leftGrip="offen" rightGrip="daumen" /></Lane>};
    }
    const f = t - snap;
    const y = 2.7 - 9 * f * f;
    const hit = y <= 0;
    const since = f - Math.sqrt(2.7 / 9);
    return {
      camera: [0.2, 2.3, 9.2], target: [0.2, 1.7, 0], shake: hit ? 0.14 * Math.exp(-since * 4) : 0.01, sign: hit ? "KLONG!" : undefined, lines: !hit,
      view: (
        <Lane>
          <Home position={[-0.4, 0, -2]} />
          {hit ? <><Wreck position={[0.75, 0, 0.9]} /><Debris position={[0.75, 0.4, 1]} t={since} /><Cloud t={t} position={[0.75, 0, 1.3]} size={0.8} /></> : <Piano position={[0.75, y, 0.5]} rotation={[0, -0.15, f * 0.5]} />}
          <Folk look={cast.boleg} position={[-0.75, 0, 1.2]} rotation={0.4} face="panik" talk={0.8} time={t} left={[-0.2, 1.55, 0.3]} right={[0.2, 1.55, 0.3]} leftGrip="offen" rightGrip="offen" eyes={[0.7, 0]} />
          <Folk look={cast.chef} position={[-1.7, 0, 0.9]} rotation={0.3} face={hit ? "panik" : "stolz"} time={t} right={[0.4, 1.2, 0.4]} rightGrip="daumen" />
        </Lane>
      ),
    };
  },

  tragbar: (t, at) => ({
    camera: [0.05, 1.56, 3.1], target: [0.05, 1.33, 0],
    view: (
      <Lane>
        <Home position={[-0.4, 0, -2.8]} />
        <Wreck position={[-0.55, 0, -0.5]} />
        <Oleg t={t} position={[0.15, 0, 0.1]} {...speak(t, t < at("tragbar") + 0.6)} face="stolz" left={[-0.3, 1.32 + Math.sin(t * 5) * 0.03, 0.45]} leftItem={<Box size={[0.07, 0.32, 0.035]} position={[0, 0.18, 0.05]} color="#FFFDF2" radius={0.01} />} eyes={[-0.4, 0]} sip={ease(t, at("tragbar") + 0.65, at("tragbar") + 0.85)} />
      </Lane>
    ),
  }),

  vase: (t, at) => {
    const answer = at("Dann") - 0.1;
    const burp = at("weg") + 0.5;
    const broken = t - burp - 0.3;
    if (t < answer) {
      return {camera: [-0.1, 1.55, 2.9], target: [-0.1, 1.35, 0], shake: 0.01, view: <Lounge><Decor /><Folk look={cast.boleg} position={[-0.1, 0, 0.1]} {...speak(t)} face="panik" left={[-0.17, 1.02, 0.42]} right={[0.17, 1.02, 0.42]} leftGrip="offen" rightGrip="offen" /><Vase position={[-0.1, 0.92, 0.55]} size={0.85} /></Lounge>};
    }
    return {
      camera: [0.02, 1.52, 3.9], target: [0.02, 1.28, 0], sign: during(t, burp, burp + 0.9) ? "RÜLPS!" : undefined, shake: t > burp ? 0.05 * Math.exp(-(t - burp) * 4) : 0,
      view: (
        <Lounge>
          <Decor />
          <Folk look={cast.boleg} position={[-0.48, 0, 0.1]} rotation={0.3} time={t} face={broken > 0 ? "panik" : "genervt"} talk={broken > 0 ? 0.7 : 0} eyes={broken > 0 ? [0.2, -0.9] : [0.7, 0]} left={[-0.17, 1.02, 0.42]} right={[0.17, 1.02, 0.42]} leftGrip="offen" rightGrip="offen" />
          {broken > 0 ? <Shards position={[-0.35, 1.1, 0.6]} t={broken} count={50} color="#DCE8FF" /> : <Vase position={[-0.33, 0.92, 0.55]} size={0.85} />}
          <Oleg t={t} position={[0.5, 0, 0.05]} rotation={-0.3} {...speak(t, t < at("weg") + 0.45 || during(t, burp, burp + 0.5))} face={t > burp + 0.5 ? "stolz" : "ruhig"} eyes={[-0.7, 0]} />
          <Burp t={t - burp} position={[0.25, 1.38, 0.45]} />
        </Lounge>
      ),
    };
  },

  sofa: (t, at) => {
    const answer = at("Dann") - 0.1;
    const burst = at("Lauchstange") + 0.95;
    const stuck = <><Sofa position={[0, 0.3, -1.3]} rotation={[0, Math.PI / 2, 0.5 + Math.sin(t * 13) * 0.03]} /></>;
    if (t < answer) {
      return {
        camera: [0.1, 1.55, 3.9], target: [0.05, 1.28, 0], shake: 0.01,
        view: <Lounge gap={1.25}><Lane />{stuck}<Folk look={cast.justin} position={[0.1, 0, 0.2]} {...speak(t)} face="panik" left={[-0.35, 1.0, -0.35]} right={[0.48, 1.5 + Math.sin(t * 12) * 0.08, 0.25]} leftGrip="offen" rightGrip="offen" lean={[0.1, 0]} /></Lounge>,
      };
    }
    if (t < burst) {
      return {camera: [0, 1.58, t > at("du") - 0.05 ? 2.35 : 3.1], target: [0, 1.42, 0], shake: 0.02, lines: true, view: <Lounge><Decor /><Folk look={cast.chef} position={[0, 0, 0.1]} {...rage(t)} talk={t < at("Lauchstange") + 0.8 ? yell(t) : 0.1} right={[0.35, 1.25 + Math.sin(t * 15) * 0.06, 0.45]} rightGrip="zeigen" /></Lounge>};
    }
    const f = t - burst;
    return {
      camera: [0.3, 1.9, 6.4], target: [0.1, 1.35, 0], shake: 0.14 * Math.exp(-f * 2.5), sign: "KRAWUMM!", flash: Math.exp(-f * 12) * 0.6,
      view: (
        <Lounge gap={3.4}>
          <group position={[0, 0, -3]}><Lane /></group>
          <Digger position={[-0.1, 0, mix(-3, -0.9, ease(f, 0, 0.5))]} rotation={-Math.PI / 2 + 0.25} />
          <Folk look={cast.justin} position={[0.3, 1.75, mix(-3, -0.9, ease(f, 0, 0.5))]} sitting face="stolz" talk={0.8} time={t} left={[-0.45, 1.6, 0.2]} leftGrip="offen" right={[0.4, 1.3, 0.4]} rightGrip="daumen" />
          <Debris position={[0, 1.5, -1]} t={f + 0.05} count={45} />
          {Array.from({length: 18}, (_, i) => <Rock key={i} seed={i} position={[-1.6 + (i * 0.41) % 3.2, 0.1, -0.6 + (i % 4) * 0.3]} size={[0.2, 0.13, 0.16]} color={i % 2 ? "#E9C98F" : "#B5573B"} />)}
          <Cloud t={t} position={[0, 0.1, 0.5]} size={0.9} />
        </Lounge>
      ),
    };
  },

  mahlzeit: (t, at) => {
    const sway = Math.sin(t * 2.4) * 0.12;
    const chew = Math.abs(Math.sin(t * 11));
    const burp = at("Mahlzeit") + 1.1;
    return {
      camera: [0, 2.1, 5.2], target: [0, 2.05, 0], sign: t > burp ? "RÜLPS!" : undefined,
      view: (
        <Lane>
          <Home position={[-2.0, 0, -3.5]} /><Home position={[2.3, 0, -4.5]} />
          <group position={[sway, 1.0, 0]} rotation={[0, 0, sway * 0.7]}>
            <Ropes top={[0, 2.7, 0]} corners={[[-1, 0.9, -0.2], [1, 0.9, -0.2]]} />
            <Sofa position={[0, 0, 0]} />
            <Folk look={{...cast.kalle, smokes: undefined}} position={[0, -0.02, 0.2]} sitting time={t} face="genervt" talk={t > 0.6 ? chew * 0.7 : yell(t) * 0.8} right={[0.2, 1.24, 0.42]} rightItem={<Sausage position={[-0.06, 0.1, 0.05]} size={1.3} />} left={[-0.35, 0.92, 0.35]} />
            <Burp t={t - burp} position={[0, 1.36, 0.5]} />
          </group>
        </Lane>
      ),
    };
  },

  haus: (t, at) => {
    const answer = at("Egal") - 0.15;
    const lift = at("Haus") + 0.5;
    if (t < answer) {
      return {camera: [0, 1.65, 3.9], target: [0, 1.38, 0], shake: 0.01, view: <Lane><Home position={[0, 0, -3.6]} /><Junk position={[-0.1, 0, -1.3]} height={6} /><Folk look={cast.boleg} position={[0, 0, 0.1]} {...speak(t)} face="panik" left={[-0.55, 1.3 + Math.sin(t * 10) * 0.08, 0.15]} right={[0.55, 1.3 - Math.sin(t * 10) * 0.08, 0.15]} leftGrip="offen" rightGrip="offen" /></Lane>};
    }
    if (t < lift) {
      return {camera: [0.1, 1.58, 2.9], target: [0.1, 1.4, 0], view: <Lane><Home position={[0, 0, -3.6]} /><Oleg t={t} position={[0.1, 0, 0.1]} {...speak(t, t < at("Haus") + 0.45)} face="ruhig" eyes={[t > at("Wir") ? 0 : -0.5, 0]} left={t > at("Wir") ? [-0.45, 1.35, 0.1] : LEFT} leftGrip={t > at("Wir") ? "daumen" : "faust"} /></Lane>};
    }
    const f = t - lift;
    const up = ease(f, 0.1, 0.7);
    const over = ease(f, 0.55, 1.15);
    const down = ease(f, 1.15, 1.35);
    const pos: Vec3 = [mix(0.6, -1.3, over), mix(up * 2.9, 0.72, down), mix(-2, 1.2, over)];
    const landed = f > 1.35;
    return {
      camera: [0.6, 3.2, 14.2], target: [0.1, 2.3, 0], shake: landed ? 0.14 * Math.exp(-(f - 1.35) * 4) : 0.015, sign: landed ? "RUMMS!" : undefined,
      view: (
        <Lane>
          <Lorry position={[0.3, landed ? -0.1 * Math.exp(-(f - 1.35) * 5) : 0, 1.2]} />
          <Box size={[2.6, 0.1, 1.7]} position={[0.6, 0.0, -2]} color="#6B4A2E" />
          <Home position={pos} size={mix(0.95, 0.74, over)} rotation={[0, 0, Math.sin(f * 7) * 0.07 * (1 - down)]} />
          {landed ? <Cloud t={t} position={[-1.3, 0.6, 2.4]} size={1} /> : <Ropes top={[pos[0], pos[1] + 4.3, pos[2]]} corners={[[pos[0] - 1.4, pos[1] + 2.3, pos[2]], [pos[0] + 1.4, pos[1] + 2.3, pos[2]]]} />}
        </Lane>
      ),
    };
  },

  polizei: (t, at) => {
    const answer = at("Nein") - 0.12;
    const show = at("Balkon") - 0.1;
    if (t < answer) {
      return {
        camera: [0, 1.85, 3.9], target: [0, 1.6, 0], shake: 0.012,
        view: <Autobahn time={t} speed={13}><PoliceCar position={[0, 0, 0]} time={t} /><Folk look={cast.polizist} position={[-0.05, 0.42, 0.05]} {...speak(t, t < at("Genehmigung") + 0.8)} face="wut" headItem={<PeakedCap position={[0, 0.27, 0]} color="#1E2A44" />} left={[-0.35, 1.0, 0.35]} right={[0.42, 1.35 + Math.sin(t * 8) * 0.05, 0.4]} rightGrip="zeigen" eyes={[0.4, 0.1]} /></Autobahn>,
      };
    }
    if (t < show) {
      return {camera: [0, 1.58, 2.8], target: [0, 1.42, 0], shake: 0.006, view: <><group position={[0, -0.72, -1.8]}><Autobahn time={t} speed={13} /></group><Folk look={cast.chef} position={[0, 0, 0.1]} {...speak(t)} face="stolz" left={[-0.42, 1.0, 0.35]} right={[0.42, 1.25, 0.4]} rightGrip="offen" /></>};
    }
    return {
      camera: [4.6, 3.0, 9.6], target: [-0.1, 1.8, 0], shake: 0.012, sign: undefined,
      view: <Autobahn time={t} speed={13}><Loaded t={t} pose={{time: t, face: "genervt", right: [0.46, 1.5 + Math.sin(t * 9) * 0.12, 0.2], rightGrip: "offen", left: [-0.3, 0.95, 0.3]}} /><Box size={[1.9, 0.08, 0.5]} position={[-1.55, 1.75, 1.0]} color="#FFFFFF" />{Array.from({length: 9}, (_, i) => <Limb key={i} from={[-2.45 + i * 0.225, 1.75, 1.22]} to={[-2.45 + i * 0.225, 2.2, 1.22]} radius={0.02} color="#FFFFFF" />)}<Limb from={[-2.47, 2.2, 1.22]} to={[-0.63, 2.2, 1.22]} radius={0.03} color="#FFFFFF" /></Autobahn>,
    };
  },

  bruecke: (t, at) => {
    const cut = at("einziehen") + 0.75;
    if (t < cut) {
      return {camera: [0, 1.58, 2.6], target: [0, 1.42, 0], shake: 0.03, lines: true, view: <><group position={[0, -0.72, -1.8]}><Autobahn time={t} speed={16} /></group><Folk look={cast.chef} position={[0, 0, 0.1]} {...speak(t)} face="panik" left={[-0.42, 1.55, 0.2]} right={[0.42, 1.55, 0.2]} leftGrip="offen" rightGrip="offen" /></>};
    }
    const f = t - cut;
    const x = 9 - f * 11;
    const shaved = x < -0.3;
    const s = Math.max(0, (-0.3 - x) / 11);
    return {
      camera: [2.2, 3.1, 11.5], target: [0, 2.1, 0], shake: shaved ? 0.13 * Math.exp(-s * 3) : 0.03, sign: shaved ? "RATSCH!" : undefined, lines: !shaved,
      view: (
        <Autobahn time={t} speed={16}>
          <Loaded t={t} bare={shaved} pose={{time: t, face: "panik", talk: 0.8, lean: [0.5, 0], head: [0.3, 0, 0]}} />
          <group position={[x, 0, 0]}>
            <Box size={[1.3, 0.9, 9]} position={[0, 3.35, -0.5]} color="#B4B2AC" /><Box size={[1.5, 0.3, 9]} position={[0, 3.9, -0.5]} color="#8F8D88" />
            <Box size={[1.1, 3.2, 0.7]} position={[0, 1.5, -3.6]} color="#A5A39D" />
            <group position={[0.4, 3.35, 4.03]}><Label lines={["3,0 m"]} size={[0.9, 0.55]} position={[-0.4, 0, 0]} paper="#FFFFFF" ink="#C0202F" /></group>
          </group>
          {shaved ? <><group position={[-1.55 - s * 1.2, 0.95 + s * 5 - s * s * 3.5, 0.2 + s * 1.5]} rotation={[s * 1.6, 0, s * 3]} scale={0.74}><Roof position={[0, 0, 0]} /></group><Debris position={[-1.5, 2.7, 0.8]} t={s} count={34} /></> : null}
        </Autobahn>
      ),
    };
  },

  adresse: (t, at) => {
    const answer = at("Das") - 0.12;
    if (t < answer) {
      return {
        camera: [0.05, 1.56, 3.0], target: [0.05, 1.38, 0],
        view: <Lane><group position={[-0.5, 0, -1.1]}><Limb from={[0, 0, 0]} to={[0, 2.35, 0]} radius={0.035} color="#8A9099" /><Label lines={["GARTENWEG 3"]} size={[1.0, 0.28]} position={[0.1, 2.35, 0.05]} paper="#1F5FB8" ink="#FFFFFF" /></group><Oleg t={t} position={[0.18, 0, 0.1]} {...speak(t, t < at("Adresse") + 0.65)} face="stolz" left={t > at("Neue") ? [-0.55, 1.3, 0.25] : LEFT} leftGrip="offen" sip={ease(t, at("Adresse") + 0.7, at("Adresse") + 0.9)} /></Lane>,
      };
    }
    return {camera: [0, 1.5, t > at("du") - 0.05 ? 2.5 : 3.1], target: [0, t > at("du") - 0.05 ? 1.22 : 1.12, 0], shake: t < at("Arschkrampe") + 0.9 ? 0.025 : 0, lines: t < at("Arschkrampe") + 0.9, view: <Lane><Bather {...rage(t)} talk={t < at("Arschkrampe") + 0.8 ? yell(t) : 0.15} /></Lane>};
  },

  ende: (t, at) => {
    const chef = at("Macht") - 0.15;
    const last = at("Klavier") + 0.8;
    const tip = ease(t, last + 1.4, last + 2.3);
    const house = <group position={[0.3 - 1.6, 0, -1.6]} rotation={[0, 0, tip * 1.35 + (t > last ? Math.sin(t * 16) * 0.012 : 0)]}><Home position={[1.6, 2.5, 0]} rotation={[0, 0, Math.PI]} bare /></group>;
    if (t >= chef && t < last) {
      return {camera: [0, 1.58, 2.75], target: [0, 1.4, 0], view: <Lane><Folk look={cast.chef} position={[0, 0, 0.1]} {...speak(t, t < at("Klavier") + 0.6)} face="stolz" left={[-0.17, 0.98, 0.5]} leftItem={<><Label lines={["UMZUG 2000 €", "KLAVIER 9000 €"]} size={[0.5, 0.34]} position={[0, 0.16, 0.07]} /><Box size={[0.52, 0.36, 0.01]} position={[0, 0.16, 0.06]} color="#FFFFFF" /></>} right={[0.42, 1.1, 0.4]} rightGrip="offen" /></Lane>};
    }
    const fallen = tip > 0.97;
    return {
      camera: [0.25, 2.1, 9.4], target: [0.15, 1.55, 0], sign: fallen ? "RUMMS!" : during(t, last + 0.7, last + 1.9) ? "KNARZ..." : undefined, shake: fallen ? 0.1 * Math.exp(-(t - last - 2.25) * 3) : 0,
      view: (
        <Lane>
          {house}
          {Array.from({length: 9}, (_, i) => <Rock key={i} seed={i} position={[-1.2 + i * 0.36, 0.06, -0.3 + (i % 3) * 0.14]} size={[0.14, 0.09, 0.12]} color="#B5523B" />)}
          <Bather position={[-0.95, 0, 1.7]} rotation={0.2} time={t} face={tip > 0.1 ? "panik" : "genervt"} eyes={[0.6, tip > 0.1 ? 0.6 : 0]} left={[-0.3, 0.95, 0.3]} right={[0.3, 0.95, 0.3]} />
          <Oleg t={t} position={[0.95, 0, 1.6]} rotation={-0.15} {...speak(t, t < at("vorher") + 0.6)} face="stolz" left={t < chef ? [-0.5, 1.45, 0.15] : LEFT} leftGrip="offen" sip={t > last ? sipAt(t, last + 0.2, last + 3.2) : 0} />
          {t > last ? <InspectorDuck position={[mix(2.6, -2.6, clamp((t - last) / 4.4)), 0, 2.5]} size={1.5} rotation={Math.PI} hop={Math.abs(Math.sin(t * 9)) * 0.05} /> : null}
          {fallen ? <Cloud t={t} position={[-1.8, 0, 0.2]} size={1.4} /> : null}
          <Ball position={[0, -3, 0]} radius={0.1} color="#FFFFFF" />
        </Lane>
      ),
    };
  },
};
