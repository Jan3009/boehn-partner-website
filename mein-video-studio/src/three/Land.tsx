import {useMemo, type ReactNode} from "react";
import * as THREE from "three";
import {Label} from "./Deposit";
import {Ball, Box, Limb, type Vec3} from "./parts";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

type Ground = "gras" | "asphalt" | "erde" | "platten" | "beton" | "fels";
const BASE: Record<Ground, string> = {gras: "#6FA447", asphalt: "#5D6167", erde: "#9A7448", platten: "#B9B4AA", beton: "#B4B2AC", fels: "#8F7C69"};

/** Flächen mit Struktur statt reiner Farbe. */
const useGround = (kind: Ground, repeat: [number, number]) =>
  useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = BASE[kind];
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = i % 2 ? "rgba(0,0,0,0.045)" : "rgba(255,255,230,0.05)";
      ctx.beginPath();
      ctx.ellipse(random(i, 3.1) * 512, random(i, 9.7) * 512, 30 + random(i, 5) * 70, 20 + random(i, 6) * 40, i, 0, 7);
      ctx.fill();
    }
    for (let i = 0; i < 14000; i++) {
      const x = random(i, 12.9) * 512;
      const y = random(i, 78.2) * 512;
      if (kind === "gras") {
        ctx.strokeStyle = ["rgba(50,92,28,0.5)", "rgba(160,200,90,0.4)", "rgba(96,142,52,0.5)"][i % 3];
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (random(i, 4.4) - 0.5) * 7, y - 5 - random(i, 2.2) * 8);
        ctx.stroke();
      } else {
        ctx.fillStyle = i % 2 ? "rgba(0,0,0,0.13)" : "rgba(255,255,255,0.12)";
        ctx.fillRect(x, y, 1 + random(i, 3.3) * 2.5, 1 + random(i, 6.1) * 2);
      }
    }
    if (kind === "platten") {
      ctx.strokeStyle = "rgba(60,54,46,0.75)";
      ctx.lineWidth = 7;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) ctx.strokeRect(c * 171 + (r % 2) * 85, r * 128, 171, 128);
    }
    if (kind === "beton" || kind === "fels") {
      ctx.strokeStyle = "rgba(50,40,32,0.35)";
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        let [x, y] = [random(i, 4.1) * 512, random(i, 8.9) * 512];
        ctx.moveTo(x, y);
        for (let n = 0; n < 7; n++) ctx.lineTo((x += (random(i * 9 + n, 3.9) - 0.5) * 70), (y += random(i * 9 + n, 6.7) * 40));
        ctx.stroke();
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
    texture.anisotropy = 16;
    return texture;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, repeat[0], repeat[1]]);

export const Slab = ({kind, size, position, rotation = [0, 0, 0], repeat}: {kind: Ground; size: Vec3; position: Vec3; rotation?: Vec3; repeat?: [number, number]}) => {
  const map = useGround(kind, repeat ?? [size[0] / 2.5, Math.max(size[1], size[2]) / 2.5]);
  return <mesh position={position} rotation={rotation} castShadow receiveShadow><boxGeometry args={size} /><meshStandardMaterial map={map} roughness={1} /></mesh>;
};

/** Kantiger Fels aus einem verbeulten Vielflächner. */
export const Rock = ({position, size, seed = 1, color = "#8F7C69"}: {position: Vec3; size: Vec3; seed?: number; color?: string}) => {
  const geometry = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 2);
    const p = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = Math.sin(v.x * 4.1 + seed) * Math.cos(v.y * 3.7 + seed * 2) * Math.sin(v.z * 4.6 + seed * 3);
      v.multiplyScalar(1 + n * 0.24);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, [seed]);
  return <mesh geometry={geometry} position={position} scale={size} castShadow receiveShadow><meshStandardMaterial color={color} roughness={1} flatShading /></mesh>;
};

