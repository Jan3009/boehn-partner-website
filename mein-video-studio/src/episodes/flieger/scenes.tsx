import type {ComponentProps} from "react";
import {Burp, Cloud, during, LEFT, Oleg, rage, sipAt, speak} from "../../folk-tools";
import {clamp, ease, mix, mixVec, type SceneFunction, yell} from "../../scene-tools";
import {Airliner, Cabin, Cockpit, LooseEngine, SeatPair, SideWall} from "../../three/Airline";
import {Label} from "../../three/Deposit";
import {Apron, cast, Folk, PeakedCap, SoftSmoke} from "../../three/Folk";
import {Flames, Grill, Sausage} from "../../three/Garden";
import {Decor, Lounge, Sofa, Suitcase} from "../../three/Home";
import {Cow, Horizon, Rock, Slab, Tree, Tufts} from "../../three/Land";
import {Ball, Box, Limb, type Vec3} from "../../three/parts";
import {House} from "../../three/Street";
import {Debris, Outhouse} from "../../three/Toilet";
import {Duck} from "../../three/Room";

const Pilot = (props: ComponentProps<typeof Oleg>) => <Oleg {...props} headItem={<PeakedCap />} />;
const Steward = (props: Omit<ComponentProps<typeof Folk>, "look">) => <Folk look={cast.chef} {...props}><Apron /></Folk>;

const DOWN: Vec3 = [-0.38, 0.72, 0.2];
const sick = {...cast.boleg, skin: "#A9C46C"};
const sooty = {...cast.boleg, skin: "#8C6A55"};

/** Wolken, die am Flieger vorbeiziehen; `dir` ist die Flugrichtung im Bild. */
const SkyRush = ({time, speed, slope = 0}: {time: number; speed: number; slope?: number}) => (
  <group>
    {Array.from({length: 9}, (_, i) => {
      const p = (time * speed * 0.12 + i / 9) % 1;
      const x = mix(9, -9, p);
      return <group key={i} position={[x, ((i * 2.7) % 9) - 4 + slope * (p - 0.5) * 9, -4 - (i % 3) * 1.6]} scale={1 + (i % 3) * 0.35}>{[[-0.7, 0, 0.5], [0, 0.22, 0.7], [0.75, 0, 0.55]].map(([a, b, r]) => <Ball key={a} position={[a, b, 0]} radius={r} scale={[1.2, 0.8, 0.7]} color="#FFFFFF" roughness={1} />)}</group>;
    })}
  </group>
);

const Airfield = ({children}: {children?: React.ReactNode}) => (
  <>
    <Horizon />
    <Slab kind="gras" size={[50, 0.3, 30]} position={[0, -0.17, -9]} />
    <Slab kind="asphalt" size={[50, 0.3, 5]} position={[0, -0.15, 0]} repeat={[18, 2]} />
    <Tree position={[-3, 0, -7]} size={1.5} seed={2} /><Tree position={[3.4, 0, -8]} size={1.6} seed={4} kind="tanne" />
    <Cow position={[2.1, 0, -3.3]} rotation={-0.4} />
    <Tufts count={60} area={[10, 1.5]} center={[0, 0, -3.4]} />
    {children}
  </>
);

const License = () => (
  <group position={[0.02, 0.16, 0.06]}>
    <Label lines={["ANGELSCHEIN"]} size={[0.52, 0.14]} position={[0, 0.11, 0.008]} paper="#CDE8C9" ink="#1B4A2A" />
    <Box size={[0.56, 0.38, 0.012]} color="#CDE8C9" radius={0.01} />
    <Box size={[0.24, 0.18, 0.014]} position={[-0.12, -0.06, 0.002]} color="#8FC7E8" radius={0.005} />
    <Ball position={[-0.13, -0.06, 0.015]} radius={0.06} scale={[1.3, 0.75, 0.2]} color="#E4803A" />
    <mesh position={[-0.045, -0.06, 0.015]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.045, 0.06, 3]} /><meshStandardMaterial color="#E4803A" /></mesh>
    <Ball position={[-0.17, -0.045, 0.03]} radius={0.012} color="#14100E" />
    {[0, 1, 2].map((i) => <Box key={i} size={[0.2 - i * 0.03, 0.022, 0.004]} position={[0.14, 0.0 - i * 0.055, 0.008]} color="#4C7A58" radius={0.001} />)}
  </group>
);

