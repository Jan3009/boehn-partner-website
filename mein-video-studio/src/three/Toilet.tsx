import type {ReactNode} from "react";
import * as THREE from "three";
import {oleg} from "../scene-tools";
import {Flames, Smoke} from "./Garden";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

/** Öffnung zeigt nach oben, Sitzhöhe 0.42, Vorderseite nach +z. */
export const Toilet = ({position = [0, 0, 0], foam = 0, time = 0}: {position?: Vec3; foam?: number; time?: number}) => (
  <group position={position}>
    <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.25, 0.15, 0.4, 36]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.15} />
    </mesh>
    <Box size={[0.3, 0.1, 0.42]} position={[0, 0.05, -0.05]} color="#F4F4F2" />
    <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <torusGeometry args={[0.21, 0.045, 14, 40]} />
      <meshStandardMaterial color="#F7F7F5" roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.405, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.18, 32]} />
      <meshStandardMaterial color="#5B8FA8" roughness={0.1} />
    </mesh>
    <Box size={[0.48, 0.44, 0.17]} position={[0, 0.66, -0.34]} color="#FFFFFF" radius={0.04} />
    <Box size={[0.52, 0.05, 0.21]} position={[0, 0.9, -0.34]} color="#F4F4F2" radius={0.02} />
    <Ball position={[0, 0.93, -0.34]} radius={0.04} scale={[1, 0.4, 1]} color="#AEB4BB" roughness={0.2} />
    {Array.from({length: Math.round(foam * 46)}, (_, i) => {
      const a = i * 2.4;
      const r = 0.045 * Math.sqrt(i) * (0.7 + foam * 0.4);
      return <Ball key={i} position={[Math.cos(a) * r, 0.44 + foam * 0.2 - r * 0.4 + Math.sin(time * 9 + i) * 0.02, Math.sin(a) * r]} radius={0.05 + random(i, 3.1) * 0.05} color={i % 4 ? "#F7E9D2" : "#D9B88A"} roughness={0.5} />;
    })}
  </group>
);

/** Oleg in Unterhose auf dem Klo, mit oder ohne Schub. */
export const Rider = ({
  position,
  rotation = [0, 0, 0],
  thrust = 0,
  time,
  scale = 1,
  trousers = false,
  ...person
}: {position: Vec3; rotation?: Vec3; thrust?: number; time: number; scale?: number; trousers?: boolean} & Pick<PersonProps, "mood" | "leftHand" | "rightHand" | "look" | "talk" | "burnt" | "steam">) => (
  <group position={position} rotation={rotation} scale={scale}>
    <Toilet />
    <Person {...oleg} {...person} sitting time={time} pants="#F48FB1" />
    {[-1, 1].map((side) => (
      <group key={side}>
        {[0.16, 0.3].map((z, i) => (
          <group key={z} position={[side * (0.1 + i * 0.05), 0.605, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <Ball position={[-0.016, 0.01, 0]} radius={0.022} scale={[1, 1, 0.4]} color="#D1203A" />
            <Ball position={[0.016, 0.01, 0]} radius={0.022} scale={[1, 1, 0.4]} color="#D1203A" />
            <Ball position={[0, -0.012, 0]} radius={0.022} scale={[1, 1.1, 0.4]} color="#D1203A" />
          </group>
        ))}
        {trousers ? <Ball position={[side * 0.12, 0.15, 0.36]} radius={0.12} scale={[1, 0.55, 1]} color="#3D5A80" roughness={0.95} /> : null}
      </group>
    ))}
    {thrust > 0 ? (
      <group rotation={[0, 0, Math.PI]}>
        <Flames position={[0, -0.03, 0]} size={thrust * 1.5} time={time * 1.6} />
      </group>
    ) : null}
  </group>
);

const tiles = (base: string, joint: string) => (ctx: CanvasRenderingContext2D) => {
  ctx.fillStyle = joint;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = base;
  ctx.fillRect(4, 4, 120, 120);
};

export const Bathroom = ({hole = false, children}: {hole?: boolean; children?: ReactNode}) => {
  const wall = useCanvasTexture([128, 128], tiles("#8FD3CF", "#DDF3F0"), [14, 9]);
  const floor = useCanvasTexture([128, 128], tiles("#F3EBDD", "#C9BBA4"), [10, 7]);
  return (
    <group>
      <Box size={[5, 5, 0.15]} position={[0, 2.5, -0.85]} map={wall} radius={0.005} />
      <Box size={[5, 0.16, 5]} position={[0, -0.08, 1.2]} map={floor} radius={0.005} />
      <Box size={[0.9, 1, 0.05]} position={[-0.85, 1.75, -0.75]} color="#FFFFFF" />
      <Box size={[0.76, 0.86, 0.05]} position={[-0.85, 1.75, -0.73]} color="#BFE3F2" />
      <Limb from={[1.05, 0.75, -0.72]} to={[1.05, 0.75, -0.6]} radius={0.02} color="#AEB4BB" />
      <ToiletRoll position={[1.05, 0.72, -0.58]} />
      {hole ? <Ball position={[0.35, 2.35, -0.76]} radius={0.6} scale={[1, 0.9, 0.03]} color="#22303A" roughness={1} /> : null}
      {children}
    </group>
  );
};

export const ToiletRoll = ({position, rotation = [0, 0, 0], empty = false}: {position: Vec3; rotation?: Vec3; empty?: boolean}) => (
  <group position={position} rotation={rotation}>
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.045, 0.045, 0.24, 28, 1, true]} />
      <meshStandardMaterial color="#B98B5E" side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
    {empty ? null : (
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.22, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={1} />
      </mesh>
    )}
  </group>
);

