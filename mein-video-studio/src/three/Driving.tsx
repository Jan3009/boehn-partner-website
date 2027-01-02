import type {ReactNode} from "react";
import {Label} from "./Deposit";
import {Horizon, Slab, Tree} from "./Land";
import {Ball, Box, Limb, type Vec3} from "./parts";
import {Googly} from "./Party";

const wrap = (z: number, span: number) => ((z % span) + span) % span;

/** Strecke entlang +z: Die Landschaft zieht nach hinten weg. `rails` legt Schienen statt Straße. */
export const Drive = ({time, speed = 9, rails = false, children}: {time: number; speed?: number; rails?: boolean; children?: ReactNode}) => {
  const way = time * speed;
  return (
    <>
      <Horizon />
      <Slab kind="gras" size={[70, 0.3, 60]} position={[0, -0.2, -10]} />
      <Slab kind={rails ? "erde" : "asphalt"} size={[rails ? 3.6 : 7, 0.3, 60]} position={[rails ? 0 : 1.2, -0.16, -10]} repeat={[2.5, 20]} />
      {rails ? <>
        {Array.from({length: 44}, (_, i) => <Box key={i} size={[2.5, 0.08, 0.34]} position={[0, 0.02, 15 - wrap(i * 0.95 + way, 41.8)]} color="#6B4A2E" />)}
        {[-0.8, 0.8].map((x) => <Box key={x} size={[0.1, 0.12, 60]} position={[x, 0.1, -10]} color="#B9BEC4" />)}
      </> : <>
        {Array.from({length: 15}, (_, i) => <Box key={i} size={[0.13, 0.012, 1.4]} position={[1.9, 0, 12 - wrap(i * 2.8 + way, 42)]} color="#F4F1E6" radius={0.004} />)}
        {[-2.0, 4.4].map((x) => <Box key={x} size={[0.11, 0.012, 60]} position={[x, 0, -10]} color="#F4F1E6" radius={0.004} />)}
      </>}
      {Array.from({length: 14}, (_, i) => <Tree key={i} position={[(i % 2 ? 1 : -1) * (4.3 + (i % 3) * 1.5) + (rails ? 0 : 1.2), 0, 8 - wrap(i * 2.4 + way, 33.6)]} size={1.4 + (i % 4) * 0.16} seed={i} kind={i % 3 === 1 ? "tanne" : "laub"} />)}
      {children}
    </>
  );
};

const Wheel = ({position, flat = 0}: {position: Vec3; /** 1 = liegt abgefallen auf der Seite. */ flat?: number}) => (
  <group position={position} rotation={[0, 0, (1 - flat) * (Math.PI / 2)]}>
    <mesh castShadow><cylinderGeometry args={[0.36, 0.36, 0.26, 32]} /><meshStandardMaterial color="#1B1C1F" roughness={0.9} /></mesh>
    <mesh><cylinderGeometry args={[0.2, 0.2, 0.28, 8]} /><meshStandardMaterial color="#C9CED4" /></mesh>
  </group>
);

/** Dach mit Fahrschul-Schild. */
export const CarRoof = ({color = "#F4F6F8", sign = true}: {color?: string; sign?: boolean}) => (
  <group>
    {/* Ohne Schattenwurf, sonst liegen die Gesichter im Dunkeln. */}
    <mesh position={[0, 2.2, -0.45]}><boxGeometry args={[1.86, 0.11, 1.95]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} /></mesh>
    {sign ? <group position={[0, 2.43, -0.2]}><mesh><boxGeometry args={[1.5, 0.34, 0.16]} /><meshStandardMaterial color="#F2C230" /></mesh><Label lines={["FAHRSCHULE"]} size={[1.44, 0.28]} position={[0, 0, 0.086]} paper="#F2C230" ink="#14161B" /></group> : null}
  </group>
);

