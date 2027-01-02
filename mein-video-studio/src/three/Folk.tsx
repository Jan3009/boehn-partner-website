import {useMemo, type ReactNode} from "react";
import * as THREE from "three";
import {Ball, Box, Limb, type Vec3} from "./parts";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;
const SKIN = "#E9AE86";
const DARK = "#2A1710";

type Pattern = "glatt" | "karo" | "strick" | "dreck";

/** Stoff mit Webstruktur, auf Wunsch kariert oder verdreckt. */
const useCloth = (color: string, pattern: Pattern = "glatt") =>
  useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 512, 512);
    if (pattern === "karo") {
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.28)" : "rgba(20,10,10,0.3)";
        ctx.fillRect(i * 32, 0, i % 2 ? 7 : 16, 512);
        ctx.fillRect(0, i * 32, 512, i % 2 ? 7 : 16);
      }
    }
    if (pattern === "strick") {
      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.lineWidth = 3;
      for (let y = 0; y < 512; y += 12) for (let x = 0; x < 512; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 8, y + 9);
        ctx.lineTo(x + 16, y);
        ctx.stroke();
      }
    }
    for (let i = 0; i < 9000; i++) {
      ctx.fillStyle = i % 2 ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.06)";
      ctx.fillRect(random(i, 12.9) * 512, random(i, 78.2) * 512, 3, 2);
    }
    if (pattern === "dreck") {
      for (let i = 0; i < 26; i++) {
        const [x, y, r] = [random(i, 3.1) * 512, random(i, 7.7) * 512, 8 + random(i, 5.3) * 34];
        for (let n = 0; n < 7; n++) {
          ctx.fillStyle = i % 5 ? "rgba(96,68,40,0.13)" : "rgba(235,230,220,0.1)";
          ctx.beginPath();
          ctx.ellipse(x + (random(i * 7 + n, 2.3) - 0.5) * r, y + (random(i * 7 + n, 4.9) - 0.5) * r, r * 0.6, r * 0.4, n, 0, 7);
          ctx.fill();
        }
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 1);
    texture.anisotropy = 8;
    return texture;
  }, [color, pattern]);

/** Rotationskörper durch weiche Stützpunkte [Radius, Höhe]; `arc` schneidet einen Ausschnitt nach vorn. */
const Turned = ({points, map, color = "#FFFFFF", depth = 0.82, arc, position}: {points: [number, number][]; map?: THREE.Texture; color?: string; depth?: number; arc?: number; position?: Vec3}) => {
  const key = JSON.stringify(points);
  const geometry = useMemo(() => {
    const smooth = new THREE.SplineCurve(points.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(36).map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y));
    return new THREE.LatheGeometry(smooth, 40, arc ? -arc / 2 : 0, arc ?? Math.PI * 2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, arc]);
  return <mesh geometry={geometry} position={position} scale={[1, 1, depth]} castShadow receiveShadow><meshStandardMaterial map={map ?? null} color={color} roughness={0.95} side={2} /></mesh>;
};

const Tube = ({points, radius, color, map}: {points: Vec3[]; radius: number; color?: string; map?: THREE.Texture}) => {
  const key = JSON.stringify(points);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [key]);
  return <mesh castShadow receiveShadow><tubeGeometry args={[curve, 24, radius, 12]} /><meshStandardMaterial color={color ?? "#FFFFFF"} map={map ?? null} roughness={0.9} /></mesh>;
};

/** Kegelstumpf zwischen zwei Punkten, für Ärmel und Hosenbeine. */
const Sleeve = ({from, to, r1, r2, map, color = "#FFFFFF"}: {from: Vec3; to: Vec3; r1: number; r2: number; map?: THREE.Texture; color?: string}) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const length = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return <mesh position={a.add(b).multiplyScalar(0.5)} quaternion={q} castShadow receiveShadow><cylinderGeometry args={[r2, r1, length, 24, 1, false]} /><meshStandardMaterial map={map ?? null} color={color} roughness={0.95} /></mesh>;
};

export type Grip = "offen" | "faust" | "zeigen" | "daumen";

const Hand = ({at, from, side, grip, skin}: {at: Vec3; from: Vec3; side: number; grip: Grip; skin: string}) => {
  const dir = new THREE.Vector3(at[0] - from[0], at[1] - from[1], at[2] - from[2]).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const out = (i: number) => grip === "offen" || (grip === "zeigen" && i === 0);
  return (
    <group position={at} quaternion={q}>
      <Ball position={[0, 0.05, 0]} radius={0.062} scale={[1, 1.1, 0.72]} color={skin} />
      {[0, 1, 2, 3].map((i) => {
        const x = -side * (-0.045 + i * 0.03);
        const spread = out(i) && grip === "offen" ? (i - 1.5) * 0.02 : 0;
        return out(i)
          ? <Limb key={i} from={[x, 0.09, 0]} to={[x - side * spread, 0.19 - Math.abs(i - 1.3) * 0.012, 0.015]} radius={0.0175} color={skin} />
          : <Limb key={i} from={[x, 0.095, 0.01]} to={[x, 0.07, 0.062]} radius={0.021} color={skin} />;
      })}
      {grip === "daumen"
        ? <Limb from={[-side * 0.05, 0.05, 0]} to={[-side * 0.08, 0.1, 0.1]} radius={0.021} color={skin} />
        : <Limb from={[-side * 0.05, 0.03, 0.01]} to={[-side * 0.095, grip === "offen" ? 0.09 : 0.075, 0.03]} radius={0.02} color={skin} />}
    </group>
  );
};

const puffTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,0.55)");
  g.addColorStop(0.5, "rgba(245,245,245,0.22)");
  g.addColorStop(1, "rgba(240,240,240,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
};

/** Weicher Rauch, der sich nach oben auflöst. */
export const SoftSmoke = ({position, time, size = 1, strength = 1, count = 14, color = "#FFFFFF"}: {position: Vec3; time: number; size?: number; strength?: number; count?: number; color?: string}) => {
  const map = useMemo(puffTexture, []);
  return (
    <group position={position} scale={size}>
      {Array.from({length: count}, (_, i) => {
        const p = (i / count + time * 0.35) % 1;
        const s = 0.05 + p * 0.3;
        return <sprite key={i} position={[Math.sin(p * 5 + i * 0.3) * 0.07 * p, p * 0.85, 0.01 * i]} scale={[s, s, s]}><spriteMaterial map={map} color={color} transparent opacity={strength * 0.55 * (1 - p)} depthWrite={false} /></sprite>;
      })}
    </group>
  );
};

/** Bartstoppeln als halbdurchsichtige Maske. */
const useStubble = () =>
  useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d")!;
    for (let i = 0; i < 5200; i++) {
      const y = random(i, 7.7);
      if (random(i, 3.3) > y * 1.5) continue;
      ctx.fillStyle = "rgba(50,35,28,0.55)";
      ctx.fillRect(random(i, 12.9) * 256, y * 256, 1.6, 2.4);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

export type Face = "ruhig" | "wut" | "panik" | "stolz" | "genervt";

export type Look = {
  skin?: string;
  hair: string;
  hairdo: "drei" | "kranz" | "scheitel" | "wuschel" | "kappe" | "glatze" | "pelzmuetze";
  beard?: "walross" | "voll" | "stoppeln";
  glasses?: boolean;
  nose?: number;
  belly?: number;
  tall?: number;
  shirt: string;
  shirtPattern?: Pattern;
  sleeves?: "kurz" | "lang" | "ohne";
  trousers: string;
  outfit: "latzhose" | "weste" | "traeger" | "hoodie" | "anzug" | "strick" | "trainingsanzug" | "nackt";
  goldTooth?: boolean;
  cap?: string;
  smokes?: "kippe" | "zigarre";
};

export type FolkProps = {
  look: Look;
  position?: Vec3;
  rotation?: number;
  face?: Face;
  talk?: number;
  /** Blickrichtung der Augen, -1 bis 1. */
  eyes?: [number, number];
  /** Drehung und Neigung des Kopfes. */
  head?: Vec3;
  /** Oberkörper nach vorn oder zur Seite. */
  lean?: [number, number];
  left?: Vec3;
  right?: Vec3;
  leftGrip?: Grip;
  rightGrip?: Grip;
  /** Gegenstand in der Hand, Ursprung am Handgelenk. */
  leftItem?: ReactNode;
  /** Sitzt am Kopf und dreht sich mit. */
  headItem?: ReactNode;
  rightItem?: ReactNode;
  /** Schrittphase im Bogenmaß, ohne Angabe steht die Figur. */
  walk?: number;
  sitting?: boolean;
  wink?: -1 | 1;
  time?: number;
  children?: ReactNode;
};

/** Dichtes, nach unten gekämmtes Fell auf einem Ellipsoid. */
const Fur = ({position, size, count, seed = 0}: {position: Vec3; size: Vec3; count: number; seed?: number}) => {
  const key = size.join();
  const hairs = useMemo(() => {
    const mesh = new THREE.InstancedMesh(new THREE.ConeGeometry(0.013, 0.062, 5), new THREE.MeshStandardMaterial({roughness: 1}), count);
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < count; i++) {
      const y = 1 - ((i + 0.5) / count) * 2;
      const a = i * 2.39996 + seed;
      const r = Math.sqrt(1 - y * y);
      const n = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
      const dir = new THREE.Vector3(n.x / size[0], n.y / size[1], n.z / size[2]).normalize();
      dir.add(new THREE.Vector3((random(i, 3.1) - 0.5) * 0.7, -0.9, (random(i, 5.3) - 0.5) * 0.5)).normalize();
      dummy.position.set(n.x * size[0], n.y * size[1], n.z * size[2]);
      dummy.quaternion.setFromUnitVectors(up, dir);
      dummy.scale.setScalar(0.8 + random(i, 7.7) * 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, new THREE.Color(["#8A6040", "#7D5537", "#966B48", "#A57A54"][i % 4]));
    }
    return mesh;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, count, seed]);
  return (
    <group position={position}>
      <Ball position={[0, 0, 0]} radius={1} scale={size} color="#7D5537" roughness={1} />
      <primitive object={hairs} castShadow />
    </group>
  );
};

/** Uschanka: dunkle Haube, Fellrand, hochgeklappte Stirn und Ohrenklappen. */
const FurHat = ({hair}: {hair: string}) => (
  <group rotation={[-0.1, 0, 0]}>
    <mesh position={[0, 0.17, -0.01]} scale={[1, 1.02, 0.98]} castShadow><sphereGeometry args={[0.275, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.5]} /><meshStandardMaterial color="#2B2F3A" roughness={0.85} /></mesh>
    <Fur position={[0, 0.2, -0.02]} size={[0.305, 0.055, 0.29]} count={1500} />
    <Fur position={[0, 0.285, 0.235]} size={[0.2, 0.1, 0.055]} count={1100} seed={1} />
    {[-1, 1].map((s) => <Fur key={s} position={[s * 0.3, 0.02, -0.03]} size={[0.04, 0.19, 0.11]} count={900} seed={s + 2} />)}
    <Ball position={[0, 0.285, 0.298]} radius={0.04} scale={[1, 1, 0.35]} color="#F2C230" roughness={0.15} />
    {[-1, 0, 1].map((n) => <Tube key={n} points={[[n * 0.03, 0.43, 0], [n * 0.07, 0.51, 0.02], [n * 0.13, 0.55 - Math.abs(n) * 0.03, 0.06]]} radius={0.008} color={hair} />)}
  </group>
);

