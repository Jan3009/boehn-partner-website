import {useMemo, type ReactNode} from "react";
import * as THREE from "three";
import {Label} from "./Deposit";
import {Horizon, Slab, Tree} from "./Land";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

const W = 5.4;
const D = 4.6;
/** Beckenboden. */
export const FLOOR = -1.25;

const Tiles = ({size, position, rotation = [0, 0, 0], repeat}: {size: [number, number]; position: Vec3; rotation?: Vec3; repeat: [number, number]}) => {
  const map = useCanvasTexture([128, 128], (ctx) => {
    ctx.fillStyle = "#EAF7FA";
    ctx.fillRect(0, 0, 128, 128);
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { ctx.fillStyle = (x * 3 + y * 5) % 4 ? "#7FCFE3" : "#62BFD8"; ctx.fillRect(x * 32 + 2, y * 32 + 2, 28, 28); }
  }, repeat);
  return <mesh position={position} rotation={rotation} receiveShadow><planeGeometry args={size} /><meshStandardMaterial map={map} roughness={0.35} side={2} /></mesh>;
};

export const PoolWater = ({time, level = -0.14, tint = 0}: {time: number; level?: number; /** Ausbreitung der gelben Wolke, 0 bis 1. */ tint?: number}) => (
  <group position={[0, level, -0.4]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[W, D]} /><meshStandardMaterial color="#27B3D4" transparent opacity={0.86} roughness={0.08} /></mesh>
    {Array.from({length: 22}, (_, i) => <Ball key={i} position={[((i * 1.37) % W) - W / 2 + 0.1 + Math.sin(time * 1.3 + i) * 0.08, 0.004, ((i * 0.83) % D) - D / 2]} radius={0.17} scale={[1.7, 0.02, 0.22]} color="#C9F1F8" />)}
    {tint > 0 ? [1, 0.72, 0.42].map((k) => <mesh key={k} position={[0.55, 0.012 + (1 - k) * 0.01, 0.1]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[tint * 1.9 * k, 40]} /><meshStandardMaterial color="#F2D41F" transparent opacity={0.45} /></mesh>) : null}
  </group>
);

/** Strudel über dem Abfluss; `drain` senkt ihn bis auf den Boden. */
export const Whirl = ({time, drain = 0}: {time: number; drain?: number}) => {
  const funnel = useMemo(() => new THREE.LatheGeometry(new THREE.SplineCurve([[0.12, -1.1], [0.3, -0.75], [0.8, -0.35], [1.7, -0.08], [3.6, 0]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(30), 48), []);
  const arms = useMemo(() => [0, 1, 2, 3, 4].map((n) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length: 26}, (_, i) => {
    const p = i / 25;
    const r = 0.2 + p * 2.2;
    const a = -p * 5.5 + (n / 5) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * r, -1.0 * Math.exp(-r * 1.25) + 0.035, Math.sin(a) * r);
  })), 60, 0.035, 8)), []);
  const s = 1 - drain * 0.55;
  return (
    <group position={[0, -0.14 + drain * (FLOOR + 0.2), -0.4]} scale={[s, 1 - drain * 0.8, s]}>
      <mesh geometry={funnel}><meshStandardMaterial color="#1E9DC2" roughness={0.1} side={2} /></mesh>
      <group rotation={[0, time * 7, 0]}>{arms.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial color="#E4F8FC" roughness={0.4} /></mesh>)}</group>
    </group>
  );
};

/** Hochstuhl des Bademeisters, Sitzfläche auf Höhe 1.5. */
export const GuardChair = ({position, rotation = 0}: {position: Vec3; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    {[-1, 1].map((x) => [-1, 1].map((z) => <Limb key={`${x}${z}`} from={[x * 0.42, 0, z * 0.4]} to={[x * 0.3, 1.45, z * 0.26]} radius={0.035} color="#FFFFFF" />))}
    {[0.4, 0.8, 1.15].map((y) => <Limb key={y} from={[-0.38, y, 0.34]} to={[0.38, y, 0.34]} radius={0.028} color="#FFFFFF" />)}
    <Box size={[0.8, 0.1, 0.66]} position={[0, 1.47, 0]} color="#D1203A" />
    <Box size={[0.8, 0.85, 0.08]} position={[0, 1.95, -0.34]} color="#D1203A" />
    <group position={[0, 0.78, 0.4]}><mesh><torusGeometry args={[0.2, 0.06, 14, 32]} /><meshStandardMaterial color="#FFFFFF" /></mesh>{[0, 1, 2, 3].map((i) => <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}><torusGeometry args={[0.2, 0.063, 14, 12, 0.7]} /><meshStandardMaterial color="#D1203A" /></mesh>)}</group>
  </group>
);

