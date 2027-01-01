import {oleg} from "../scene-tools";
import {Flames, Smoke} from "./Garden";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

const Wheel = ({position, radius, time}: {position: Vec3; radius: number; time: number}) => (
  <group position={position} rotation={[0, 0, -time * 9]}>
    <Ball position={[0, 0, 0]} radius={radius} scale={[1, 1, 0.35]} color="#22252B" />
    <Ball position={[0, 0, 0.02]} radius={radius * 0.55} scale={[1, 1, 0.5]} color="#F2C230" />
    <Box size={[radius * 1.5, 0.03, radius * 0.72]} position={[0, 0, 0]} color="#8A9099" />
  </group>
);

const Engine = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[0.24, 0.24, 0.24]} color="#8A9099" />
    {[-0.08, 0, 0.08].map((y) => <Box key={y} size={[0.3, 0.025, 0.3]} position={[0, y, 0]} color="#5B626C" radius={0.005} />)}
    <Limb from={[-0.1, 0.05, 0.16]} to={[-0.38, 0.1, 0.18]} radius={0.035} color="#C9CED4" />
  </group>
);

/** Nase nach +x, Griff hinten bei (-0.75, 0.95). */
export const Mower = ({engines = 0, turbine = 0, thrust = 0, time}: {engines?: number; turbine?: number; thrust?: number; time: number}) => (
  <group>
    <Box size={[0.75, 0.2, 0.55]} position={[0, 0.24, 0]} color="#D1362F" radius={0.08} />
    <Ball position={[0.02, 0.38, 0]} radius={0.14} scale={[1, 0.7, 1]} color="#3A3F46" />
    {[-0.28, 0.28].map((x) => [-0.3, 0.3].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.13, z]} radius={0.13} time={time} />))}
    {[-0.2, 0.2].map((z) => <Limb key={z} from={[-0.3, 0.3, z]} to={[-0.75, 0.95, z]} radius={0.022} color="#3A3F46" />)}
    <Limb from={[-0.75, 0.95, -0.22]} to={[-0.75, 0.95, 0.22]} radius={0.032} color="#22252B" />
    {engines > 0 ? <Engine position={[0.16, 0.58, 0.1]} /> : null}
    {engines > 1 ? <Engine position={[-0.14, 0.6, -0.1]} /> : null}
    {turbine > 0 ? (
      <group position={[0, 0.72, 0]} scale={turbine}>
        <Limb from={[-0.35, 0, 0]} to={[0.35, 0, 0]} radius={0.34} color="#DFE4EA" />
        <mesh position={[0.68, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.27, 0.07, 14, 36]} />
          <meshStandardMaterial color="#3E7CC2" roughness={0.3} />
        </mesh>
        <Ball position={[0.64, 0, 0]} radius={0.25} scale={[0.25, 1, 1]} color="#22252B" />
        <group position={[0.71, 0, 0]} rotation={[time * 22, 0, 0]}>
          {[0, 1, 2, 3].map((i) => <group key={i} rotation={[(i * Math.PI) / 4, 0, 0]}><Box size={[0.02, 0.46, 0.06]} color="#AEB4BB" /></group>)}
        </group>
        {thrust > 0 ? <group position={[-0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}><Flames position={[0, 0, 0]} size={thrust * 1.5} time={time * 1.6} /></group> : null}
      </group>
    ) : null}
  </group>
);

/** Oleg hängt waagerecht am Griff des Turbinenmähers. */
export const FlyingMower = ({position = [0, 0, 0], rotation = -0.85, time, scale = 1, ...face}: {position?: Vec3; rotation?: number; time: number; scale?: number} & Pick<PersonProps, "mood" | "talk" | "look">) => (
  <group position={position} rotation={[0, rotation, 0]} scale={scale}>
    <group position={[0, Math.abs(Math.sin(time * 19)) * 0.05, 0]} rotation={[0, 0, Math.sin(time * 15) * 0.04]}>
      <Mower engines={2} turbine={1} thrust={0.9} time={time} />
    </group>
    <group position={[-2.3, 0.38 + Math.sin(time * 13) * 0.06, 0]} rotation={[0, 0, -1.05]}>
      <Person {...oleg} {...face} leftHand={[-0.2, 1.72, 0.1]} rightHand={[0.2, 1.72, 0.1]} running time={time} />
    </group>
  </group>
);