const Head = ({look, face, talk, eyes, time, wink}: {look: Look; face: Face; talk: number; eyes: [number, number]; time: number; wink?: -1 | 1}) => {
  const base = look.skin ?? SKIN;
  const skin = face === "wut" ? "#DE5A3C" : base;
  const stubble = useStubble();
  const big = face === "panik" ? 1.22 : face === "wut" ? 1.08 : 1;
  const lid = face === "genervt" ? 0.42 : face === "stolz" ? 0.14 : face === "ruhig" ? 0.08 : -0.08;
  const browTilt = {ruhig: 0, wut: -0.55, panik: 0.42, stolz: 0.16, genervt: -0.08}[face];
  const browY = {ruhig: 0.128, wut: 0.112, panik: 0.175, stolz: 0.16, genervt: 0.115}[face];
  const open = face === "wut" ? 0.55 + talk * 0.6 : face === "panik" ? 0.5 + talk * 0.5 : talk * 0.75;
  const blink = !wink && time % 3.1 > 2.98;
  const mouthY = look.beard === "walross" ? -0.19 : -0.165;
  return (
    <group>
      <Turned depth={0.94} color={skin} points={[[0, -0.3], [0.12, -0.285], [0.21, -0.2], [0.262, -0.07], [0.268, 0.06], [0.24, 0.19], [0.15, 0.285], [0, 0.315]]} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Ball position={[s * 0.268, -0.02, -0.01]} radius={0.06} scale={[0.5, 1.15, 0.85]} color={skin} />
          <Ball position={[s * 0.282, -0.02, 0.012]} radius={0.034} scale={[0.5, 1.15, 0.8]} color="#C77F5E" />
          <group position={[s * 0.09, 0.045, 0.205]}>
            {wink === s || blink ? (
              <><Ball position={[0, 0, 0]} radius={0.064} scale={[1.05, 0.9, 0.8]} color={skin} /><Limb from={[-0.05, -0.012, 0.05]} to={[0.05, -0.012, 0.05]} radius={0.008} color={DARK} /></>
            ) : (
              <>
                <Ball position={[0, 0, 0]} radius={0.064 * big} color="#FFFDF8" roughness={0.18} />
                <Ball position={[eyes[0] * 0.026, eyes[1] * 0.024, 0.064 * big - 0.014]} radius={0.027} scale={[1, 1, 0.75]} color="#3F2A1C" roughness={0.1} />
                <mesh position={[eyes[0] * 0.03 + 0.008, eyes[1] * 0.026 + 0.012, 0.064 * big + 0.005]}><sphereGeometry args={[0.006, 10, 8]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
                <mesh rotation={[-0.55 + lid * 1.5, 0, -s * browTilt * 0.5]} castShadow><sphereGeometry args={[0.069 * big, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.46]} /><meshStandardMaterial color={skin} roughness={0.8} side={2} /></mesh>
                <mesh rotation={[Math.PI + 0.35, 0, 0]}><sphereGeometry args={[0.068 * big, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.34]} /><meshStandardMaterial color={skin} roughness={0.8} side={2} /></mesh>
              </>
            )}
          </group>
          <group position={[s * 0.095, browY, 0.245]} rotation={[0, s * 0.3, s * -browTilt]}>
            {[0, 1, 2, 3].map((i) => <Limb key={i} from={[-0.05 + i * 0.022, -0.004, 0]} to={[-0.028 + i * 0.026, 0.012, 0.004]} radius={0.015} color={look.hairdo === "glatze" ? "#4A3426" : look.hair} />)}
          </group>
          {look.glasses ? <mesh position={[s * 0.095, 0.045, 0.285]}><torusGeometry args={[0.078, 0.009, 10, 32]} /><meshStandardMaterial color="#1F2228" roughness={0.25} /></mesh> : null}
          {look.glasses ? <Limb from={[s * 0.17, 0.05, 0.275]} to={[s * 0.27, 0.05, 0.02]} radius={0.007} color="#1F2228" /> : null}
        </group>
      ))}
      <Ball position={[0, -0.045, 0.275]} radius={0.062 * (look.nose ?? 1)} scale={[1.02, 0.95, 1]} color={face === "wut" ? "#C9402A" : "#DB8E6C"} roughness={0.55} />
      {[-1, 1].map((s) => <Ball key={s} position={[s * 0.045 * (look.nose ?? 1), -0.06, 0.262]} radius={0.032 * (look.nose ?? 1)} color={face === "wut" ? "#C9402A" : "#DB8E6C"} />)}
      {open > 0.05 ? (
        <group position={[0, mouthY - 0.01, 0.2]}>
          <Ball position={[0, 0, 0]} radius={0.082} scale={[1, 0.3 + open * 0.72, 0.5]} color="#4B0F10" />
          <Box size={[0.095, 0.022, 0.02]} position={[0, 0.02 + open * 0.032, 0.033]} color="#FFFDF2" radius={0.008} />
          {look.goldTooth ? <Box size={[0.022, 0.026, 0.02]} position={[0.02, 0.018 + open * 0.032, 0.037]} color="#F2B81E" radius={0.006} /> : null}
          <Ball position={[0, -0.025 - open * 0.022, 0.016]} radius={0.045} scale={[1, 0.4, 0.6]} color="#C4524E" />
        </group>
      ) : (
        <mesh position={[0, mouthY + (face === "stolz" ? 0.07 : face === "ruhig" ? 0.06 : -0.07), 0.232]} rotation={[0.1, 0, face === "genervt" || face === "wut" ? Math.PI * 0.27 : Math.PI * 1.27]}>
          <torusGeometry args={[0.085, 0.009, 8, 24, Math.PI * 0.46]} />
          <meshStandardMaterial color="#7A3226" />
        </mesh>
      )}
      {look.beard === "stoppeln" || look.beard === "walross" ? (
        <mesh scale={[1, 1.14, 0.955]} position={[0, 0.004, 0]}><sphereGeometry args={[0.269, 40, 24, 0, Math.PI, Math.PI * 0.53, Math.PI * 0.36]} /><meshStandardMaterial map={stubble} transparent roughness={1} depthWrite={false} /></mesh>
      ) : null}
      {look.beard === "walross" ? [-1, 1].map((s) => Array.from({length: 9}, (_, i) => {
        const p = i / 8;
        return <Limb key={`${s}${i}`} from={[s * (0.012 + p * 0.1), -0.098 - p * 0.012, 0.292 - p * 0.045]} to={[s * (0.022 + p * 0.145), -0.158 - p * 0.042, 0.3 - p * 0.075]} radius={0.019} color={i % 3 ? look.hair : "#7A4A2C"} />;
      })) : null}
      {look.beard === "voll" ? (
        <>
          <mesh scale={[1.06, 1.24, 1.0]} position={[0, -0.005, 0]} castShadow><sphereGeometry args={[0.268, 40, 20, -0.15, Math.PI + 0.3, Math.PI * 0.68, Math.PI * 0.32]} /><meshStandardMaterial color={look.hair} roughness={1} side={2} /></mesh>
          {Array.from({length: 40}, (_, i) => {
            const a = ((i % 20) / 19 - 0.5) * 2.9;
            const row = Math.floor(i / 20);
            const r = 0.262 - row * 0.045;
            const y = -0.12 - row * 0.085 - (Math.abs(a) < 0.5 ? 0.07 : 0);
            return <Limb key={i} from={[Math.sin(a) * r, y, Math.cos(a) * r * 0.97]} to={[Math.sin(a) * (r - 0.03), y - 0.13, Math.cos(a) * (r - 0.02)]} radius={0.023} color={i % 3 ? look.hair : "#54392A"} />;
          })}
        </>
      ) : null}
      {look.beard === "voll" ? [-1, 1].map((s) => <Limb key={s} from={[s * 0.015, -0.108, 0.282]} to={[s * 0.1, -0.135, 0.245]} radius={0.026} color={look.hair} />) : null}
      {look.hairdo === "drei" ? [-1, 0, 1].map((n) => <Tube key={n} points={[[n * 0.03, 0.3, 0], [n * 0.07, 0.38, 0.02], [n * 0.13, 0.42 - Math.abs(n) * 0.03, 0.06]]} radius={0.008} color={look.hair} />) : null}
      {["drei", "kranz"].includes(look.hairdo) ? [-1, 1].map((s) => Array.from({length: 11}, (_, i) => {
        const a = 1.45 + i * 0.16;
        return <Ball key={`${s}${i}`} position={[s * Math.sin(a) * 0.262, 0.035 + random(i, 3.7) * 0.06, Math.cos(a) * 0.245]} radius={0.052} scale={[0.8, 1.15, 1]} color={look.hair} roughness={1} />;
      })) : null}
      {look.hairdo === "scheitel" ? <mesh position={[0, 0.035, -0.012]} rotation={[-0.42, 0, 0]} scale={[1.07, 1.1, 1.12]} castShadow><sphereGeometry args={[0.277, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.47]} /><meshStandardMaterial color={look.hair} roughness={1} side={2} /></mesh> : null}
      {look.hairdo === "scheitel" ? <group scale={[1.06, 1.1, 1.12]}>{Array.from({length: 13}, (_, i) => <Tube key={i} points={[[-0.19, 0.17 + (i % 3) * 0.01, 0.13 - i * 0.032], [-0.05, 0.315, 0.13 - i * 0.032], [0.13, 0.27, 0.12 - i * 0.032], [0.225, 0.13, 0.08 - i * 0.03]]} radius={0.026} color={look.hair} />)}</group> : null}
      {look.hairdo === "wuschel" ? (
        <>
          <mesh position={[0, 0.045, -0.015]} rotation={[-0.3, 0, 0]} scale={[1.02, 1.06, 0.98]} castShadow><sphereGeometry args={[0.28, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.46]} /><meshStandardMaterial color={look.hair} roughness={1} side={2} /></mesh>
          {Array.from({length: 34}, (_, i) => {
            const a = i * 2.4;
            const h = 0.11 + (i / 34) * 0.19;
            const r = Math.sqrt(Math.max(0, 1 - ((h - 0.02) / 0.31) ** 2)) * 0.27;
            if (Math.cos(a) > 0.6 && h < 0.15) return null;
            const dir = new THREE.Vector3(Math.sin(a) * r + 0.06, h * 0.9 + 0.05, Math.cos(a) * r).normalize();
            const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            return <mesh key={i} position={[Math.sin(a) * r + dir.x * 0.03, h + dir.y * 0.03, Math.cos(a) * r * 0.97 + dir.z * 0.03]} quaternion={q} castShadow><coneGeometry args={[0.072, 0.17 + random(i, 5.9) * 0.07, 10]} /><meshStandardMaterial color={["#E5B94E", "#EDC55E", "#D9AC44"][i % 3]} roughness={1} /></mesh>;
          })}
        </>
      ) : null}
      {look.hairdo === "pelzmuetze" ? <FurHat hair={look.hair} /> : null}
      {look.hairdo === "kappe" ? (
        <group rotation={[-0.08, 0, 0]}>
          <mesh position={[0, 0.06, 0]} scale={[1.03, 1.05, 1]} castShadow><sphereGeometry args={[0.278, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.47]} /><meshStandardMaterial color={look.cap} roughness={0.95} side={2} /></mesh>
          <Ball position={[0, 0.1, 0.27]} radius={0.17} scale={[1.05, 0.1, 1]} color={look.cap ?? "#D1203A"} />
          <Ball position={[0, 0.352, 0]} radius={0.022} color="#FFFFFF" />
        </group>
      ) : null}
      {look.smokes ? (
        <group position={[0.055, mouthY - 0.005, 0.245]}>
          <Limb from={[0, 0, 0]} to={[0.06, -0.01, look.smokes === "zigarre" ? 0.17 : 0.11]} radius={look.smokes === "zigarre" ? 0.02 : 0.0095} color={look.smokes === "zigarre" ? "#6B4023" : "#FFFFFF"} />
          <mesh position={[0.065, -0.01, look.smokes === "zigarre" ? 0.19 : 0.12]}><sphereGeometry args={[look.smokes === "zigarre" ? 0.021 : 0.011, 12, 10]} /><meshBasicMaterial color="#FF6A1A" /></mesh>
          <SoftSmoke position={[0.065, 0.01, look.smokes === "zigarre" ? 0.19 : 0.12]} time={time} size={0.55} />
        </group>
      ) : null}
    </group>
  );
};