const Tower = ({position}: {position: Vec3}) => (
  <group position={position}>
    {[-0.4, 0.4].map((x) => <Limb key={x} from={[x, 0, 0]} to={[x, 5.2, 0]} radius={0.07} color="#C9CED4" />)}
    {Array.from({length: 12}, (_, i) => <Limb key={i} from={[-0.4, 0.3 + i * 0.4, 0]} to={[0.4, 0.3 + i * 0.4, 0]} radius={0.03} color="#8A9099" />)}
    {[2.6, 5.2].map((y) => <Box key={y} size={[1.1, 0.12, 1.9]} position={[0, y, 0.8]} color="#F4F6F8" />)}
    <Label lines={["10 m"]} size={[0.7, 0.35]} position={[0, 4.85, 0.1]} paper="#1F5FB8" ink="#FFFFFF" />
  </group>
);

/** Freibad mit Becken, Sprungturm, Kiosk und Liegewiese. */
export const Lido = ({children, tower = true}: {children?: ReactNode; tower?: boolean}) => (
  <>
    <Horizon />
    <Slab kind="gras" size={[60, 0.3, 24]} position={[0, -0.17, -17]} />
    <Slab kind="platten" size={[30, 1.6, 2.6]} position={[0, -0.8, -4]} repeat={[18, 1.5]} />
    <Slab kind="platten" size={[30, 1.6, 6]} position={[0, -0.8, 4.9]} repeat={[18, 3.5]} />
    {[-1, 1].map((s) => <Slab key={s} kind="platten" size={[12, 1.6, D]} position={[s * (W / 2 + 6), -0.8, -0.4]} repeat={[7, 2.7]} />)}
    <Tiles size={[W, D]} position={[0, FLOOR, -0.4]} rotation={[-Math.PI / 2, 0, 0]} repeat={[9, 8]} />
    <Tiles size={[W, 1.25]} position={[0, FLOOR / 2, -0.4 - D / 2 + 0.01]} repeat={[9, 2]} />
    {[-1, 1].map((s) => <Tiles key={s} size={[D, 1.25]} position={[s * (W / 2 - 0.01), FLOOR / 2, -0.4]} rotation={[0, -s * Math.PI / 2, 0]} repeat={[8, 2]} />)}
    <Box size={[W + 0.3, 0.08, 0.16]} position={[0, 0.02, -2.75]} color="#FFFFFF" />
    <Box size={[W + 0.3, 0.08, 0.16]} position={[0, 0.02, 1.95]} color="#FFFFFF" />
    {[-1, 1].map((s) => <Box key={s} size={[0.16, 0.08, D + 0.2]} position={[s * (W / 2 + 0.06), 0.02, -0.4]} color="#FFFFFF" />)}
    {tower ? <Tower position={[-1.5, 0, -4.2]} /> : null}
    <group position={[2.2, 0, -5.6]}><Box size={[2.2, 1.7, 1.3]} position={[0, 0.85, 0]} color="#F7E3B0" /><Box size={[2.5, 0.14, 1.7]} position={[0, 1.78, 0.1]} color="#D1203A" /><Box size={[1.4, 0.7, 0.06]} position={[0, 1.05, 0.66]} color="#3A2A1C" /><Label lines={["POMMES"]} size={[1.5, 0.34]} position={[0, 2.06, 0.5]} paper="#F2C230" ink="#B01E22" /></group>
    <Tree position={[-4.3, 0, -7]} size={1.6} seed={3} /><Tree position={[0.2, 0, -8.5]} size={1.7} seed={7} /><Tree position={[4.6, 0, -8]} size={1.5} seed={2} kind="tanne" />
    {children}
  </>
);

export const SwimRing = ({position = [0, 0, 0]}: {position?: Vec3}) => (
  <group position={position} rotation={[Math.PI / 2, 0, 0]}>
    <mesh castShadow><torusGeometry args={[0.34, 0.12, 18, 40]} /><meshStandardMaterial color="#FFD21F" roughness={0.25} /></mesh>
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.42, -0.05]}><Ball position={[0, 0.1, 0]} radius={0.11} color="#FFD21F" roughness={0.25} /><Ball position={[0, 0.08, 0.11]} radius={0.05} scale={[1, 0.5, 1.2]} color="#F2711C" />{[-1, 1].map((s) => <Ball key={s} position={[s * 0.05, 0.14, 0.08]} radius={0.018} color="#111111" />)}</group>
  </group>
);

