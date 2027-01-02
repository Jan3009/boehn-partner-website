import type {ReactNode} from "react";
import {Building, WALLS} from "./City";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

/** Ein Hüpfer je Schlag der Musik (164 Schläge pro Minute). */
export const bounce = (t: number) => Math.abs(Math.sin((Math.PI * t * 164) / 60));

export const Googly = ({position, size = 1, look = [0, 0]}: {position: Vec3; size?: number; look?: [number, number]}) => (
  <group position={position} scale={size}>
    {[-1, 1].map((side) => (
      <group key={side}>
        <Ball position={[side * 0.13, 0, 0]} radius={0.12} color="#FFFFFF" roughness={0.2} />
        <Ball position={[side * 0.13 + look[0] * 0.04, look[1] * 0.04, 0.095]} radius={0.05} color="#111111" />
      </group>
    ))}
  </group>
);

export const Radio = ({position, size = 1, time}: {position: Vec3; size?: number; time: number}) => (
  <group position={position} rotation={[0, 0, Math.sin(time * 17) * 0.05]} scale={size}>
    <Box size={[0.5, 0.3, 0.16]} position={[0, 0.15, 0]} color="#C8553D" radius={0.05} />
    <Ball position={[-0.12, 0.15, 0.08]} radius={0.1 + bounce(time) * 0.012} scale={[1, 1, 0.2]} color="#3A2A22" />
    <Ball position={[0.13, 0.18, 0.08]} radius={0.045} scale={[1, 1, 0.5]} color="#F4E7CF" />
    <Limb from={[0.2, 0.3, 0]} to={[0.36, 0.62, 0]} radius={0.009} color="#C9CED4" />
  </group>
);

export const Notes = ({position, time, count = 6, color = "#3B2A80"}: {position: Vec3; time: number; count?: number; color?: string}) => (
  <group position={position}>
    {Array.from({length: count}, (_, i) => {
      const p = (time * 0.7 + i / count) % 1;
      return (
        <group key={i} position={[Math.sin(i * 2.4 + p * 4) * (0.15 + p * 0.5), p * 1.3, 0.05 * i]} rotation={[0, 0, Math.sin(time * 6 + i) * 0.3]} scale={Math.sin(p * Math.PI)}>
          <Ball position={[0, 0, 0]} radius={0.06} scale={[1.25, 0.85, 0.6]} color={color} />
          <Limb from={[0.06, 0.01, 0]} to={[0.06, 0.24, 0]} radius={0.012} color={color} />
          <Limb from={[0.06, 0.24, 0]} to={[0.15, 0.17, 0]} radius={0.018} color={color} />
        </group>
      );
    })}
  </group>
);

const dialAngle = (value: number) => ((225 - 27 * value) * Math.PI) / 180;

/** Lautstärkeregler von 0 bis 11, Mittelpunkt bei `position`. */
export const Dial = ({position, value}: {position: Vec3; value: number}) => {
  const map = useCanvasTexture([1024, 1024], (ctx) => {
    ctx.fillStyle = "#2B2F36";
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i <= 11; i++) {
      const a = dialAngle(i);
      ctx.fillStyle = i === 11 ? "#FF3B2F" : "#FFFFFF";
      ctx.font = `900 ${i === 11 ? 150 : 88}px sans-serif`;
      ctx.fillText(String(i), 512 + Math.cos(a) * 415, 512 - Math.sin(a) * 415);
    }
  });
  const a = dialAngle(value);
  return (
    <group position={position}>
      <mesh position={[0, 0, -0.06]} receiveShadow><planeGeometry args={[2.2, 2.2]} /><meshStandardMaterial map={map} /></mesh>
      <Box size={[4, 7, 0.1]} position={[0, 0, -0.13]} color="#2B2F36" />
      <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.56, 0.62, 0.3, 40]} /><meshStandardMaterial color="#C9CED4" metalness={0.3} roughness={0.35} /></mesh>
      <Limb from={[Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.26]} to={[Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0.26]} radius={0.045} color="#D1203A" />
      {[1.6, 2.6].map((offset) => <Ball key={offset} position={[Math.cos(a + offset) * 0.62, Math.sin(a + offset) * 0.62, 0.3]} radius={0.17} color="#F0B48C" />)}
      <Limb from={[Math.cos(a + 2.1) * 0.75, Math.sin(a + 2.1) * 0.75, 0.42]} to={[Math.cos(a + 2.1) * 0.95, -2.6, 1.0]} radius={0.16} color="#F0B48C" />
    </group>
  );
};