const reach = (shoulder: Vec3, hand: Vec3, side: number): {elbow: Vec3; wrist: Vec3} => {
  const s = new THREE.Vector3(...shoulder);
  const d = new THREE.Vector3(...hand).sub(s);
  const length = Math.min(d.length(), 0.6);
  const dir = d.normalize();
  const pole = new THREE.Vector3(side * 0.75, -0.8, -0.25);
  pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const bend = Math.sqrt(Math.max(0, 0.31 ** 2 - (length / 2) ** 2));
  const elbow = s.clone().add(dir.clone().multiplyScalar(length / 2)).add(pole.multiplyScalar(bend));
  return {elbow: elbow.toArray() as Vec3, wrist: s.add(dir.multiplyScalar(length)).toArray() as Vec3};
};

/** Figur mit echter Kleidung, Händen und Arbeitsschuhen. Rund 1,85 hoch. */
export const Folk = ({look, position = [0, 0, 0], rotation = 0, face = "ruhig", talk = 0, eyes = [0, 0], head = [0, 0, 0], lean = [0, 0], left = [-0.36, 0.68, 0.1], right = [0.36, 0.68, 0.1], leftGrip = "faust", rightGrip = "faust", leftItem, rightItem, headItem, walk, sitting = false, wink, time = 0, children}: FolkProps) => {
  const belly = look.belly ?? 0;
  const shirt = useCloth(look.shirt, look.shirtPattern);
  const pants = useCloth(look.trousers, look.outfit === "anzug" ? "glatt" : "dreck");
  const vest = useCloth("#F07A1A", "dreck");
  const skin = look.skin ?? SKIN;
  const breathe = Math.sin(time * 2.4) * 0.006;
  const B = 0.235 + belly * 0.1;
  const body: [number, number][] = [[0.17, 0.66], [0.205 + belly * 0.05, 0.72], [B, 0.85], [0.222 + belly * 0.055, 1.0], [0.205, 1.12], [0.13, 1.21], [0.07, 1.235]];
  const outer = (d: number): [number, number][] => body.map(([r, y]) => [r + d, y]);
  const suit = look.outfit === "anzug";
  const sporty = look.outfit === "trainingsanzug";
  const bare = look.outfit === "nackt";
  const depth = 0.82 + belly * 0.16;
  const front = (r: number) => r * depth;
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <group scale={[1, look.tall ?? 1, 1]}>
        {[-1, 1].map((s) => {
          const hip: Vec3 = [s * 0.1, 0.7, 0];
          const knee: Vec3 = sitting ? [s * 0.13, 0.66, 0.34] : [s * 0.115, 0.4, 0.02];
          const swing = walk === undefined ? 0 : Math.sin(walk + (s > 0 ? Math.PI : 0));
          const lift = walk === undefined ? 0 : Math.max(0, Math.cos(walk + (s > 0 ? Math.PI : 0)));
          const ankle: Vec3 = sitting ? [s * 0.13, 0.3, 0.38] : [s * 0.125, 0.12 + lift * 0.1, swing * 0.24];
          if (walk !== undefined) knee[2] += swing * 0.1 + lift * 0.12;
          const y = ankle[1] - 0.12;
          return (
            <group key={s}>
              <Sleeve from={hip} to={knee} r1={0.118} r2={0.096} map={pants} />
              <Ball position={knee} radius={0.096} color={look.trousers} roughness={1} />
              {bare ? <Sleeve from={knee} to={ankle} r1={0.078} r2={0.06} color={skin} /> : <Sleeve from={knee} to={ankle} r1={0.096} r2={0.088} map={pants} />}
              <Ball position={[ankle[0], y + 0.075, ankle[2] + 0.055]} radius={0.088} scale={[0.95, 0.78, 1.65]} color={bare ? skin : suit ? "#15161A" : sporty ? "#FFFFFF" : "#8A5A33"} roughness={suit ? 0.15 : 0.9} />
              {bare ? null : <Box size={[0.165, 0.035, 0.3]} position={[ankle[0], y + 0.018, ankle[2] + 0.06]} color={suit ? "#15161A" : sporty ? "#16306E" : "#2E2620"} radius={0.016} />}
              {sporty ? <Ball position={[ankle[0], y + 0.085, ankle[2] + 0.12]} radius={0.096} scale={[1.02, 0.72, 0.75]} color="#16306E" /> : null}
              {sporty ? [-0.02, 0.02].map((z) => <group key={z}><Limb from={[hip[0] + s * 0.113, hip[1] - 0.02, z]} to={[knee[0] + s * 0.096, knee[1], knee[2] + z]} radius={0.01} color="#FFFFFF" /><Limb from={[knee[0] + s * 0.096, knee[1], knee[2] + z]} to={[ankle[0] + s * 0.088, ankle[1] + 0.06, ankle[2] + z]} radius={0.01} color="#FFFFFF" /></group>) : null}
              {suit || sporty || bare ? null : [0, 1, 2].map((i) => <Limb key={i} from={[ankle[0] - 0.035, y + 0.125 - i * 0.012, ankle[2] + 0.085 + i * 0.03]} to={[ankle[0] + 0.035, y + 0.125 - i * 0.012, ankle[2] + 0.085 + i * 0.03]} radius={0.007} color="#E8C98E" />)}
            </group>
          );
        })}
        <group position={[0, 0.7, 0]} rotation={[lean[0], 0, lean[1]]}>
          <group position={[0, -0.7 + breathe, 0]}>
            <Turned points={body} map={shirt} depth={depth} />
            <Turned points={[[0.001, 0.62], [0.13, 0.63], [0.2, 0.68], [B + 0.006, 0.8]]} map={pants} depth={depth} />
            {look.outfit === "latzhose" ? (
              <>
                <Turned points={outer(0.012).slice(0, 3)} map={pants} depth={depth} />
                <Turned points={outer(0.016).slice(1, 5)} map={pants} depth={depth} arc={1.5} />
                {[-1, 1].map((s) => (
                  <group key={s}>
                    <Tube points={[[s * 0.13, 1.07, front(0.185)], [s * 0.135, 1.17, front(0.13)], [s * 0.13, 1.215, 0], [s * 0.1, 1.1, -front(0.2)], [s * 0.05, 0.9, -front(B + 0.01)]]} radius={0.021} map={pants} />
                    <Ball position={[s * 0.13, 1.065, front(0.215)]} radius={0.021} scale={[1, 1, 0.5]} color="#E0B23C" roughness={0.2} />
                  </group>
                ))}
                <Box size={[0.17, 0.12, 0.02]} position={[0, 0.96, front(0.245 + belly * 0.07)]} rotation={[-0.18, 0, 0]} map={pants} radius={0.01} />
                <Limb from={[0.045, 0.98, front(0.262 + belly * 0.07)]} to={[0.05, 1.07, front(0.25 + belly * 0.05)]} radius={0.009} color="#F2C230" />
              </>
            ) : null}
            {look.outfit === "weste" ? (
              <>
                <Turned points={outer(0.014).slice(1, 6)} map={vest} depth={depth} />
                {[0.84, 0.98].map((y) => <Turned key={y} points={[[(y < 0.9 ? B : 0.226 + belly * 0.06) + 0.02, y], [(y < 0.9 ? B : 0.222 + belly * 0.055) + 0.02, y + 0.045]]} color="#E6EDB4" depth={depth} />)}
                <Limb from={[0, 0.74, front(B + 0.005)]} to={[0, 1.13, front(0.215)]} radius={0.007} color="#55585E" />
              </>
            ) : null}
            {look.outfit === "traeger" ? (
              <>
                {[-1, 1].map((s) => <Tube key={s} points={[[s * 0.13, 0.74, front(0.19 + belly * 0.05)], [s * 0.14, 0.87, front(B - 0.025)], [s * 0.13, 1.02, front(0.195 + belly * 0.05)], [s * 0.13, 1.17, front(0.125)], [s * 0.11, 1.215, -0.02]]} radius={0.019} color="#B3261E" />)}
                <mesh position={[0, 1.15, 0.055]} rotation={[1.15, 0, 0]}><torusGeometry args={[0.13, 0.011, 10, 40]} /><meshStandardMaterial color="#F2C230" metalness={0.5} roughness={0.25} /></mesh>
              </>
            ) : null}
            {look.outfit === "hoodie" ? (
              <>
                <mesh position={[0, 1.19, -0.02]} rotation={[1.35, 0, 0]} castShadow><torusGeometry args={[0.125, 0.052, 14, 36]} /><meshStandardMaterial map={shirt} roughness={1} /></mesh>
                {[-1, 1].map((s) => <Limb key={s} from={[s * 0.05, 1.13, front(0.215)]} to={[s * 0.055, 0.98, front(0.27)]} radius={0.007} color="#FFFFFF" />)}
                <Box size={[0.24, 0.1, 0.03]} position={[0, 0.84, front(0.235)]} map={shirt} radius={0.014} />
              </>
            ) : null}
            {sporty ? (
              <>
                <Turned points={outer(0.008).slice(1, 6)} color="#F7F4EC" depth={depth} arc={0.75} />
                {[-1, 1].map((s) => <Tube key={s} points={[[s * 0.085, 0.72, front(0.2 + belly * 0.05)], [s * 0.1, 0.85, front(B - 0.012)], [s * 0.09, 1.0, front(0.212 + belly * 0.055)], [s * 0.085, 1.12, front(0.198)], [s * 0.075, 1.2, 0.09]]} radius={0.013} color="#FFFFFF" />)}
                <mesh position={[0, 1.2, -0.015]} rotation={[1.4, 0, 0]} castShadow><torusGeometry args={[0.115, 0.032, 12, 32]} /><meshStandardMaterial map={shirt} roughness={1} /></mesh>
                <mesh position={[0, 1.1, 0.1]} rotation={[0.75, 0, 0]} castShadow><torusGeometry args={[0.115, 0.014, 10, 40]} /><meshStandardMaterial color="#F2C230" metalness={0.5} roughness={0.2} /></mesh>
                <Ball position={[0, 1.01, front(0.24 + belly * 0.05)]} radius={0.032} scale={[1, 1, 0.4]} color="#F2C230" roughness={0.15} />
              </>
            ) : null}
            {look.outfit === "strick" ? <Turned points={[[0.085, 1.175], [0.098, 1.2], [0.09, 1.24]]} color="#FFFFFF" depth={1} /> : null}
            {suit ? (
              <>
                <Turned points={outer(0.012).slice(1, 6)} map={pants} depth={depth} />
                <Turned points={[[0.222 + belly * 0.06 + 0.02, 0.96], [0.225, 1.1], [0.145, 1.215]]} color="#FFFFFF" depth={depth} arc={0.75} />
                <Limb from={[0, 1.17, front(0.2)]} to={[0, 0.98, front(0.25 + belly * 0.06)]} radius={0.027} color="#C0202F" />
                {Array.from({length: 17}, (_, i) => { const a = (i / 16 - 0.5) * Math.PI; return <Ball key={i} position={[Math.sin(a) * 0.17, 1.14 - Math.cos(a) * 0.22, front(0.235 + belly * 0.04) - Math.abs(Math.sin(a)) * 0.09]} radius={0.021} color="#E6B52E" roughness={0.2} />; })}
                <Ball position={[0, 0.9, front(0.27 + belly * 0.08)]} radius={0.05} scale={[1, 1, 0.4]} color="#F2C230" roughness={0.15} />
              </>
            ) : null}
            <Limb from={[0, 1.2, 0]} to={[0, 1.29, 0.01]} radius={0.085} color={skin} />
            {([[-1, left, leftGrip, leftItem], [1, right, rightGrip, rightItem]] as const).map(([s, target, grip, item]) => {
              const shoulder: Vec3 = [s * 0.2, 1.12, 0];
              const {elbow, wrist} = reach(shoulder, target, s);
              const sleeve = look.sleeves ?? "kurz";
              const cloth = suit ? pants : shirt;
              const clothColor = suit ? look.trousers : look.shirt;
              const half: Vec3 = [shoulder[0] * 0.3 + elbow[0] * 0.7, shoulder[1] * 0.3 + elbow[1] * 0.7, shoulder[2] * 0.3 + elbow[2] * 0.7];
              return (
                <group key={s}>
                  <Ball position={shoulder} radius={0.088} color={sleeve === "ohne" ? skin : clothColor} roughness={1} />
                  <Sleeve from={shoulder} to={elbow} r1={0.068} r2={0.058} color={skin} />
                  <Ball position={elbow} radius={0.058} color={sleeve === "lang" ? clothColor : skin} />
                  <Sleeve from={elbow} to={wrist} r1={0.057} r2={0.042} color={skin} />
                  {sleeve === "kurz" ? <Sleeve from={shoulder} to={half} r1={0.088} r2={0.083} map={cloth} /> : null}
                  {sleeve === "lang" ? <><Sleeve from={shoulder} to={elbow} r1={0.086} r2={0.07} map={cloth} /><Ball position={elbow} radius={0.07} color={clothColor} roughness={1} /><Sleeve from={elbow} to={wrist} r1={0.07} r2={0.056} map={cloth} /></> : null}
                  {sporty ? [-0.022, 0.022].map((z) => <group key={z}><Limb from={[shoulder[0] + s * 0.083, shoulder[1] + 0.02, z]} to={[elbow[0] + s * 0.066, elbow[1], elbow[2] + z]} radius={0.01} color="#FFFFFF" /><Limb from={[elbow[0] + s * 0.066, elbow[1], elbow[2] + z]} to={[wrist[0] + s * 0.056, wrist[1], wrist[2] + z]} radius={0.01} color="#FFFFFF" /></group>) : null}
                  {item ? <group position={wrist}>{item}</group> : null}
                  <Hand at={wrist} from={elbow} side={s} grip={grip} skin={skin} />
                </group>
              );
            })}
            <group position={[0, 1.5, 0.03]} rotation={head}><Head look={look} face={face} talk={talk} eyes={eyes} time={time} wink={wink} />{headItem}</group>
            {children}
          </group>
        </group>
      </group>
    </group>
  );
};