/** Aufsitzmäher mit Sonnenschirm; der Fahrer schaut nach +z. */
export const LuxuryMower = ({time}: {time: number}) => (
  <group>
    <Box size={[0.95, 0.42, 1.0]} position={[0, 0.52, 0.55]} color="#2F8F4E" radius={0.1} />
    <Box size={[1.2, 0.16, 1.9]} position={[0, 0.28, 0.1]} color="#256F3D" radius={0.06} />
    {[-0.26, 0.26].map((x) => <Ball key={x} position={[x, 0.56, 1.05]} radius={0.1} scale={[1, 1, 0.3]} color="#FFF3C4" roughness={0.1} />)}
    {[-0.62, 0.62].map((x) => [-0.55, 0.8].map((z) => (
      <group key={`${x}${z}`} position={[x, z < 0 ? 0.36 : 0.24, z]}>
        <Ball position={[0, 0, 0]} radius={z < 0 ? 0.36 : 0.24} scale={[0.35, 1, 1]} color="#22252B" />
        <Ball position={[Math.sign(x) * 0.05, 0, 0]} radius={0.15} scale={[0.5, 1, 1]} color="#F2C230" />
      </group>
    )))}
    <Box size={[0.6, 0.6, 0.14]} position={[0, 0.85, -0.62]} color="#22252B" radius={0.06} />
    <Limb from={[0, 0.75, 0.42]} to={[0, 0.98, 0.3]} radius={0.025} color="#22252B" />
    <Limb from={[0.52, 0.4, -0.55]} to={[0.52, 2.35, -0.55]} radius={0.022} color="#FFFFFF" />
    <mesh position={[0.25, 2.3, -0.4]} castShadow>
      <coneGeometry args={[0.95, 0.35, 10]} />
      <meshStandardMaterial color="#F2C230" flatShading />
    </mesh>
    <Cup position={[0.46, 0.86, 0.45]} time={time} />
  </group>
);

export const Cup = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position}>
    <mesh>
      <cylinderGeometry args={[0.1, 0.1, 0.08, 24]} />
      <meshStandardMaterial color="#22252B" />
    </mesh>
    <mesh position={[0, 0.12, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.065, 0.24, 24]} />
      <meshStandardMaterial color="#FF8A3C" roughness={0.2} />
    </mesh>
    <Limb from={[0.02, 0.2, 0]} to={[0.07, 0.42 + Math.sin(time * 30) * 0.004, 0]} radius={0.012} color="#D1203A" />
    <mesh position={[-0.06, 0.34, 0.02]} rotation={[0, 0, 0.3]}>
      <coneGeometry args={[0.1, 0.06, 8]} />
      <meshStandardMaterial color="#F06BA8" />
    </mesh>
    <Limb from={[-0.03, 0.2, 0.02]} to={[-0.06, 0.34, 0.02]} radius={0.006} color="#FFFFFF" />
  </group>
);

export const TallGrass = ({count = 130, color = "#4E9A4B"}: {count?: number; color?: string}) => (
  <group>
    {Array.from({length: count}, (_, i) => {
      const height = 0.22 + random(i, 7.7) * 0.28;
      return (
        <mesh key={i} position={[(random(i, 12.9) - 0.5) * 4.6, height / 2, -0.9 + random(i, 3.1) * 3.1]} rotation={[0, 0, (random(i, 5.5) - 0.5) * 0.5]} castShadow>
          <coneGeometry args={[0.045, height, 6]} />
          <meshStandardMaterial color={i % 3 ? color : "#6DB35E"} roughness={1} />
        </mesh>
      );
    })}
  </group>
);