export const Tree = ({position, size = 1, seed = 0, kind = "laub"}: {position: Vec3; size?: number; seed?: number; kind?: "laub" | "tanne"}) => (
  <group position={position} scale={size} rotation={[0, seed, 0]}>
    <mesh position={[0, 0.7, 0]} castShadow><cylinderGeometry args={[0.09, 0.16, 1.5, 10]} /><meshStandardMaterial color="#6B4A2E" roughness={1} /></mesh>
    {kind === "tanne"
      ? [0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 1.1 + i * 0.52, 0]} rotation={[0, i, 0]} castShadow receiveShadow><coneGeometry args={[0.95 - i * 0.2, 0.95, 9]} /><meshStandardMaterial color={["#2F5E3A", "#356A40", "#3C7547", "#447F4E"][i]} roughness={1} flatShading /></mesh>)
      : Array.from({length: 11}, (_, i) => {
        const a = i * 2.4;
        const r = i === 0 ? 0 : 0.55;
        return <mesh key={i} position={[Math.cos(a) * r, 1.75 + random(i + seed, 3.3) * 0.95, Math.sin(a) * r]} rotation={[i, i * 2, 0]} castShadow receiveShadow><icosahedronGeometry args={[0.42 + random(i + seed, 7.1) * 0.2, 2]} /><meshStandardMaterial color={["#5E9440", "#6DA549", "#4E8336", "#7DB355"][i % 4]} roughness={1} flatShading /></mesh>;
      })}
  </group>
);

export const Tufts = ({count, area, center}: {count: number; area: [number, number]; center: Vec3}) => (
  <group position={center}>
    {Array.from({length: count}, (_, i) => (
      <group key={i} position={[(random(i, 12.9) - 0.5) * area[0], 0, (random(i, 78.2) - 0.5) * area[1]]} rotation={[0, i, 0]}>
        {[-1, 0, 1].map((n) => <mesh key={n} position={[n * 0.025, 0.06, 0]} rotation={[0, 0, -n * 0.35]}><coneGeometry args={[0.012, 0.15 + random(i, 4) * 0.07, 4]} /><meshStandardMaterial color={i % 2 ? "#5E9440" : "#86B85A"} /></mesh>)}
        {i % 9 === 0 ? <Ball position={[0, 0.17, 0]} radius={0.028} color={["#FFFFFF", "#FFD21F", "#E86A92"][i % 3]} /> : null}
      </group>
    ))}
  </group>
);

/** Weiche Haufenwolken weit hinten und Hügelketten am Horizont. */
export const Horizon = ({time = 0, y = 0}: {time?: number; y?: number}) => (
  <group position={[0, y, 0]}>
    {[[-7, 9, -26, 1.5], [5, 11, -28, 1.9], [1, 7.2, -24, 1.0]].map(([x, cy, z, s], i) => (
      <group key={i} position={[x + time * 0.05, cy, z]} scale={s}>
        {[[-1.3, 0, 0.7], [-0.5, 0.35, 0.95], [0.5, 0.25, 1.05], [1.4, 0, 0.75], [0, -0.1, 0.8]].map(([px, py, r], n) => <mesh key={n} position={[px, py, 0]} scale={[1.2, 0.8, 0.7]}><sphereGeometry args={[r, 24, 18]} /><meshStandardMaterial color="#FFFFFF" emissive="#DCE9F5" emissiveIntensity={0.9} fog={false} roughness={1} /></mesh>)}
      </group>
    ))}
    {[[-9, -19, 7, "#8FB38C"], [6, -21, 9, "#9DBFA0"], [0, -17, 6, "#7FA873"], [11, -18, 6, "#86AD7C"]].map(([x, z, r, c], i) => <mesh key={i} position={[x as number, -(r as number) * 0.28, z as number]} scale={[1.5, 0.6, 0.6]}><sphereGeometry args={[r as number, 32, 20]} /><meshStandardMaterial color={c as string} roughness={1} /></mesh>)}
  </group>
);