export const cast = {
  oleg: {hair: "#5A3420", hairdo: "pelzmuetze", beard: "walross", nose: 1.2, belly: 0.6, shirt: "#2456B8", sleeves: "lang", trousers: "#2456B8", outfit: "trainingsanzug", goldTooth: true},
  boleg: {hair: "#CFCBC3", hairdo: "scheitel", glasses: true, belly: 0, tall: 1.05, shirt: "#4C7A48", shirtPattern: "strick", sleeves: "lang", trousers: "#6E5A48", outfit: "strick", nose: 1.05},
  chef: {hair: "#8D857C", hairdo: "kranz", beard: "stoppeln", nose: 1.3, belly: 1.25, shirt: "#C2493B", shirtPattern: "karo", sleeves: "kurz", trousers: "#3B4250", outfit: "traeger", smokes: "zigarre"},
  kalle: {hair: "#3B2619", hairdo: "kappe", cap: "#D9471F", beard: "voll", nose: 1.15, belly: 0.9, shirt: "#5C6470", sleeves: "kurz", trousers: "#4A4A42", outfit: "weste", smokes: "kippe"},
  justin: {hair: "#E5B94E", hairdo: "wuschel", nose: 0.8, belly: -0.35, shirt: "#7A55B0", sleeves: "lang", trousers: "#2F3A4C", outfit: "hoodie"},
  polizist: {hair: "#3A2A20", hairdo: "scheitel", beard: "stoppeln", nose: 1.1, belly: 0.5, shirt: "#2C4A7C", sleeves: "lang", trousers: "#1E2A44", outfit: "strick"},
  mayor: {hair: "#4A3A30", hairdo: "scheitel", nose: 1, belly: 0.7, shirt: "#23262E", sleeves: "lang", trousers: "#23262E", outfit: "anzug"},
} satisfies Record<string, Look>;