export const Car = ({position, rotation = [0, 0, 0], color}: {position: Vec3; rotation?: Vec3; color: string}) => (
  <group position={position} rotation={rotation}>
    <Box size={[1.3, 0.32, 0.6]} position={[0, 0.3, 0]} color={color} radius={0.1} />
    <Box size={[0.7, 0.3, 0.52]} position={[-0.05, 0.56, 0]} color="#BFE3F2" radius={0.1} />
    <Box size={[0.62, 0.05, 0.5]} position={[-0.05, 0.72, 0]} color={color} />
    {[-0.4, 0.4].map((x) => [-0.3, 0.3].map((z) => <Ball key={`${x}${z}`} position={[x, 0.15, z]} radius={0.15} scale={[1, 1, 0.4]} color="#22252B" />))}
  </group>
);

/** Kopf nach +x. */
export const Cow = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.85, 0.46, 0.42]} position={[0, 0.55, 0]} color="#FFFFFF" radius={0.18} />
    {[[-0.2, 0.62, 0.19], [0.18, 0.5, 0.2], [0.02, 0.74, 0.08]].map(([x, y, z], i) => <Ball key={i} position={[x, y, z]} radius={0.13} scale={[1.2, 0.9, 0.4]} color="#2B2624" />)}
    <Ball position={[0.52, 0.78, 0]} radius={0.17} scale={[1.1, 1, 0.9]} color="#FFFFFF" />
    <Ball position={[0.66, 0.72, 0]} radius={0.12} scale={[0.9, 0.8, 1]} color="#F2A7B5" />
    {[-1, 1].map((side) => (
      <group key={side}>
        <Ball position={[0.58, 0.86, side * 0.1]} radius={0.05} color="#FFFFFF" />
        <Ball position={[0.61, 0.87, side * 0.135]} radius={0.022} color="#111111" />
        <Limb from={[0.46, 0.92, side * 0.08]} to={[0.46, 1.02, side * 0.13]} radius={0.02} color="#E9D8B4" />
        {[-0.28, 0.28].map((x) => <Limb key={x} from={[x, 0.4, side * 0.13]} to={[x, 0.05, side * 0.13]} radius={0.05} color="#FFFFFF" />)}
      </group>
    ))}
  </group>
);

/** Schaut nach +z, müder Blick. */
export const Fish = ({position, color, time}: {position: Vec3; color: string; time: number}) => (
  <group position={[position[0], position[1] + Math.sin(time * 4 + position[0] * 5) * 0.03, position[2]]}>
    <Ball position={[0, 0, 0]} radius={0.3} scale={[0.85, 1, 0.9]} color={color} roughness={0.3} />
    <mesh position={[0, 0.3, -0.05]}>
      <cylinderGeometry args={[0.15, 0.19, 0.06, 20]} />
      <meshStandardMaterial color="#FFD9C4" />
    </mesh>
    {[-1, 1].map((side) => (
      <group key={side}>
        <Ball position={[side * 0.13, 0.08, 0.21]} radius={0.1} color="#FFFFFF" roughness={0.2} />
        <Ball position={[side * 0.12, 0.06, 0.295]} radius={0.04} color="#111111" />
        <mesh position={[side * 0.13, 0.08, 0.212]} rotation={[0.25, 0, 0]}>
          <sphereGeometry args={[0.107, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={color} side={2} />
        </mesh>
        <Ball position={[side * 0.3, -0.05, 0]} radius={0.12} scale={[1, 0.6, 0.3]} color={color} />
      </group>
    ))}
    <Ball position={[0, -0.12, 0.25]} radius={0.07} scale={[1.3, 0.35, 0.6]} color="#C2455A" />
  </group>
);

/** Gipfel ist ab Höhe 2.6 abgeschnitten; `cut` 0 bis 1 schiebt ihn weg. */
export const Mountain = ({position, cut}: {position: Vec3; cut: number}) => (
  <group position={position}>
    <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.0, 2.6, 2.6, 9]} />
      <meshStandardMaterial color="#7D8794" flatShading roughness={1} />
    </mesh>
    {cut < 1 ? (
      <mesh position={[cut * 5, 3.3 + Math.sin(cut * Math.PI) * 1.2, 0]} rotation={[0, 0, -cut * 2.5]} castShadow>
        <coneGeometry args={[1.0, 1.4, 9]} />
        <meshStandardMaterial color="#FFFFFF" flatShading roughness={0.9} />
      </mesh>
    ) : null}
    {cut > 0 ? <mesh position={[0, 2.61, 0]}><cylinderGeometry args={[0.99, 0.99, 0.04, 9]} /><meshStandardMaterial color="#565B63" /></mesh> : null}
  </group>
);

