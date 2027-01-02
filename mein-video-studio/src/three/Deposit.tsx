import type {ReactNode} from "react";
import {mix, mixVec} from "../scene-tools";
import {Googly} from "./Party";
import {Ball, Box, Limb, useCanvasTexture, type Vec3} from "./parts";

const GOODS = ["#D1203A", "#F2C230", "#2A7FC1", "#4E9A4B", "#F08A24", "#8E5BB5"];

type LabelProps = {lines: string[]; size: [number, number]; position?: Vec3; rotation?: Vec3; paper?: string; ink?: string; glow?: number};

const LabelPlane = ({lines, size, position, rotation, paper = "#FFFFFF", ink = "#1B1208", glow = 0}: LabelProps) => {
  const width = 640;
  const height = Math.round((width * size[1]) / size[0]);
  const map = useCanvasTexture([width, height], (ctx) => {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const row = height / (lines.length + 0.3);
    lines.forEach((line, i) => {
      ctx.font = "900 100px sans-serif";
      const fit = Math.min(row * 0.8, (100 * width * 0.9) / Math.max(1, ctx.measureText(line).width));
      ctx.font = `900 ${fit}px sans-serif`;
      ctx.fillText(line, width / 2, row * (i + 0.65));
    });
  });
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshStandardMaterial map={map} side={2} emissive={glow ? "#FFFFFF" : "#000000"} emissiveMap={glow ? map : null} emissiveIntensity={glow} />
    </mesh>
  );
};

/** Beschriftete Fläche, jede Zeile füllt die Breite. */
export const Label = (props: LabelProps) => <LabelPlane key={props.lines.join("|")} {...props} />;

/** Maulmitte des Automaten in eigenen Koordinaten. */
export const MOUTH: Vec3 = [0, 1.06, 0.42];

type AutomatProps = {
  position?: Vec3;
  rotation?: number;
  size?: number;
  time: number;
  /** Maulöffnung, 0 = Flaschenloch, 1 = weit aufgerissen. */
  open?: number;
  mood?: "trocken" | "wut" | "satt";
  look?: [number, number];
  /** Ausgestrecktes Bein, 0 bis 1. */
  kick?: number;
  children?: ReactNode;
};

export const Automat = ({position, rotation = 0, size = 1, time, open = 0, mood = "trocken", look = [0, 0], kick, children}: AutomatProps) => {
  const r = 0.19 + open * 0.2;
  const tilt = mood === "wut" ? 0.07 : mood === "satt" ? -0.05 : 0;
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={size}>
      <Box size={[1.2, 2.1, 0.8]} position={[0, 1.07, 0]} color="#2E8B57" radius={0.08} />
      <Box size={[1.06, 1.42, 0.06]} position={[0, 1.02, 0.4]} color="#E9EEF0" radius={0.05} />
      <Label lines={["PFAND"]} size={[1.0, 0.26]} position={[0, 1.93, 0.41]} paper="#2E8B57" ink="#FFE24A" />
      <Googly position={[0, 1.53, 0.43]} size={1.25 + open * 0.15} look={look} />
      {[-1, 1].map((side) => <Limb key={side} from={[side * 0.05, 1.7 - tilt, 0.54]} to={[side * 0.3, 1.7 + tilt, 0.5]} radius={0.03} color="#16432B" />)}
      <Ball position={[0, MOUTH[1], 0.42]} radius={r + 0.05} scale={[1.1, 1, 0.2]} color="#9AA3AB" />
      <Ball position={[0, MOUTH[1], 0.45]} radius={r} scale={[1.1, 1, 0.2]} color="#2A0B12" />
      {open > 0.3 ? (
        <>
          <Ball position={[0, MOUTH[1] - r * 0.5, 0.49]} radius={r * 0.55} scale={[1.1, 0.5, 0.35]} color="#E5506A" />
          {[-2, -1, 0, 1, 2].map((n) => [1, -1].map((s) => (
            <mesh key={`${n}${s}`} position={[n * r * 0.36, MOUTH[1] + s * (r * 0.86 - Math.abs(n) * r * 0.13), 0.5]} rotation={[0, 0, s > 0 ? Math.PI : 0]}><coneGeometry args={[r * 0.15, r * 0.36, 4]} /><meshStandardMaterial color="#FFFDF4" /></mesh>
          )))}
        </>
      ) : null}
      {[0.5, 0.42].map((y) => <Box key={y} size={[0.6, 0.035, 0.03]} position={[0, y, 0.44]} color="#AEB8BE" />)}
      <Ball position={[0.4, 0.66, 0.43]} radius={0.05} color={Math.floor(time * 6) % 2 ? "#FF3B2F" : "#7A1E18"} />
      {kick === undefined ? null : (
        <group>
          <Limb from={[0.1, 0.3, 0.35]} to={mixVec([0.1, 0.12, 0.45], [0.1, 0.85, 1.15], kick)} radius={0.09} color="#16432B" />
          <Ball position={mixVec([0.1, 0.08, 0.55], [0.1, 0.98, 1.24], kick)} radius={0.15} scale={[0.9, 1.3, 0.8]} color="#FFFFFF" />
          <Ball position={mixVec([0.1, 0.02, 0.58], [0.1, 0.98, 1.31], kick)} radius={0.13} scale={[0.95, 1.35, 0.4]} color="#D1203A" />
        </group>
      )}
      {children}
    </group>
  );
};