export const Limousine = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[3.1, 0.42, 1.15]} position={[0, 0.5, 0]} color="#14161B" radius={0.14} />
    <Box size={[1.75, 0.42, 1.0]} position={[-0.15, 0.86, 0]} color="#14161B" radius={0.16} />
    {[-0.55, 0.25].map((x) => <Box key={x} size={[0.68, 0.27, 1.03]} position={[x, 0.87, 0]} color="#9CC4DA" radius={0.05} />)}
    <Box size={[3.14, 0.035, 1.17]} position={[0, 0.46, 0]} color="#D5D9DE" radius={0.01} />
    {[-0.98, 0.98].map((x) => [-0.52, 0.52].map((z) => <group key={`${x}${z}`} position={[x, 0.28, z]} rotation={[Math.PI / 2, 0, 0]}><mesh castShadow><cylinderGeometry args={[0.27, 0.27, 0.18, 28]} /><meshStandardMaterial color="#1B1C1F" roughness={0.9} /></mesh><mesh><cylinderGeometry args={[0.16, 0.16, 0.19, 20]} /><meshStandardMaterial color="#C9CED4" roughness={0.3} metalness={0.4} /></mesh></group>))}
    {[-0.38, 0.38].map((z) => <Ball key={z} position={[1.53, 0.55, z]} radius={0.09} scale={[0.5, 1, 1]} color="#FFF6CF" roughness={0.1} />)}
    {[-0.5, 0.5].map((z) => <group key={z} position={[1.3, 0.72, z]}><Limb from={[0, 0, 0]} to={[0, 0.4, 0]} radius={0.01} color="#D5D9DE" /><Box size={[0.26, 0.055, 0.01]} position={[-0.13, 0.37, 0]} color="#1B1B1B" radius={0.002} /><Box size={[0.26, 0.055, 0.01]} position={[-0.13, 0.315, 0]} color="#D1203A" radius={0.002} /><Box size={[0.26, 0.055, 0.01]} position={[-0.13, 0.26, 0]} color="#F2C230" radius={0.002} /></group>)}
  </group>
);

/** Brückenhälfte; `edge` ist die Seite mit der Abbruchkante. */
export const Deck = ({position, length, edge}: {position: Vec3; length: number; edge: -1 | 1}) => (
  <group position={position}>
    <Slab kind="asphalt" size={[length, 0.12, 2.6]} position={[0, -0.06, 0]} />
    <Slab kind="beton" size={[length + 0.05, 0.42, 2.9]} position={[0, -0.33, 0]} />
    {Array.from({length: Math.floor(length / 0.9)}, (_, i) => <Box key={i} size={[0.45, 0.01, 0.08]} position={[-length / 2 + 0.5 + i * 0.9, 0.006, 0]} color="#EDEBE2" radius={0.002} />)}
    {[-1.32, 1.32].map((z) => (
      <group key={z}>
        {Array.from({length: Math.floor(length / 0.55) + 1}, (_, i) => <Limb key={i} from={[-length / 2 + 0.08 + i * 0.55, 0, z]} to={[-length / 2 + 0.08 + i * 0.55, 0.62, z]} radius={0.024} color="#B5502F" />)}
        {[0.34, 0.62].map((y) => <Limb key={y} from={[-length / 2, y, z]} to={[length / 2 - 0.06, y, z]} radius={0.028} color="#C9603A" />)}
      </group>
    ))}
    {Array.from({length: 12}, (_, i) => <Tangle key={i} from={[edge * length / 2, -0.15 - random(i, 3) * 0.3, -1.3 + i * 0.235]} edge={edge} seed={i} />)}
  </group>
);

const Tangle = ({from, edge, seed}: {from: Vec3; edge: number; seed: number}) => (
  <Limb from={from} to={[from[0] + edge * (0.12 + random(seed, 5) * 0.28), from[1] + (random(seed, 8) - 0.6) * 0.25, from[2] + (random(seed, 2) - 0.5) * 0.1]} radius={0.013} color="#8A4A2E" />
);