/** Saugglocke unten, Stiel nach oben. */
export const Plunger = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Limb from={[0, 0.08, 0]} to={[0, 0.7, 0]} radius={0.02} color="#C58B4E" />
    <mesh castShadow>
      <sphereGeometry args={[0.13, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#C8362E" roughness={0.5} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

/** Borsten oben. */
export const Brush = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Limb from={[0, -0.1, 0]} to={[0, 0.45, 0]} radius={0.02} color="#FFFFFF" />
    <Ball position={[0, 0.54, 0]} radius={0.1} scale={[0.9, 1.2, 0.9]} color="#4FA8E0" roughness={1} />
    {Array.from({length: 26}, (_, i) => {
      const a = i * 2.4;
      const y = 0.46 + (i / 26) * 0.18;
      return <Limb key={i} from={[0, y, 0]} to={[Math.cos(a) * 0.13, y, Math.sin(a) * 0.13]} radius={0.009} color="#DFF2FC" />;
    })}
  </group>
);

export const Bottle = ({position, rotation = [0, 0, 0], kind}: {position: Vec3; rotation?: Vec3; kind: "cola" | "schnaps"}) => {
  const cola = kind === "cola";
  const label = useCanvasTexture([512, 160], (ctx) => {
    ctx.fillStyle = cola ? "#D1203A" : "#F4EBCB";
    ctx.fillRect(0, 0, 512, 160);
    ctx.fillStyle = cola ? "#FFFFFF" : "#1B1208";
    ctx.font = "900 62px sans-serif";
    ctx.textAlign = "center";
    for (const x of [128, 384]) ctx.fillText(cola ? "COLA" : "XXX", x, 102);
  });
  return (
    <group position={position} rotation={rotation}>
      <Limb from={[0, -0.1, 0]} to={[0, 0.1, 0]} radius={0.095} color={cola ? "#3A1710" : "#8FD12E"} />
      <mesh>
        <cylinderGeometry args={[0.099, 0.099, 0.14, 32, 1, true]} />
        <meshStandardMaterial map={label} roughness={0.7} />
      </mesh>
      <Limb from={[0, 0.15, 0]} to={[0, 0.28, 0]} radius={0.035} color={cola ? "#3A1710" : "#8FD12E"} />
    </group>
  );
};

/** Garagentor, in das der Schnaps ein Loch gefressen hat. */
export const MeltedGarage = ({time}: {time: number}) => (
  <group>
    <Box size={[6, 4, 0.2]} position={[0, 2, -0.5]} color="#F1DFC5" />
    <Box size={[2.6, 2.3, 0.1]} position={[0, 1.15, -0.38]} color="#FFFFFF" />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} size={[2.4, 0.41, 0.08]} position={[0, 0.24 + i * 0.44, -0.32]} color="#9AA5B1" />)}
    <Ball position={[0.05, 1.25, -0.28]} radius={0.72} scale={[1, 1.1, 0.03]} color="#8FD12E" />
    <Ball position={[0.05, 1.25, -0.26]} radius={0.64} scale={[1, 1.1, 0.03]} color="#14181C" roughness={1} />
    {Array.from({length: 7}, (_, i) => {
      const x = -0.45 + i * 0.17;
      const length = 0.15 + ((time * 0.5 + random(i, 4.1)) % 1) * 0.45;
      return <Limb key={i} from={[x, 0.68, -0.25]} to={[x, 0.68 - length, -0.25]} radius={0.035} color="#8FD12E" />;
    })}
    <Box size={[9, 0.1, 6]} position={[0, -0.05, 2]} color="#B9B4A8" />
    <Smoke position={[0, 1.2, 0]} time={time} width={1} strength={0.4} />
  </group>
);