export const ParkingSign = ({position}: {position: Vec3}) => {
  const map = useCanvasTexture([128, 128], (ctx) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#1F5FB8";
    ctx.fillRect(6, 6, 116, 116);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 100px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("P", 64, 100);
  });
  return (
    <group position={position}>
      <Limb from={[0, 0, 0]} to={[0, 0.9, 0]} radius={0.025} color="#AEB4BB" />
      <mesh position={[0, 1.1, 0.03]}>
        <planeGeometry args={[0.5, 0.5]} />
        <meshStandardMaterial map={map} side={2} />
      </mesh>
    </group>
  );
};

export const Bathtub = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position}>
    <Box size={[1.5, 0.55, 0.8]} position={[0, 0.36, 0]} color="#FFFFFF" radius={0.25} />
    {[-0.5, 0.5].map((x) => <Ball key={x} position={[x, 0.08, 0.28]} radius={0.08} color="#E8C14D" roughness={0.2} />)}
    <Limb from={[0.65, 0.6, 0]} to={[0.65, 0.95, 0]} radius={0.03} color="#AEB4BB" />
    <Limb from={[0.65, 0.95, 0]} to={[0.5, 0.92, 0]} radius={0.03} color="#AEB4BB" />
    {Array.from({length: 34}, (_, i) => <Ball key={i} position={[(random(i, 12.9) - 0.5) * 1.25, 0.66 + random(i, 7.1) * 0.08 + Math.sin(time * 3 + i) * 0.01, (random(i, 3.3) - 0.5) * 0.6 + 0.05]} radius={0.07 + random(i, 5.1) * 0.07} color="#F4FBFF" roughness={0.3} />)}
  </group>
);

/** Frisch gemähte Streifen bis zum Horizont. */
export const MownPlain = ({offset = 0}: {offset?: number}) => (
  <group>
    {Array.from({length: 26}, (_, i) => <Box key={i} size={[1.2, 0.3, 50]} position={[((i * 1.2 - offset + 312) % 31.2) - 15.6, -0.15, -12]} color={i % 2 ? "#8CCB6E" : "#7DB866"} radius={0.002} />)}
  </group>
);

export const Clippings = ({time, color = "#6DB35E"}: {time: number; color?: string}) => (
  <group>
    {Array.from({length: 46}, (_, i) => {
      const p = (random(i, 12.9) + time * 1.9) % 1;
      const side = random(i, 4.3) - 0.5;
      return <Box key={i} size={[0.05, 0.16, 0.03]} position={[-p * 3.4, 0.2 + Math.sin(p * Math.PI) * (0.5 + random(i, 7.7) * 1.2), side * (0.5 + p * 2.6)]} rotation={[time * 9 + i, i, time * 7]} color={color} radius={0.008} />;
    })}
  </group>
);

export const Puff = ({position, time}: {position: Vec3; time: number}) => <Smoke position={position} time={time} width={0.2} strength={0.5} count={7} />;
