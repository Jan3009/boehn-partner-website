import {useMemo} from "react";
import * as THREE from "three";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

/** Rückwand liegt bei z = 0, die Kamera schaut von vorn hinein. */
export const WALL = {width: 4.4, height: 2.7};

const wallpaper = (base: string, stripe: string, dot: string) => (ctx: CanvasRenderingContext2D) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = stripe;
  ctx.fillRect(0, 0, 64, 256);
  ctx.fillRect(128, 0, 64, 256);
  ctx.fillStyle = dot;
  for (const [x, y] of [[96, 64], [224, 192]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, 15, 28, 0, 0, Math.PI * 2);
    ctx.fill();
  }
};

const planks = (ctx: CanvasRenderingContext2D) => {
  const tones = ["#B9793F", "#A96B35", "#C5854A", "#B27139"];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = tones[i];
    ctx.fillRect(i * 64, 0, 64, 512);
    ctx.fillStyle = "#7C4B22";
    ctx.fillRect(i * 64, 0, 3, 512);
    ctx.fillRect(i * 64, (i * 190) % 512, 64, 4);
  }
};

// Die Form misst Texturkoordinaten in Metern, daher eine Wiederholung je 0,8 m.
const wallRepeat: [number, number] = [1 / 0.8, 1 / 0.8];

const HOLE: [number, number][] = [
  [-1.05, 0.02], [-1.12, 0.5], [-0.92, 0.72], [-1.08, 1.15], [-0.8, 1.42],
  [-0.72, 1.85], [-0.35, 1.9], [-0.1, 2.16], [0.28, 2.02], [0.55, 2.1],
  [0.78, 1.74], [1.02, 1.55], [0.93, 1.08], [1.14, 0.8], [1.0, 0.4], [1.08, 0.02],
];

export const BackWall = ({broken = false}: {broken?: boolean}) => {
  const map = useCanvasTexture([256, 256], wallpaper("#E9C46A", "#E2B350", "#C8553D"), wallRepeat);
  const geometry = useMemo(() => {
    const half = WALL.width / 2;
    const shape = new THREE.Shape([
      new THREE.Vector2(-half, 0),
      new THREE.Vector2(half, 0),
      new THREE.Vector2(half, WALL.height),
      new THREE.Vector2(-half, WALL.height),
    ]);
    if (broken) shape.holes.push(new THREE.Path(HOLE.map(([x, y]) => new THREE.Vector2(x, y))));
    return new THREE.ExtrudeGeometry(shape, {depth: 0.22, bevelEnabled: false});
  }, [broken]);
  return (
    <group>
      <mesh geometry={geometry} position={[0, 0, -0.22]} castShadow receiveShadow>
        <meshStandardMaterial attach="material-0" map={map} roughness={0.9} />
        <meshStandardMaterial attach="material-1" color="#B5523B" roughness={0.95} />
      </mesh>
      {broken ? <Rubble /> : <Box size={[WALL.width, 0.14, 0.04]} position={[0, 0.07, 0.02]} color="#F6EFE0" />}
    </group>
  );
};

