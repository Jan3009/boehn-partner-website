import type {ReactNode} from "react";
import {Explosion} from "./Toilet";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

/** Steht auf der Ebene y = 0 und schaut nach +z. */
export const Spider = ({position, rotation = [0, 0, 0], size = 1, time}: {position: Vec3; rotation?: Vec3; size?: number; time: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Ball position={[0, 0.1, -0.08]} radius={0.1} scale={[1, 0.85, 1.1]} color="#2B2230" roughness={0.35} />
    <Ball position={[0, 0.11, 0.05]} radius={0.065} color="#3A2F42" roughness={0.35} />
    {[-1, 1].map((side) => (
      <group key={side}>
        <Ball position={[side * 0.034, 0.16, 0.085]} radius={0.034} color="#FFFFFF" roughness={0.2} />
        <Ball position={[side * 0.034, 0.168, 0.113]} radius={0.014} color="#111111" />
        {[0, 1, 2, 3].map((n) => {
          const z = 0.09 - n * 0.065;
          const wiggle = Math.sin(time * 9 + n * 1.6 + side) * 0.02;
          const knee: Vec3 = [side * 0.15, 0.2 + wiggle, z + (1.5 - n) * 0.05];
          return (
            <group key={n}>
              <Limb from={[side * 0.05, 0.1, z]} to={knee} radius={0.012} color="#2B2230" />
              <Limb from={knee} to={[side * 0.25, 0.01, z + (1.5 - n) * 0.1]} radius={0.01} color="#2B2230" />
            </group>
          );
        })}
      </group>
    ))}
  </group>
);

const windows = (wall: string) => (ctx: CanvasRenderingContext2D) => {
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(30, 26, 68, 78);
  ctx.fillStyle = "#8CC4E0";
  ctx.fillRect(37, 33, 54, 64);
};

export const WALLS = ["#F2C9A1", "#E8A598", "#A9C7B5", "#F0DA9A", "#B9B6D6"];

export const Building = ({position, size, tone = 0, rotation}: {position: Vec3; size: Vec3; tone?: number; rotation?: Vec3}) => {
  const map = useCanvasTexture([128, 128], windows(WALLS[tone % WALLS.length]), [Math.max(1, Math.round(size[0] / 0.5)), Math.max(1, Math.round(size[1] / 0.6))]);
  return (
    <group position={position} rotation={rotation}>
      <Box size={size} position={[0, size[1] / 2, 0]} map={map} radius={0.01} />
      <Box size={[size[0] + 0.1, 0.1, size[2] + 0.1]} position={[0, size[1] + 0.04, 0]} color="#8B5A4A" />
    </group>
  );
};

export const TownHall = ({position, rotation}: {position: Vec3; rotation?: Vec3}) => {
  const sign = useCanvasTexture([512, 96], (ctx) => {
    ctx.fillStyle = "#F7F1E1";
    ctx.fillRect(0, 0, 512, 96);
    ctx.fillStyle = "#1B1208";
    ctx.font = "900 76px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RATHAUS", 256, 76);
  });
  return (
    <group position={position} rotation={rotation}>
      <Box size={[2.2, 1.3, 1]} position={[0, 0.65, 0]} color="#E9D8B4" />
      <Box size={[2.35, 0.14, 1.15]} position={[0, 1.36, 0]} color="#B5523B" />
      <Box size={[0.6, 1.1, 0.6]} position={[0, 1.95, 0]} color="#E9D8B4" />
      <mesh position={[0, 2.8, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.55, 0.65, 4]} />
        <meshStandardMaterial color="#3E7C6B" />
      </mesh>
      <Ball position={[0, 2.15, 0.3]} radius={0.2} scale={[1, 1, 0.1]} color="#FFFFFF" />
      <Limb from={[0, 2.15, 0.33]} to={[0, 2.28, 0.33]} radius={0.012} color="#111111" />
      <Limb from={[0, 2.15, 0.33]} to={[0.08, 2.11, 0.33]} radius={0.012} color="#111111" />
      {[-0.9, -0.5, 0.5, 0.9].map((x) => <Limb key={x} from={[x, 0.08, 0.6]} to={[x, 1.25, 0.6]} radius={0.07} color="#FFFFFF" />)}
      <Box size={[0.5, 0.8, 0.05]} position={[0, 0.4, 0.51]} color="#7C4B22" />
      <mesh position={[0, 1.08, 0.53]}>
        <planeGeometry args={[0.85, 0.16]} />
        <meshStandardMaterial map={sign} />
      </mesh>
    </group>
  );
};