export const Debris = ({position, t, count = 26}: {position: Vec3; t: number; count?: number}) =>
  t <= 0 ? null : (
    <group position={position}>
      {Array.from({length: count}, (_, i) => {
        const x = (random(i, 12.9) - 0.5) * 3.2 * t;
        const y = (0.6 + random(i, 7.7) * 2.4) * t - 2.6 * t * t;
        return <Box key={i} size={[0.24, 0.12, 0.16]} position={[x, y, (random(i, 3.3) - 0.2) * 1.4 * t]} rotation={[t * 7 + i, t * 5 + i, 0]} color={i % 3 ? "#EADFCB" : "#B5523B"} radius={0.012} />;
      })}
    </group>
  );

/** Bolegs Schlafzimmer, der Boden ist vorn aufgebrochen. */
export const Bedroom = ({children}: {children: ReactNode}) => (
  <group>
    <Box size={[6, 4, 0.1]} position={[0, 2, -1.6]} color="#7C8FC2" />
    {Array.from({length: 24}, (_, i) => <Ball key={i} position={[((i % 6) - 2.5) * 0.7 + (Math.floor(i / 6) % 2) * 0.35, 0.5 + Math.floor(i / 6) * 0.8, -1.54]} radius={0.06} scale={[1, 1, 0.1]} color="#F6E7A1" />)}
    <Box size={[6, 0.15, 3.2]} position={[0, -0.08, -0.1]} color="#8A5A33" />
    <Box size={[1.5, 1.25, 0.12]} position={[0.45, 0.62, -1.45]} color="#6B3F22" radius={0.06} />
    <Box size={[1.35, 0.5, 1.5]} position={[0.45, 0.3, -0.7]} color="#FFFFFF" radius={0.08} />
    <Box size={[1.42, 0.3, 1.0]} position={[0.45, 0.5, -0.42]} color="#D1495B" radius={0.12} />
    <Box size={[0.8, 0.35, 0.16]} position={[0.45, 0.78, -1.3]} color="#F7F4EC" radius={0.08} />
    {children}
  </group>
);