const Rubble = () => (
  <group>
    {Array.from({length: 34}, (_, i) => {
      const random = (n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;
      const size = 0.09 + random(12.9) * 0.13;
      const side = random(3.1) < 0.5 ? -1 : 1;
      return (
        <Box
          key={i}
          size={[size * 1.7, size, size]}
          position={[side * (0.35 + random(78.2) * 1.0), size / 2, random(37.7) * 0.75]}
          rotation={[random(5.1) * 0.5, random(9.4) * 3, random(7.7) * 0.5]}
          color={i % 3 === 0 ? "#EADFCB" : "#B5523B"}
          radius={0.012}
        />
      );
    })}
  </group>
);

export const Shell = () => {
  const floor = useCanvasTexture([256, 512], planks, [4, 2]);
  return (
    <group>
      <Box size={[WALL.width + 0.3, 0.16, 3.4]} position={[0, -0.08, 1.5]} map={floor} radius={0.01} />
      {[-1, 1].map((side) => (
        <Box key={side} size={[0.15, WALL.height, 3.2]} position={[side * (WALL.width / 2 + 0.07), WALL.height / 2, 1.4]} color="#E9C46A" radius={0.01} />
      ))}
    </group>
  );
};

/** Porträt einer sehr wichtigen Katze. */
export const Picture = ({position, tilt = 0}: {position: Vec3; tilt?: number}) => {
  const map = useCanvasTexture([320, 400], (ctx) => {
    ctx.fillStyle = "#3E7C6B";
    ctx.fillRect(0, 0, 320, 400);
    ctx.fillStyle = "#7A2E3A";
    ctx.beginPath();
    ctx.ellipse(160, 410, 130, 130, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F08A35";
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(160 + side * 92, 165);
      ctx.lineTo(160 + side * 88, 50);
      ctx.lineTo(160 + side * 18, 105);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(160, 190, 102, 92, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const side of [-1, 1]) {
      ctx.fillStyle = "#FFF6D8";
      ctx.beginPath();
      ctx.ellipse(160 + side * 42, 180, 27, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1B1208";
      ctx.beginPath();
      ctx.arc(160 + side * 36, 186, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#FFF6D8";
      for (const dy of [-10, 8]) {
        ctx.beginPath();
        ctx.moveTo(160 + side * 50, 228);
        ctx.lineTo(160 + side * 125, 225 + dy);
        ctx.stroke();
      }
    }
    ctx.fillStyle = "#D1495B";
    ctx.beginPath();
    ctx.ellipse(160, 216, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F4D35E";
    ctx.beginPath();
    ctx.moveTo(95, 62);
    for (const [x, y] of [[105, 8], [132, 40], [160, 0], [188, 40], [215, 8], [225, 62]]) ctx.lineTo(x, y);
    ctx.fill();
  });
  return (
    <group position={position} rotation={[0, 0, tilt]}>
      <Box size={[0.72, 0.88, 0.06]} color="#8A5A1F" radius={0.025} />
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[0.58, 0.74]} />
        <meshStandardMaterial map={map} roughness={0.8} />
      </mesh>
    </group>
  );
};

export const Water = ({level}: {level: number}) => (
  <mesh position={[0, level / 2, 1.5]}>
    <boxGeometry args={[WALL.width - 0.02, level, 3]} />
    <meshStandardMaterial color="#3FA9DE" transparent opacity={0.55} roughness={0.08} metalness={0.1} />
  </mesh>
);

/** Wasserstrahl aus der Wand; `time` in Sekunden bewegt die Tropfen. */
export const Jet = ({from, level, time}: {from: Vec3; level: number; time: number}) => (
  <group>
    {Array.from({length: 320}, (_, i) => {
      const random = (n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;
      const t = ((i / 320 + time * 1.6) % 1) * 0.75;
      const spread = 0.06 + t * 0.6;
      const y = from[1] + 0.5 * t - 4.2 * t * t;
      if (y < level) return null;
      return (
        <mesh key={i} position={[from[0] + (random(4.3) - 0.5) * spread + t * 0.5, y + (random(8.9) - 0.5) * spread * 0.7, from[2] + t * 2.1]}>
          <sphereGeometry args={[0.014 + random(2.7) * 0.026, 12, 10]} />
          <meshStandardMaterial color="#9ADCF7" roughness={0.05} transparent opacity={0.85} />
        </mesh>
      );
    })}
  </group>
);

export const Duck = ({position, rotation = 0}: {position: Vec3; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Ball position={[0, 0.06, 0]} radius={0.14} scale={[1.25, 0.75, 1]} color="#FFD21F" roughness={0.35} />
    <Ball position={[0.1, 0.22, 0]} radius={0.09} color="#FFD21F" roughness={0.35} />
    <Ball position={[0.195, 0.21, 0]} radius={0.04} scale={[1.3, 0.5, 1]} color="#F2711C" />
    {[-1, 1].map((side) => (
      <Ball key={side} position={[0.155, 0.25, side * 0.05]} radius={0.016} color="#111111" roughness={0.1} />
    ))}
  </group>
);

export const NeighbourRoom = () => {
  const map = useCanvasTexture([256, 256], wallpaper("#8FB9AA", "#7EA999", "#F2D096"), [5, 3.4]);
  return (
    <group position={[0, 0, -0.22]}>
      <Box size={[4.4, 2.7, 0.1]} position={[0, 1.35, -2.1]} map={map} radius={0.01} />
      <Box size={[4.4, 0.16, 2.2]} position={[0, -0.08, -1.05]} color="#7B5B45" radius={0.01} />
      <Limb from={[0, 2.7, -1]} to={[0, 2.15, -1]} radius={0.012} color="#222222" />
      <mesh position={[0, 2.02, -1]} castShadow>
        <coneGeometry args={[0.3, 0.26, 32, 1, true]} />
        <meshStandardMaterial color="#D1495B" side={2} roughness={0.6} />
      </mesh>
      <pointLight position={[0, 1.88, -0.95]} intensity={5} color="#FFD9A0" distance={5} />
      <pointLight position={[0.1, 1.4, 0.15]} intensity={0.9} color="#FFF0DC" distance={3} />
    </group>
  );
};

export const DinnerTable = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[1.15, 0.07, 0.62]} position={[0, 0.72, 0]} color="#F4EFE4" />
    {[-1, 1].map((side) => (
      <Limb key={side} from={[side * 0.48, 0.05, 0.2]} to={[side * 0.48, 0.7, 0.2]} radius={0.035} color="#8A5A33" />
    ))}
    <mesh position={[0, 0.775, 0.06]} castShadow receiveShadow>
      <cylinderGeometry args={[0.21, 0.14, 0.04, 36]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
    </mesh>
    {Array.from({length: 16}, (_, i) => (
      <mesh key={i} position={[Math.sin(i * 2.4) * 0.05, 0.81 + (i % 4) * 0.016, 0.06 + Math.cos(i * 2.4) * 0.05]} rotation={[Math.PI / 2 + Math.sin(i) * 0.35, Math.cos(i * 3) * 0.3, i]}>
        <torusGeometry args={[0.06 + (i % 3) * 0.018, 0.011, 8, 28]} />
        <meshStandardMaterial color="#F5D98B" roughness={0.5} />
      </mesh>
    ))}
    <Ball position={[0, 0.88, 0.06]} radius={0.07} scale={[1, 0.5, 1]} color="#C5301F" />
    <mesh position={[0.4, 0.86, 0.05]} castShadow>
      <cylinderGeometry args={[0.055, 0.05, 0.2, 24]} />
      <meshStandardMaterial color="#F2B632" roughness={0.15} transparent opacity={0.85} />
    </mesh>
    <Ball position={[0.4, 0.97, 0.05]} radius={0.062} scale={[1, 0.5, 1]} color="#FFFDF5" />
  </group>
);
