import {useMemo, type ReactNode} from "react";
import * as THREE from "three";
import {clamp} from "../scene-tools";
import {Ground, Road, Ruins, Skyline} from "./City";
import {Label} from "./Deposit";
import {Ball, Box, Limb, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";

export const neighbour = {shirt: "#A9CDF2", pants: "#A9CDF2", hair: "#6B4226"} as const;
export const customer = {shirt: "#B5838D", pants: "#4A4E69", hair: "#D8D4CE", glasses: true, moustache: true} as const;

/** Lässt eine Figur die Augen zuhalten: Blinzeln genau in der Mitte. */
const ASLEEP = 2.85;

/** Einfamilienhaus mit großer Hausnummer. */
export const Roof = ({color = "#B5523B", position, rotation}: {color?: string; position?: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[3.7, 0.16, 1.9]} position={[0, 3.0, 0.62]} rotation={[0.72, 0, 0]} color={color} />
    <Box size={[3.7, 0.16, 1.9]} position={[0, 3.0, -0.62]} rotation={[-0.72, 0, 0]} color={color} />
    <Box size={[0.4, 0.9, 0.4]} position={[1.0, 3.5, 0]} color="#8B5A4A" />
  </group>
);

export const House = ({position, number, color = "#F0DA9A", roof = "#B5523B", fall = 0, bare = false}: {position: Vec3; /** Ohne Dach und Schornstein. */ bare?: boolean; number?: string; color?: string; roof?: string; fall?: number}) => (
  <group position={position} rotation={[-fall * 1.45, 0, 0]}>
    <Box size={[3.2, 2.5, 2]} position={[0, 1.25, 0]} color={color} />
    {bare ? null : <Roof color={roof} />}
    <Box size={[0.85, 1.7, 0.08]} position={[0, 0.85, 1.02]} color="#7C4B22" />
    <Ball position={[0.3, 0.85, 1.09]} radius={0.05} color="#E8C14D" />
    {[-1.05, 1.05].map((x) => (
      <group key={x} position={[x, 1.45, 1.02]}>
        <Box size={[0.75, 0.8, 0.06]} color="#FFFFFF" />
        <Box size={[0.63, 0.68, 0.08]} color="#8FC7E8" />
        <Box size={[0.05, 0.68, 0.1]} color="#FFFFFF" />
        <Box size={[0.85, 0.16, 0.2]} position={[0, -0.5, 0.06]} color="#B5523B" />
        {[-0.25, 0, 0.25].map((f) => <Ball key={f} position={[f, -0.37, 0.1]} radius={0.08} color={["#FF4D6D", "#FFD21F", "#B66DFF"][Math.round(f * 4) + 1]} />)}
      </group>
    ))}
    {number ? <Label lines={[number]} size={[0.5, 0.5]} position={[0, 2.08, 1.04]} paper="#1F6FB8" ink="#FFFFFF" /> : null}
  </group>
);

export const Street = ({children, houses = true}: {children?: ReactNode; houses?: boolean}) => (
  <group>
    <Ground />
    <Road z={1.9} width={2.4} />
    <Box size={[60, 0.07, 0.7]} position={[0, 0, 0.35]} color="#C9CCCF" />
    <Skyline height={0.55} />
    {houses ? <><House position={[-4.1, 0, -2.4]} color="#A9C7B5" /><House position={[4.1, 0, -2.4]} color="#E8A598" /></> : null}
    {children}
  </group>
);

/** Grundstück, auf dem nur noch Schutt liegt. */
export const Lot = ({children}: {children?: ReactNode}) => (
  <Street>
    <Box size={[5.2, 0.06, 3]} position={[0, 0.01, -1.6]} color="#B9A68C" />
    <Ruins count={60} width={5.6} depth={2.6} z={-1.5} />
    {[-1.9, 1.9].map((x, i) => <Box key={x} size={[0.5, 0.9 + i * 0.35, 0.14]} position={[x, 0.45 + i * 0.17, -2.3]} color="#F0DA9A" />)}
    {children}
  </Street>
);

/** Bett längs zur Kamera, Kopfende links. */
export const Bed = ({position = [0, 0, 0], time, awake = false, person}: {position?: Vec3; time: number; awake?: boolean; person?: Partial<PersonProps>}) => {
  const breath = Math.sin(time * 3.2) * 0.03;
  return (
    <group position={position}>
      <Box size={[0.12, 1.25, 1.2]} position={[-1.15, 0.62, 0]} color="#8F5A2A" />
      <Box size={[0.12, 0.8, 1.2]} position={[1.15, 0.4, 0]} color="#8F5A2A" />
      <Box size={[2.3, 0.28, 1.15]} position={[0, 0.3, 0]} color="#A86B35" />
      <Box size={[2.2, 0.2, 1.08]} position={[0, 0.5, 0]} color="#FFFFFF" radius={0.08} />
      <Box size={[0.55, 0.18, 0.8]} position={[-0.78, 0.66, 0]} color="#FFF3D6" radius={0.09} />
      {awake ? (
        <group position={[-0.25, 0.12, 0.05]}>
          <Person mood="panik" legs={false} leftHand={[-0.4, 1.2, 0.35]} rightHand={[0.4, 1.2, 0.35]} time={time} {...neighbour} {...person} />
          {person?.cap ? null : <Nightcap position={[0, 1.66, 0.02]} tilt={-0.25} />}
        </group>
      ) : (
        <group position={[0.68, 0.84, 0.1]} rotation={[0, 0, Math.PI / 2]}>
          <Person mood="trocken" time={ASLEEP} legs={false} talk={clamp(Math.sin(time * 3.2)) * 0.8} leftHand={[-0.15, 1.0, 0.4]} rightHand={[0.2, 1.0, 0.4]} {...neighbour} />
          <Nightcap position={[0, 1.66, 0.02]} tilt={0.3} />
        </group>
      )}
      <Ball position={[0.42, 0.64 + breath, 0.05]} radius={0.5} scale={[1.45, awake ? 0.5 : 0.72, 1.12]} color="#D1485F" />
      {[-0.1, 0.35, 0.8].map((x) => <Ball key={x} position={[x, 0.72 + breath, 0.5]} radius={0.07} scale={[1, 1, 0.4]} color="#FFFFFF" />)}
    </group>
  );
};

const Nightcap = ({position, tilt}: {position: Vec3; tilt: number}) => (
  <group position={position} rotation={[0, 0, tilt]}>
    <mesh position={[0, 0.2, 0]} castShadow><coneGeometry args={[0.28, 0.55, 28]} /><meshStandardMaterial color="#5B7FC7" /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}><torusGeometry args={[0.27, 0.06, 12, 30]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
    <Ball position={[0, 0.5, 0]} radius={0.09} color="#FFFFFF" />
  </group>
);

/** Falsch herum gehalten liest sich die 9 wie eine 6. */
export const Note = ({position, turn, size = 1}: {position: Vec3; turn: number; size?: number}) => (
  <group position={position} rotation={[0, 0, Math.PI * (1 - turn)]} scale={size}>
    <Box size={[0.64, 0.8, 0.012]} position={[0, 0, -0.01]} color="#FFF6C9" radius={0.004} />
    <Label lines={["HAUS-NR.", "9"]} size={[0.6, 0.76]} position={[0, 0, 0]} paper="#FFF6C9" ink="#1F3FA8" />
  </group>
);

export const OpenFridge = ({position, children}: {position: Vec3; children?: ReactNode}) => (
  <group position={position}>
    <Box size={[1.4, 2.3, 0.08]} position={[0, 1.2, -0.45]} color="#DDEFF7" />
    {[-0.68, 0.68].map((x) => <Box key={x} size={[0.1, 2.3, 1]} position={[x, 1.2, 0]} color="#F7F7F4" />)}
    {[0.06, 2.34].map((y) => <Box key={y} size={[1.46, 0.12, 1]} position={[0, y, 0]} color="#F7F7F4" />)}
    <Box size={[0.08, 2.3, 1.2]} position={[1.2, 1.2, 0.85]} rotation={[0, 0.9, 0]} color="#F7F7F4" />
    <mesh position={[0, 2.2, 0.1]}><sphereGeometry args={[0.09, 16, 12]} /><meshBasicMaterial color="#FFF6C9" /></mesh>
    {children}
  </group>
);

export const Van = ({position, rotation = 0, bumper = 0}: {position: Vec3; rotation?: number; bumper?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[2.6, 1.35, 1.2]} position={[-0.3, 1.0, 0]} color="#F4F4EE" radius={0.08} />
    <Box size={[0.9, 0.75, 1.15]} position={[1.3, 0.7, 0]} color="#F4F4EE" radius={0.1} />
    <Box size={[0.5, 0.5, 1.1]} position={[1.0, 1.25, 0]} rotation={[0, 0, -0.35]} color="#8FC7E8" radius={0.05} />
    <Label lines={["PFUSCH & SÖHNE", "Hält schon."]} size={[2.1, 0.75]} position={[-0.35, 1.1, 0.61]} paper="#F2B51D" ink="#1B1208" />
    {[[-1.4, 0.55], [0.75, 0.6], [1.5, 0.75], [-0.9, 1.6]].map(([x, y]) => <Ball key={x} position={[x, y, 0.59]} radius={0.11} scale={[1.4, 0.8, 0.15]} color="#A5582A" />)}
    {[-1.1, 1.1].map((x) => [-0.55, 0.55].map((z) => <Ball key={`${x}${z}`} position={[x, 0.3, z]} radius={0.3} scale={[1, 1, 0.4]} color="#22252B" />))}
    {[-0.25, 0.25].map((z) => <Limb key={z} from={[-1.5, 1.75, z]} to={[1.3, 1.75, z]} radius={0.035} color="#C9CED4" />)}
    <Box size={[0.12, 0.16, 1.2]} position={[1.8 + bumper * 0.25, 0.4 - bumper * 0.32, 0]} rotation={[0, 0, bumper * 1.2]} color="#8A9099" />
  </group>
);

/** Badewanne mit Schaum, für die Ente. */
export const Tub = ({position, rotation = [0, 0, 0], children}: {position: Vec3; rotation?: Vec3; children?: ReactNode}) => (
  <group position={position} rotation={rotation}>
    <Box size={[1.3, 0.5, 0.7]} position={[0, 0.35, 0]} color="#FFFFFF" radius={0.2} />
    {Array.from({length: 18}, (_, i) => <Ball key={i} position={[((i % 6) - 2.5) * 0.2, 0.61, (Math.floor(i / 6) - 1) * 0.19]} radius={0.11 + ((i * 7) % 4) * 0.015} color="#F4FBFF" />)}
    <Limb from={[-0.55, 0.55, -0.25]} to={[-0.55, 0.95, -0.25]} radius={0.03} color="#C9CED4" />
    {children}
  </group>
);

export const SinkUnit = ({position, rotation}: {position: Vec3; rotation: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Box size={[1, 0.7, 0.55]} color="#F2B85C" />
    <Box size={[1.05, 0.08, 0.6]} position={[0, 0.38, 0]} color="#DDE2E7" />
    <Limb from={[0, 0.4, -0.15]} to={[0, 0.72, -0.15]} radius={0.035} color="#8A9099" />
    <Limb from={[0, 0.72, -0.15]} to={[0, 0.66, 0.1]} radius={0.035} color="#8A9099" />
  </group>
);

/** Steckdose, Gesicht inklusive. */
export const Socket = ({position, size = 1}: {position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <Box size={[0.42, 0.42, 0.08]} color="#FFFFFF" radius={0.04} />
    <mesh position={[0, 0, 0.045]}><circleGeometry args={[0.15, 32]} /><meshStandardMaterial color="#D9DEE3" /></mesh>
    {[-0.06, 0.06].map((x) => <Ball key={x} position={[x, 0.01, 0.05]} radius={0.025} color="#1A1210" />)}
  </group>
);

// Grober Umriss und Städte als Länge und Breite in Grad.
const BORDER: [number, number][] = [[8.6, 54.9], [9.4, 54.8], [10.0, 54.5], [10.9, 54.3], [11.1, 54.0], [12.3, 54.3], [12.6, 54.45], [13.5, 54.6], [13.8, 54.1], [14.2, 53.8], [14.4, 53.2], [14.2, 52.8], [14.7, 52.5], [14.6, 52.1], [14.8, 51.5], [15.0, 51.2], [14.8, 50.85], [14.3, 51.0], [13.5, 50.7], [12.5, 50.35], [12.1, 50.3], [12.5, 49.9], [12.6, 49.5], [13.0, 49.25], [13.8, 48.7], [13.4, 48.4], [12.8, 48.15], [13.0, 47.7], [12.7, 47.65], [11.6, 47.55], [11.0, 47.4], [10.4, 47.5], [10.2, 47.3], [9.6, 47.55], [8.5, 47.65], [7.6, 47.6], [7.6, 48.1], [8.1, 48.9], [7.0, 49.15], [6.4, 49.5], [6.1, 50.1], [6.0, 50.8], [6.1, 51.4], [6.8, 51.95], [7.0, 52.35], [7.0, 53.0], [7.2, 53.6], [8.1, 53.6], [8.5, 53.6], [8.9, 53.95], [8.6, 54.3]];
const CITIES: [number, number][] = [[10, 53.55], [13.4, 52.5], [7.0, 50.9], [6.8, 51.25], [8.7, 50.1], [9.2, 48.8], [11.6, 48.1], [13.7, 51.05], [9.7, 52.4], [11.1, 49.45], [12.4, 51.3], [8.8, 53.1], [12.1, 54.0], [7.5, 51.5], [11, 51], [7.3, 49.4], [8.0, 48], [13.2, 48.6], [10.1, 54.2], [9.5, 51.3], [11.6, 52.1]];
const project = ([lon, lat]: [number, number]): [number, number] => [(lon - 10.4) * 0.36, (lat - 51.1) * 0.56];

/** Deutschland bei Nacht, die Lichter fallen von der Mitte nach außen aus. */
export const NightMap = ({off, time}: {off: number; time: number}) => {
  const shape = useMemo(() => new THREE.Shape(BORDER.map((p) => new THREE.Vector2(...project(p)))), []);
  return (
    <group>
      <mesh><extrudeGeometry args={[shape, {depth: 0.15, bevelEnabled: false}]} /><meshStandardMaterial color="#26407A" /></mesh>
      {CITIES.map(project).map(([x, y], i) => {
        const on = Math.hypot(x, y) / 2.2 > off;
        return on ? (
          <group key={i} position={[x, y, 0.22]}>
            <mesh><sphereGeometry args={[0.07 + Math.sin(time * 9 + i) * 0.008, 14, 10]} /><meshBasicMaterial color="#FFE680" /></mesh>
            <mesh><sphereGeometry args={[0.17, 14, 10]} /><meshBasicMaterial color="#FFD23A" transparent opacity={0.28} depthWrite={false} /></mesh>
          </group>
        ) : null;
      })}
    </group>
  );
};

/** Nur Augen im Dunkeln. */
export const DarkEyes = ({position, size = 1, look = [0, 0], closed = false}: {position: Vec3; size?: number; look?: [number, number]; closed?: boolean}) =>
  closed ? null : (
    <group position={position} scale={size}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.17, 0, 0]}>
          <mesh><sphereGeometry args={[0.15, 24, 18]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
          <mesh position={[look[0] * 0.06, look[1] * 0.06, 0.12]}><sphereGeometry args={[0.055, 16, 12]} /><meshBasicMaterial color="#000000" /></mesh>
        </group>
      ))}
    </group>
  );