export const Ground = ({color = "#7DB866"}: {color?: string}) => <Box size={[60, 0.3, 50]} position={[0, -0.15, -12]} color={color} radius={0.01} />;

/** Straße entlang der x-Achse bei z = `z`. */
export const Road = ({z = 0, offset = 0, width = 2.2}: {z?: number; offset?: number; width?: number}) => (
  <group position={[0, 0, z]}>
    <Box size={[60, 0.04, width]} color="#565B63" radius={0.005} />
    {Array.from({length: 24}, (_, i) => <Box key={i} size={[0.7, 0.045, 0.09]} position={[(i - 12) * 1.4 - (offset % 1.4), 0.004, 0]} color="#FFFFFF" radius={0.005} />)}
  </group>
);

/** Häuserzeilen hinter z = -3. */
export const Skyline = ({offset = 0, height = 1}: {offset?: number; height?: number}) => (
  <group>
    {Array.from({length: 18}, (_, i) => {
      const row = i % 2;
      return <Building key={i} tone={i} position={[((i * 1.15 - offset + 300) % 20.7) - 10.3, 0, -3.5 - row * 2.2]} size={[1.0, (1.3 + random(i, 7.7) * 1.9 + row) * height, 1]} />;
    })}
  </group>
);

export const Ruins = ({count = 44, width = 8, depth = 5, z = -1}: {count?: number; width?: number; depth?: number; z?: number}) => (
  <group position={[0, 0, z]}>
    {Array.from({length: count}, (_, i) => {
      const size = 0.12 + random(i, 12.9) * 0.3;
      return <Box key={i} size={[size * 1.5, size, size]} position={[(random(i, 78.2) - 0.5) * width, size * 0.35, (random(i, 37.7) - 0.7) * depth]} rotation={[random(i, 5.1), random(i, 9.4) * 3, random(i, 7.7)]} color={["#EADFCB", "#B5523B", "#8D8780"][i % 3]} radius={0.015} />;
    })}
  </group>
);

/** Rohr zeigt nach +x; `children` sitzen in der Luke. */
export const Tank = ({position, rotation = 0, time = 0, recoil = 0, children}: {position: Vec3; rotation?: number; time?: number; recoil?: number; children?: ReactNode}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[2, 0.42, 1.1]} position={[0, 0.5, 0]} color="#5F7A4A" radius={0.1} />
    {[-0.5, 0.5].map((z) => (
      <group key={z}>
        <Box size={[2.15, 0.42, 0.28]} position={[0, 0.24, z]} color="#3A3F38" radius={0.2} />
        {[-0.75, -0.38, 0, 0.38, 0.75].map((x) => (
          <group key={x} position={[x, 0.23, z + Math.sign(z) * 0.15]} rotation={[0, 0, -time * 6]}>
            <Ball position={[0, 0, 0]} radius={0.15} scale={[1, 1, 0.25]} color="#8A9484" />
            <Box size={[0.24, 0.04, 0.05]} position={[0, 0, Math.sign(z) * 0.03]} color="#3A3F38" />
          </group>
        ))}
      </group>
    ))}
    <group position={[-recoil * 0.2, 0, 0]}>
      {children}
      <Box size={[1, 0.4, 0.85]} position={[-0.1, 0.88, 0]} color="#6E8C57" radius={0.14} />
      <Limb from={[0.35, 0.92, 0]} to={[1.5, 0.98, 0]} radius={0.07} color="#4C6139" />
      <Limb from={[1.42, 0.975, 0]} to={[1.55, 0.982, 0]} radius={0.1} color="#3F5232" />
    </group>
    <Explosion position={[1.75, 1, 0]} t={recoil > 0 ? (1 - recoil) * 0.5 + 0.02 : 0} size={0.8} />
  </group>
);