export const Cow = ({position, rotation = 0, time = 0}: {position: Vec3; rotation?: number; time?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Ball position={[0, 0.72, 0]} radius={0.38} scale={[1.5, 0.95, 0.9]} color="#F7F3EA" />
    {[[0.25, 0.9, 0.24, 0.17], [-0.3, 0.72, 0.3, 0.19], [-0.05, 0.98, 0.1, 0.16]].map(([x, y, z, r], i) => <Ball key={i} position={[x, y, z]} radius={r} scale={[1.2, 0.9, 0.5]} color="#2B2320" />)}
    {[-0.35, 0.35].map((x) => [-0.17, 0.17].map((z) => <group key={`${x}${z}`}><Limb from={[x, 0.55, z]} to={[x, 0.1, z]} radius={0.065} color="#F7F3EA" /><Limb from={[x, 0.08, z]} to={[x, 0.05, z]} radius={0.07} color="#3A2E28" /></group>))}
    <group position={[0.66, 1.0, 0]} rotation={[0, 0.5, Math.sin(time * 2) * 0.05]}>
      <Ball position={[0, 0, 0]} radius={0.2} scale={[1.15, 1, 0.9]} color="#F7F3EA" /><Ball position={[0.19, -0.07, 0]} radius={0.13} scale={[0.9, 0.85, 1.1]} color="#EBA9A0" />
      {[-1, 1].map((s) => <group key={s}><Ball position={[0.1, 0.08, s * 0.13]} radius={0.045} color="#FFFFFF" /><Ball position={[0.13, 0.08, s * 0.15]} radius={0.025} color="#1A1210" /><Ball position={[-0.05, 0.1, s * 0.22]} radius={0.08} scale={[0.5, 0.6, 1.2]} color="#2B2320" /><Limb from={[-0.02, 0.17, s * 0.1]} to={[0, 0.3, s * 0.15]} radius={0.025} color="#EAD9B0" /></group>)}
    </group>
  </group>
);

export const Digger = ({position, rotation = 0}: {position: Vec3; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    {[-0.55, 0.55].map((z) => <group key={z}><Box size={[2.2, 0.5, 0.38]} position={[0, 0.27, z]} color="#2F3236" radius={0.24} />{[-0.7, -0.23, 0.23, 0.7].map((x) => <Ball key={x} position={[x, 0.26, z + Math.sign(z) * 0.19]} radius={0.15} scale={[1, 1, 0.3]} color="#6A6E73" />)}</group>)}
    <Box size={[1.9, 0.55, 1.25]} position={[-0.1, 0.85, 0]} color="#EDAA1B" radius={0.1} />
    <Box size={[0.9, 1.0, 0.75]} position={[0.2, 1.55, -0.2]} color="#EDAA1B" radius={0.07} />
    <Box size={[0.72, 0.68, 0.78]} position={[0.24, 1.62, -0.2]} color="#8FB9CC" radius={0.04} />
    <Label lines={["PFUSCH", "& SÖHNE"]} size={[0.85, 0.34]} position={[-0.5, 0.88, 0.632]} paper="#EDAA1B" ink="#7A1D12" />
    {[[0.55, 0.7], [-0.95, 1.0], [0.3, 1.02]].map(([x, y], i) => <Ball key={i} position={[x, y, 0.62]} radius={0.09} scale={[1.5, 0.8, 0.12]} color="#9A5224" />)}
    <Limb from={[0.75, 1.0, 0.25]} to={[1.55, 2.5, 0.25]} radius={0.1} color="#EDAA1B" />
    <Limb from={[1.55, 2.5, 0.25]} to={[2.3, 1.5, 0.25]} radius={0.085} color="#EDAA1B" />
    <Limb from={[0.9, 1.1, 0.42]} to={[1.35, 2.05, 0.42]} radius={0.035} color="#C9CED4" />
    <Box size={[0.5, 0.45, 0.7]} position={[2.3, 1.25, 0.25]} rotation={[0, 0, 0.4]} color="#4A4E54" radius={0.08} />
  </group>
);

/** Licht für den neuen Look: warme Sonne von links, kühles Gegenlicht. */
export const Daylight = ({children}: {children?: ReactNode}) => (
  <>
    <fog attach="fog" args={["#CFE4EF", 14, 46]} />
    <hemisphereLight args={["#CFE6FF", "#8A7350", 1.15]} />
    <directionalLight position={[-5, 9, 6.5]} intensity={3.1} color="#FFE7C2" castShadow shadow-mapSize={[4096, 4096]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-camera-far={30} shadow-bias={-0.0004} shadow-normalBias={0.025} shadow-radius={5} />
    <directionalLight position={[6, 4, -6]} intensity={1.1} color="#BFDDFF" />
    {children}
  </>
);