/** Bierflasche, in der Hand am Hals nach oben; `tilt` kippt sie zum Mund. */
export const Beer = ({tilt = 0, position = [0, 0, 0]}: {tilt?: number; position?: Vec3}) => (
  <group position={position} rotation={[-tilt * 1.95, 0, 0]}>
    <mesh position={[0, 0.02, 0.05]} castShadow><cylinderGeometry args={[0.05, 0.05, 0.24, 24]} /><meshStandardMaterial color="#3E7A35" roughness={0.12} /></mesh>
    <mesh position={[0, 0.175, 0.05]} castShadow><cylinderGeometry args={[0.02, 0.05, 0.08, 24]} /><meshStandardMaterial color="#3E7A35" roughness={0.12} /></mesh>
    <mesh position={[0, 0.25, 0.05]} castShadow><cylinderGeometry args={[0.019, 0.02, 0.09, 20]} /><meshStandardMaterial color="#E6B52E" roughness={0.25} /></mesh>
    <mesh position={[0, 0.02, 0.05]}><cylinderGeometry args={[0.0515, 0.0515, 0.1, 24]} /><meshStandardMaterial color="#FFF3D0" /></mesh>
    <mesh position={[0, 0.02, 0.05]}><cylinderGeometry args={[0.0525, 0.0525, 0.035, 24]} /><meshStandardMaterial color="#C0202F" /></mesh>
  </group>
);

