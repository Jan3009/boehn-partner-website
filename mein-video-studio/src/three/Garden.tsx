import {type ReactNode, useMemo} from "react";
import * as THREE from "three";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

const random = (i: number, n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;

export const Flames = ({position, size = 1, time}: {position: Vec3; size?: number; time: number}) =>
  size <= 0.02 ? null : (
    <group position={position} scale={size}>
      {Array.from({length: 7}, (_, i) => {
        const height = 0.35 + random(i, 7.1) * 0.25 + Math.sin(time * 17 + i * 2.1) * 0.1;
        const x = (i - 3) * 0.085 + Math.sin(time * 9 + i) * 0.015;
        const z = (random(i, 3.3) - 0.5) * 0.16;
        return (
          <group key={i} position={[x, height / 2, z]} rotation={[0, 0, Math.sin(time * 11 + i * 1.7) * 0.16]}>
            <mesh>
              <coneGeometry args={[0.11, height, 14]} />
              <meshBasicMaterial color="#FF6A1A" />
            </mesh>
            <mesh position={[0, -height * 0.14, 0.06]}>
              <coneGeometry args={[0.065, height * 0.62, 14]} />
              <meshBasicMaterial color="#FFD23A" />
            </mesh>
          </group>
        );
      })}
    </group>
  );

export const Smoke = ({position, time, width = 1, strength = 0.5, count = 14}: {position: Vec3; time: number; width?: number; strength?: number; count?: number}) => (
  <group position={position}>
    {Array.from({length: count}, (_, i) => {
      const life = (random(i, 12.9) + time * 0.45) % 1;
      return (
        <mesh key={i} position={[(random(i, 3.7) - 0.5) * width + Math.sin(time + i) * 0.06, life * 1.7, (random(i, 5.3) - 0.5) * 0.4]}>
          <sphereGeometry args={[0.1 + life * 0.24, 16, 12]} />
          <meshStandardMaterial color="#8F8B88" transparent opacity={strength * (1 - life)} depthWrite={false} roughness={1} />
        </mesh>
      );
    })}
  </group>
);

const FENCE_Z = -1.7;

const Fence = ({burnt}: {burnt: boolean}) => (
  <group position={[0, 0, FENCE_Z]}>
    {Array.from({length: 23}, (_, i) => {
      const height = burnt ? 0.12 + random(i, 8.7) * 0.5 : 1.35;
      if (burnt && random(i, 4.4) < 0.3) return null;
      return (
        <Box key={i} size={[0.2, height, 0.05]} position={[(i - 11) * 0.25, height / 2, 0]} rotation={[0, 0, burnt ? (random(i, 6.1) - 0.5) * 0.35 : 0]} color={burnt ? "#2B2624" : i % 2 ? "#F4E7CF" : "#EAD9BA"} />
      );
    })}
    {burnt ? null : [0.35, 1.0].map((y) => <Box key={y} size={[5.8, 0.09, 0.05]} position={[0, y, -0.05]} color="#D9C49E" />)}
  </group>
);

const Hedge = ({burnt}: {burnt: boolean}) => (
  <group position={[-1.05, 0, -1.15]}>
    {Array.from({length: burnt ? 9 : 30}, (_, i) =>
      burnt ? (
        <Limb key={i} from={[(i - 4) * 0.24, 0, 0]} to={[(i - 4) * 0.24 + (random(i, 2.2) - 0.5) * 0.2, 0.25 + random(i, 5.5) * 0.35, 0]} radius={0.018} color="#2B2624" />
      ) : (
        <Ball key={i} position={[((i % 10) - 4.5) * 0.24, 0.2 + Math.floor(i / 10) * 0.3, (random(i, 9.9) - 0.5) * 0.12]} radius={0.23} color={i % 3 ? "#4E9A4B" : "#438A42"} roughness={0.95} />
      ),
    )}
  </group>
);

/** Garten mit Nachbarhaus. Hecke links bei z = -1.15, Zaun bei z = -1.7. */
export const Garden = ({burnt = false}: {burnt?: boolean}) => (
  <group>
    <Box size={[16, 0.2, 12]} position={[0, -0.1, 0]} color={burnt ? "#5B5146" : "#7DB866"} radius={0.01} />
    {Array.from({length: 40}, (_, i) => (
      <Ball key={i} position={[(random(i, 7.9) - 0.5) * 5, 0, -1.4 + random(i, 3.1) * 4]} radius={0.05} scale={[1.6, burnt ? 0.2 : 0.7, 1.2]} color={burnt ? "#332D29" : "#6AA656"} roughness={1} />
    ))}
    <group position={[1.2, 0, -5]}>
      <Box size={[3.4, 2.5, 2]} position={[0, 1.25, 0]} color="#F2C9A1" />
      <mesh position={[0, 3.05, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.7, 1.2, 4]} />
        <meshStandardMaterial color="#C8553D" roughness={0.9} />
      </mesh>
      {[-0.9, 0.9].map((x) => <Box key={x} size={[0.7, 0.7, 0.1]} position={[x, 1.85, 1]} color="#BFE3F2" />)}
    </group>
    <Fence burnt={burnt} />
    <Hedge burnt={burnt} />
  </group>
);

export const Sausage = ({position, rotation = [0, 0, 0], look = "roh", size = 1}: {position: Vec3; rotation?: Vec3; look?: "roh" | "verkohlt" | "halbiert"; size?: number}) => {
  const color = look === "roh" ? "#E08E75" : "#2E211C";
  return (
    <group position={position} rotation={rotation} scale={size}>
      <Limb from={[-0.14, 0, 0]} to={[look === "halbiert" ? 0.02 : 0.14, 0, 0]} radius={0.05} color={color} />
      {look === "halbiert" ? (
        <mesh position={[0.072, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.051, 0.051, 0.012, 28]} />
          <meshStandardMaterial color="#FF8FA3" roughness={0.25} />
        </mesh>
      ) : null}
    </group>
  );
};

/** Kugelgrill, Rost auf Höhe 0.86. */
export const Grill = ({position, glow = 0, children}: {position: Vec3; glow?: number; children?: ReactNode}) => (
  <group position={position}>
    {[0, 1, 2].map((i) => {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      return <Limb key={i} from={[Math.cos(a) * 0.18, 0.6, Math.sin(a) * 0.18]} to={[Math.cos(a) * 0.3, 0.02, Math.sin(a) * 0.3]} radius={0.02} color="#3A3F46" />;
    })}
    <mesh position={[0, 0.84, 0]} rotation={[Math.PI, 0, 0]} castShadow>
      <sphereGeometry args={[0.36, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#D1362F" roughness={0.3} side={THREE.DoubleSide} />
    </mesh>
    {Array.from({length: 26}, (_, i) => {
      const a = i * 2.4;
      const r = 0.055 * Math.sqrt(i);
      return <Ball key={i} position={[Math.cos(a) * r, 0.78, Math.sin(a) * r]} radius={0.055} color={glow > 0 && i % 2 ? "#FF5A1F" : "#26221F"} roughness={1} />;
    })}
    {Array.from({length: 9}, (_, i) => {
      const x = (i - 4) * 0.075;
      const half = Math.sqrt(0.35 ** 2 - x * x);
      return <Limb key={i} from={[x, 0.85, -half]} to={[x, 0.85, half]} radius={0.007} color="#AEB4BB" />;
    })}
    {children}
  </group>
);

/** Düse zeigt nach -x. */
export const HairDryer = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Limb from={[-0.1, 0.1, 0]} to={[0.08, 0.1, 0]} radius={0.075} color="#F06BA8" />
    <Limb from={[-0.2, 0.1, 0]} to={[-0.22, 0.1, 0]} radius={0.05} color="#2F343B" />
    <Limb from={[0.04, 0.08, 0]} to={[0.05, -0.14, 0]} radius={0.04} color="#D9538F" />
  </group>
);

export const Hose = ({points}: {points: Vec3[]}) => {
  const key = points.flat().join();
  const geometry = useMemo(
    () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 70, 0.035, 12),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color="#1F8A5B" roughness={0.4} />
    </mesh>
  );
};

/** Wasserbogen zwischen zwei Punkten. */
export const Spray = ({from, to, time}: {from: Vec3; to: Vec3; time: number}) => (
  <group>
    {Array.from({length: 180}, (_, i) => {
      const p = (i / 180 + time * 2) % 1;
      const spread = 0.03 + p * 0.3;
      return (
        <Ball
          key={i}
          position={[
            from[0] + (to[0] - from[0]) * p + (random(i, 4.3) - 0.5) * spread,
            from[1] + (to[1] - from[1]) * p + Math.sin(p * Math.PI) * 0.45 + (random(i, 8.9) - 0.5) * spread,
            from[2] + (to[2] - from[2]) * p,
          ]}
          radius={0.02 + random(i, 2.7) * 0.025}
          color="#8FD6F5"
          roughness={0.1}
        />
      );
    })}
  </group>
);

/** Senkrecht fallendes Löschwasser. */
export const Downpour = ({position, top, time, width = 0.9}: {position: Vec3; top: number; time: number; width?: number}) => (
  <group position={position}>
    {Array.from({length: 240}, (_, i) => (
      <Ball
        key={i}
        position={[(random(i, 4.3) - 0.5) * width, top * (1 - ((random(i, 6.7) + time * 2.2) % 1)), (random(i, 8.9) - 0.5) * 0.7]}
        radius={0.025 + random(i, 2.7) * 0.035}
        scale={[0.8, 1.9, 0.8]}
        color="#8FD6F5"
        roughness={0.1}
      />
    ))}
  </group>
);

export const Bucket = ({position, stir = 0}: {position: Vec3; stir?: number}) => (
  <group position={position}>
    <mesh castShadow>
      <cylinderGeometry args={[0.2, 0.15, 0.3, 32, 1, true]} />
      <meshStandardMaterial color="#3E7CC2" roughness={0.35} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.2, 0.014, 10, 36]} />
      <meshStandardMaterial color="#2C5F99" />
    </mesh>
    {Array.from({length: 24}, (_, i) => {
      const a = i * 2.4 + stir;
      const r = 0.033 * Math.sqrt(i);
      return <Ball key={i} position={[Math.cos(a) * r, 0.11 + random(i, 3.9) * 0.03, Math.sin(a) * r]} radius={i % 4 ? 0.045 : 0.022} color={i % 4 ? "#F3DC8C" : "#5FA04E"} roughness={0.45} />;
    })}
  </group>
);