export const Speaker = ({position, size = 1, time, rotation = 0}: {position: Vec3; size?: number; time: number; rotation?: number}) => {
  const beat = 1 + bounce(time) * 0.14;
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={size}>
      <Box size={[0.9, 1.3, 0.55]} position={[0, 0.65, 0]} color="#30343C" radius={0.05} />
      {[[0.42, 0.34], [1.0, 0.2]].map(([y, r]) => (
        <group key={y} position={[0, y, 0.27]}>
          <Ball position={[0, 0, 0]} radius={r} scale={[beat, beat, 0.15]} color="#11131A" />
          <Ball position={[0, 0, 0.03]} radius={r * 0.72} scale={[beat, beat, 0.2 * beat]} color="#6B7280" />
          <Ball position={[0, 0, 0.1 * beat]} radius={r * 0.3} scale={[1, 1, 0.4]} color="#F2C230" />
        </group>
      ))}
    </group>
  );
};

/** Schallringe laufen von `position` in Richtung +z der Gruppe. */
export const Rings = ({position, rotation = [0, 0, 0], time, color = "#FFFFFF", size = 1, reach = 3}: {position: Vec3; rotation?: Vec3; time: number; color?: string; size?: number; reach?: number}) => (
  <group position={position} rotation={rotation}>
    {[0, 1, 2, 3].map((i) => {
      const p = (time * 1.9 + i / 4) % 1;
      return <mesh key={i} position={[0, 0, p * reach]} scale={(0.15 + p) * size}><torusGeometry args={[0.8, 0.035, 10, 48]} /><meshStandardMaterial color={color} transparent opacity={1 - p} /></mesh>;
    })}
  </group>
);

export const Shards = ({position, t, count = 40, color = "#BFE9FA", spread = 2.4}: {position: Vec3; t: number; count?: number; color?: string; spread?: number}) =>
  t <= 0 ? null : (
    <group position={position}>
      {Array.from({length: count}, (_, i) => {
        const a = random(i, 7.3) * Math.PI * 2;
        const v = (0.3 + random(i, 3.1)) * spread;
        return (
          <mesh key={i} position={[Math.cos(a) * v * t, Math.sin(a) * v * t - t * t * 1.4, (0.4 + random(i, 5.5) * 2) * t]} rotation={[t * 9 + i, t * 7, i]}>
            <circleGeometry args={[0.07 + random(i, 9.1) * 0.13, 3]} />
            <meshStandardMaterial color={color} side={2} roughness={0.05} />
          </mesh>
        );
      })}
    </group>
  );

/** Künstliches Gebiss mit Steppbeinen. */
export const Teeth = ({position, time}: {position: Vec3; time: number}) => {
  const open = bounce(time) * 0.13;
  return (
    <group position={[position[0] + Math.sin(time * 7) * 0.16, position[1] + bounce(time) * 0.16, position[2]]} rotation={[0, Math.sin(time * 5) * 0.5, Math.sin(time * 9) * 0.18]}>
      {[1, -1].map((side) => (
        <group key={side} position={[0, 0.3 + side * (0.075 + open), 0]}>
          <Ball position={[0, side * 0.045, -0.02]} radius={0.23} scale={[1, 0.36, 0.8]} color="#F0788C" roughness={0.3} />
          {[-3, -2, -1, 0, 1, 2, 3].map((n) => <Box key={n} size={[0.055, 0.1, 0.05]} position={[n * 0.058, -side * 0.035, 0.17 - n * n * 0.011]} color="#FFFDF4" radius={0.018} />)}
        </group>
      ))}
      {[-1, 1].map((side) => {
        const kick = Math.max(0, Math.sin(time * 16 + side)) * 0.1;
        return (
          <group key={side}>
            <Limb from={[side * 0.1, 0.16 - open, 0]} to={[side * 0.13, 0.05 + kick, 0.02]} radius={0.016} color="#F0788C" />
            <Ball position={[side * 0.14, 0.03 + kick, 0.05]} radius={0.05} scale={[0.9, 0.6, 1.5]} color="#1B1B22" roughness={0.15} />
          </group>
        );
      })}
    </group>
  );
};