/** Fliegt von `from` kleiner werdend ins Maul (`p` 0 bis 1). */
export const Eaten = ({p, from, to = MOUTH, spin = 1, children}: {p: number; from: Vec3; to?: Vec3; spin?: number; children: ReactNode}) =>
  p >= 1 ? null : (
    <group position={mixVec(from, to, p)} rotation={[p * 2 * spin, p * 3 * spin, p * 4 * spin]} scale={mix(1, 0.12, p)}>
      {children}
    </group>
  );

export const PfandBottle = ({position = [0, 0, 0], rotation = [0, 0, 0], size = 1}: {position?: Vec3; rotation?: Vec3; size?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Limb from={[0, -0.12, 0]} to={[0, 0.08, 0]} radius={0.09} color="#3FA7D6" />
    <mesh position={[0, -0.02, 0]}><cylinderGeometry args={[0.094, 0.094, 0.13, 28]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
    <mesh position={[0, -0.02, 0]}><cylinderGeometry args={[0.096, 0.096, 0.04, 28]} /><meshStandardMaterial color="#D1203A" /></mesh>
    <Limb from={[0, 0.12, 0]} to={[0, 0.24, 0]} radius={0.035} color="#3FA7D6" />
    <Ball position={[0, 0.27, 0]} radius={0.045} color="#FFE24A" />
  </group>
);

/** Supermarkt mit Regalwand bei z = -1.6. */
export const Market = ({children}: {children?: ReactNode}) => (
  <>
    <Box size={[9, 0.2, 8]} position={[0, -0.1, 0.5]} color="#E6DFCF" />
    <Box size={[9, 4.6, 0.2]} position={[0, 2.3, -2]} color="#F7E9C8" />
    {[0, 1, 2, 3].map((row) => (
      <group key={row} position={[0, 0.25 + row * 0.72, -1.65]}>
        <Box size={[7, 0.07, 0.5]} color="#B9C2C8" />
        {Array.from({length: 20}, (_, i) => <Box key={i} size={[0.25, 0.3 + ((i * 7 + row * 3) % 5) * 0.05, 0.25]} position={[-3.2 + i * 0.34, 0.2, 0]} color={GOODS[(i * 5 + row * 2 + Math.floor(i / 3)) % GOODS.length]} />)}
      </group>
    ))}
    {children}
  </>
);

export const Sack = ({position, size = 1}: {position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <Ball position={[0, 0.25, 0]} radius={0.28} scale={[1, 0.95, 0.95]} color="#4E6FD0" roughness={0.35} />
    <Ball position={[0, 0.54, 0]} radius={0.07} color="#3E5AB0" />
    <Ball position={[0, 0.63, 0]} radius={0.09} scale={[1.3, 0.6, 1]} color="#4E6FD0" />
  </group>
);

export const SausageLoop = ({position, size = 1}: {position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    {Array.from({length: 9}, (_, i) => {
      const a = (i / 9) * Math.PI * 2;
      const b = a + 0.5;
      return <Limb key={i} from={[Math.cos(a) * 0.3, Math.sin(a) * 0.1, Math.sin(a) * 0.26]} to={[Math.cos(b) * 0.3, Math.sin(b) * 0.1, Math.sin(b) * 0.26]} radius={0.055} color={i % 2 ? "#B5432F" : "#C9583E"} />;
    })}
  </group>
);

/** Lok schaut nach +z. */
export const Train = ({position, rotation = 0, size = 1, time, wagons = 3, children}: {position?: Vec3; rotation?: number; size?: number; time: number; wagons?: number; children?: ReactNode}) => (
  <group position={position} rotation={[0, rotation, 0]} scale={size}>
    <group position={[0, Math.abs(Math.sin(time * 18)) * 0.03, 0]}>
      <Limb from={[0, 0.75, 0.5]} to={[0, 0.75, -0.5]} radius={0.4} color="#B3261E" />
      <Ball position={[0, 0.75, 0.84]} radius={0.36} scale={[1, 1, 0.3]} color="#3A3F47" />
      <Googly position={[0, 0.88, 0.95]} size={1.3} />
      <Limb from={[-0.15, 0.6, 1.0]} to={[0.15, 0.6, 1.0]} radius={0.03} color="#FFFFFF" />
      <Box size={[0.95, 0.16, 1.9]} position={[0, 0.32, 0]} color="#22252B" />
      <Box size={[1.0, 0.16, 0.2]} position={[0, 0.25, 0.95]} color="#F2C230" />
      <mesh position={[0, 1.28, 0.45]} castShadow><cylinderGeometry args={[0.17, 0.1, 0.4, 24]} /><meshStandardMaterial color="#22252B" /></mesh>
      <Box size={[0.95, 0.75, 0.6]} position={[0, 1.0, -0.65]} color="#8E1B16" />
      {[-0.48, 0.48].map((x) => [0.6, 0, -0.6].map((z) => <Ball key={`${x}${z}`} position={[x, 0.2, z]} radius={0.2} scale={[0.3, 1, 1]} color="#F2C230" />))}
      {Array.from({length: wagons}, (_, i) => (
        <group key={i} position={[0, 0, -2 - i * 1.7]}>
          <Box size={[0.95, 0.8, 1.5]} position={[0, 0.72, 0]} color={GOODS[(i + 2) % GOODS.length]} />
          {[-0.48, 0.48].map((x) => [0.45, -0.45].map((z) => <Ball key={`${x}${z}`} position={[x, 0.2, z]} radius={0.19} scale={[0.3, 1, 1]} color="#22252B" />))}
        </group>
      ))}
      {children}
    </group>
  </group>
);

export const MarketHouse = ({position = [0, 0, 0], size = 1}: {position?: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <Box size={[2, 1, 1.2]} position={[0, 0.5, 0]} color="#F7E9C8" />
    <Box size={[2.1, 0.1, 1.3]} position={[0, 1.03, 0]} color="#B3261E" />
    <Label lines={["SUPERMARKT"]} size={[1.6, 0.26]} position={[0, 0.84, 0.62]} paper="#B3261E" ink="#FFFFFF" />
    <Box size={[0.6, 0.55, 0.06]} position={[0, 0.3, 0.6]} color="#8FD3EE" />
    {[-0.7, 0.7].map((x) => <Box key={x} size={[0.5, 0.35, 0.06]} position={[x, 0.4, 0.6]} color="#8FD3EE" />)}
  </group>
);

export const TvTower = ({position = [0, 0, 0], size = 1}: {position?: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <mesh position={[0, 1, 0]} castShadow><cylinderGeometry args={[0.07, 0.17, 2, 24]} /><meshStandardMaterial color="#D6D9DC" /></mesh>
    <Ball position={[0, 2.05, 0]} radius={0.28} color="#AEB6C0" roughness={0.2} />
    {[0, 1, 2].map((i) => <Limb key={i} from={[0, 2.3 + i * 0.25, 0]} to={[0, 2.5 + i * 0.25, 0]} radius={0.03} color={i % 2 ? "#FFFFFF" : "#D1203A"} />)}
  </group>
);

/** 2,6 Einheiten hoch, Spitze oben. */
export const EiffelTower = ({position = [0, 0, 0], rotation = [0, 0, 0], size = 1}: {position?: Vec3; rotation?: Vec3; size?: number}) => {
  const levels: [number, number][] = [[0, 0.62], [0.7, 0.33], [1.35, 0.15], [2.3, 0.03]];
  return (
    <group position={position} rotation={rotation} scale={size}>
      {levels.slice(1).map(([y, w], i) => {
        const [y0, w0] = levels[i];
        return (
          <group key={i}>
            {[[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b], n) => {
              const [c, d] = [[-1, 1], [-1, -1], [1, -1], [1, 1]][n];
              return (
                <group key={n}>
                  <Limb from={[a * w0, y0, b * w0]} to={[a * w, y, b * w]} radius={0.05 - i * 0.012} color="#8A6242" />
                  <Limb from={[a * w0 * 0.95, y0 + 0.1, b * w0 * 0.95]} to={[c * w, y, d * w]} radius={0.02} color="#A0744F" />
                </group>
              );
            })}
            <Box size={[w * 2 + 0.16, 0.07, w * 2 + 0.16]} position={[0, y, 0]} color="#6E4C31" />
          </group>
        );
      })}
      <Limb from={[0, 2.3, 0]} to={[0, 2.6, 0]} radius={0.02} color="#6E4C31" />
    </group>
  );
};

export const Bon = ({position, rotation = [0, 0, 0], size = 1, lines}: {position: Vec3; rotation?: Vec3; size?: number; lines: string[]}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Box size={[0.64, 0.44, 0.012]} color="#FFFFFF" radius={0.005} />
    <Label lines={lines} size={[0.6, 0.4]} position={[0, 0, 0.01]} />
  </group>
);

/** Kasse mit Nummernschild, geschlossen oder offen. */
export const Checkout = ({position, open = false}: {position: Vec3; open?: boolean}) => (
  <group position={position}>
    <Box size={[0.75, 0.7, 1.1]} position={[0, 0.35, 0]} color="#C9CED4" />
    <Box size={[0.55, 0.04, 1.0]} position={[0, 0.72, 0]} color="#22252B" />
    <Limb from={[0.33, 0.7, -0.4]} to={[0.33, 1.9, -0.4]} radius={0.03} color="#8D959C" />
    <Label lines={[open ? "OFFEN" : "ZU"]} size={[0.7, 0.34]} position={[0.1, 1.95, -0.36]} paper={open ? "#21A35A" : "#D1203A"} ink="#FFFFFF" glow={0.5} />
  </group>
);

/** Goldene Yacht, Bug zeigt nach +x, Deck auf 0,55. */
export const Yacht = ({position, rotation = 0, children}: {position: Vec3; rotation?: number; children?: ReactNode}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[2.2, 0.55, 0.95]} position={[-0.1, 0.26, 0]} color="#F2C230" radius={0.2} />
    <mesh position={[1.15, 0.28, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[0.55, 1, 1]} castShadow><coneGeometry args={[0.47, 0.8, 24]} /><meshStandardMaterial color="#F2C230" roughness={0.25} /></mesh>
    <Box size={[2.1, 0.06, 0.85]} position={[-0.1, 0.55, 0]} color="#FFFFFF" />
    <Box size={[0.8, 0.42, 0.66]} position={[-0.7, 0.78, 0]} color="#FFFFFF" radius={0.08} />
    <Box size={[0.66, 0.14, 0.68]} position={[-0.7, 0.84, 0]} color="#1E3A5F" />
    <Limb from={[-0.7, 1, 0]} to={[-0.7, 1.6, 0]} radius={0.02} color="#C9CED4" />
    <Box size={[0.4, 0.24, 0.02]} position={[-0.5, 1.47, 0]} color="#D1203A" />
    {children}
  </group>
);

/** Rosa Magenwand mit Blasen. */
export const Stomach = ({time, children}: {time: number; children?: ReactNode}) => (
  <>
    <Box size={[16, 0.3, 24]} position={[0, -0.15, -6]} color="#E4708A" />
    {Array.from({length: 34}, (_, i) => <Ball key={i} position={[((i * 1.7) % 11) - 5.5, (i % 6) * 1.25, -8 - (i % 3) * 0.5]} radius={1.05 + Math.sin(time * 3 + i) * 0.06} color={i % 2 ? "#D9587A" : "#EB7F98"} roughness={0.3} />)}
    {[-2.3, 2.3].map((x) => [0, 1, 2, 3].map((i) => <Ball key={`${x}${i}`} position={[x * 1.2, 0.25 + Math.sin(time * 4 + i) * 0.05, -i * 1.8]} radius={0.5} color="#C8F060" roughness={0.1} />))}
    {children}
  </>
);