/** Wolken, die an der Kamera vorbei nach unten ziehen. */
export const Clouds = ({time, speed = 3}: {time: number; speed?: number}) => (
  <group>
    {Array.from({length: 9}, (_, i) => {
      const y = 5 - ((time * speed + i * 1.15) % 10.35);
      const x = (random(i, 7.3) - 0.5) * 5.5;
      return (
        <group key={i} position={[x, y, -2.5 - random(i, 4.9) * 3]}>
          {[[-0.4, 0, 0.3], [0, 0.12, 0.42], [0.42, 0, 0.32], [0.1, -0.1, 0.34]].map(([cx, cy, r], n) => <Ball key={n} position={[cx, cy, 0]} radius={r} scale={[1.1, 0.75, 0.8]} color="#FFFFFF" roughness={1} />)}
        </group>
      );
    })}
  </group>
);

export const Pigeon = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position}>
    <Ball position={[0, 0, 0]} radius={0.17} scale={[1.5, 0.85, 0.9]} color="#8E99A8" />
    <Ball position={[0.24, 0.16, 0]} radius={0.11} color="#6F7F96" />
    <Ball position={[0.36, 0.14, 0]} radius={0.035} scale={[1.7, 0.6, 0.8]} color="#F2A23A" />
    <Ball position={[0.28, 0.19, 0.09]} radius={0.045} color="#FFFFFF" />
    <Ball position={[0.3, 0.19, 0.128]} radius={0.018} color="#111111" />
    {[-1, 1].map((side) => (
      <group key={side} rotation={[side * (0.2 + Math.sin(time * 26) * 0.7), 0, 0]}>
        <Ball position={[-0.02, 0.05, side * 0.24]} radius={0.2} scale={[0.75, 0.15, 1.2]} color="#AAB4C2" />
      </group>
    ))}
  </group>
);

/** Offener Doppelsitzer, Nase nach +x; der Pilot sitzt bei x = 0. */
export const Plane = ({position, time, children}: {position: Vec3; time: number; children?: ReactNode}) => (
  <group position={position} rotation={[0, 0, Math.sin(time * 4) * 0.04]}>
    {children}
    <Limb from={[-1.3, 0, 0]} to={[0.7, 0, 0]} radius={0.34} color="#F2B632" />
    <Ball position={[0.95, 0, 0]} radius={0.3} scale={[0.8, 1, 1]} color="#D1362F" />
    <Box size={[0.6, 0.07, 2.6]} position={[0.1, -0.22, 0]} color="#D1362F" />
    <Box size={[0.4, 0.6, 0.06]} position={[-1.45, 0.4, 0]} color="#D1362F" />
    <group position={[1.25, 0, 0]} rotation={[time * 40, 0, 0]}>
      <Box size={[0.04, 1.1, 0.1]} color="#3A3F46" />
    </group>
  </group>
);