/** Schalltrichter zeigt nach -x oben. */
export const Tuba = ({position, puff = 0}: {position: Vec3; puff?: number}) => (
  <group position={position}>
    <mesh castShadow><torusGeometry args={[0.24, 0.075, 16, 40]} /><meshStandardMaterial color="#E8B93C" metalness={0.45} roughness={0.25} /></mesh>
    <Limb from={[0.2, -0.05, 0.05]} to={[0.12, 0.36, 0.0]} radius={0.03} color="#E8B93C" />
    <group position={[-0.28, 0.25, 0.05]} rotation={[0, 0, 0.85]} scale={1 + puff * 0.18}>
      <mesh position={[0, 0.18, 0]} castShadow><cylinderGeometry args={[0.36, 0.07, 0.5, 36, 1, true]} /><meshStandardMaterial color="#E8B93C" metalness={0.45} roughness={0.25} side={2} /></mesh>
      <mesh position={[0, 0.43, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.36, 0.025, 12, 40]} /><meshStandardMaterial color="#FFD76A" /></mesh>
    </group>
    {[-0.07, 0.01, 0.09].map((x) => <Limb key={x} from={[x, 0.02, 0.07]} to={[x, 0.15, 0.07]} radius={0.02} color="#FFF3C4" />)}
  </group>
);

export const PowerPlant = ({position, glow}: {position: Vec3; glow: number}) => (
  <group position={position}>
    {[-0.75, 0.75].map((x) => (
      <mesh key={x} position={[x, 1, 0]} castShadow>
        <latheGeometry args={[[[0.62, -1], [0.5, -0.4], [0.42, 0.2], [0.44, 0.7], [0.5, 1]].map(([r, y]) => ({x: r, y}) as never), 36]} />
        <meshStandardMaterial color="#D8D5CC" side={2} emissive="#7CFF4A" emissiveIntensity={glow * 0.5} />
      </mesh>
    ))}
    <Box size={[1.5, 0.6, 0.8]} position={[0, 0.3, 0.55]} color="#B9B5A8" />
    <Box size={[0.5, 0.42, 0.06]} position={[0, 0.34, 0.96]} color="#FFFFFF" />
    {[-0.09, 0.09].map((x) => <Ball key={x} position={[x, 0.34, 0.985]} radius={0.04} scale={[1, 1, 0.3]} color="#111111" />)}
  </group>
);

/** Stecker zeigt nach -z. */
export const Plug = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[0.42, 0.36, 0.34]} color="#22252B" radius={0.08} />
    {[-0.09, 0.09].map((x) => <Limb key={x} from={[x, 0, -0.15]} to={[x, 0, -0.38]} radius={0.032} color="#C9CED4" />)}
    <Limb from={[0, 0, 0.15]} to={[0.5, -0.5, 1.2]} radius={0.06} color="#22252B" />
  </group>
);

/** Hochhaus von hinten, das im Takt mit dem Hintern wackelt. */
export const TwerkTower = ({position, tone, time, height = 2.3}: {position: Vec3; tone: number; time: number; height?: number}) => {
  const shake = Math.sin(time * 34 + tone);
  return (
    <group position={[position[0], position[1] + bounce(time) * 0.12, position[2]]} rotation={[0.16 + shake * 0.05, Math.sin(time * 4 + tone) * 0.15, Math.sin(time * 8.6 + tone) * 0.07]}>
      <Building position={[0, 0.5, 0]} size={[1.05, height, 0.9]} tone={tone} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Ball position={[side * 0.25, 0.78 + shake * side * 0.08 + Math.abs(shake) * 0.05, 0.42]} radius={0.33} scale={[0.95, 1 + shake * side * 0.1, 0.85]} color={["#FF3D8B", "#3E6FE0", "#F2C230"][tone % 3]} roughness={0.35} />
          <Limb from={[side * 0.26, 0.6, 0]} to={[side * 0.33, 0.1, 0.05]} radius={0.1} color={WALLS[tone % WALLS.length]} />
          <Ball position={[side * 0.34, 0.07, 0.12]} radius={0.15} scale={[0.85, 0.5, 1.3]} color="#D1203A" />
          <Limb from={[side * 0.5, height * 0.75, 0.1]} to={[side * 0.68, 0.95, 0.35]} radius={0.06} color={WALLS[tone % WALLS.length]} />
        </group>
      ))}
    </group>
  );
};

