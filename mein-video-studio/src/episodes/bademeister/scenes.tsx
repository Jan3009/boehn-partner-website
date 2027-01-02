import {Burp, during, LEFT, Oleg, rage, sipAt, speak} from "../../folk-tools";
import {clamp, ease, mix, mixVec, type SceneFunction, yell} from "../../scene-tools";
import {Label} from "../../three/Deposit";
import {Beer, cast, Folk, type FolkProps, type Look} from "../../three/Folk";
import {Limousine} from "../../three/Land";
import {Ball, Box, type Vec3} from "../../three/parts";
import {FLOOR, GuardChair, Lido, Plug, PoolWater, Shark, Splash, SwimRing, Whirl} from "../../three/Pool";
import {House} from "../../three/Street";
import {InspectorDuck} from "../../three/Site";

const strip = (look: Look, trousers: string): Look => ({...look, shirt: "#E9AE86", shirtPattern: "glatt", sleeves: "ohne", outfit: "nackt", trousers});
const boleg = strip(cast.boleg, "#D1203A");
const chef = strip(cast.chef, "#2F8F5B");
const kalle = {...strip(cast.kalle, "#F2C230"), smokes: undefined};

const UP = (t: number): Partial<FolkProps> => ({left: [-0.44, 1.6 + Math.sin(t * 17) * 0.1, 0.2], right: [0.44, 1.6 - Math.sin(t * 17) * 0.1, 0.2], leftGrip: "offen", rightGrip: "offen"});

/** Oleg sitzt auf dem Hochstuhl. */
const Guard = ({t, chair = [0, 0, 0], ...pose}: {t: number; chair?: Vec3} & Omit<React.ComponentProps<typeof Oleg>, "position" | "sitting">) => (
  <group position={chair}><GuardChair position={[0, 0, 0]} /><Oleg t={t} position={[0, 0.92, 0.02]} sitting {...pose} /></group>
);