/** Nase nach +x. */
export const Missile = ({position, rotation = 0, time}: {position: Vec3; rotation?: number; time: number}) => (
  <group position={position} rotation={[0, 0, rotation]}>
    <Limb from={[-0.35, 0, 0]} to={[0.3, 0, 0]} radius={0.11} color="#5F7A4A" />
    <mesh position={[0.46, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
      <coneGeometry args={[0.112, 0.28, 24]} />
      <meshStandardMaterial color="#D1362F" roughness={0.4} />
    </mesh>
    <Box size={[0.18, 0.42, 0.03]} position={[-0.36, 0, 0]} color="#3F5232" />
    <Box size={[0.18, 0.03, 0.42]} position={[-0.36, 0, 0]} color="#3F5232" />
    <group position={[-0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <Flames position={[0, 0, 0]} size={0.7} time={time} />
    </group>
  </group>
);

export const Explosion = ({position, t, size = 1}: {position: Vec3; t: number; size?: number}) =>
  t <= 0 || t > 0.8 ? null : (
    <group position={position} scale={size}>
      {Array.from({length: 30}, (_, i) => {
        const a = i * 2.4;
        const h = 1 - (2 * (i + 0.5)) / 30;
        const r = (0.25 + random(i, 5.1) * 0.6) * Math.min(1, t * 6) * (1 + t * 0.5);
        const ring = Math.sqrt(1 - h * h);
        return (
          <mesh key={i} position={[Math.cos(a) * ring * r, h * r, Math.sin(a) * ring * r]}>
            <sphereGeometry args={[Math.max(0.001, 0.26 * (1 - t / 0.8)), 16, 12]} />
            <meshBasicMaterial color={["#FFD23A", "#FF6A1A", "#FFF3C4"][i % 3]} />
          </mesh>
        );
      })}
    </group>
  );

export const Stars = () => (
  <group>
    {Array.from({length: 130}, (_, i) => (
      <mesh key={i} position={[(random(i, 12.9) - 0.5) * 22, (random(i, 7.7) - 0.4) * 28, -16]}>
        <sphereGeometry args={[0.02 + random(i, 3.1) * 0.05, 8, 6]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    ))}
  </group>
);

export const Earth = ({position, radius, time}: {position: Vec3; radius: number; time: number}) => (
  <group position={position} rotation={[0.3, time * 0.15, 0]} scale={radius}>
    <Ball position={[0, 0, 0]} radius={1} color="#2F83D6" roughness={0.4} />
    {Array.from({length: 22}, (_, i) => {
      const a = i * 2.4;
      const h = 1 - (2 * (i + 0.5)) / 22;
      const ring = Math.sqrt(1 - h * h);
      return <Ball key={i} position={[Math.cos(a) * ring * 0.86, h * 0.86, Math.sin(a) * ring * 0.86]} radius={0.17 + random(i, 9.1) * 0.13} color={i % 5 ? "#5DAA4E" : "#FFFFFF"} roughness={0.9} />;
    })}
  </group>
);

export const MoonBall = ({position, radius}: {position: Vec3; radius: number}) => (
  <group position={position} scale={radius}>
    <mesh>
      <sphereGeometry args={[1, 64, 48]} />
      <meshStandardMaterial color="#D9D6CC" roughness={1} />
    </mesh>
    {Array.from({length: 40}, (_, i) => {
      const a = i * 2.4;
      const h = 1 - (2 * (i + 0.5)) / 40;
      const ring = Math.sqrt(1 - h * h);
      return <Ball key={i} position={[Math.cos(a) * ring * 0.97, h * 0.97, Math.sin(a) * ring * 0.97]} radius={0.05 + random(i, 9.1) * 0.08} color="#B3AFA3" roughness={1} />;
    })}
  </group>
);

/** Mondboden bei y = 0 mit Erde am Himmel. */
export const MoonGround = ({time, children}: {time: number; children?: ReactNode}) => (
  <group>
    <Stars />
    <Earth position={[-1.7, 4, -9]} radius={1.15} time={time} />
    <Box size={[22, 0.3, 16]} position={[0, -0.15, -1]} color="#CFCBBF" />
    {Array.from({length: 16}, (_, i) => {
      const r = 0.15 + random(i, 5.7) * 0.3;
      return (
        <mesh key={i} position={[(random(i, 12.9) - 0.5) * 7, 0.01, -5 + random(i, 7.1) * 8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <torusGeometry args={[r, r * 0.2, 10, 32]} />
          <meshStandardMaterial color="#B9B4A6" roughness={1} />
        </mesh>
      );
    })}
    {children}
  </group>
);

/** Plumpsklo, Tür nach +z; `rattle` verschiebt die Tür in Metern. */
export const Outhouse = ({position, rattle = 0}: {position: Vec3; rattle?: number}) => {
  const door = useCanvasTexture([200, 400], (ctx) => {
    ctx.fillStyle = "#B9793F";
    ctx.fillRect(0, 0, 200, 400);
    ctx.fillStyle = "#8F5A2A";
    for (const x of [48, 98, 148]) ctx.fillRect(x, 0, 4, 400);
    ctx.fillStyle = "#2B1A14";
    ctx.beginPath();
    ctx.moveTo(100, 130);
    ctx.bezierCurveTo(40, 85, 60, 45, 100, 75);
    ctx.bezierCurveTo(140, 45, 160, 85, 100, 130);
    ctx.fill();
  });
  return (
    <group position={position}>
      <Box size={[1.1, 2, 1]} position={[0, 1, 0]} color="#8F5A2A" />
      <Box size={[1.35, 0.12, 1.3]} position={[0, 2.06, 0.05]} rotation={[0.12, 0, 0]} color="#5F3A1C" />
      <group position={[rattle, 0, 0.53]}>
        <mesh position={[0, 0.93, 0.02]} receiveShadow>
          <planeGeometry args={[0.82, 1.72]} />
          <meshStandardMaterial map={door} roughness={0.9} />
        </mesh>
        <Ball position={[-0.32, 0.95, 0.06]} radius={0.045} color="#E8C14D" roughness={0.2} />
      </group>
    </group>
  );
};

const Sheet = ({size, position, rotation, draw}: {size: [number, number]; position: Vec3; rotation?: Vec3; draw: (ctx: CanvasRenderingContext2D) => void}) => {
  const map = useCanvasTexture([800, Math.round((800 * size[1]) / size[0])], draw);
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial map={map} roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const Newspaper = ({position, rotation}: {position: Vec3; rotation?: Vec3}) => (
  <Sheet
    size={[0.62, 0.42]}
    position={position}
    rotation={rotation}
    draw={(ctx) => {
      ctx.fillStyle = "#F7F2E4";
      ctx.fillRect(0, 0, 800, 542);
      ctx.fillStyle = "#1B1208";
      ctx.textAlign = "center";
      ctx.font = "900 92px serif";
      ctx.fillText("ENTENPOST", 400, 100);
      ctx.fillRect(40, 125, 720, 6);
      ctx.font = "900 74px sans-serif";
      ctx.fillText("IRRER AUF KLO", 400, 220);
      ctx.fillText("GESICHTET", 400, 300);
      ctx.fillStyle = "#A9A292";
      for (let i = 0; i < 6; i++) for (const x of [40, 290, 540]) ctx.fillRect(x, 345 + i * 30, 220, 12);
    }}
  />
);

export const NewsStudio = ({time, banner = "KLO-ALARM", screen, children}: {time: number; banner?: string; screen?: ReactNode; children: ReactNode}) => (
  <group>
    <Box size={[7, 5, 0.1]} position={[0, 2.2, -2.2]} color="#1D3A78" />
    {[-2, -1, 0, 1, 2].map((x) => <Box key={x} size={[0.05, 5, 0.05]} position={[x * 1.1, 2.2, -2.1]} color="#3C67B8" />)}
    <Box size={[1.9, 1.5, 0.08]} position={[0.25, 2.45, -1.6]} color="#FFFFFF" />
    <Box size={[1.78, 1.38, 0.08]} position={[0.25, 2.45, -1.57]} color="#6EC0EE" />
    {screen ?? (
      <Rider position={[0.15 + Math.sin(time * 9) * 0.06, 2.15 + Math.sin(time * 13) * 0.05, -1.35]} rotation={[0, 0.75, -0.2]} scale={0.5} thrust={0.8} time={time} mood="panik" leftHand={[-0.45, 1.6, 0.1]} rightHand={[0.45, 1.6, 0.1]} />
    )}
    <Box size={[2.6, 0.8, 0.5]} position={[0, 0.42, 0.75]} color="#C9D6EA" />
    <Sheet
      size={[1.5, 0.3]}
      position={[0, 0.55, 1.02]}
      draw={(ctx) => {
        ctx.fillStyle = "#D1203A";
        ctx.fillRect(0, 0, 800, 160);
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.font = "900 92px sans-serif";
        ctx.fillText(banner, 400, 113, 760);
      }}
    />
    {children}
  </group>
);

export const Phone = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.1, 0.22, 0.03]} color="#22252B" radius={0.014} />
  </group>
);
