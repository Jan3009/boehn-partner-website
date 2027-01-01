import type {ReactNode} from "react";
import {oleg} from "../scene-tools";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

const Seat = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[0.68, 0.16, 0.5]} position={[0, 0.36, 0.05]} color="#3E6FB5" radius={0.06} />
    <Box size={[0.68, 0.95, 0.14]} position={[0, 0.75, -0.24]} color="#3E6FB5" radius={0.06} />
    <Box size={[0.1, 0.3, 0.3]} position={[0, 0.14, 0]} color="#3A3F46" />
  </group>
);

/** Wirft keinen Schatten, damit Licht in den Bus fällt. */
const Panel = ({size, position, color}: {size: Vec3; position: Vec3; color: string}) => (
  <mesh position={position}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.9} />
  </mesh>
);

/** Innenraum, Oleg sitzt bei (0, 0, 0) und schaut nach +z. */
export const BusInside = ({time, children}: {time: number; children?: ReactNode}) => (
  <group position={[0, Math.sin(time * 9) * 0.012, 0]}>
    <Box size={[3.4, 0.1, 7]} position={[0, -0.05, 0]} color="#7B828C" />
    <Panel size={[3.4, 0.1, 7]} position={[0, 2.75, 0]} color="#F1EBDD" />
    <Box size={[3.4, 2.8, 0.1]} position={[0, 1.35, -3.1]} color="#F2C230" />
    <Box size={[2, 0.9, 0.05]} position={[0, 1.85, -3.03]} color="#A9DBF5" />
    {[-1, 1].map((side) => (
      <group key={side}>
        <Panel size={[0.1, 1.05, 7]} position={[side * 1.55, 0.5, 0]} color="#F2C230" />
        <Panel size={[0.1, 0.45, 7]} position={[side * 1.55, 2.55, 0]} color="#F2C230" />
        {[-2.6, -1.3, 0, 1.3].map((z) => <Panel key={z} size={[0.1, 1.4, 0.14]} position={[side * 1.55, 1.7, z]} color="#F2C230" />)}
        <Limb from={[side * 0.95, 2.35, -3]} to={[side * 0.95, 2.35, 2]} radius={0.025} color="#DDE2E7" />
        {[-2, -1.1, -0.2].map((z) => (
          <group key={z} position={[side * 0.95, 2.35, z]} rotation={[0, 0, Math.sin(time * 4 + z) * 0.15]}>
            <Limb from={[0, 0, 0]} to={[0, -0.18, 0]} radius={0.012} color="#22252B" />
            <mesh position={[0, -0.25, 0]}><torusGeometry args={[0.07, 0.014, 10, 24]} /><meshStandardMaterial color="#D1362F" /></mesh>
          </group>
        ))}
      </group>
    ))}
    {[[-0.8, -2.1], [0.8, -2.1], [-0.8, -0.95], [0.8, -0.95], [0, 0]].map(([x, z]) => <Seat key={`${x}${z}`} position={[x, 0, z]} />)}
    {children}
  </group>
);

/** Von der Seite, Front nach +x. */
export const Bus = ({position, swell = 0}: {position: Vec3; swell?: number}) => {
  const side = useCanvasTexture([1024, 384], (ctx) => {
    ctx.fillStyle = "#F2C230";
    ctx.fillRect(0, 0, 1024, 384);
    ctx.fillStyle = "#D1362F";
    ctx.fillRect(0, 262, 1024, 34);
    for (let i = 0; i < 6; i += 1) {
      ctx.fillStyle = "#22252B";
      ctx.fillRect(30 + i * 164, 50, 144, 150);
      ctx.fillStyle = "#A9DBF5";
      ctx.fillRect(38 + i * 164, 58, 128, 134);
    }
    ctx.fillStyle = "#1B1208";
    ctx.font = "900 62px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("LINIE 13", 512, 256);
  });
  return (
    <group position={position} scale={[1 + swell * 0.12, 1 + swell * 0.5, 1 + swell * 0.4]}>
      <Box size={[3.1, 1.15, 1]} position={[0, 0.85, 0]} color="#F2C230" radius={0.12} />
      <mesh position={[0, 0.86, 0.505]}><planeGeometry args={[2.95, 1.08]} /><meshStandardMaterial map={side} /></mesh>
      <Box size={[0.05, 0.6, 0.85]} position={[1.54, 1.05, 0]} color="#A9DBF5" />
      {[-0.95, 0.95].map((x) => [-0.45, 0.47].map((z) => <Ball key={`${x}${z}`} position={[x, 0.26, z]} radius={0.26} scale={[1, 1, 0.4]} color="#22252B" />))}
    </group>
  );
};

