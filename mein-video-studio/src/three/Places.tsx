import type {ReactNode} from "react";
import {Cow, Deck, Digger, Horizon, Rock, Slab, Tree, Tufts} from "./Land";
import {Ball, Box, Limb, type Vec3} from "./parts";

/** Halbe Breite der Lücke. */
export const GAP = 0.75;

/** Schlucht mit der zu kurzen Brücke, Fahrbahn auf Höhe 0. */
export const Gorge = ({children, rightX = 0}: {children?: ReactNode; rightX?: number}) => (
  <>
    <Horizon y={-1.2} />
    <Deck position={[-GAP - 3, 0, 0]} length={6} edge={1} />
    <Deck position={[GAP + 3 + rightX, 0, 0]} length={6} edge={-1} />
    {[-1, 1].map((s) => (
      <group key={s}>
        <Slab kind="gras" size={[14, 0.4, 16]} position={[s * 10.6, -0.35, -7]} />
        {Array.from({length: 13}, (_, i) => <Rock key={i} seed={i + (s > 0 ? 20 : 0)} position={[s * (3.9 + (i % 3) * 0.5), (i ? -1.2 : -3) - (i % 4) * 1.35, 1.6 - i * 1.15]} size={[1.5, 1.35, 1.5]} color={["#96836E", "#84715E", "#A18D77"][i % 3]} />)}
        <Slab kind="beton" size={[0.7, 6, 1.7]} position={[s * 2.3, -3.5, 0]} />
      </group>
    ))}
    <mesh position={[0, -5.4, -6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12, 34]} /><meshStandardMaterial color="#3E93B8" roughness={0.15} /></mesh>
    {Array.from({length: 16}, (_, i) => <Ball key={i} position={[((i * 37) % 11) * 0.35 - 1.8, -5.38, 2 - i * 1.1]} radius={0.3} scale={[1.7, 0.06, 0.5]} color="#D8F0F7" />)}
    {[[-5.4, -4.5, 1.3], [-7.2, -7, 1.6], [5.6, -5.2, 1.4], [7.4, -8, 1.7], [-5, -10, 1.5], [5, -11, 1.6]].map(([x, z, s], i) => <Tree key={i} position={[x, -0.2, z]} size={s} seed={i} kind={i % 3 === 1 ? "tanne" : "laub"} />)}
    <Cow position={[-4.6, -0.13, -2.4]} rotation={-0.3} />
    {children}
  </>
);

/** Bauplatz mit Bagger, Zaun und Ziegelhaufen; die Brücke steht gleich nebenan. */
export const Yard = ({children}: {children?: ReactNode}) => (
  <>
    <Horizon />
    <Slab kind="erde" size={[40, 0.3, 30]} position={[0, -0.15, -4]} />
    <Slab kind="gras" size={[40, 0.34, 18]} position={[0, -0.15, -14]} />
    <Digger position={[1.5, 0, -3.6]} rotation={-0.5} />
    <Tree position={[-2.3, 0, -5.9]} size={1.25} seed={2} /><Tree position={[-0.7, 0, -8]} size={1.3} seed={5} kind="tanne" /><Tree position={[3.2, 0, -7.2]} size={1.4} seed={8} />
    {Array.from({length: 15}, (_, i) => <Limb key={i} from={[-4.8 + i * 0.68, 0, -5.1]} to={[-4.8 + i * 0.68, 0.95, -5.1]} radius={0.05} color="#8A6238" />)}
    {[0.4, 0.75].map((y) => <Limb key={y} from={[-5, y, -5.05]} to={[5, y, -5.05]} radius={0.04} color="#9C7145" />)}
    <Tufts count={60} area={[10, 1]} center={[0, 0, -5.3]} />
    {Array.from({length: 9}, (_, i) => <Rock key={i} seed={i} position={[-1.9 + (i % 4) * 0.22, 0.1 + Math.floor(i / 4) * 0.16, -2.3 - (i % 3) * 0.25]} size={[0.2, 0.15, 0.18]} color={["#B5573B", "#A64C33", "#C9684A"][i % 3]} />)}
    <Crate position={[-0.75, 0, -2.1]} />
    {children}
  </>
);

/** Bierkasten mit Flaschen. */
export const Crate = ({position, rotation = 0.2}: {position: Vec3; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[0.52, 0.3, 0.38]} position={[0, 0.15, 0]} color="#C0202F" radius={0.03} />
    <Box size={[0.26, 0.07, 0.4]} position={[0, 0.23, 0]} color="#8E1420" radius={0.02} />
    {Array.from({length: 12}, (_, i) => (i === 4 || i === 9 ? null : <group key={i} position={[-0.18 + (i % 4) * 0.12, 0.3, -0.11 + Math.floor(i / 4) * 0.11]}><Limb from={[0, 0, 0]} to={[0, 0.05, 0]} radius={0.035} color="#3E7A35" /><Limb from={[0, 0.07, 0]} to={[0, 0.13, 0]} radius={0.017} color="#E6B52E" /></group>))}
  </group>
);
