import {useMemo, type ReactNode} from "react";
import * as THREE from "three";
import {Label} from "./Deposit";
import {SoftSmoke} from "./Folk";
import {Ball, Box, Limb, type Vec3} from "./parts";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

/** Wandfläche ohne Schattenwurf, damit Innenräume hell bleiben. */
export const Panel = ({size, position, rotation, color}: {size: Vec3; position: Vec3; rotation?: Vec3; color: string}) => (
  <mesh position={position} rotation={rotation} receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.28} roughness={0.9} /></mesh>
);

const Tape = ({position, turn = 0.4}: {position: Vec3; turn?: number}) => (
  <group position={position}>{[turn, -turn].map((a) => <Box key={a} size={[0.5, 0.1, 0.02]} rotation={[0, 0, a]} color="#C9CED4" radius={0.005} />)}</group>
);

const Engine = ({position, time, smoke}: {position: Vec3; time: number; smoke?: boolean}) => (
  <group position={position}>
    <Limb from={[-0.3, 0, 0]} to={[0.3, 0, 0]} radius={0.24} color="#E4572E" />
    <Ball position={[0.47, 0, 0]} radius={0.2} scale={[0.4, 1, 1]} color="#2B2F36" />
    {[0, 1, 2].map((i) => <Box key={i} size={[0.03, 0.36, 0.06]} position={[0.54, 0, 0]} rotation={[time * 22 + (i * Math.PI) / 3, 0, 0]} color="#C9CED4" />)}
    {smoke ? <SoftSmoke position={[-0.6, 0, 0]} time={time * 2} size={1.8} strength={2} color="#6B6460" /> : null}
  </group>
);

/** Flieger der „Bly*t Air“, Nase zeigt nach +x. Triebwerke lassen sich abnehmen. */
export const Airliner = ({position, rotation = [0, 0, 0], size = 1, time, engine = true, smoke = false}: {position: Vec3; rotation?: Vec3; size?: number; time: number; engine?: boolean; smoke?: boolean}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Limb from={[-1.9, 0, 0]} to={[1.7, 0, 0]} radius={0.55} color="#FFF6E3" />
    <Limb from={[-1.9, -0.12, 0]} to={[1.68, -0.12, 0]} radius={0.52} color="#F29BB8" />
    <Ball position={[2.12, 0.16, 0]} radius={0.27} scale={[0.7, 0.7, 1.3]} color="#2F4A63" roughness={0.1} />
    <Limb from={[-2.2, 0.08, 0]} to={[-2.95, 0.3, 0]} radius={0.24} color="#FFF6E3" />
    <Box size={[0.85, 1.2, 0.1]} position={[-2.75, 0.95, 0]} rotation={[0, 0, 0.35]} color="#1F8A7D" />
    <Box size={[0.5, 0.08, 2]} position={[-2.75, 0.42, 0]} color="#1F8A7D" />
    <Box size={[1.0, 0.1, 5.2]} position={[-0.1, -0.2, 0]} rotation={[0, 0, 0.04]} color="#1F8A7D" />
    {Array.from({length: 9}, (_, i) => <Ball key={i} position={[-1.7 + i * 0.38, 0.2, 0.52]} radius={0.085} scale={[0.85, 1.1, 0.3]} color={i === 5 ? "#8A5A33" : "#4E86A8"} roughness={0.15} />)}
    <Label lines={["BLY*T AIR"]} size={[1.7, 0.36]} position={[0.25, -0.14, 0.58]} paper="#F29BB8" ink="#7A1D3A" />
    <Tape position={[-1.15, -0.1, 0.56]} /><Tape position={[1.45, 0.02, 0.56]} turn={0.7} />
    {engine ? <Engine position={[0.2, -0.5, 1.35]} time={time} /> : <SoftSmoke position={[0.2, -0.35, 1.35]} time={time * 2} size={2} strength={2} color="#5E5854" />}
    <Engine position={[0.2, -0.5, -1.35]} time={time} smoke={smoke} />
  </group>
);

export const LooseEngine = ({position, time}: {position: Vec3; time: number}) => <group position={position} rotation={[time * 3, 0, Math.sin(time * 5) * 0.4]}><Engine position={[0, 0, 0]} time={time} smoke /></group>;