export const PoliceCar = ({position, time}: {position: Vec3; time: number}) => (
  <group position={[position[0], position[1] + bounce(time) * 0.14, position[2]]} rotation={[0, 0.4, Math.sin(time * 8.6) * 0.06]}>
    <Box size={[2, 0.5, 0.95]} position={[0, 0.48, 0]} color="#F4F6F8" radius={0.14} />
    <Box size={[2.02, 0.16, 0.97]} position={[0, 0.48, 0]} color="#1F5FB8" radius={0.05} />
    <Box size={[1.1, 0.45, 0.85]} position={[-0.05, 0.9, 0]} color="#BFE3F2" radius={0.14} />
    <Box size={[0.95, 0.06, 0.8]} position={[-0.05, 1.13, 0]} color="#F4F6F8" />
    {[-0.17, 0.17].map((x, i) => <Ball key={x} position={[x - 0.05, 1.22, 0]} radius={0.11} color={Math.floor(time * 9) % 2 === i ? "#3EA0FF" : "#173E78"} roughness={0.1} />)}
    {[-0.62, 0.62].map((x) => [-0.46, 0.46].map((z) => <Ball key={`${x}${z}`} position={[x, 0.23, z]} radius={0.23} scale={[1, 1, 0.4]} color="#22252B" />))}
  </group>
);

const Heart = ({position, size}: {position: Vec3; size: number}) => (
  <group position={position} scale={size}>
    {[-0.4, 0.4].map((x) => <Ball key={x} position={[x, 0.3, 0]} radius={0.5} scale={[1, 1, 0.35]} color="#E5304F" />)}
    <mesh rotation={[0, 0, Math.PI / 4]} position={[0, -0.12, 0]}><boxGeometry args={[0.85, 0.85, 0.3]} /><meshStandardMaterial color="#E5304F" /></mesh>
  </group>
);

/** Beine im Spagat auf Bodenhöhe, `ripped` zeigt die Herzchenhose. */
export const Splits = ({ripped}: {ripped: boolean}) => (
  <group>
    {[-1, 1].map((side) => (
      <group key={side}>
        <Limb from={[side * 0.1, 0.13, 0.04]} to={[side * 0.72, 0.11, 0.1]} radius={0.1} color="#26324A" />
        <Ball position={[side * 0.88, 0.13, 0.12]} radius={0.1} scale={[1.3, 0.8, 1]} color="#16181D" roughness={0.15} />
      </group>
    ))}
    {ripped ? (
      <group>
        <Ball position={[0, 0.17, 0.08]} radius={0.27} scale={[1.15, 0.72, 0.95]} color="#FFFFFF" />
        {[[-0.14, 0.2], [0.13, 0.22], [0, 0.09]].map(([x, y]) => <Heart key={x} position={[x, y, 0.33 - Math.abs(x) * 0.25]} size={0.05} />)}
      </group>
    ) : null}
  </group>
);

export const PartyMountain = ({position, time, size = 1, color = "#7D8794", children}: {position: Vec3; time: number; size?: number; color?: string; children?: ReactNode}) => (
  <group position={[position[0], position[1] + bounce(time) * 0.55, position[2]]} rotation={[0, 0, Math.sin(time * 8.6) * 0.16]} scale={[size, size * (0.88 + bounce(time) * 0.2), size]}>
    <mesh position={[0, 0.9, 0]} castShadow><coneGeometry args={[0.95, 1.8, 8]} /><meshStandardMaterial color={color} flatShading roughness={1} /></mesh>
    <mesh position={[0, 1.55, 0]} castShadow><coneGeometry args={[0.285, 0.54, 8]} /><meshStandardMaterial color="#FFFFFF" flatShading /></mesh>
    <Googly position={[0, 0.95, 0.5]} size={1.1} />
    <Ball position={[0, 0.62, 0.66]} radius={0.15} scale={[1.2, 0.5 + bounce(time), 0.5]} color="#5A1414" />
    {[-1, 1].map((side) => <Limb key={side} from={[side * 0.5, 0.75, 0.2]} to={[side * 0.95, 1.35 + Math.sin(time * 17 + side * 2) * 0.25, 0.3]} radius={0.07} color={color} />)}
    {children}
  </group>
);