const Megaphone = () => (
  <group position={[0.03, 0.08, 0.02]} rotation={[Math.PI / 2 - 0.1, 0, 0]}>
    <mesh position={[0, 0.12, 0]} castShadow><cylinderGeometry args={[0.17, 0.05, 0.34, 28, 1, true]} /><meshStandardMaterial color="#D1203A" side={2} /></mesh>
    <mesh position={[0, -0.08, 0]}><cylinderGeometry args={[0.055, 0.045, 0.09, 20]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
  </group>
);

/** Alle kreisen um den Abfluss. */
const Carousel = ({t, drain, loud = true}: {t: number; drain: number; loud?: boolean}) => {
  const r = mix(1.55, 0.45, drain);
  const at = (phase: number): Vec3 => [Math.cos(t * 4.2 + phase) * r, mix(-1.05, FLOOR - 0.9, drain), -0.4 + Math.sin(t * 4.2 + phase) * r];
  return (
    <>
      <Whirl time={t} drain={drain} />
      <Folk look={boleg} position={at(0)} {...speak(t, loud)} {...UP(t)} face="panik" lean={[0, 0.3]} />
      <Folk look={chef} position={at(2.1)} {...speak(t, loud)} {...UP(t + 1)} face="panik" lean={[0, -0.25]} />
      <Folk look={kalle} position={at(4.2)} time={t} face="genervt" left={[-0.3, 1.1, 0.35]} right={[0.2, 1.3, 0.4]} />
      <Shark position={[Math.cos(t * 4.2 + 3.1) * (r + 0.6), mix(-0.2, FLOOR, drain), -0.4 + Math.sin(t * 4.2 + 3.1) * (r + 0.6)]} rotation={[0, -t * 4.2 - 3.1, 0]} size={0.62} open={0.7} />
    </>
  );
};

const Card = () => (
  <group>
    <Label lines={["10ER-KARTE", "HAI"]} size={[0.56, 0.34]} position={[0, 0, 0.012]} paper="#FFF3D0" ink="#1F5FB8" />
    <Box size={[0.6, 0.38, 0.015]} color="#F2C230" radius={0.01} />
  </group>
);

const COLORS = ["#F2C230", "#D1203A", "#2F6DB5", "#F4F4EE", "#8A4FB5", "#2F8F5B"];
const Parked = ({position, color, rotation = 0}: {position: Vec3; color: string; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[0.8, 0.34, 1.5]} position={[0, 0.36, 0]} color={color} radius={0.13} />
    <Box size={[0.7, 0.34, 0.8]} position={[0, 0.66, -0.08]} color={color} radius={0.13} />
    <Box size={[0.6, 0.22, 0.82]} position={[0, 0.67, -0.08]} color="#9CC4DA" radius={0.06} />
    {[-0.26, 0.26].map((x) => <Ball key={x} position={[x, 0.4, 0.75]} radius={0.07} scale={[1, 1, 0.4]} color="#FFF6CF" roughness={0.1} />)}
    {[-0.4, 0.4].map((x) => [-0.48, 0.48].map((z) => <Ball key={`${x}${z}`} position={[x, 0.18, z]} radius={0.18} scale={[0.4, 1, 1]} color="#1B1C1F" />))}
  </group>
);

export const SCENES: Record<string, SceneFunction> = {
  hook: (t, at) => {
    const oh = at("Oh") - 0.3;
    if (t < at("Stöpsel") - 0.1) {
      return {camera: [0, 4.0, 6.9], target: [0, -0.1, -0.5], shake: 0.03, lines: true, view: <Lido><Carousel t={t + 1.1} drain={0} /></Lido>};
    }
    if (t < oh) {
      return {camera: [0.1, 1.0, 3.3], target: [0.05, 0.52, 0], shake: 0.04, lines: true, view: <Lido><PoolWater time={t} /><group rotation={[0, 0, Math.sin(t * 7) * 0.12]}><Folk look={chef} position={[0, -0.86, 0.3]} {...rage(t)} talk={t < at("gezogen") + 0.6 ? yell(t) : 0.1} /></group><Splash position={[-0.5, -0.1, 0.4]} t={(t * 1.1) % 1} size={0.35} /><Splash position={[0.6, -0.1, 0.3]} t={(t * 1.1 + 0.5) % 1} size={0.35} /></Lido>};
    }
    const talking = during(t, at("Oh"), at("Stöpsel", 2) + 0.6);
    return {
      camera: [0.05, 2.5, 3.5], target: [0.02, 2.2, 0],
      view: <Lido><Guard t={t} chair={[0, 0, 0]} {...speak(t, talking)} face="ruhig" eyes={[t > at("War") ? -0.7 : 0, 0]} left={[-0.36, 1.18 + Math.sin(t * 4) * 0.03, 0.46]} leftItem={<Plug position={[0, -0.55, 0.06]} chain={0.6} />} sip={talking ? 0 : ease(t, at("Stöpsel", 2) + 0.6, at("Stöpsel", 2) + 0.8)} /></Lido>,
    };
  },

  meister: (t, at) => {
    const talk = at("Hier") - 0.15;
    if (t < talk) {
      return {camera: [0.4 - t * 0.2, 3.1, 11.2], target: [0, 1.4, -0.6], view: <Lido><PoolWater time={t} /><Guard t={t} chair={[1.55, 0, 2.3]} face="ruhig" sip={sipAt(t, 0.2, 1.4)} /><Folk look={boleg} position={[-0.8, -0.9, 0]} time={t} face="stolz" {...UP(t * 0.3)}><SwimRing position={[0, 0.85, 0]} /></Folk><Folk look={kalle} position={[0.3, -0.95, -1.2]} time={t} face="ruhig" /><Folk look={chef} position={[-1.6, 0, 2.3]} rotation={0.3} time={t} face="stolz" left={[-0.3, 0.85, 0.36]} right={[0.3, 0.85, 0.36]} /></Lido>};
    }
    const close = t > at("Ertrinken") - 0.1;
    return {
      camera: [0, 2.45, close ? 2.8 : 3.9], target: [0, close ? 2.33 : 2.15, 0],
      view: <Lido><Guard t={t} {...speak(t, t < at("Termin") + 0.6)} face={close ? "genervt" : "ruhig"} left={close ? [-0.42, 1.3, 0.35] : [-0.1, 1.28, 0.52]} leftGrip={close ? "zeigen" : "faust"} leftItem={close ? null : <Megaphone />} /></Lido>,
    };
  },

  warm: (t, at) => {
    const kal = at("Bitte") - 0.2;
    const after = at("schön", 2) + 0.55;
    const scream = at("Du") - 0.1;
    if (t < kal) {
      return {camera: [0, 1.15, 3.6], target: [0, 0.52, 0], view: <Lido><PoolWater time={t} tint={ease(t, 0.9, kal + 1)} /><Folk look={kalle} position={[0.72, -0.9, -1.3]} time={t} face="ruhig" eyes={[0, 0.9]} /><Folk look={boleg} position={[-0.1, -0.86, 0.3]} {...speak(t, t < at("warm") + 0.55)} face="stolz" left={[-0.5, 1.02, 0.25]} right={[0.5, 1.02, 0.25]} leftGrip="offen" rightGrip="offen"><SwimRing position={[0, 0.9, 0]} /></Folk></Lido>};
    }
    if (t < after) {
      return {camera: [0.05, 0.95, 2.6], target: [0.05, 0.6, 0], view: <Lido><PoolWater time={t} tint={1} /><Folk look={kalle} position={[0, -0.86, 0]} {...speak(t, t > at("Bitte"))} face="stolz" eyes={[0, 0.5]} left={[-0.4, 1.3, 0.38]} leftGrip="daumen" right={[0.3, 1.0, 0.3]} /></Lido>};
    }
    const mad = t > scream;
    return {
      camera: [0, 1.0, mad ? 2.5 : 2.9], target: [0, 0.58, 0], shake: mad ? 0.03 : 0, lines: mad,
      view: <Lido><PoolWater time={t} tint={1} /><Folk look={boleg} position={[0, -0.86, 0.1]} {...(mad ? rage(t) : {time: t, face: "panik" as const, eyes: [0.1, -0.9] as [number, number], left: [-0.4, 1.35, 0.3] as Vec3, right: [0.4, 1.35, 0.3] as Vec3, leftGrip: "offen" as const, rightGrip: "offen" as const})} talk={mad && t < at("Pisser") + 0.7 ? yell(t) : 0.1}><SwimRing position={[0, 0.9, 0]} /></Folk></Lido>,
    };
  },

  dach: (t, at) => {
    const no = at("Nein") - 0.12;
    const roof = at("Nur") - 0.1;
    if (t < no) {
      return {camera: [0.1, 1.7, 4.9], target: [0.05, 1.3, 0], view: <Lido><PoolWater time={t} /><Guard t={t} chair={[0.85, -0.2, -0.3 + 0]} eyes={[-0.7, -0.5]} face="genervt" rotation={-0.3} /><Box size={[2.4, 0.1, 1.4]} position={[0.1, -0.05, 0.2]} color="#D8D4CA" /><Folk look={boleg} position={[-0.5, 0, 0.5]} rotation={0.35} {...speak(t)} face="ruhig" eyes={[0.6, 0.6]} left={[-0.5, 1.1, 0.3]} leftGrip="zeigen"><SwimRing position={[0, 0.82, 0]} /></Folk></Lido>};
    }
    if (t < roof) {
      return {camera: [0, 2.45, 2.7], target: [0, 2.35, 0], shake: 0.02, lines: true, view: <Lido><Guard t={t} {...speak(t)} face="wut" left={[-0.3, 1.35, 0.45]} leftGrip="zeigen" /></Lido>};
    }
    return {
      camera: [0.2, 2.5, 8.6], target: [0.1, 2.35, 0], view: (
        <Lido tower={false}>
          <PoolWater time={t} />
          <House position={[-0.8, 0, -3.6]} color="#A9C7B5" />
          <Folk look={boleg} position={[-0.8, 3.45, -3.4]} time={t} face="panik" {...UP(t)}><SwimRing position={[0, 0.82, 0]} /></Folk>
          <Guard t={t} chair={[1.0, 0, 1.0]} {...speak(t, t < at("Dach") + 0.5)} face="ruhig" left={[-0.5, 1.5, 0.1]} leftGrip="zeigen" />
        </Lido>
      ),
    };
  },

  bombe: (t, at) => {
    const jump = at("Arschbombe") + 0.95;
    const fall = clamp((t - jump) / 0.75);
    const hit = jump + 0.75;
    if (t < jump) {
      return {camera: [0, 6.5, 3.5], target: [0, 6.5, -2.4], shake: 0.03, lines: true, view: <group><Lido><PoolWater time={t} /><Folk look={chef} position={[-1.5 + 1.5, 5.26, -2.8]} {...rage(t)} {...UP(t)} face="stolz" /><Box size={[1.1, 0.12, 1.9]} position={[0, 5.2, -3.4]} color="#F4F6F8" /></Lido></group>};
    }
    const s = t - hit;
    return {
      camera: [0.1, 3.4, 13.4], target: [0, 2.9, -0.5], shake: s > 0 ? 0.16 * Math.exp(-s * 2) : 0.02, lines: s < 0, sign: s > 0 ? "PLATSCH!" : undefined, flash: s > 0.5 ? 0 : 0,
      view: (
        <Lido>
          <PoolWater time={t} level={s > 0.3 ? -0.5 : -0.14} />
          {s < 0.08 ? <Folk look={chef} position={[mix(-1.5, -0.2, fall), mix(5.3, -0.6, fall * fall), mix(-2.6, -0.3, fall)]} rotation={fall * 1.5} sitting time={t} face="stolz" talk={0.9} left={[-0.25, 0.85, 0.42]} right={[0.25, 0.85, 0.42]} /> : null}
          <Splash position={[-0.2, -0.1, -0.3]} t={s} size={1.9} />
          <Splash position={[-0.2, -0.1, -0.3]} t={s * 0.8} size={2.6} />
          <Folk look={boleg} position={s > 0 ? [1.0 + s * 1.2, -0.8 + 5.4 * s - 4.6 * s * s, 0.4] : [0.9, -0.88, 0.4]} rotation={s > 0 ? s * 5 : 0} time={t} {...UP(t)} face="panik"><SwimRing position={[0, 0.88, 0]} /></Folk>
          <Guard t={t} chair={[1.55, 0, 2.5]} face="ruhig" sip={ease(t, hit, hit + 0.3)} />
        </Lido>
      ),
    };
  },

  ertrinken: (t, at) => {
    const answer = at("Steh") - 0.15;
    const kids = at("Ist") - 0.2;
    if (t < answer) {
      return {camera: [0, 0.95, 2.8], target: [0, 0.55, 0], shake: 0.03, lines: true, view: <Lido><PoolWater time={t} /><Folk look={boleg} position={[0, -0.95 + Math.sin(t * 8) * 0.12, 0.1]} {...speak(t)} {...UP(t)} face="panik" /><Splash position={[-0.45, -0.1, 0.3]} t={(t * 1.3) % 1} size={0.35} /><Splash position={[0.45, -0.1, 0.3]} t={(t * 1.3 + 0.5) % 1} size={0.35} /></Lido>};
    }
    if (t < kids) {
      return {camera: [0, 2.45, 2.8], target: [0, 2.33, 0], view: <Lido><Guard t={t} {...speak(t, t < at("Badekappe") + 0.7)} face="genervt" eyes={[-0.3, -0.7]} left={[-0.42, 1.2, 0.4]} leftGrip="offen" /></Lido>};
    }
    const up = ease(t, at("Kinderbecken"), at("Kinderbecken") + 0.35);
    return {
      camera: [0.2, 1.9, 5.4], target: [0.1, 1.0, 0], view: (
        <Lido>
          <PoolWater time={t} />
          <mesh position={[-0.2, 0.06, 1.1]} castShadow><cylinderGeometry args={[1.0, 1.0, 0.26, 40]} /><meshStandardMaterial color="#F29BB8" /></mesh>
          <mesh position={[-0.2, 0.17, 1.1]}><cylinderGeometry args={[0.88, 0.88, 0.06, 40]} /><meshStandardMaterial color="#3FC3E0" roughness={0.1} /></mesh>
          <Folk look={boleg} position={[-0.2, mix(-0.55, 0.1, up), 1.0]} time={t} face="genervt" eyes={[0, up > 0.5 ? -0.8 : 0]} left={[-0.3, 0.8, 0.25]} right={[0.3, 0.8, 0.25]} />
          <InspectorDuck position={[0.42, 0.2, 1.5]} size={1.1} rotation={Math.PI} />
          <Guard t={t} chair={[1.0, 0, -0.1]} {...speak(t, t < at("Kinderbecken") + 0.7)} face="ruhig" eyes={[-0.7, -0.6]} />
        </Lido>
      ),
    };
  },

  hai: (t, at) => {
    const calm = at("Ganz") - 0.12;
    const card = at("hat") - 0.05;
    if (t < calm) {
      const a = t * 2.2 + 0.6;
      return {camera: [0, 1.5, 4.9], target: [0, 0.5, -0.2], shake: 0.02, lines: true, view: <Lido><PoolWater time={t} /><Folk look={boleg} position={[0, -0.86, -0.3]} {...speak(t)} {...UP(t)} face="panik" eyes={[Math.cos(a) * 0.9, 0]}><SwimRing position={[0, 0.9, 0]} /></Folk><Shark position={[Math.cos(a) * 0.95, -0.46, -0.2 + Math.sin(a) * 0.95]} rotation={[0, -a, 0]} size={0.85} /></Lido>};
    }
    if (t < card) {
      return {camera: [0, 2.45, 2.8], target: [0, 2.33, 0], view: <Lido><Guard t={t} {...speak(t)} face="ruhig" eyes={[-0.3, -0.3]} left={[-0.42, 1.25, 0.4]} leftGrip="offen" /></Lido>};
    }
    const p = ease(t, card, card + 0.3);
    return {camera: [0.05, 1.1, 3.6], target: [0, 0.55, 0], view: <Lido><PoolWater time={t} /><Folk look={boleg} position={[-0.72, -0.86, -0.8]} rotation={0.4} time={t} face="panik" eyes={[0.8, 0]}><SwimRing position={[0, 0.9, 0]} /></Folk><Shark position={[0.15, mix(-1.2, 0.0, p), 0]} rotation={[-0.75, -0.1, 0]} size={0.85} cool open={0.1 + Math.max(0, Math.sin(t * 6)) * 0.1}><group position={[-0.62, 0.15, 0.75]} rotation={[0.75, 0.1, 0.12]}><Card /></group></Shark></Lido>};
  },

  bier: (t, at) => {
    const plan = at("Wasser") - 0.2;
    const pull = at("raus") + 0.55;
    if (t < at("Mein") - 0.05) {
      const f = t + 0.1;
      return {camera: [0.15, 1.7, 6.0], target: [0.12, 1.1, 0], shake: 0.01, view: <Lido><PoolWater time={t} /><Folk look={cast.oleg} position={[0.55, 0, 2 - 0.05]} rotation={-0.5} {...speak(t)} {...UP(t)} face="panik" eyes={[-0.6, -0.6]} /><group position={[-0.25, 1.5 + f * 0.8 - 4.2 * f * f, 1.2]} rotation={[0, 0, f * 7]}><Beer /></group><Splash position={[-0.25, -0.1, 1.2]} t={t - 0.55} size={0.4} /></Lido>};
    }
    if (t < plan) {
      return {camera: [0, 1.6, 2.6], target: [0, 1.42, 0], shake: 0.015, view: <Lido><Folk look={cast.oleg} position={[0, 0, 0.1]} {...speak(t, t < at("reingefallen") + 0.7)} face="panik" left={[-0.24, 1.58, 0.28]} right={[0.24, 1.58, 0.28]} leftGrip="offen" rightGrip="offen"><Ball position={[-0.13, 1.42 - ((t * 0.7) % 1) * 0.15, 0.31]} radius={0.022} scale={[0.8, 1.3, 0.8]} color="#9ADAF5" roughness={0.1} /></Folk></Lido>};
    }
    const p = ease(t, pull, pull + 0.25);
    const ready = t > pull - 0.25;
    return {
      camera: ready ? [0.1, 1.7, 4.6] : [0, 1.6, 2.5], target: ready ? [0.05, 1.05, 0] : [0, 1.42, 0], sign: p > 0.8 ? "PLOPP!" : undefined, shake: p > 0.8 ? 0.03 : 0.006,
      view: <Lido><PoolWater time={t} /><Folk look={cast.oleg} position={[0, 0, ready ? 1.95 : 0.1]} {...speak(t, t < at("raus") + 0.5)} face="wut" lean={ready ? [mix(0.4, -0.15, p), 0] : [0, 0]} left={ready ? [-0.06, mix(0.75, 1.2, p), 0.5] : [-0.2, 1.1, 0.4]} right={ready ? [0.06, mix(0.7, 1.15, p), 0.5] : [0.2, 1.1, 0.4]} leftItem={ready ? <Plug position={[0.05, -0.75, 0.05]} chain={0.75} /> : null} /></Lido>,
    };
  },

  strudel: (t, at) => {
    const wide = at("Hilfe") + 0.8;
    if (t < wide) {
      return {camera: [0, 1.1, 3.0], target: [0, 0.52, 0], shake: 0.05, lines: true, view: <Lido><PoolWater time={t} /><group rotation={[0, 0, Math.sin(t * 8) * 0.16]}><Folk look={boleg} position={[0, -0.88, 0.2]} rotation={t * 3} {...speak(t)} {...UP(t)} face="panik"><SwimRing position={[0, 0.9, 0]} /></Folk></group></Lido>};
    }
    return {camera: [0, 4.3, 7.0], target: [0, -0.3, -0.5], shake: 0.03, lines: true, sign: t > wide + 1.5 ? "GLUCK!" : undefined, view: <Lido><Carousel t={t} drain={ease(t, wide + 0.4, wide + 2.5)} /><Guard t={t} chair={[2.1, 0, 2.3]} rotation={-0.5} face="ruhig" /></Lido>};
  },

  geld: (t, at) => ({
    camera: [0.1, -0.05, 3.5], target: [0.05, -0.55, 0], view: <Lido><Shark position={[0, FLOOR + 0.42, -0.4]} rotation={[0, 0.12, 0]} sad open={t < at("zurück") + 0.5 && t > 0 ? yell(t) * 0.6 : 0}><group position={[-0.62, 0.05, 0.9]} rotation={[0, 0, 0.15]} scale={0.8}><Card /></group></Shark>{[0, 1, 2].map((i) => <Ball key={i} position={[-0.9 + i * 0.95, FLOOR + 0.01, 0.9 - (i % 2) * 0.5]} radius={0.28} scale={[1.4, 0.03, 0.7]} color="#62C5DE" roughness={0.05} />)}</Lido>,
  }),

  ende: (t, at) => {
    const answer = at("Bier") - 0.2;
    const park = at("Rest") - 0.1;
    if (t < answer) {
      return {camera: [0, 0.4, t > at("du") - 0.05 ? 2.3 : 3.0], target: [0, 0.16, 0], shake: 0.025, lines: true, view: <Lido><Folk look={chef} position={[0, FLOOR, -0.1]} {...rage(t)} talk={t < at("Vollpfosten") + 0.9 ? yell(t) : 0.1} /></Lido>};
    }
    if (t < park) {
      return {camera: [0.05, 0.4, 2.8], target: [0.05, 0.13, 0], view: <Lido><Oleg t={t} position={[0, FLOOR, 0]} {...speak(t, t < at("gerettet") + 0.6)} face="stolz" right={mixVec([0.27, 0.98, 0.36], [0.3, 1.25, 0.42], ease(t, answer, answer + 0.3))} left={[-0.44, 1.2, 0.35]} leftGrip="daumen" /></Lido>};
    }
    const late = at("Parkplatz") + 0.8;
    const burp = late + 1.5;
    const go = ease(t, burp + 0.7, burp + 3.1);
    return {
      camera: [0.1, 4.9, 8.9], target: [0.05, 0.6, 0.2], sign: during(t, burp, burp + 0.8) ? "RÜLPS!" : undefined, shake: during(t, burp, burp + 0.4) ? 0.03 : 0,
      view: (
        <Lido>
          {COLORS.map((c, i) => <Parked key={c} position={[-1.7 + (i % 3) * 1.1, FLOOR, -1.6 + Math.floor(i / 3) * 1.75]} color={c} />)}
          <Box size={[1.0, 0.05, 2.4]} position={[2.2, -0.62, 0.3]} rotation={[0.52, 0, 0]} color="#8A9099" />
          <Oleg t={t} position={[1.3, 0, 2.5]} rotation={-0.15} {...speak(t, t < at("Parkplatz") + 0.7 || during(t, burp, burp + 0.6))} face="stolz" left={t < late ? [-0.55, 1.15, 0.3] : LEFT} leftGrip="offen" sip={sipAt(t, late, burp - 0.1)} />
          <Folk look={chef} position={[-1.3, 0, 2.5]} rotation={0.3} time={t} face={t > late ? "stolz" : "genervt"} eyes={[0.6, 0]} right={[0.4, 1.2, 0.4]} rightGrip={t > late ? "daumen" : "offen"} />
          <InspectorDuck position={[-0.1, 0.02, 2.75]} size={1.5} rotation={Math.PI + 0.5} lines={["PARKEN", "5 €"]} />
          <Burp t={t - burp} position={[1.25, 1.36, 3.0]} />
          {/* Der Hai fährt beleidigt nach Hause. */}
          <group position={[mix(5.5, -6, go), 0, -3.9]} rotation={[0, Math.PI, 0]}><Limousine position={[0, 0, 0]} /><Shark position={[0.1, 1.15, 0]} rotation={[0, Math.PI / 2, 0]} size={0.6} cool /></group>
        </Lido>
      ),
    };
  },
};