/** Aufgeblasener Oleg; Ursprung liegt zwischen Bauch und Füßen. */
export const Balloon = ({position, rotation = 0, time, ...person}: {position: Vec3; rotation?: number; time: number} & Partial<Pick<PersonProps, "mood" | "look" | "talk" | "leftHand" | "rightHand" | "swell" | "steam">>) => (
  <group position={[position[0], position[1] + Math.sin(time * 2.2) * 0.06, position[2]]} rotation={[0, rotation, Math.sin(time * 1.6) * 0.07]}>
    <Person
      {...oleg}
      mood="panik"
      leftHand={[-0.98, 1.0 + Math.sin(time * 11) * 0.14, 0.2]}
      rightHand={[0.98, 1.0 - Math.sin(time * 11) * 0.14, 0.2]}
      swell={{eyes: 1.25, cheeks: 1, head: 1.35, body: 2.7}}
      time={time}
      {...person}
    />
  </group>
);

/** Spitze zeigt nach -x. */
export const Feather = ({position, rotation = [0, 0, 0], size = 1}: {position: Vec3; rotation?: Vec3; size?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Limb from={[0.12, 0, 0]} to={[-0.5, 0.03, 0]} radius={0.01} color="#FFFFFF" />
    {Array.from({length: 9}, (_, i) => {
      const x = -0.08 - i * 0.05;
      const length = 0.11 * Math.sin(((i + 1) / 10) * Math.PI) + 0.03;
      return [-1, 1].map((side) => <Limb key={`${i}${side}`} from={[x, 0.01, 0]} to={[x - 0.07, 0.01 + side * length, 0]} radius={0.021} color={i % 2 ? "#FF8FB8" : "#F7659C"} />);
    })}
  </group>
);

/** Niesstoß nach +x. */
export const Blast = ({position, rotation = [0, 0, 0], time, strength = 1, reach = 5}: {position: Vec3; rotation?: Vec3; time: number; strength?: number; reach?: number}) =>
  strength <= 0 ? null : (
    <group position={position} rotation={rotation}>
      {Array.from({length: 46}, (_, i) => {
        const p = (random(i, 12.9) + time * 2.1) % 1;
        const angle = random(i, 7.3) * Math.PI * 2;
        const spread = p * reach * 0.3 * random(i, 3.7);
        const drop = i % 3 === 0;
        return (
          <mesh key={i} position={[p * reach, Math.sin(angle) * spread, Math.cos(angle) * spread]}>
            <sphereGeometry args={[(drop ? 0.05 : 0.1 + p * 0.28) * strength, 14, 10]} />
            <meshStandardMaterial color={drop ? "#A6DE6B" : "#FFFFFF"} transparent opacity={drop ? 0.95 : 0.55 * (1 - p * 0.7)} />
          </mesh>
        );
      })}
    </group>
  );

/** Mond mit Gesicht; `dent` 0 bis 1. */
export const MoonFace = ({position, radius, dent, time}: {position: Vec3; radius: number; dent: number; time: number}) => (
  <group position={position} scale={radius}>
    <Ball position={[0, 0, 0]} radius={1} color="#E4E0D2" roughness={1} />
    {[[-0.6, 0.55, 0.14], [0.62, -0.45, 0.17], [-0.55, -0.55, 0.11], [0.2, 0.8, 0.1]].map(([x, y, r], i) => <Ball key={i} position={[x, y, Math.sqrt(1 - x * x - y * y) * 0.97]} radius={r} scale={[1, 1, 0.3]} color="#BDB8A8" roughness={1} />)}
    {[-1, 1].map((side) => (
      <group key={side}>
        <Ball position={[side * 0.27, 0.1, 0.9]} radius={0.2} color="#FFFFFF" />
        <Ball position={[side * 0.27 - 0.03, 0.1 + dent * 0.05, 1.07]} radius={0.075} color="#111111" />
        <Limb from={[side * 0.1, 0.38 + dent * 0.12, 0.96]} to={[side * 0.42, 0.42 - dent * 0.08, 0.88]} radius={0.035} color="#6E695C" />
      </group>
    ))}
    <Ball position={[0, -0.35, 0.92]} radius={0.13} scale={[1, 0.25 + dent * 0.9, 0.4]} color="#5A1414" />
    {dent > 0 ? (
      <group position={[-0.5, 0.42, 0.72]} rotation={[-0.5, -0.6, 0]} scale={dent}>
        <Ball position={[0, 0, 0]} radius={0.36} scale={[1, 1, 0.35]} color="#8F8A7B" roughness={1} />
        <mesh><torusGeometry args={[0.36, 0.06, 12, 36]} /><meshStandardMaterial color="#F2EEE2" /></mesh>
        <Ball position={[0.03, 0, 0.12]} radius={0.2} scale={[1, 0.9, 0.35]} color="#A6DE6B" roughness={0.15} />
        <Limb from={[0.03, -0.1, 0.16]} to={[0.05, -0.5 - Math.sin(time * 3) * 0.04, 0.2]} radius={0.05} color="#A6DE6B" />
      </group>
    ) : null}
  </group>
);

export const Saturn = ({position, radius}: {position: Vec3; radius: number}) => (
  <group position={position} rotation={[0.35, 0, 0.35]} scale={radius}>
    <Ball position={[0, 0, 0]} radius={1} color="#E8C07A" roughness={0.8} />
    <Ball position={[0, 0.25, 0]} radius={0.975} scale={[1, 0.16, 1]} color="#D09C55" />
    <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.08]}><torusGeometry args={[1.75, 0.3, 12, 60]} /><meshStandardMaterial color="#F0DDB0" /></mesh>
  </group>
);