export const Confetti = ({position, time, count = 90, force = 1}: {position: Vec3; time: number; count?: number; force?: number}) => (
  <group position={position}>
    {Array.from({length: count}, (_, i) => {
      const p = (time * 0.75 + random(i, 12.9)) % 1;
      const a = random(i, 7.1) * Math.PI * 2;
      const r = (0.25 + random(i, 3.9) * 1.9) * p * force;
      return (
        <mesh key={i} position={[Math.cos(a) * r, (p * 4.2 - p * p * 4.4) * force * (0.7 + random(i, 5.3) * 0.6), Math.sin(a) * r * 0.7]} rotation={[time * 8 + i, time * 6, i]}>
          <planeGeometry args={[0.2, 0.12]} />
          <meshStandardMaterial color={["#FF4D6D", "#FFD21F", "#39C0ED", "#7ED957", "#B66DFF", "#FFFFFF"][i % 6]} side={2} />
        </mesh>
      );
    })}
  </group>
);

export const Volcano = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position} scale={[1 + bounce(time) * 0.05, 1 - bounce(time) * 0.06, 1]}>
    <mesh position={[0, 0.9, 0]} castShadow><cylinderGeometry args={[0.45, 1.5, 1.8, 10]} /><meshStandardMaterial color="#6B4A3E" flatShading roughness={1} /></mesh>
    <Ball position={[0, 1.79, 0]} radius={0.43} scale={[1, 0.25, 1]} color="#FF6A1F" roughness={0.3} />
    {[0, 1, 2, 3].map((i) => <Limb key={i} from={[-0.3 + i * 0.2, 1.78, 0.38]} to={[-0.42 + i * 0.28, 1.15 - (i % 2) * 0.25, 0.85]} radius={0.07} color="#FF6A1F" />)}
    <Googly position={[0, 1.22, 0.9]} size={1.5} look={[0, 1]} />
    <Limb from={[-0.15, 0.9, 1.08]} to={[0.15, 0.9, 1.08]} radius={0.04} color="#3A1F18" />
  </group>
);

/** Außerirdischer vom Ordnungsamt, schaut nach +z. */
export const Alien = ({position, rotation = 0, time, talk = 0, clipboard = false}: {position: Vec3; rotation?: number; time: number; talk?: number; clipboard?: boolean}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Ball position={[0, 0.62, 0]} radius={0.24} scale={[1, 1.35, 0.85]} color="#FF7A1F" />
    {[0.5, 0.74].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.88, 1]}><torusGeometry args={[0.232, 0.026, 10, 36]} /><meshStandardMaterial color="#F4FF8A" emissive="#D8FF3A" emissiveIntensity={0.4} /></mesh>)}
    {[-1, 1].map((side) => (
      <group key={side}>
        <Limb from={[side * 0.1, 0.35, 0]} to={[side * 0.12, 0.06, 0]} radius={0.05} color="#7BD46A" />
        <Ball position={[side * 0.13, 0.04, 0.06]} radius={0.08} scale={[1, 0.5, 1.5]} color="#7BD46A" />
        <Ball position={[side * 0.16, 1.36, 0.27]} radius={0.135} scale={[0.85, 1.25, 0.5]} rotation={[0, 0, side * 0.45]} color="#12121A" roughness={0.05} />
        <Ball position={[side * 0.13, 1.42, 0.335]} radius={0.026} color="#FFFFFF" />
        <Limb from={[side * 0.12, 1.62, 0]} to={[side * 0.2, 1.88 + Math.sin(time * 5 + side) * 0.02, 0]} radius={0.016} color="#7BD46A" />
        <Ball position={[side * 0.2, 1.9 + Math.sin(time * 5 + side) * 0.02, 0]} radius={0.05} color="#F4FF8A" />
      </group>
    ))}
    <Ball position={[0, 1.33, 0]} radius={0.36} scale={[1.05, 0.95, 0.9]} color="#7BD46A" />
    <Ball position={[0, 1.13, 0.29]} radius={0.055} scale={[1.3, 0.25 + talk, 0.5]} color="#2D5A24" />
    <Limb from={[-0.2, 0.82, 0]} to={[-0.34, 0.6, 0.15]} radius={0.045} color="#7BD46A" />
    <Limb from={[0.2, 0.82, 0]} to={clipboard ? [0.28, 0.82, 0.34] : [0.34, 0.6, 0.15]} radius={0.045} color="#7BD46A" />
    {clipboard ? <Clipboard position={[0.24, 0.9, 0.42]} /> : null}
  </group>
);

