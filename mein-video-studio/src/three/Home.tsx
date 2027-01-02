import type {ReactNode} from "react";
import {Panel} from "./Airline";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

/** Wohnzimmer mit gestreifter Tapete; `gap` lässt in der Mitte Platz für ein Loch. */
export const Lounge = ({gap = 0, children, wall = "#E9C98F", stripe = "#DDB574"}: {gap?: number; children?: ReactNode; wall?: string; stripe?: string}) => {
  const paper = useCanvasTexture([256, 256], (ctx) => {
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = stripe;
    for (let x = 0; x < 256; x += 64) ctx.fillRect(x, 0, 26, 256);
    ctx.fillStyle = "rgba(160,80,60,0.45)";
    for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(45 + (i % 4) * 64, 32 + Math.floor(i / 4) * 64, 6, 0, 7); ctx.fill(); }
  }, [5, 2]);
  const wood = useCanvasTexture([512, 256], (ctx) => {
    ctx.fillStyle = "#A9744A";
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "rgba(70,35,15,0.14)" : "rgba(255,220,170,0.1)"; ctx.fillRect(0, i * 32, 512, 30); ctx.fillStyle = "rgba(50,25,10,0.55)"; ctx.fillRect(0, i * 32, 512, 2); }
  }, [3, 4]);
  const half = 4;
  return (
    <group>
      <mesh position={[0, -0.05, 1]} receiveShadow><boxGeometry args={[9, 0.1, 8]} /><meshStandardMaterial map={wood} roughness={0.7} /></mesh>
      {(gap ? [-1, 1] : [0]).map((s) => <mesh key={s} position={[s * (half / 2 + gap / 2), 1.7, -1.5]} receiveShadow><boxGeometry args={[gap ? half : 9, 3.4, 0.14]} /><meshStandardMaterial map={paper} roughness={1} /></mesh>)}
      {gap ? <mesh position={[0, 2.95, -1.5]} receiveShadow><boxGeometry args={[gap, 0.9, 0.14]} /><meshStandardMaterial map={paper} roughness={1} /></mesh> : null}
      {gap ? null : <Panel size={[9, 0.16, 0.05]} position={[0, 0.08, -1.41]} color="#FFFFFF" />}
      {children}
    </group>
  );
};

/** Gelsenkirchener Barock: Bild, Lampe und Kommode. */
export const Decor = () => (
  <group>
    <Box size={[0.95, 0.7, 0.06]} position={[-1.35, 2.15, -1.4]} color="#C99A3B" />
    <Box size={[0.8, 0.55, 0.07]} position={[-1.35, 2.15, -1.39]} color="#8FC7E8" />
    <Ball position={[-1.35, 2.0, -1.36]} radius={0.3} scale={[1.2, 0.4, 0.1]} color="#5E9440" />
    <Limb from={[1.55, 0, -1.0]} to={[1.55, 1.6, -1.0]} radius={0.025} color="#8A6238" />
    <mesh position={[1.55, 1.72, -1.0]}><cylinderGeometry args={[0.16, 0.3, 0.36, 28]} /><meshStandardMaterial color="#F2D9A0" emissive="#F2B95A" emissiveIntensity={0.35} /></mesh>
  </group>
);

export const Sofa = ({position, rotation = [0, 0, 0], color = "#7A4E8A"}: {position: Vec3; rotation?: Vec3; color?: string}) => (
  <group position={position} rotation={rotation}>
    <Box size={[2.0, 0.34, 0.8]} position={[0, 0.34, 0]} color={color} radius={0.1} />
    <Box size={[2.0, 0.75, 0.26]} position={[0, 0.75, -0.33]} color={color} radius={0.11} />
    {[-1, 1].map((s) => <Box key={s} size={[0.28, 0.6, 0.86]} position={[s * 1.02, 0.48, 0]} color={color} radius={0.12} />)}
    {[-0.45, 0.45].map((x) => <Box key={x} size={[0.85, 0.16, 0.66]} position={[x, 0.55, 0.05]} color="#8E61A0" radius={0.07} />)}
    {[-0.9, 0.9].map((x) => [-0.28, 0.28].map((z) => <Limb key={`${x}${z}`} from={[x, 0.15, z]} to={[x, 0.03, z]} radius={0.035} color="#5A3A22" />))}
  </group>
);

export const Piano = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[1.5, 1.25, 0.45]} position={[0, 0.65, 0]} color="#3A2018" radius={0.04} />
    <Box size={[1.5, 0.1, 0.35]} position={[0, 0.72, 0.36]} color="#3A2018" />
    <Box size={[1.36, 0.05, 0.22]} position={[0, 0.79, 0.4]} color="#FFFDF2" radius={0.01} />
    {Array.from({length: 13}, (_, i) => (i % 7 === 2 || i % 7 === 6 ? null : <Box key={i} size={[0.05, 0.04, 0.13]} position={[-0.6 + i * 0.1, 0.825, 0.35]} color="#14100E" radius={0.006} />))}
    {[-0.65, 0.65].map((x) => <Limb key={x} from={[x, 0.68, 0.45]} to={[x, 0.05, 0.45]} radius={0.05} color="#3A2018" />)}
    <Ball position={[0, 1.02, 0.235]} radius={0.15} scale={[1.6, 1, 0.1]} color="#C99A3B" />
  </group>
);

export const Vase = ({position, rotation = [0, 0, 0], size = 1}: {position: Vec3; rotation?: Vec3; size?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Ball position={[0, 0.2, 0]} radius={0.19} scale={[1, 1.15, 1]} color="#F4F8FF" roughness={0.12} />
    <mesh position={[0, 0.45, 0]} castShadow><cylinderGeometry args={[0.12, 0.07, 0.16, 28]} /><meshStandardMaterial color="#F4F8FF" roughness={0.12} /></mesh>
    {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <Ball key={i} position={[Math.sin(a) * 0.18, 0.22, Math.cos(a) * 0.18]} radius={0.05} scale={[1, 1.4, 1]} color="#2456B8" roughness={0.15} />; })}
  </group>
);

/** Koffer, auf Wunsch mit Sonnenbrille. */
export const Suitcase = ({position, rotation = [0, 0, 0], cool = false}: {position: Vec3; rotation?: Vec3; cool?: boolean}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.9, 0.62, 0.28]} position={[0, 0.33, 0]} color="#B5452F" radius={0.07} />
    {[-0.28, 0.28].map((x) => <Box key={x} size={[0.06, 0.64, 0.3]} position={[x, 0.33, 0]} color="#7A2C1E" radius={0.02} />)}
    <Limb from={[-0.13, 0.7, 0]} to={[0.13, 0.7, 0]} radius={0.025} color="#3A2018" />
    {cool ? <>{[-0.14, 0.14].map((x) => <Ball key={x} position={[x, 0.42, 0.16]} radius={0.11} scale={[1.1, 0.8, 0.2]} color="#14161B" roughness={0.05} />)}<Limb from={[-0.05, 0.45, 0.17]} to={[0.05, 0.45, 0.17]} radius={0.014} color="#14161B" /><Limb from={[-0.1, 0.22, 0.15]} to={[0.1, 0.2, 0.15]} radius={0.014} color="#3A1208" /></> : null}
  </group>
);