/** Schirmmütze, passt auch noch oben auf die Fellmütze. */
export const PeakedCap = ({position = [0, 0.4, -0.02], color = "#1B2440", badge = "#F2C230"}: {position?: Vec3; color?: string; badge?: string}) => (
  <group position={position} rotation={[0.06, 0, -0.1]}>
    <mesh position={[0, 0.05, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.09, 32]} /><meshStandardMaterial color={color} roughness={0.7} /></mesh>
    <mesh position={[0, 0.12, -0.01]} rotation={[0.12, 0, 0]} castShadow><cylinderGeometry args={[0.28, 0.22, 0.09, 32]} /><meshStandardMaterial color="#FFFFFF" roughness={0.8} /></mesh>
    <Ball position={[0, 0.015, 0.17]} radius={0.17} scale={[1, 0.1, 0.8]} color="#0F1422" roughness={0.15} />
    <Ball position={[0, 0.08, 0.205]} radius={0.045} scale={[1.2, 1, 0.3]} color={badge} roughness={0.2} />
  </group>
);

/** Rüschenschürze mit Latz, gehört in den Oberkörper einer dicken Figur. */
export const Apron = ({belly = 1.25, color = "#F7A8C4"}: {belly?: number; color?: string}) => {
  const d = 0.82 + belly * 0.16;
  const front = (0.25 + belly * 0.1) * d;
  return (
    <group>
      <Turned points={[[0.26 + belly * 0.08, 0.62], [0.27 + belly * 0.1, 0.84], [0.255 + belly * 0.06, 1.0]]} color={color} depth={d} arc={1.9} />
      <Turned points={[[0.25 + belly * 0.058, 1.0], [0.225 + belly * 0.01, 1.14]]} color={color} depth={d} arc={1.1} />
      {Array.from({length: 11}, (_, i) => { const a = (i / 10 - 0.5) * 1.9; return <Ball key={i} position={[Math.sin(a) * (0.26 + belly * 0.08), 0.62, Math.cos(a) * (0.26 + belly * 0.08) * d]} radius={0.04} color="#FFFFFF" />; })}
      <Ball position={[0, 0.98, front - 0.02]} radius={0.03} color="#FFFFFF" />
    </group>
  );
};