const Clipboard = ({position}: {position: Vec3}) => {
  const map = useCanvasTexture([320, 400], (ctx) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, 320, 400);
    ctx.fillStyle = "#D1203A";
    ctx.textAlign = "center";
    ctx.font = "900 52px sans-serif";
    ctx.fillText("ANZEIGE", 160, 80);
    ctx.fillStyle = "#1B1208";
    ctx.font = "900 46px sans-serif";
    ctx.fillText("ZU LAUT", 160, 150);
    ctx.fillStyle = "#9AA0A8";
    for (let y = 195; y < 340; y += 34) ctx.fillRect(36, y, 248, 8);
  });
  return (
    <group position={position} rotation={[-0.2, 0, 0.06]}>
      <Box size={[0.4, 0.5, 0.025]} color="#8A5A33" />
      <mesh position={[0, -0.01, 0.016]}><planeGeometry args={[0.35, 0.44]} /><meshStandardMaterial map={map} /></mesh>
      <Box size={[0.14, 0.05, 0.04]} position={[0, 0.24, 0.01]} color="#AEB4BB" />
    </group>
  );
};

export const Ufo = ({position, time, size = 1}: {position: Vec3; time: number; size?: number}) => (
  <group position={position} rotation={[0.12, 0, Math.sin(time * 4) * 0.08]} scale={size}>
    <Ball position={[0, 0.1, 0]} radius={0.5} scale={[1, 0.9, 1]} color="#A8E8F5" roughness={0.05} />
    <Ball position={[0, 0, 0]} radius={1.2} scale={[1, 0.22, 1]} color="#B7BECB" roughness={0.25} />
    {Array.from({length: 10}, (_, i) => {
      const a = (i / 10) * Math.PI * 2 + time;
      return <Ball key={i} position={[Math.cos(a) * 0.98, -0.1, Math.sin(a) * 0.98]} radius={0.09} color={(i + Math.floor(time * 8)) % 2 ? "#FF4D6D" : "#FFE24A"} />;
    })}
  </group>
);

/** Sonne mit Gesicht, Hut und Koffer. */
export const Sun = ({position, time, talk = 0, packed = false}: {position: Vec3; time: number; talk?: number; packed?: boolean}) => (
  <group position={position} rotation={[0, 0, Math.sin(time * 9) * (packed ? 0.1 : 0.02)]}>
    <mesh><sphereGeometry args={[0.85, 48, 32]} /><meshStandardMaterial color="#FFC928" emissive="#FF9A1F" emissiveIntensity={0.45} /></mesh>
    {Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <mesh key={i} position={[Math.cos(a) * 1.05, Math.sin(a) * 1.05, -0.1]} rotation={[0, 0, a - Math.PI / 2]}><coneGeometry args={[0.14, 0.36, 5]} /><meshStandardMaterial color="#FFB01F" emissive="#FF8A1F" emissiveIntensity={0.4} /></mesh>;
    })}
    <Googly position={[0, 0.16, 0.76]} size={1.7} look={[0, 0.2]} />
    {[-1, 1].map((side) => <Limb key={side} from={[side * 0.08, 0.4, 0.84]} to={[side * 0.4, 0.5, 0.72]} radius={0.035} color="#9A5A0F" />)}
    <Ball position={[0, -0.28, 0.79]} radius={0.15} scale={[1.2, 0.25 + talk, 0.4]} color="#6E2410" />
    {packed ? (
      <>
        <mesh position={[0, 0.86, 0.1]} rotation={[0.1, 0, 0]}><cylinderGeometry args={[0.62, 0.62, 0.05, 32]} /><meshStandardMaterial color="#5B4636" /></mesh>
        <mesh position={[0, 1.05, 0.08]} rotation={[0.1, 0, 0]}><cylinderGeometry args={[0.34, 0.38, 0.4, 32]} /><meshStandardMaterial color="#5B4636" /></mesh>
        <Limb from={[0.72, -0.25, 0.4]} to={[0.92, -0.72, 0.6]} radius={0.06} color="#FFC928" />
        <group position={[0.92, -1.05, 0.6]}>
          <Box size={[0.62, 0.44, 0.2]} color="#8A5A33" radius={0.05} />
          <mesh position={[0, 0.24, 0]}><torusGeometry args={[0.1, 0.025, 10, 24]} /><meshStandardMaterial color="#3A2A1C" /></mesh>
          {[-0.2, 0.2].map((x) => <Box key={x} size={[0.05, 0.45, 0.21]} position={[x, 0, 0]} color="#C99A5B" />)}
        </group>
      </>
    ) : null}
  </group>
);