export const Helicopter = ({position, rotation = 0, time}: {position: Vec3; rotation?: number; time: number}) => (
  <group position={position} rotation={[0, rotation, Math.sin(time * 3) * 0.05]}>
    <Ball position={[0, 0, 0]} radius={0.36} scale={[1.35, 0.9, 0.9]} color="#E4362E" roughness={0.3} />
    <Ball position={[-0.24, 0.05, 0]} radius={0.28} scale={[1, 0.85, 0.95]} color="#BFE3F2" roughness={0.08} />
    <Limb from={[0.35, 0.06, 0]} to={[1.05, 0.16, 0]} radius={0.07} color="#E4362E" />
    <Box size={[0.16, 0.36, 0.05]} position={[1.08, 0.28, 0]} color="#FFFFFF" />
    <Limb from={[0, 0.3, 0]} to={[0, 0.44, 0]} radius={0.03} color="#3A3F46" />
    <group position={[0, 0.46, 0]} rotation={[0, time * 31, 0]}>
      <Box size={[2, 0.025, 0.1]} color="#3A3F46" />
      <Box size={[0.1, 0.025, 2]} color="#3A3F46" />
    </group>
    {[-1, 1].map((side) => (
      <group key={side}>
        <Limb from={[-0.35, -0.44, side * 0.22]} to={[0.35, -0.44, side * 0.22]} radius={0.022} color="#3A3F46" />
        <Limb from={[0, -0.25, side * 0.18]} to={[0, -0.44, side * 0.22]} radius={0.018} color="#3A3F46" />
      </group>
    ))}
  </group>
);

