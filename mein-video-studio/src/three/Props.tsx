import {Ball, Box, Limb, type Vec3} from "./parts";

export const Hammer = ({position, rotation, size = 1}: {position: Vec3; rotation: Vec3; size?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Limb from={[0, -0.05, 0]} to={[0, 0.3, 0]} radius={0.02} color="#B9793F" />
    <Limb from={[-0.07, 0.33, 0]} to={[0.07, 0.33, 0]} radius={0.042} color="#59616B" />
  </group>
);

/** Kopf zeigt entlang der z-Achse, der Stiel nach oben. */
export const Sledge = ({position, rotation}: {position: Vec3; rotation: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Limb from={[0, -0.25, 0]} to={[0, 0.72, 0]} radius={0.028} color="#B9793F" />
    <Box size={[0.2, 0.2, 0.42]} position={[0, 0.78, 0]} color="#4C545E" radius={0.035} />
  </group>
);

/** Bohrer zeigt nach -z, also zur Wand. */
export const Drill = ({position, spin}: {position: Vec3; spin: number}) => (
  <group position={position}>
    <Box size={[0.13, 0.15, 0.3]} position={[0, 0.05, 0.05]} color="#E4572E" radius={0.05} />
    <Box size={[0.09, 0.2, 0.1]} position={[0, -0.08, 0.1]} color="#2F343B" radius={0.03} />
    <Limb from={[0, 0.05, -0.1]} to={[0, 0.05, -0.16]} radius={0.04} color="#2F343B" />
    <group rotation={[0, 0, spin]}>
      <Box size={[0.022, 0.03, 0.24]} position={[0, 0.05, -0.28]} color="#AEB4BB" radius={0.005} />
    </group>
  </group>
);

export const Parcel = ({position, rotation = 0}: {position: Vec3; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[0.5, 0.36, 0.34]} color="#C79055" radius={0.015} />
    <Box size={[0.09, 0.365, 0.345]} color="#EBD3A4" radius={0.01} />
    <Box size={[0.14, 0.09, 0.01]} position={[0.15, 0.07, 0.172]} color="#FFFFFF" radius={0.004} />
  </group>
);

export const WallHole = ({position, radius}: {position: Vec3; radius: number}) => (
  <Ball position={position} radius={radius} scale={[1, 1, 0.25]} color="#2B1A14" roughness={1} />
);

export const Nail = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Limb from={[0, 0, -0.05]} to={[0, 0, 0.13]} radius={0.016} color="#6B727C" />
    <Ball position={[0, 0, 0.145]} radius={0.042} scale={[1, 1, 0.35]} color="#6B727C" />
  </group>
);

/** Haustür von außen. */
export const FrontDoor = () => (
  <group>
    <Box size={[6, 4, 0.2]} position={[0, 2, -0.4]} color="#F1E6D2" radius={0.01} />
    <Box size={[1.45, 2.3, 0.1]} position={[0, 1.15, -0.28]} color="#FFFFFF" />
    <Box size={[1.2, 2.15, 0.1]} position={[0, 1.08, -0.24]} color="#2F7F79" />
    <Box size={[0.75, 0.55, 0.05]} position={[0, 1.65, -0.19]} color="#BFE3F2" />
    <Ball position={[0.47, 1.02, -0.14]} radius={0.05} color="#E8C14D" roughness={0.2} />
    <Box size={[0.14, 0.22, 0.06]} position={[0.95, 1.3, -0.27]} color="#DADDE0" />
    <Ball position={[0.95, 1.3, -0.23]} radius={0.035} color="#E4572E" />
    <Box size={[7, 0.2, 5]} position={[0, -0.1, 2]} color="#7DB866" radius={0.01} />
    <Box size={[1.5, 0.05, 5]} position={[0, 0.005, 2]} color="#B9B4A8" radius={0.01} />
    {[-1.25, 1.35].map((x) => (
      <group key={x}>
        <Box size={[0.36, 0.3, 0.36]} position={[x, 0.15, 0.1]} color="#C65D3B" radius={0.04} />
        <Ball position={[x, 0.52, 0.1]} radius={0.3} color="#4E9A4B" roughness={0.95} />
      </group>
    ))}
  </group>
);

export const Banknote = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.24, 0.13, 0.008]} color="#7FBF7B" radius={0.004} />
    <Ball position={[0, 0, 0.002]} radius={0.04} scale={[1, 1, 0.1]} color="#DDF0CF" />
  </group>
);

export const Coins = ({position, count}: {position: Vec3; count: number}) => (
  <group position={position}>
    {Array.from({length: count}, (_, i) => (
      <mesh key={i} position={[Math.sin(i * 2) * 0.006, 0.012 + i * 0.022, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.02, 28]} />
        <meshStandardMaterial color="#F0B92B" roughness={0.3} metalness={0.3} />
      </mesh>
    ))}
  </group>
);