/** Fahrschulauto, Front zeigt nach +z. Fahrersitz bei x = 0.45, Beifahrer bei x = -0.45. */
export const SchoolCar = ({position = [0, 0, 0], rotation = [0, 0, 0], color = "#F4F6F8", bare = false, school = true, broken = 0, children}: {
  position?: Vec3; rotation?: Vec3; color?: string; /** Ohne Dach. */ bare?: boolean; school?: boolean; /** 1 = alles abgefallen. */ broken?: number; children?: ReactNode;
}) => (
  <group position={position} rotation={rotation}>
    {[-1, 1].map((s) => [1.2, -1.35].map((z) => <Wheel key={`${s}${z}`} position={[s * (0.92 + broken * 0.55), 0.36 - broken * 0.22, z + broken * 0.3]} flat={broken} />))}
    <group position={[0, -0.27 * broken, 0]} rotation={[0, 0, broken * 0.03]}>
      <Box size={[1.8, 0.1, 3.3]} position={[0, 0.36, -0.1]} color="#2A2D33" />
      {[-0.92, 0.92].map((x) => <Box key={x} size={[0.1, 0.66, 2.1]} position={[x, 0.68, -0.45]} color={color} radius={0.045} />)}
      <Box size={[1.94, 0.62, 1.05]} position={[0, 0.66, 1.12]} color={color} radius={0.14} />
      <Box size={[1.94, 0.72, 0.55]} position={[0, 0.7, -1.62]} color={color} radius={0.14} />
      <Box size={[1.74, 0.16, 0.3]} position={[0, 0.99, 0.62]} color="#2A2D33" radius={0.05} />
      <group position={[0.45, 1.13, 0.52]} rotation={[-0.35, 0, 0]}><mesh castShadow><torusGeometry args={[0.2, 0.028, 12, 32]} /><meshStandardMaterial color="#1B1C1F" /></mesh><Limb from={[-0.19, 0, 0]} to={[0.19, 0, 0]} radius={0.02} color="#1B1C1F" /></group>
      <Googly position={[0, 0.78, 1.63]} size={1.5} />
      <Box size={[1.96, 0.13, 0.12]} position={[0, 0.42, 1.66]} color="#8A9099" />
      <Label lines={[school ? "OLEG 1" : "XX 77"]} size={[0.52, 0.15]} position={[0, 0.56, 1.655]} paper="#FFFFFF" ink="#14161B" />
      {[-0.68, 0.68].map((x) => <Ball key={x} position={[x, 0.74, 1.62]} radius={0.15} scale={[1, 1, 0.4]} color="#FFF6CF" roughness={0.1} />)}
      {school ? [-1, 1].map((s) => <Label key={s} lines={["FAHRSCHULE", "OLEG"]} size={[1.3, 0.42]} position={[s * 0.974, 0.7, -0.45]} rotation={[0, (s * Math.PI) / 2, 0]} paper={color} ink="#B01E22" />) : null}
      {[-1, 1].map((s) => <group key={s}>
        <Limb from={[s * 0.88, 0.98, 0.6]} to={bare ? [s * 0.87, 1.2, 0.53] : [s * 0.86, 2.18, 0.3]} radius={0.04} color={color} />
        <Limb from={[s * 0.88, 1.0, -1.5]} to={bare ? [s * 0.87, 1.25, -1.45] : [s * 0.86, 2.18, -1.25]} radius={0.05} color={color} />
      </group>)}
      {bare ? null : <CarRoof color={color} sign={school} />}
      {children}
    </group>
  </group>
);