/** Feuerwehrhelm, passend auf den Kopf der Ente gesetzt (Blick nach +x). */
export const DuckHelmet = () => (
  <group position={[0.09, 0.285, 0]}>
    <Ball position={[0, 0, 0]} radius={0.085} scale={[1, 0.75, 1]} color="#D1362F" roughness={0.25} />
    <Ball position={[0, -0.012, 0]} radius={0.115} scale={[1.1, 0.13, 1]} color="#B62A25" roughness={0.25} />
    <Ball position={[0.078, 0.02, 0]} radius={0.025} scale={[0.5, 1, 1]} color="#FFD21F" />
  </group>
);

export const Invoice = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => {
  const map = useCanvasTexture([480, 640], (ctx) => {
    ctx.fillStyle = "#FFFDF5";
    ctx.fillRect(0, 0, 480, 640);
    ctx.fillStyle = "#D1362F";
    ctx.font = "900 66px sans-serif";
    ctx.fillText("RECHNUNG", 36, 96);
    ctx.fillStyle = "#1B1208";
    ctx.font = "700 36px sans-serif";
    ["Ente, Feuerwehr", "", "1x vom Schlauch", "gegangen", "", "1x blöd geguckt"].forEach((line, i) => ctx.fillText(line, 36, 160 + i * 44));
    ctx.fillRect(36, 440, 408, 5);
    ctx.font = "900 54px sans-serif";
    ctx.fillText("9.000 Brote", 36, 520);
    ctx.font = "700 32px sans-serif";
    ctx.fillText("sofort fällig", 36, 578);
  });
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <planeGeometry args={[0.36, 0.48]} />
        <meshStandardMaterial map={map} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

/** Brennende Hecke und brennender Zaun, Stärke jeweils 0 bis 1. */
export const Burning = ({time, hedge = 0, fence = 0}: {time: number; hedge?: number; fence?: number}) => (
  <>
    {[-1.9, -1.35, -0.8, -0.25].map((x, i) => <Flames key={x} position={[x, 0.55, -0.95]} size={hedge * (1.3 + (i % 2) * 0.4)} time={time + i} />)}
    {[-1.5, -0.7, 0.1, 0.9, 1.7].map((x, i) => <Flames key={x} position={[x, 0.8, -1.6]} size={fence * (1.5 + (i % 2) * 0.5)} time={time + i * 2} />)}
    {hedge + fence > 0.5 ? <Smoke position={[-0.4, 1.3, -1.5]} time={time} width={3} strength={0.45} count={20} /> : null}
  </>
);