const Seat = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[0.66, 0.18, 0.6]} position={[0, 0.5, 0.05]} color="#1F8A7D" radius={0.07} />
    <Box size={[0.66, 1.0, 0.16]} position={[0, 1.02, -0.28]} rotation={[-0.1, 0, 0]} color="#1F8A7D" radius={0.07} />
    <Box size={[0.5, 0.26, 0.18]} position={[0, 1.44, -0.3]} color="#FFF6E3" radius={0.05} />
    {[-0.36, 0.36].map((x) => <Box key={x} size={[0.07, 0.07, 0.5]} position={[x, 0.78, 0.05]} color="#2B2F36" />)}
  </group>
);

const Mask = ({position, time, seed}: {position: Vec3; time: number; seed: number}) => (
  <group position={position} rotation={[Math.sin(time * 6 + seed) * 0.2, 0, Math.sin(time * 7 + seed) * 0.35]}>
    <Limb from={[0, 0, 0]} to={[0, -0.5, 0]} radius={0.007} color="#FFFFFF" />
    <mesh position={[0, -0.56, 0]}><cylinderGeometry args={[0.05, 0.075, 0.12, 20]} /><meshStandardMaterial color="#F2C230" /></mesh>
  </group>
);

/** Blick durch den Gang nach hinten, Sitzreihen links und rechts. */
export const Cabin = ({time, masks = false, children}: {time: number; masks?: boolean; children?: ReactNode}) => (
  <group>
    <Panel size={[3.6, 0.1, 11]} position={[0, -0.05, -2.6]} color="#4B5C74" />
    <Panel size={[0.75, 0.02, 11]} position={[0, 0.01, -2.6]} color="#C9485B" />
    {[-1, 1].map((s) => (
      <group key={s}>
        <Panel size={[0.1, 2.7, 11]} position={[s * 1.75, 1.3, -2.6]} color="#F3EBDA" />
        <Panel size={[0.7, 0.5, 11]} position={[s * 1.4, 2.5, -2.6]} rotation={[0, 0, s * 0.25]} color="#E3D9C4" />
        {Array.from({length: 7}, (_, i) => <Ball key={i} position={[s * 1.7, 1.5, 0.8 - i * 1.25]} radius={0.24} scale={[0.15, 1.15, 0.85]} color="#8FD0F2" />)}
        {Array.from({length: 4}, (_, i) => <Seat key={i} position={[s * 1.02, 0, -1.9 - i * 1.3]} />)}
      </group>
    ))}
    <Panel size={[2.4, 0.1, 11]} position={[0, 2.72, -2.6]} color="#FFF9EC" />
    <mesh position={[0, 2.66, -2.6]}><boxGeometry args={[0.35, 0.02, 10]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
    <Panel size={[3.6, 3, 0.1]} position={[0, 1.3, -7.8]} color="#E3D9C4" />
    <Box size={[0.8, 1.9, 0.08]} position={[0, 0.95, -7.7]} color="#B9793F" />
    <Label lines={["KLO 3 €"]} size={[0.7, 0.26]} position={[0, 2.15, -7.7]} paper="#F2C230" ink="#1B1208" />
    {masks ? Array.from({length: 10}, (_, i) => <Mask key={i} position={[(i % 2 ? 1 : -1) * (0.45 + random(i, 3) * 0.35), 2.6, 0.1 - Math.floor(i / 2) * 0.9]} time={time} seed={i} />) : null}
    {children}
  </group>
);

/** Zwei Plätze nebeneinander, Blick nach vorn zur Kamera. */
export const SeatPair = ({position = [0, 0, 0]}: {position?: Vec3}) => <group position={position}><Seat position={[-0.42, 0, 0]} /><Seat position={[0.42, 0, 0]} /></group>;

/** Wand mit zackig herausgerissenem Loch. */
const TornWall = () => {
  const [wall, rim] = useMemo(() => {
    const ring = (grow: number) => Array.from({length: 26}, (_, i) => {
      const a = (i / 26) * Math.PI * 2;
      const r = (i % 2 ? 0.78 : 1.02) + random(i, 7) * 0.12 + grow;
      return new THREE.Vector2(Math.cos(a) * r, 1.69 + Math.sin(a) * r);
    });
    const make = (outer: THREE.Shape, grow: number) => {
      outer.holes.push(new THREE.Path(ring(grow)));
      return new THREE.ShapeGeometry(outer);
    };
    return [make(new THREE.Shape([[-6, -0.1], [6, -0.1], [6, 3.1], [-6, 3.1]].map(([x, y]) => new THREE.Vector2(x, y))), 0), make(new THREE.Shape(ring(0.09)), -0.03)];
  }, []);
  return (
    <group position={[0, 0, -0.94]}>
      <mesh geometry={wall} receiveShadow><meshStandardMaterial color="#F3EBDA" emissive="#F3EBDA" emissiveIntensity={0.28} side={2} /></mesh>
      <mesh geometry={rim} position={[0, 0, 0.012]}><meshStandardMaterial color="#5E5854" side={2} /></mesh>
    </group>
  );
};

/** Seitenwand mit Fenstern; mit `hole` fehlt ein großes Stück. */
export const SideWall = ({time, hole = false, outside, children}: {time: number; hole?: boolean; outside?: ReactNode; children?: ReactNode}) => (
  <group>
    <Panel size={[12, 0.1, 5]} position={[0, -0.05, 0.9]} color="#4B5C74" />
    {hole ? (
      <>
        <TornWall />
        {Array.from({length: 14}, (_, i) => { const p = (time * 2.2 + random(i, 5)) % 1; return <Limb key={i} from={[mixx(1.5, 0.1, p), 0.8 + random(i, 9) * 1.6, 1.1 - p * 2]} to={[mixx(1.5, 0.1, p) - 0.3, 0.85 + random(i, 9) * 1.55, 0.8 - p * 2]} radius={0.008} color="#FFFFFF" />; })}
        <Box size={[0.9, 0.06, 0.02]} position={[0.5, 2.45, -0.9]} rotation={[0, 0, Math.sin(time * 30) * 0.2 - 0.3]} color="#C9CED4" />
      </>
    ) : <Panel size={[12, 3.2, 0.12]} position={[0, 1.5, -1]} color="#F3EBDA" />}
    {[-2.6, -1.55, ...(hole ? [] : [-0.5, 0.55]), 1.6, 2.65].map((x) => <group key={x} position={[x, 1.65, -0.93]}><Ball position={[0, 0, 0]} radius={0.33} scale={[0.85, 1.1, 0.12]} color="#FFFFFF" /><Ball position={[0, 0, 0.02]} radius={0.26} scale={[0.85, 1.1, 0.12]} color="#8FD0F2" /></group>)}
    <Panel size={[12, 0.16, 0.06]} position={[0, 1.0, -0.92]} color="#1F8A7D" />
    {outside}
    {children}
  </group>
);

const mixx = (a: number, b: number, x: number) => a + (b - a) * x;

/** Cockpit mit Rückwand voller Anzeigen und Pult im Vordergrund. */
export const Cockpit = ({time, children}: {time: number; children?: ReactNode}) => (
  <group>
    <Panel size={[8, 0.1, 5]} position={[0, -0.05, 0]} color="#39424F" />
    <Panel size={[8, 3.4, 0.12]} position={[0, 1.6, -1]} color="#5C6B7C" />
    <Box size={[0.95, 2.1, 0.08]} position={[0, 1.05, -0.92]} color="#B9793F" />
    {[-1, 1].map((s) => Array.from({length: 12}, (_, i) => {
      const [x, y] = [s * (0.72 + (i % 3) * 0.3), 0.95 + Math.floor(i / 3) * 0.36];
      return <group key={`${s}${i}`} position={[x, y, -0.9]}><Ball position={[0, 0, 0]} radius={0.12} scale={[1, 1, 0.2]} color="#14181F" /><Ball position={[0, 0, 0.015]} radius={0.095} scale={[1, 1, 0.2]} color={(i * 5) % 4 === 0 && Math.floor(time * 5 + i) % 2 ? "#FF4B3A" : "#E9F2EE"} /><Limb from={[0, 0, 0.04]} to={[Math.cos(time * 3 + i) * 0.07, Math.sin(time * 3 + i) * 0.07, 0.04]} radius={0.007} color="#1B1208" /></group>;
    }))}
    <Seat position={[0, 0, -0.1]} />
    {children}
    <Box size={[2.6, 0.5, 0.5]} position={[0, 0.3, 1.05]} color="#2B313B" radius={0.1} />
    {Array.from({length: 11}, (_, i) => <Ball key={i} position={[-1 + i * 0.2, 0.58, 1.05]} radius={0.035} color={["#FF4B3A", "#F2C230", "#5BD36B"][(i + Math.floor(time * 4)) % 3]} roughness={0.1} />)}
  </group>
);