export const Tv = ({position, broken = false, children}: {position: Vec3; broken?: boolean; children?: ReactNode}) => (
  <group position={position}>
    <Box size={[1.1, 0.45, 0.45]} position={[0, 0.22, 0]} color="#8A5A33" />
    <Box size={[1.15, 0.72, 0.09]} position={[0, 0.88, 0]} color="#22252B" />
    <Box size={[1.05, 0.62, 0.02]} position={[0, 0.88, 0.045]} color={broken ? "#3A4656" : "#6EC0EE"} />
    {broken ? (
      <>
        <Ball position={[0.05, 0.9, 0.055]} radius={0.17} scale={[1, 1, 0.05]} color="#08090B" />
        {Array.from({length: 9}, (_, i) => {
          const a = i * 0.7;
          return <Limb key={i} from={[0.05 + Math.cos(a) * 0.15, 0.9 + Math.sin(a) * 0.15, 0.058]} to={[0.05 + Math.cos(a + 0.2) * 0.3, 0.9 + Math.sin(a + 0.2) * 0.26, 0.058]} radius={0.004} color="#DDEFF8" />;
        })}
      </>
    ) : null}
    {children}
  </group>
);

export const Slipper = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Ball position={[0, 0, 0]} radius={0.16} scale={[0.62, 0.16, 1.15]} color="#7A4B2A" />
    <Ball position={[0, 0.045, 0.07]} radius={0.11} scale={[0.85, 0.6, 1]} color="#C8553D" roughness={0.95} />
  </group>
);

export const Vacuum = ({position, nozzle}: {position: Vec3; nozzle: Vec3}) => (
  <group>
    <group position={position}>
      <Ball position={[0, 0.2, 0]} radius={0.24} scale={[1, 0.8, 1.25]} color="#D1362F" roughness={0.3} />
      {[-1, 1].map((side) => <Ball key={side} position={[side * 0.2, 0.1, -0.12]} radius={0.1} scale={[0.4, 1, 1]} color="#22252B" />)}
    </group>
    <Limb from={[position[0], position[1] + 0.3, position[2]]} to={[(position[0] + nozzle[0]) / 2, Math.max(position[1], nozzle[1]) + 0.25, (position[2] + nozzle[2]) / 2]} radius={0.035} color="#5B626C" />
    <Limb from={[(position[0] + nozzle[0]) / 2, Math.max(position[1], nozzle[1]) + 0.25, (position[2] + nozzle[2]) / 2]} to={nozzle} radius={0.035} color="#5B626C" />
    <Box size={[0.14, 0.1, 0.34]} position={nozzle} color="#22252B" />
  </group>
);

/** Düse zeigt nach -x. */
export const Flamethrower = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Limb from={[0.3, 0, 0]} to={[-0.45, 0.05, 0]} radius={0.035} color="#4C545E" />
    <Limb from={[-0.42, 0.05, 0]} to={[-0.55, 0.06, 0]} radius={0.06} color="#22252B" />
    <Limb from={[0.05, 0, 0]} to={[0.08, -0.16, 0]} radius={0.03} color="#22252B" />
  </group>
);

export const Flag = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Limb from={[0, 0, 0]} to={[0, 2.1, 0]} radius={0.025} color="#E8C14D" />
    {["#1A1A1A", "#D1203A", "#F2C230"].map((color, i) => <Box key={color} size={[0.5, 0.26, 0.03]} position={[0.27, 1.9 - i * 0.26, 0]} color={color} radius={0.005} />)}
  </group>
);

export const Desk = ({position, width = 2.4, color = "#6B3F22"}: {position: Vec3; width?: number; color?: string}) => (
  <group position={position}>
    <Box size={[width, 0.08, 0.7]} position={[0, 0.8, 0]} color={color} />
    <Box size={[width - 0.2, 0.76, 0.5]} position={[0, 0.38, 0]} color={color} />
  </group>
);