export const Mars = ({position, radius}: {position: Vec3; radius: number}) => (
  <group position={position} scale={radius}>
    <Ball position={[0, 0, 0]} radius={1} color="#D1603A" roughness={1} />
    {[[-0.4, 0.4, 0.2], [0.45, 0.1, 0.16], [-0.1, -0.5, 0.24], [0.3, 0.65, 0.1]].map(([x, y, r], i) => <Ball key={i} position={[x, y, Math.sqrt(1 - x * x - y * y) * 0.97]} radius={r} scale={[1, 1, 0.3]} color="#A84527" roughness={1} />)}
  </group>
);

export const Snow = ({time}: {time: number}) => (
  <group>
    {Array.from({length: 70}, (_, i) => <Ball key={i} position={[(random(i, 12.9) - 0.5) * 5 + Math.sin(time + i) * 0.1, 3.6 - ((time * (0.35 + random(i, 3.3) * 0.4) + random(i, 7.1) * 3.6) % 3.6), -2 + random(i, 5.7) * 3.4]} radius={0.014 + random(i, 9.1) * 0.018} color="#FFFFFF" />)}
  </group>
);

/** Eiszapfen an der Nase einer Figur in Ruhelage. */
export const NoseIcicle = ({position}: {position: Vec3}) => (
  <mesh position={position} rotation={[Math.PI, 0, 0]}>
    <coneGeometry args={[0.028, 0.16, 10]} />
    <meshStandardMaterial color="#BFEBFF" roughness={0.05} transparent opacity={0.9} />
  </mesh>
);

export const Barrier = ({position, width = 1}: {position: Vec3; width?: number}) => (
  <group position={position}>
    {[-0.4, 0.4].map((x) => <Limb key={x} from={[x * width, 0, 0]} to={[x * width, 0.75, 0]} radius={0.03} color="#8A9099" />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} size={[width / 6, 0.2, 0.05]} position={[(i - 2.5) * (width / 6), 0.66, 0.02]} color={i % 2 ? "#FFFFFF" : "#D1203A"} radius={0.005} />)}
  </group>
);