/** Hai, Nase zeigt nach +z. */
export const Shark = ({position, rotation = [0, 0, 0], size = 1, open = 0, cool = false, sad = false, children}: {position: Vec3; rotation?: Vec3; size?: number; open?: number; cool?: boolean; sad?: boolean; children?: ReactNode}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Ball position={[0, 0, 0]} radius={0.5} scale={[0.9, 0.85, 2.1]} color="#6F8796" roughness={0.45} />
    <Ball position={[0, -0.12, 0.04]} radius={0.47} scale={[0.86, 0.78, 2.05]} color="#EEF3F5" roughness={0.5} />
    <Ball position={[0, 0.16, 0.86]} radius={0.3} scale={[0.95, 0.62, 1]} color="#6F8796" roughness={0.45} />
    <mesh position={[0, 0.58, -0.1]} rotation={[-0.35, 0, 0]} scale={[0.25, 1, 1]} castShadow><coneGeometry args={[0.32, 0.65, 4]} /><meshStandardMaterial color="#5E7584" /></mesh>
    {[-1, 1].map((s) => <group key={s}><mesh position={[s * 0.58, -0.18, 0.1]} rotation={[0.3, 0, s * 2.0]} scale={[1, 1, 0.25]} castShadow><coneGeometry args={[0.2, 0.6, 4]} /><meshStandardMaterial color="#5E7584" /></mesh></group>)}
    <mesh position={[0, 0.16, -1.15]} rotation={[-0.6, 0, 0]} scale={[0.22, 1, 1]} castShadow><coneGeometry args={[0.3, 0.9, 4]} /><meshStandardMaterial color="#5E7584" /></mesh>
    <Ball position={[0, -0.1, 0.98]} radius={0.2} scale={[1.15, 0.28 + open * 0.75, 0.6]} color="#4B0F10" />
    {Array.from({length: 7}, (_, i) => <mesh key={i} position={[-0.17 + i * 0.057, -0.05 + open * 0.07, 1.08 - Math.abs(i - 3) * 0.02]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.028, 0.08, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
    {[-1, 1].map((s) => cool
      ? <Ball key={s} position={[s * 0.15, 0.3, 1.04]} radius={0.13} scale={[1.1, 0.75, 0.3]} color="#14161B" roughness={0.05} />
      : <group key={s}><Ball position={[s * 0.17, 0.3, 0.98]} radius={0.1} color="#FFFFFF" roughness={0.15} /><Ball position={[s * 0.165, 0.29, 1.06]} radius={0.045} color="#14100E" roughness={0.1} /><Ball position={[s * 0.17, 0.345, 0.985]} radius={0.108} scale={[1, 0.62, 1]} rotation={[0, 0, sad ? -s * 0.35 : 0]} color="#6F8796" /></group>)}
    {cool ? <Limb from={[-0.06, 0.32, 1.1]} to={[0.06, 0.32, 1.1]} radius={0.014} color="#14161B" /> : null}
    {children}
  </group>
);

export const Plug = ({position, chain = 0.8}: {position: Vec3; chain?: number}) => (
  <group position={position}>
    <mesh castShadow><cylinderGeometry args={[0.15, 0.11, 0.12, 28]} /><meshStandardMaterial color="#1B1C1F" roughness={0.6} /></mesh>
    {Array.from({length: Math.round(chain / 0.07)}, (_, i) => <Ball key={i} position={[0, 0.1 + i * 0.07, 0]} radius={0.028} color="#D5D9DE" roughness={0.2} />)}
  </group>
);

export const Splash = ({position, t, size = 1}: {position: Vec3; t: number; size?: number}) =>
  t <= 0 || t > 1.6 ? null : (
    <group position={position} scale={size}>
      {Array.from({length: 90}, (_, i) => {
        const a = i * 2.4;
        const v = 0.5 + (i % 9) * 0.22;
        const y = (4.6 - v * 0.9) * t - 4.9 * t * t;
        return y < -0.2 ? null : <Ball key={i} position={[Math.cos(a) * v * t * 1.5, y, Math.sin(a) * v * t * 1.5]} radius={0.07 + (i % 5) * 0.03} color={i % 3 ? "#9ADAF5" : "#E4F8FC"} roughness={0.1} />;
      })}
    </group>
  );
