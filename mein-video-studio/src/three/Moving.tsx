import type {ReactNode} from "react";
import {Label} from "./Deposit";
import {Horizon, Slab, Tree} from "./Land";
import {Ball, Box, Limb, type Vec3} from "./parts";
import {House} from "./Street";

const wrap = (x: number, span: number) => ((x % span) + span) % span - span / 2;

/** Autobahn, auf der die Landschaft nach links vorbeizieht. */
export const Autobahn = ({time, speed = 9, children}: {time: number; speed?: number; children?: ReactNode}) => {
  const way = time * speed;
  return (
    <>
      <Horizon />
      <Slab kind="gras" size={[60, 0.3, 30]} position={[0, -0.2, -14]} />
      <Slab kind="gras" size={[60, 0.3, 12]} position={[0, -0.2, 10.5]} />
      <Slab kind="asphalt" size={[60, 0.3, 7]} position={[0, -0.15, 1]} repeat={[20, 2.5]} />
      {Array.from({length: 12}, (_, i) => <Box key={i} size={[1.3, 0.012, 0.12]} position={[wrap(i * 2.6 - way, 31.2), 0.006, 2.2]} color="#F4F1E6" radius={0.004} />)}
      {[-2.2, 4.3].map((z) => <Box key={z} size={[60, 0.012, 0.1]} position={[0, 0.006, z]} color="#F4F1E6" radius={0.004} />)}
      <Box size={[60, 0.22, 0.06]} position={[0, 0.55, -2.7]} color="#C9CED4" />
      {Array.from({length: 14}, (_, i) => <Box key={i} size={[0.08, 0.55, 0.08]} position={[wrap(i * 2 - way, 28), 0.27, -2.75]} color="#8A9099" />)}
      {Array.from({length: 7}, (_, i) => <Tree key={i} position={[wrap(i * 4.3 - way * 0.8, 30), 0, -5.5 - (i % 3) * 1.6]} size={1.4 + (i % 3) * 0.25} seed={i} kind={i % 3 === 1 ? "tanne" : "laub"} />)}
      <group position={[wrap(8 - way * 0.95, 46), 0, -3.4]}><Limb from={[-0.9, 0, 0]} to={[-0.9, 3, 0]} radius={0.05} color="#8A9099" /><Limb from={[0.9, 0, 0]} to={[0.9, 3, 0]} radius={0.05} color="#8A9099" /><Label lines={["AUSFAHRT", "Verpasst"]} size={[2.6, 1.3]} position={[0, 3.2, 0.06]} paper="#1F5FB8" ink="#FFFFFF" /></group>
      {children}
    </>
  );
};

/** Tieflader der Firma, Front zeigt nach +x, Ladefläche auf Höhe 0.72. */
export const Lorry = ({position = [0, 0, 0], children}: {position?: Vec3; children?: ReactNode}) => (
  <group position={position}>
    <Box size={[4.6, 0.22, 2.3]} position={[-0.6, 0.6, 0]} color="#4A4E54" />
    <Box size={[1.25, 1.55, 2.0]} position={[2.45, 1.15, 0]} color="#EDAA1B" radius={0.14} />
    <Box size={[0.5, 0.62, 1.8]} position={[2.86, 1.5, 0]} color="#8FB9CC" radius={0.06} />
    <Box size={[0.62, 0.55, 2.04]} position={[2.5, 1.5, 0]} color="#8FB9CC" radius={0.06} />
    <Label lines={["PFUSCH", "& SÖHNE"]} size={[0.95, 0.42]} position={[2.42, 0.95, 1.012]} paper="#EDAA1B" ink="#7A1D12" />
    {[[2.0, 1.75], [2.95, 0.75]].map(([x, y]) => <Ball key={x} position={[x, y, 1.0]} radius={0.1} scale={[1.5, 0.8, 0.12]} color="#9A5224" />)}
    {[-2.3, -1.6, 2.45].map((x) => [-0.95, 0.95].map((z) => (
      <group key={`${x}${z}`} position={[x, 0.33, z]} rotation={[Math.PI / 2, 0, 0]}><mesh castShadow><cylinderGeometry args={[0.33, 0.33, 0.3, 28]} /><meshStandardMaterial color="#1B1C1F" roughness={0.9} /></mesh><mesh><cylinderGeometry args={[0.18, 0.18, 0.32, 8]} /><meshStandardMaterial color="#C9CED4" /></mesh></group>
    )))}
    {[-0.5, 0.5].map((z) => <Ball key={z} position={[3.09, 0.75, z]} radius={0.12} scale={[0.4, 1, 1]} color="#FFF6CF" roughness={0.1} />)}
    {children}
  </group>
);

/** Bolegs Haus mit Balkon; `children` stehen auf dem Balkon. */
export const Home = ({position = [0, 0, 0], rotation = [0, 0, 0], size = 1, bare = false, children}: {position?: Vec3; rotation?: Vec3; size?: number; bare?: boolean; children?: ReactNode}) => (
  <group position={position} rotation={rotation} scale={size}>
    <House position={[0, 0, 0]} number="3" bare={bare} />
    {children}
  </group>
);

/** Wohnstraße mit Bäumen und Gartenzaun. */
export const Lane = ({children}: {children?: ReactNode}) => (
  <>
    <Horizon />
    <Slab kind="gras" size={[60, 0.3, 30]} position={[0, -0.17, -14]} />
    <Slab kind="platten" size={[60, 0.3, 3]} position={[0, -0.15, 1.6]} repeat={[30, 1.6]} />
    <Slab kind="asphalt" size={[60, 0.3, 8]} position={[0, -0.19, 7]} repeat={[20, 3]} />
    <Tree position={[-3.3, 0, -3.4]} size={1.5} seed={2} /><Tree position={[3.5, 0, -4.4]} size={1.6} seed={6} /><Tree position={[0.4, 0, -7]} size={1.7} seed={4} kind="tanne" />
    {[-1, 1].map((s) => Array.from({length: 7}, (_, i) => <group key={`${s}${i}`} position={[s * (2.3 + i * 0.3), 0, -0.2]}><Box size={[0.16, 0.75, 0.05]} position={[0, 0.4, 0]} color="#FFFFFF" /><mesh position={[0, 0.84, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.1, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh></group>))}
    {[-1, 1].map((s) => <Box key={s} size={[2.1, 0.08, 0.04]} position={[s * 3.2, 0.5, -0.24]} color="#FFFFFF" />)}
    {children}
  </>
);

/** Berg aus Umzugskartons und Gerümpel. */
export const Junk = ({position, height = 5}: {position: Vec3; height?: number}) => (
  <group position={position}>
    {Array.from({length: height}, (_, row) => Array.from({length: height - row}, (_, i) => (
      <group key={`${row}${i}`} position={[(i - (height - row - 1) / 2) * 0.58, 0.22 + row * 0.42, ((i + row) % 2) * 0.12]} rotation={[0, ((i * 7 + row * 3) % 5) * 0.12 - 0.24, 0]}>
        <Box size={[0.52, 0.42, 0.46]} color={["#C99A62", "#B98750", "#D2A971"][(i + row) % 3]} />
        <Box size={[0.53, 0.43, 0.08]} color="#E5CFA0" radius={0.005} />
        {(i + row) % 3 === 0 ? <Label lines={["KRAM"]} size={[0.34, 0.14]} position={[0, 0, 0.236]} paper="#E5CFA0" ink="#7A1D12" /> : null}
      </group>
    )))}
  </group>
);