export const CampingChair = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[0.66, 0.06, 0.5]} position={[0, 0.36, 0.06]} color="#D1495B" />
    <Box size={[0.66, 0.6, 0.06]} position={[0, 0.78, -0.24]} color="#D1495B" />
    {[-0.34, 0.34].map((x) => (
      <group key={x}>
        <Limb from={[x, 0, 0.32]} to={[x, 1.05, -0.28]} radius={0.022} color="#DDE2E7" />
        <Limb from={[x, 0, -0.3]} to={[x, 0.62, 0.32]} radius={0.022} color="#DDE2E7" />
      </group>
    ))}
  </group>
);

export const TeaCup = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position}>
    <mesh castShadow><cylinderGeometry args={[0.085, 0.06, 0.13, 28]} /><meshStandardMaterial color="#FFFFFF" roughness={0.2} /></mesh>
    <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.075, 0.075, 0.02, 28]} /><meshStandardMaterial color="#A5601F" /></mesh>
    {[0, 1, 2].map((i) => {
      const p = (time * 0.5 + i / 3) % 1;
      return <mesh key={i} position={[Math.sin(time * 2 + i) * 0.03, 0.1 + p * 0.3, 0]}><sphereGeometry args={[0.03 + p * 0.04, 12, 10]} /><meshStandardMaterial color="#FFFFFF" transparent opacity={0.22 * (1 - p)} /></mesh>;
    })}
  </group>
);

/** Mundstück bei 0, Trichter nach +x. */
export const Trumpet = ({position, rotation = [0, 0, 0], size = 1, blow = 0}: {position: Vec3; rotation?: Vec3; size?: number; blow?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Limb from={[0, 0, 0]} to={[0.5, 0, 0]} radius={0.018} color="#F2C23A" />
    <mesh position={[0.26, -0.05, 0]} scale={[1.9, 0.8, 1]}><torusGeometry args={[0.07, 0.014, 10, 30]} /><meshStandardMaterial color="#F2C23A" metalness={0.4} roughness={0.25} /></mesh>
    {[0.2, 0.26, 0.32].map((x) => <Limb key={x} from={[x, -0.06, 0]} to={[x, 0.07, 0]} radius={0.016} color="#FFF1B8" />)}
    <mesh position={[0.6, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1 + blow * 0.6, 1, 1 + blow * 0.6]}><cylinderGeometry args={[0.15, 0.02, 0.24, 32, 1, true]} /><meshStandardMaterial color="#F2C23A" metalness={0.4} roughness={0.25} side={2} /></mesh>
  </group>
);

/** Risse im Bild, `grow` 0 bis 1. */
export const Cracks = ({z, grow}: {z: number; grow: number}) => (
  <group position={[0, 0, z]}>
    {Array.from({length: 13}, (_, i) => {
      const a = (i / 13) * Math.PI * 2;
      let from: Vec3 = [0, 0, 0];
      return [0, 1, 2, 3].map((n) => {
        if (grow < n / 4) return null;
        const reach = 0.35 + n * 0.45;
        const bend = a + (random(i * 4 + n, 9.7) - 0.5) * 0.5;
        const to: Vec3 = [Math.cos(bend) * reach, Math.sin(bend) * reach, 0];
        const line = <Limb key={`${i}${n}`} from={from} to={to} radius={0.011} color="#FFFFFF" />;
        from = to;
        return line;
      });
    })}
  </group>
);