export const StopSign = ({position = [0, 0, 0], rotation = [0, 0, 0]}: {position?: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Limb from={[0, 0, 0]} to={[0, 1.9, 0]} radius={0.04} color="#9AA3AB" />
    <group position={[0, 1.95, 0.05]}>
      {([[0.5, 0, "#FFFFFF"], [0.45, 0.012, "#C0202F"]] as const).map(([r, z, c]) => <mesh key={c} position={[0, 0, z]} rotation={[Math.PI / 2, Math.PI / 8, 0]} castShadow><cylinderGeometry args={[r, r, 0.04, 8]} /><meshStandardMaterial color={c} /></mesh>)}
      <Label lines={["STOP"]} size={[0.74, 0.3]} position={[0, 0, 0.036]} paper="#C0202F" ink="#FFFFFF" />
    </group>
  </group>
);

export const TrafficLight = ({position, size = 1}: {position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <Limb from={[0, 0, 0]} to={[0, 2, 0]} radius={0.05} color="#4A4E54" />
    <Box size={[0.46, 1.2, 0.3]} position={[0, 2.4, 0]} color="#1B1C1F" radius={0.08} />
    {([[2.76, "#FF2A1F", 1.3], [2.4, "#5A4412", 0], [2.04, "#123F1C", 0]] as const).map(([y, c, glow]) => <mesh key={y} position={[0, y, 0.15]} scale={[1, 1, 0.35]}><sphereGeometry args={[0.15, 28, 20]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={glow} /></mesh>)}
  </group>
);

/** Blick in den Fußraum: Kupplung, Loch statt Bremse, Gas. */
export const Pedals = ({stomp}: {stomp: number}) => (
  <group>
    <Box size={[4, 3, 0.1]} position={[0, 0.8, -0.5]} color="#7B8594" />
    <Box size={[4, 0.1, 3]} position={[0, -0.1, 0.4]} color="#A08F78" />
    {[-0.62, 0.62].map((x) => <group key={x}><Limb from={[x, 0.95, -0.4]} to={[x, 0.42, -0.1]} radius={0.035} color="#B9BEC4" /><Box size={[0.3, 0.38, 0.07]} position={[x, 0.36, -0.06]} rotation={[-0.35, 0, 0]} color="#17181B" radius={0.03} />{[0, 1, 2].map((i) => <Box key={i} size={[0.24, 0.03, 0.02]} position={[x, 0.27 + i * 0.09, 0.0 - i * 0.03]} color="#8A9099" radius={0.005} />)}</group>)}
    <mesh position={[0, 0.62, -0.44]}><circleGeometry args={[0.15, 9]} /><meshStandardMaterial color="#0C0C0E" /></mesh>
    <Limb from={[0, 0.62, -0.42]} to={[0.05, 0.45, -0.2]} radius={0.012} color="#D1203A" /><Limb from={[0, 0.62, -0.42]} to={[-0.07, 0.47, -0.22]} radius={0.012} color="#F2C230" />
    <group position={[0, 1.15, -0.4]} rotation={[0, 0, -0.06]}><Box size={[0.98, 0.42, 0.03]} color="#F2C230" /><Label lines={["BREMSE", "VERKAUFT 5 €"]} size={[0.92, 0.37]} position={[0, 0, 0.02]} paper="#F2C230" ink="#B01E22" /></group>
    <group position={[0, 0.25 - stomp * 0.16, 0.45 - stomp * 0.2]} rotation={[-0.5 + stomp * 0.3, 0, 0]}><Ball position={[0, 0, 0]} radius={0.15} scale={[0.95, 0.7, 1.7]} color="#8A5A33" /><Limb from={[0, 0.1, 0.12]} to={[0.5, 0.35, 1.3]} radius={0.12} color="#6B4A35" /></group>
  </group>
);

/** Navi mit Gesicht. */
export const Navi = ({talk, position}: {talk: number; position: Vec3}) => (
  <group position={position} scale={0.52}>
    <Box size={[1.3, 0.92, 0.1]} color="#17181B" radius={0.07} />
    <Box size={[1.14, 0.76, 0.02]} position={[0, 0, 0.05]} color="#2F7FD0" radius={0.02} />
    <Googly position={[0, 0.17, 0.08]} size={1.9} />
    <Ball position={[0, -0.12, 0.06]} radius={0.16} scale={[1.3, 0.15 + talk * 0.6, 0.2]} color="#4B0F10" />
    <Ball position={[0, -0.155, 0.075]} radius={0.09} scale={[1, 0.1 + talk * 0.4, 0.2]} color="#E5606B" />
    <Limb from={[0, -0.45, -0.05]} to={[0, -0.9, -0.2]} radius={0.05} color="#17181B" />
  </group>
);