export const SCENES: Record<string, SceneFunction> = {
  hook: (t, at) => {
    const oh = at("Oh") - 0.3;
    if (t < 0.55) {
      return {
        camera: [0, 0.2, 9.5], target: [0, 0, 0], shake: 0.06, lines: true,
        view: <><SkyRush time={t + 2} speed={9} slope={-1.2} /><Airliner position={[mix(-0.9, 0.5, t / 0.55), mix(1.5, 0.2, t / 0.55), 0]} rotation={[0.2, -0.35, -0.75]} size={0.62} time={t} engine={false} smoke /></>,
      };
    }
    const talking = during(t, at("Oh"), at("du") + 0.45);
    const close = t > oh;
    return {
      camera: close ? [0.15, 1.55, 3.7] : [0, 1.5, 4.3], target: close ? [0.14, 1.28, 0.1] : [0, 1.22, 0.1], shake: 0.03, lines: !close,
      view: (
        <group rotation={[0, 0, Math.sin(t * 3) * 0.06 + 0.07]}>
          <Cabin time={t} masks>
            <SeatPair position={[0, 0, -0.1]} />
            <Folk look={cast.boleg} position={[-0.42, -0.02, 0.05]} sitting time={t} {...speak(t, t < at("eigentlich") + 0.7)} face="panik" eyes={[close ? 0.8 : 0, 0]} left={[-0.4, 1.52 + Math.sin(t * 17) * 0.07, 0.25]} right={[0.3, 1.5 - Math.sin(t * 17) * 0.07, 0.3]} leftGrip="offen" rightGrip="offen" />
            <Pilot t={t} position={[0.44, -0.02, 0.05]} sitting {...speak(t, talking)} face="ruhig" eyes={[t > at("Ich") ? -0.8 : 0, 0]} sip={talking ? 0 : t < oh + 0.1 ? ease(t, 0.5, 0.7) * (1 - ease(t, oh - 0.1, oh + 0.1)) : ease(t, at("du") + 0.45, at("du") + 0.65)} />
          </Cabin>
        </group>
      ),
    };
  },

  kapitaen: (t, at) => {
    if (t < at("Hier") - 0.15) {
      return {
        camera: [0.3 + t * 0.2, 1.9, 9.6], target: [0.1, 1.15, 0],
        view: <Airfield><group position={[0, 1.25, -0.6]} rotation={[0, -0.25, 0]}><Airliner position={[0, 0, 0]} size={0.68} time={t} />{[[-1.2, 0.3], [-1.2, -0.3], [0.9, 0]].map(([x, z]) => <group key={`${x}${z}`}><Limb from={[x, -0.3, z]} to={[x, -1.0, z]} radius={0.04} color="#8A9099" /><Ball position={[x, -1.1, z]} radius={0.16} scale={[1, 1, 0.5]} color="#1B1C1F" /></group>)}</group><Folk look={cast.justin} position={[1.3, 0, 1.0]} rotation={-0.6} face="ruhig" time={t} left={[-0.55, 1.35 + Math.sin(t * 9) * 0.1, 0.3]} right={[0.3, 1.0, 0.3]} leftItem={<Box size={[0.3, 0.05, 0.35]} color="#FFD21F" />} /></Airfield>,
      };
    }
    const extra = t > at("Landung") - 0.1;
    return {
      camera: [0.05, 1.55, extra ? 2.75 : 3.5], target: [0, extra ? 1.42 : 1.3, 0],
      view: (
        <Cockpit time={t}>
          {/* Die Bierflasche dient als Mikrofon. */}
          <Pilot t={t} position={[0, -0.02, 0.05]} sitting {...speak(t, t < at("extra") + 0.6)} face={extra ? "stolz" : "ruhig"} right={[0.17, 1.16, 0.44]} left={extra ? [-0.44, 1.3, 0.3] : LEFT} leftGrip={extra ? "offen" : "faust"} />
          <group position={[0.55, 0.62, 1.05]} rotation={[-0.5, 0.3, 0]}><Ball position={[0, 0, 0]} radius={0.1} scale={[0.8, 0.5, 1.6]} color="#16306E" /><Ball position={[0.3, 0, 0.02]} radius={0.1} scale={[0.8, 0.5, 1.6]} color="#16306E" /></group>
        </Cockpit>
      ),
    };
  },

  sitz: (t, at) => {
    const answer = at("Nicht") - 0.1;
    const swing = Math.sin(t * 3.2) * 0.14;
    const strap: Vec3 = [0.26, 1.66, 0.12];
    const insult = t > at("du") - 0.05;
    return t < answer
      ? {
        camera: [0, 1.55, 3.7], target: [0, 1.38, 0],
        view: (
          <Cabin time={t}>
            <group rotation={[0, 0, 0]}>
              <Folk look={cast.boleg} position={[swing, 0, 0.1]} lean={[0, -swing]} time={t} {...speak(t)} face="wut" right={strap} left={[-0.5, 1.2 + Math.sin(t * 14) * 0.08, 0.3]} leftGrip="offen" />
              <Limb from={[swing + 0.3, 1.72, 0.2]} to={[0.3, 2.7, 0.1]} radius={0.014} color="#2B2F36" />
            </group>
            <Folk look={cast.kalle} position={[-1.02, 0, -1.75]} sitting face="genervt" time={t} />
          </Cabin>
        ),
      }
      : {
        camera: [0, 1.6, insult ? 2.45 : 3.5], target: [0, insult ? 1.45 : 1.3, 0], shake: 0.015, lines: insult,
        view: (
          <Cabin time={t}>
            <Steward position={[0, 0, 0.1]} {...rage(t)} talk={t < at("Sackkratzer") + 0.85 ? yell(t) : 0.1} right={[0.3, 1.25 + Math.sin(t * 16) * 0.07, 0.5]} rightGrip="zeigen" />
          </Cabin>
        ),
      };
  },

  fenster: (t, at) => {
    const answer = at("Fenster") - 0.15;
    const cow = <group position={[mix(4.2, -3.6, clamp((t - 0.1) / 2.6)), 1.35 + Math.sin(t * 5) * 0.15, -3]} rotation={[0, 0, Math.sin(t * 4) * 0.3]}><Cow position={[0, -0.7, 0]} rotation={Math.PI} time={t * 4} /></group>;
    return t < answer
      ? {
        camera: [0.1, 1.6, 4.1], target: [0.1, 1.36, 0], shake: 0.03,
        view: (
          <SideWall time={t} hole outside={cow}>
            <Folk look={cast.boleg} position={[0.62, 0, 0.1]} lean={[0, 0.3 + Math.sin(t * 20) * 0.03]} time={t} {...speak(t)} face="panik" left={[-0.5, 1.45 + Math.sin(t * 22) * 0.04, -0.1]} right={[0.5, 1.2, 0.3]} leftGrip="offen" rightGrip="offen" />
          </SideWall>
        ),
      }
      : {
        camera: [-0.55, 1.6, 2.9], target: [-0.5, 1.4, 0], shake: 0.008,
        view: (
          <SideWall time={t} hole outside={<group position={[-0.1, 0.2, -1]}>{cow}</group>}>
            <Steward position={[-0.6, 0, 0.1]} {...speak(t, t < at("extra") + 0.55)} face="ruhig" left={[-0.3, 1.0, 0.45]} right={[0.34, 1.35, 0.4]} rightGrip="zeigen" />
          </SideWall>
        ),
      };
  },

  grill: (t, at) => {
    const blast = at("Mahlzeit") + 1.0;
    const fire = t > blast ? 1 + 2.6 * Math.exp(-(t - blast) * 1.3) * ease(t, blast, blast + 0.1) : 1;
    return {
      camera: [0.1, 1.75, 3.9], target: [0.05, 1.18, 0], sign: t > blast ? "RÜLPS!" : undefined, shake: t > blast ? 0.03 : 0.006,
      view: (
        <Cabin time={t} masks={t > blast}>
          <Folk look={{...cast.kalle, smokes: undefined}} position={[0.05, 0, -0.35]} time={t} {...speak(t, during(t, 0, 0.6) || t > blast)} face={t > blast ? "panik" : "genervt"} right={[0.32, 1.12 + Math.sin(t * 6) * 0.04, 0.42]} rightItem={<Sausage position={[0, 0.1, 0.05]} />} left={[-0.3, 0.95, 0.4]} />
          <Grill position={[-0.1, 0, 0.55]} glow={1}>
            {[-0.14, 0, 0.14].map((x) => <Sausage key={x} position={[x, 0.9, 0]} />)}
            <Flames position={[0, 0.86, -0.05]} size={0.42 * fire} time={t} />
          </Grill>
          <SoftSmoke position={[0.1, 1.3, 0.3]} time={t} size={1.6} strength={1.1} color="#8A827C" />
          <Burp t={t - blast} position={[0.05, 1.36, 0.1]} />
          <Folk look={cast.boleg} position={[-1.02, 0, -1.75]} sitting face="panik" time={t} eyes={[0.7, 0]} />
        </Cabin>
      ),
    };
  },

  tuete: (t, at) => {
    const answer = at("Mit") - 0.2;
    const without = t > at("Ohne") - 0.15;
    if (t < answer) {
      return {
        camera: [0, 1.58, 2.5], target: [0, 1.42, 0], shake: 0.01,
        view: <SideWall time={t}><Folk look={sick} position={[Math.sin(t * 5) * 0.04, 0, 0.1]} {...speak(t)} face="panik" eyes={[Math.cos(t * 9) * 0.6, Math.sin(t * 9) * 0.6]} left={[-0.1, 1.2, 0.42]} right={[0.12, 0.9, 0.42]} leftGrip="offen" rightGrip="offen" /></SideWall>,
      };
    }
    return {
      camera: [0.05, 1.56, 3.7], target: [0.03, 1.34, 0],
      view: (
        <SideWall time={t}>
          <Folk look={sick} position={[-0.48, 0, 0.1]} rotation={0.4} face="panik" time={t} head={[0.08, 0, Math.sin(t * 6) * 0.06]} talk={0.1} eyes={[0.7, without ? -0.2 : -0.6]} left={[-0.06, 1.25, 0.4]} right={[0.2, 0.9, 0.42]} leftGrip="offen" rightGrip="offen" />
          <Steward position={[0.5, 0, 0.05]} rotation={-0.3} {...speak(t, t < at("zehn") + 0.5)} face="stolz" eyes={[-0.6, 0]} left={without ? [-0.5, 1.05, 0.3] : [-0.36, 1.3, 0.45]} leftGrip={without ? "offen" : "faust"} leftItem={without ? null : <Box size={[0.22, 0.32, 0.1]} position={[0, -0.12, 0.05]} color="#FFFDF2" radius={0.015} />} right={[0.35, 1.05, 0.4]} rightGrip="offen" />
        </SideWall>
      ),
    };
  },

  schein: (t, at) => {
    const no = at("Nein") - 0.15;
    const show = ease(t, at("Aber"), at("Angelschein") - 0.05);
    return t < no
      ? {
        camera: [0.05, 1.56, 3.8], target: [0.02, 1.34, 0],
        view: (
          <SideWall time={t}>
            <Folk look={cast.boleg} position={[-0.48, 0, 0.1]} rotation={0.4} {...speak(t, t < at("Flugschein") + 0.9)} face="genervt" eyes={[0.7, 0]} right={[0.36, 1.25, 0.42]} rightGrip="zeigen" left={DOWN} />
            <Pilot t={t} position={[0.5, 0, 0.05]} rotation={-0.3} face="ruhig" eyes={[-0.6, 0]} sip={sipAt(t, 0.5, no)} />
          </SideWall>
        ),
      }
      : {
        camera: [mix(0.4, 0.3, show), 1.56, mix(2.9, 2.75, show)], target: [mix(0.45, 0.3, show), 1.36, 0.1],
        view: <SideWall time={t}><Pilot t={t} position={[0.5, 0, 0.05]} {...speak(t, t < at("Angelschein") + 0.9)} face={show > 0.3 ? "stolz" : "ruhig"} left={mixVec(LEFT, [-0.36, 1.1, 0.46], show)} leftItem={show > 0.05 ? <License /> : null} /></SideWall>,
      };
  },

  motor: (t, at) => {
    const answer = at("Geil") - 0.1;
    const gone = at("abgefallen") - 0.1;
    if (t < at("Der")) {
      return {
        camera: [0, 1.58, 2.7], target: [0, 1.42, 0], shake: 0.03, lines: true,
        view: <SideWall time={t}><Folk look={cast.justin} position={[0, 0, 0.1]} {...speak(t)} face="panik" left={[-0.44, 1.6 + Math.sin(t * 15) * 0.09, 0.2]} right={[0.44, 1.6 - Math.sin(t * 15) * 0.09, 0.2]} leftGrip="offen" rightGrip="offen" /></SideWall>,
      };
    }
    if (t < answer) {
      const f = Math.max(0, t - gone);
      return {
        camera: [0.2, 0.5, 9.6], target: [0.1, 0.2, 0], shake: 0.015,
        view: <><SkyRush time={t} speed={6} /><Airliner position={[-0.5, 0.8 + Math.sin(t * 7) * 0.05, 0]} rotation={[0.12, -0.3, f > 0 ? -0.08 : 0]} size={0.62} time={t} engine={f <= 0} /><LooseEngine position={f > 0 ? [-0.3 + f * 2.2, 0.2 - f * 0.9 + f * f * 0.5, 1.2] : [0, -50, 0]} time={t} /></>,
      };
    }
    const fuel = t > at("Spart") - 0.05;
    return {
      camera: [0, 1.58, fuel ? 2.4 : 2.9], target: [0, 1.42, 0],
      view: <SideWall time={t}><Steward position={[0, 0, 0.1]} {...speak(t, t < at("Sprit") + 0.5)} face="stolz" left={[-0.42, 1.25, 0.42]} leftGrip="daumen" right={fuel ? [0.42, 1.25, 0.42] : [0.35, 0.9, 0.35]} rightGrip="daumen" /></SideWall>,
    };
  },

  bremse: (t, at) => {
    const pull = at("Notbremse") + 0.15;
    const plop = at("Notbremse") + 1.05;
    const p = ease(t, at("Ich") - 0.1, at("ziehe"));
    const down = ease(t, pull, pull + 0.35);
    const opened = t > plop;
    return {
      camera: [0.1, 1.6, t > plop - 0.1 ? 2.45 : 3.1], target: [0.05, 1.42, 0.1], shake: 0.015, sign: opened ? "PLOPP!" : undefined,
      view: (
        <Cockpit time={t}>
          <Limb from={[-0.36, mix(1.72, 1.36, down), 0.28]} to={[-0.36, 2.8, 0.1]} radius={0.016} color="#FF4B3A" />
          <Box size={[0.2, 0.09, 0.05]} position={[-0.36, mix(1.74, 1.38, down), 0.3]} color="#FF4B3A" />
          <Pilot t={t} position={[0, -0.02, 0.05]} sitting {...speak(t, t < at("Notbremse") + 0.8)} face={opened ? "stolz" : "ruhig"} left={mixVec(LEFT, [-0.36, mix(1.66, 1.3, down), 0.24], p)} right={[0.24, 1.16, 0.44]} eyes={opened ? [0.5, -0.4] : [-0.4, 0.4]} />
          {opened ? Array.from({length: 22}, (_, i) => { const f = (t - plop + i * 0.05) % 0.6; const a = i * 2.4; return <Ball key={i} position={[0.24 + Math.cos(a) * f * 0.35, 1.5 + f * 1.1 - f * f * 1.6, 0.5 + Math.sin(a) * f * 0.3]} radius={0.026} color="#FFFDF2" />; }) : null}
        </Cockpit>
      ),
    };
  },

  sturz: (t, at) => {
    const dive = at("Blyat") + 0.85;
    const low = dive + 0.75;
    const end = low + 1.15;
    if (t < dive) {
      return {
        camera: [0, 1.5, 3.1], target: [0, 1.36, 0.1], shake: 0.06, lines: true,
        view: (
          <group rotation={[0, 0, 0.2 + Math.sin(t * 9) * 0.06]}>
            <Cabin time={t} masks>
              <SeatPair position={[0, 0, -0.1]} />
              <Folk look={cast.boleg} position={[-0.42, -0.02, 0.05]} sitting {...speak(t)} face="panik" left={[-0.42, 1.62, 0.2]} right={[0.34, 1.6, 0.2]} leftGrip="offen" rightGrip="offen" />
              <Pilot t={t} position={[0.44, -0.02, 0.05]} sitting {...speak(t)} face="panik" left={[-0.3, 1.6, 0.2]} leftGrip="offen" right={[0.35, 1.45, 0.3]} />
            </Cabin>
          </group>
        ),
      };
    }
    if (t < low) {
      const p = (t - dive) / 0.75;
      return {camera: [0, 0, 9.4], target: [0, 0, 0], shake: 0.07, lines: true, view: <><SkyRush time={t} speed={12} slope={-1.4} /><Airliner position={[mix(-1.4, 1.2, p), mix(2.6, -2.2, p), 0]} rotation={[0.2, -0.3, -0.95]} size={0.62} time={t} engine={false} smoke /></>};
    }
    if (t < end) {
      const p = (t - low) / (end - low);
      const x = mix(-5.5, 2.6, p);
      const broken = Math.max(0, x + 1.0) * 0.22;
      const splash = Math.max(0, x - 0.6) * 0.25;
      return {
        camera: [0.2, 2.0, 10.2], target: [0.2, 1.2, 0], shake: 0.06, lines: true, sign: broken > 0 ? "KRACH!" : undefined,
        view: (
          <>
            <Horizon />
            <Slab kind="gras" size={[50, 0.3, 40]} position={[0, -0.15, -8]} />
            <Tree position={[-2.6, 0, -4]} size={1.4} seed={1} /><Tree position={[2.8, 0, -5]} size={1.5} seed={5} />
            {broken <= 0 ? <Outhouse position={[-1.0, 0, 0]} /> : <Debris position={[-1.0, 0.8, 0.3]} t={broken} />}
            <Box size={[2.2, 0.08, 1.6]} position={[1.1, 0.02, 0.9]} color="#FFFFFF" /><Box size={[2.0, 0.1, 1.4]} position={[1.1, 0.02, 0.9]} color="#3FB3E0" />
            {splash > 0 ? Array.from({length: 40}, (_, i) => { const a = i * 2.4; const v = 1.4 + (i % 7) * 0.5; return <Ball key={i} position={[1.1 + Math.cos(a) * v * splash * 1.4, 0.2 + v * 3.4 * splash - 7 * splash * splash, 0.9 + Math.sin(a) * v * splash]} radius={0.08 + (i % 4) * 0.03} color="#9ADAF5" roughness={0.1} />; }) : null}
            <Airliner position={[x, 1.1 - p * 0.2, 0.2]} rotation={[0.15, -0.15, -0.06]} size={0.62} time={t} engine={false} smoke />
          </>
        ),
      };
    }
    const f = t - end;
    const inside = f > 0.3;
    return {
      camera: [0.2, 2.2, 9.4], target: [0.3, 1.5, 0], shake: inside ? 0.16 * Math.exp(-(f - 0.3) * 3) : 0.04, sign: inside ? "RUMMS!" : undefined, flash: inside ? Math.exp(-(f - 0.3) * 9) * 0.8 : 0,
      view: (
        <>
          <Horizon />
          <Slab kind="gras" size={[50, 0.3, 40]} position={[0, -0.15, -8]} />
          <Tree position={[-3, 0, -4]} size={1.4} seed={3} />
          <House position={[0.9, 0, -0.6]} />
          <Airliner position={[mix(-4.6, -1.35, clamp(f / 0.3)), 1.25, 0.1]} rotation={[0.1, 0.25, -0.05]} size={0.62} time={inside ? 0 : t} engine={false} smoke />
          {inside ? <><Debris position={[0, 1.4, 0.9]} t={f - 0.3} count={40} /><Cloud t={t} position={[0, 0.3, 1.2]} size={1.1} /></> : null}
        </>
      ),
    };
  },

  haus: (t, at) => {
    const answer = at("Bitte") - 0.2;
    const nose = (
      <>
        <group position={[0.75, 1.75, -1.75]} rotation={[0, -Math.PI / 2 + 0.15, 0]}><Airliner position={[0, 0, 0]} size={0.95} time={0} engine={false} /></group>
        {Array.from({length: 16}, (_, i) => <Rock key={i} seed={i} position={[-1.3 + (i * 0.37) % 2.6, 0.08, -1.1 + (i % 4) * 0.22]} size={[0.16, 0.1, 0.13]} color={["#E9C98F", "#B5573B", "#D8C7A3"][i % 3]} />)}
        <SoftSmoke position={[-0.8, 0.3, -0.7]} time={t} size={2} strength={0.9} color="#8A827C" /><SoftSmoke position={[0.9, 0.3, -0.9]} time={t + 0.5} size={2} strength={0.9} color="#8A827C" />
      </>
    );
    const talking = during(t, at("Bitte"), at("Wohnzimmer") + 0.8);
    return t < answer
      ? {
        camera: [-0.1, 1.6, t > at("du") - 0.05 ? 2.6 : 3.9], target: [-0.1, 1.42, 0], shake: 0.02, lines: t > at("du") - 0.05,
        view: <Lounge gap={1.9}>{nose}<Folk look={sooty} position={[-0.3, 0, 0.15]} {...rage(t)} talk={t < at("Arschgesicht") + 0.9 ? yell(t) : 0.1} /></Lounge>,
      }
      : {
        camera: [0.1, 1.5, 3.9], target: [0.1, 1.2, 0],
        view: (
          <Lounge gap={1.9}>
            {nose}
            <Sofa position={[-0.05, 0, 0.0]} />
            <Pilot t={t} position={[-0.25, -0.02, 0.2]} sitting {...speak(t, talking)} face="stolz" left={[-0.55, 1.1, 0.4]} leftGrip="offen" sip={talking ? 0 : ease(t, at("Wohnzimmer") + 0.8, at("Wohnzimmer") + 1)} />
          </Lounge>
        ),
      };
  },

  koffer: (t, at) => {
    const answer = at("Koffer", 2) - 0.35;
    const beach = at("Mallorca") + 0.85;
    if (t < answer) {
      return {camera: [0, 1.58, 2.7], target: [0, 1.42, 0], shake: 0.02, lines: true, view: <Lounge><Decor /><Folk look={sooty} position={[0, 0, 0.1]} {...rage(t)} talk={t < at("Koffer") + 0.6 ? yell(t) : 0.1} left={[-0.5, 1.15, 0.35]} right={[0.5, 1.15, 0.35]} leftGrip="offen" rightGrip="offen" /></Lounge>};
    }
    if (t < beach) {
      return {
        camera: [0.05, 1.45, 2.9], target: [0.05, 1.25, 0.1],
        view: <Lounge><Decor /><Sofa position={[0, 0, 0]} /><Pilot t={t} position={[0, -0.02, 0.2]} sitting {...speak(t, during(t, at("Koffer", 2), at("Mallorca") + 0.6))} face="ruhig" eyes={[-0.5, 0]} /></Lounge>,
      };
    }
    const b = t - beach;
    return {
      camera: [0.1, 1.5, 5.4 - b * 0.18], target: [0.05, 0.95, 0], sky: "linear-gradient(#2E9BE0, #BDE9F7 60%, #FFF0CF)",
      view: (
        <>
          <Horizon y={-2.5} />
          <Slab kind="erde" size={[40, 0.3, 8]} position={[0, -0.15, 1]} />
          <mesh position={[0, -0.05, -14]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[60, 22]} /><meshStandardMaterial color="#25A8C9" roughness={0.1} /></mesh>
          <Limb from={[1.15, 0, -0.8]} to={[0.95, 1.6, -0.8]} radius={0.07} color="#8A6238" /><Limb from={[0.95, 1.6, -0.8]} to={[1.05, 2.6, -0.8]} radius={0.06} color="#8A6238" />
          {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <Ball key={i} position={[1.05 + Math.cos(a) * 0.55, 2.55, -0.8 + Math.sin(a) * 0.5]} radius={0.5} scale={[1, 0.1, 0.24]} rotation={[0, -a, -0.35 * Math.cos(a)]} color="#4E8336" />; })}
          <Box size={[1.6, 0.08, 0.7]} position={[-0.25, 0.3, 0]} rotation={[0, 0, 0.08]} color="#F2F6F8" />
          {[-0.9, 0.4].map((x) => <Limb key={x} from={[x, 0.28, 0]} to={[x, 0.02, 0]} radius={0.03} color="#C9CED4" />)}
          <Suitcase position={[-0.25, 0.34, 0.05]} rotation={[-0.15, 0.08, Math.sin(t * 3) * 0.04]} cool />
          <group position={[0.72, 0.02, 0.6]} scale={1.6}><Duck position={[0, 0, 0]} rotation={Math.PI + 0.6} /></group>
          <group position={[0.3, 0.02, 0.85]}><mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.07, 0.05, 0.24, 20]} /><meshStandardMaterial color="#FF8A3A" roughness={0.1} /></mesh><Limb from={[0.02, 0.2, 0]} to={[0.1, 0.4, 0]} radius={0.01} color="#FF4D6D" /><mesh position={[-0.04, 0.34, 0]}><coneGeometry args={[0.11, 0.07, 10]} /><meshStandardMaterial color="#FF4D6D" /></mesh></group>
          <Ball position={[-1.6, 3.4, -8]} radius={0.7} color="#FFE27A" />
        </>
      ),
    };
  },
};
