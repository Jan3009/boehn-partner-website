import type {ReactNode} from "react";
import {boleg, oleg} from "../scene-tools";
import {Ground, Skyline} from "./City";
import {Label} from "./Deposit";
import {DuckHelmet, Smoke} from "./Garden";
import {Ball, Box, Limb, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";
import {Duck} from "./Room";

const STEEL = "#F2B51D";
const CONCRETE = "#AEB2B5";

/** Die Truppe, jede Figur mit eigener Helmfarbe. */
export const crew = {
  oleg: {...oleg, helmet: "#FFD21F"},
  boleg: {...boleg, helmet: "#4E9A4B"},
  justin: {shirt: "#8E5BB5", pants: "#2F343B", hair: "#C77B30", helmet: "#FF6FC8"},
  kalle: {shirt: "#F08A24", pants: "#3D4A5C", hair: "#3B2A20", moustache: true, helmet: "#F08A24", smokes: "kippe"},
  chef: {shirt: "#BFE0F5", pants: "#3A3F46", hair: "#8D8780", helmet: "#FFFFFF", smokes: "zigarre"},
} as const;

/** Boleg nach dem Treffer mit dem Betonmischer. */
export const concreted = {shirt: CONCRETE, pants: "#8F9498", hair: "#989DA1", skin: CONCRETE, glasses: true, helmet: "#A2A7AB"} as const;

export const Customer = (props: Pick<PersonProps, "position" | "rotation" | "mood" | "leftHand" | "rightHand" | "time" | "talk" | "look">) => (
  <group position={props.position} rotation={[0, props.rotation ?? 0, 0]}>
    <Person {...props} position={[0, 0, 0]} rotation={0} shirt="#E83E8C" pants="#E83E8C" hair="#F4D35E" bald brows={0.03} />
    <Ball position={[0, 1.73, -0.07]} radius={0.33} scale={[1.05, 0.62, 0.95]} color="#F4D35E" />
    <Ball position={[0, 1.93, -0.06]} radius={0.15} color="#F4D35E" />
    {[-1, 1].map((s) => <Ball key={s} position={[s * 0.33, 1.38, -0.08]} radius={0.15} scale={[0.7, 1.7, 1]} color="#F4D35E" />)}
    {[-1, 1].map((s) => <Ball key={s} position={[s * 0.33, 1.2, 0.08]} radius={0.04} color="#FFFFFF" roughness={0.1} />)}
  </group>
);

/** Mobilklo. Ohne Tür sieht man, wer darin sitzt. */
export const Loo = ({position = [0, 0, 0], rotation = [0, 0, 0], door = true, children}: {position?: Vec3; rotation?: Vec3; door?: boolean; children?: ReactNode}) => (
  <group position={position} rotation={rotation}>
    <Box size={[1.3, 0.12, 1.2]} position={[0, 0.06, 0]} color="#2B3138" />
    <Box size={[1.24, 2.15, 0.08]} position={[0, 1.18, -0.54]} color="#1F6FB8" />
    {[-1, 1].map((s) => <Box key={s} size={[0.08, 2.15, 1.14]} position={[s * 0.6, 1.18, 0]} color="#2A86D8" />)}
    <Box size={[1.36, 0.16, 1.26]} position={[0, 2.32, 0]} color="#F4F7FA" radius={0.07} />
    <Label lines={["KLO"]} size={[0.5, 0.2]} position={[0, 2.32, 0.64]} ink="#1F6FB8" />
    {door ? (
      <group position={[0, 1.18, 0.57]}>
        <Box size={[1.14, 2.12, 0.07]} color="#3C9BEA" />
        <Label lines={["BESETZT"]} size={[0.7, 0.2]} position={[0, 0.45, 0.045]} paper="#D1203A" ink="#FFFFFF" />
        <Ball position={[0.43, -0.05, 0.07]} radius={0.05} color="#F4F7FA" />
      </group>
    ) : (
      <Box size={[0.9, 0.42, 0.5]} position={[0, 0.3, -0.25]} color="#F4F7FA" radius={0.1} />
    )}
    {children}
  </group>
);

/** Der Chef auf seinem Thron, mit Zeitung und Klorolle. */
export const Throne = ({time, mood = "panik", talk = 0, hands}: {time: number; mood?: PersonProps["mood"]; talk?: number; hands?: [Vec3, Vec3]}) => (
  <Person position={[0, 0.08, -0.15]} sitting time={time} mood={mood} talk={talk} leftHand={hands?.[0] ?? [-0.34, 0.85, 0.45]} rightHand={hands?.[1] ?? [0.34, 0.85, 0.45]} {...crew.chef} />
);

/** Klo am Kranhaken, pendelt um den Punkt `anchor`. */
export const HangingLoo = ({anchor, angle, length = 3, turn = 0, door = false, children}: {anchor: Vec3; angle: number; length?: number; turn?: number; door?: boolean; children?: ReactNode}) => (
  <group position={anchor} rotation={[0, 0, angle]}>
    <Limb from={[0, 0, 0]} to={[0, -length, 0]} radius={0.03} color="#3A3F46" />
    <Box size={[0.24, 0.26, 0.16]} position={[0, -length + 0.02, 0]} color={STEEL} />
    {[-0.55, 0.55].map((x) => <Limb key={x} from={[0, -length, 0]} to={[x, -length - 0.5, 0]} radius={0.02} color="#3A3F46" />)}
    <Loo position={[0, -length - 2.85, 0]} rotation={[0, turn, 0]} door={door}>{children}</Loo>
  </group>
);

/** Rohbau mit gelben Stützen. `strut` aus: die vordere rechte Stütze fehlt. */
export const HighRise = ({position, lean = 0, floors = 9, strut = true, cut = 0}: {position: Vec3; lean?: number; floors?: number; strut?: boolean; cut?: number}) => (
  <group position={position}>
    <group rotation={[0, 0, lean]}>
      {Array.from({length: floors}, (_, i) => (
        <group key={i} position={[i > 4 ? cut : 0, 0.9 + i * 0.62, 0]}>
          <Box size={[2, 0.1, 1.4]} color="#B9BDC0" />
          {i < floors - 1 ? [-0.88, 0, 0.88].map((x) => <Box key={x} size={[0.12, 0.54, 0.12]} position={[x, 0.31, 0.6]} color="#9DA2A6" />) : null}
          {i < floors - 1 ? <Box size={[1.8, 0.52, 0.06]} position={[0, 0.31, -0.5]} color={i % 2 ? "#D98F6C" : "#C97C5A"} /> : null}
        </group>
      ))}
    </group>
    {[-0.85, 0.85].map((x) => (x > 0 && !strut ? null : <Limb key={x} from={[x, 0, 0.5]} to={[x, 0.85, 0.5]} radius={0.07} color={STEEL} />))}
  </group>
);

export const Strut = ({position, rotation = [0, 0, 0]}: {position: Vec3; rotation?: Vec3}) => (
  <group position={position} rotation={rotation}><Limb from={[0, -0.42, 0]} to={[0, 0.42, 0]} radius={0.07} color={STEEL} /></group>
);

export const Mixer = ({position, rotation = [0, 0, 0], size = 1, spin = 0}: {position: Vec3; rotation?: Vec3; size?: number; spin?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <group rotation={[0.5, 0, 0.35]} position={[0, 0.62, 0]}>
      <group rotation={[0, spin, 0]}>
        <mesh castShadow><cylinderGeometry args={[0.24, 0.42, 0.42, 28, 1, true]} /><meshStandardMaterial color="#F08A24" side={2} /></mesh>
        <mesh position={[0, -0.34, 0]} castShadow><cylinderGeometry args={[0.42, 0.2, 0.28, 28]} /><meshStandardMaterial color="#D9731A" /></mesh>
        <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.26, 0.26, 0.02, 28]} /><meshStandardMaterial color={CONCRETE} /></mesh>
      </group>
    </group>
    {[-0.4, 0.4].map((x) => <Limb key={x} from={[x, 0.6, 0]} to={[x * 1.15, 0.06, 0.25]} radius={0.035} color="#3A3F46" />)}
    {[-0.4, 0.4].map((x) => <Limb key={x} from={[x, 0.6, 0]} to={[x * 1.15, 0.06, -0.25]} radius={0.035} color="#3A3F46" />)}
  </group>
);

/** Betonklumpen, die auseinanderspritzen. */
export const Splat = ({position, t}: {position: Vec3; t: number}) =>
  t <= 0 ? null : (
    <group position={position}>
      {Array.from({length: 34}, (_, i) => {
        const a = i * 2.4;
        const speed = 0.7 + ((i * 37) % 11) / 7;
        return <Ball key={i} position={[Math.cos(a) * speed * t * 1.5, speed * 1.9 * t - 3.2 * t * t, Math.sin(a) * speed * t]} radius={0.06 + ((i * 13) % 7) * 0.016} color={i % 2 ? CONCRETE : "#8F9498"} />;
      })}
    </group>
  );

/** Kalles Kabine, von vorn offen. */
export const Cab = ({children}: {children?: ReactNode}) => (
  <group>
    <Box size={[1.9, 0.9, 0.1]} position={[0, 0.35, 0.75]} color={STEEL} />
    <Box size={[2, 0.14, 1.7]} position={[0, 2.35, 0]} color={STEEL} />
    {[-0.93, 0.93].map((x) => <Box key={x} size={[0.1, 2.3, 0.1]} position={[x, 1.2, 0.75]} color={STEEL} />)}
    {[-0.93, 0.93].map((x) => <Box key={x} size={[0.1, 2.3, 0.1]} position={[x, 1.2, -0.75]} color={STEEL} />)}
    <Label lines={["KRAN"]} size={[0.8, 0.26]} position={[0, 0.5, 0.81]} paper="#F2B51D" />
    <Limb from={[0.5, 0.75, 0.55]} to={[0.56, 1.05, 0.55]} radius={0.025} color="#3A3F46" />
    <Ball position={[0.56, 1.1, 0.55]} radius={0.065} color="#D1203A" />
    {children}
  </group>
);

export const Crane = ({position, turn = 0, time}: {position: Vec3; turn?: number; time: number}) => (
  <group position={position}>
    {[-0.2, 0.2].map((x) => [-0.2, 0.2].map((z) => <Limb key={`${x}${z}`} from={[x, 0, z]} to={[x, 6, z]} radius={0.035} color={STEEL} />))}
    {Array.from({length: 11}, (_, i) => <Limb key={i} from={[i % 2 ? -0.2 : 0.2, i * 0.55, 0.2]} to={[i % 2 ? 0.2 : -0.2, (i + 1) * 0.55, 0.2]} radius={0.025} color={STEEL} />)}
    <group position={[0, 6, 0]} rotation={[0, turn + Math.sin(time) * 0.03, 0]}>
      <Box size={[6, 0.16, 0.2]} position={[1.6, 0.1, 0]} color={STEEL} />
      <Box size={[0.7, 0.6, 0.5]} position={[-1.1, -0.2, 0]} color="#8D959C" />
    </group>
  </group>
);

/** Baustelle: Sand, Häuser, Kran, optional der Rohbau hinten. */
export const Site = ({time, tower = true, children}: {time: number; tower?: boolean; children?: ReactNode}) => (
  <group>
    <Ground color="#D2AE74" />
    <Skyline />
    {tower ? <HighRise position={[-1.5, 0, -2]} /> : null}
    <Crane position={[2.4, 0, -2.3]} turn={Math.PI} time={time} />
    <Ball position={[2.1, 0, -0.9]} radius={0.7} scale={[1.2, 0.6, 1]} color="#B98B4E" />
    {[-1.9, -1.72, -1.82].map((x, i) => <Box key={i} size={[0.5, 0.14, 0.24]} position={[x, 0.07 + i * 0.15, 0.1]} color="#B5523B" />)}
    {children}
  </group>
);

/** Mauer mit Tür, kippt nach hinten. `handle` aus: Oleg hat die Klinke in der Hand. */
export const DoorWall = ({fall, z = -0.6, handle = true}: {fall: number; z?: number; handle?: boolean}) => (
  <group position={[0, 0, z]} rotation={[-fall * 1.5, 0, 0]}>
    <Box size={[3.2, 2.7, 0.16]} position={[0, 1.35, 0]} color="#C97C5A" />
    {Array.from({length: 10}, (_, i) => <Box key={i} size={[3.2, 0.02, 0.17]} position={[0, 0.27 * i + 0.14, 0.003]} color="#EADFCB" radius={0.002} />)}
    <Box size={[0.9, 1.95, 0.2]} position={[0.55, 0.98, 0]} color="#F4F0E6" />
    {handle ? <Limb from={[0.25, 1.0, 0.16]} to={[0.42, 1.0, 0.16]} radius={0.03} color="#C9A227" /> : null}
  </group>
);

export const Plan = ({position, rotation = [0, 0, 0], size = 1}: {position: Vec3; rotation?: Vec3; size?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Box size={[1.5, 1.2, 0.02]} position={[0, 0, -0.02]} color="#1E5FA8" />
    <Label lines={["GARTENHÄUSCHEN", "HÖHE:", "2,00 m"]} size={[1.42, 1.1]} position={[0, 0, 0]} paper="#2468B5" ink="#FFFFFF" />
  </group>
);

export const InspectorDuck = ({position, rotation = 0, size = 1, lines, hop = 0}: {position: Vec3; rotation?: number; size?: number; lines?: string[]; hop?: number}) => (
  <group position={[position[0], position[1] + hop, position[2]]} scale={size}>
    <group rotation={[0, rotation, 0]}><Duck position={[0, 0, 0]} /><DuckHelmet /></group>
    {lines ? (
      <group position={[0.32, 0.2, 0.12]} rotation={[0, -0.12, 0.06]}>
        <Box size={[0.36, 0.4, 0.015]} position={[0, 0, -0.012]} color="#8F5A2A" radius={0.005} />
        <Label lines={lines} size={[0.32, 0.34]} position={[0, -0.01, 0]} />
        <Box size={[0.12, 0.035, 0.02]} position={[0, 0.185, 0.005]} color="#8D959C" radius={0.005} />
      </group>
    ) : null}
  </group>
);

export const Gnome = ({position, hat = "#D1203A", rotation = 0}: {position: Vec3; hat?: string; rotation?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Ball position={[0, 0.2, 0]} radius={0.19} scale={[1, 1.1, 0.9]} color="#2A7FC1" />
    <Ball position={[0, 0.47, 0]} radius={0.14} color="#F0B48C" />
    <Ball position={[0, 0.38, 0.08]} radius={0.12} scale={[1, 1.15, 0.6]} color="#FFFFFF" />
    <Ball position={[0, 0.47, 0.15]} radius={0.04} color="#E8996F" />
    {[-1, 1].map((s) => <Ball key={s} position={[s * 0.055, 0.53, 0.12]} radius={0.022} color="#1A1210" />)}
    <mesh position={[0, 0.74, 0]} castShadow><coneGeometry args={[0.16, 0.4, 20]} /><meshStandardMaterial color={hat} /></mesh>
  </group>
);

/** Kleiner Vorgarten mit Zaun und Zwergen. */
export const FrontGarden = ({children}: {children?: ReactNode}) => (
  <group>
    <Ground />
    <Skyline height={0.8} />
    {Array.from({length: 15}, (_, i) => <Box key={i} size={[0.2, 0.8, 0.05]} position={[(i - 7) * 0.32, 0.4, -1.5]} color="#FFFFFF" />)}
    <Box size={[5, 0.08, 0.06]} position={[0, 0.5, -1.46]} color="#FFFFFF" />
    {Array.from({length: 12}, (_, i) => <Ball key={i} position={[(i - 5.5) * 0.36, 0.14, -1.2]} radius={0.09} color={["#FF4D6D", "#FFD21F", "#B66DFF"][i % 3]} />)}
    <Gnome position={[-0.95, 0, 0.35]} rotation={0.3} />
    <Gnome position={[0.98, 0, 0.3]} hat="#4E9A4B" rotation={-0.3} />
    {children}
  </group>
);

export const Bridge = ({position, broken = 0}: {position: Vec3; broken?: number}) => (
  <group position={position}>
    {[-1, 1].map((s) => (
      <group key={s}>
        <group position={[s * 2.2, 1.5, 0]} rotation={[0, 0, s * broken * 0.9]}>
          <Box size={[2.2, 0.2, 1]} position={[-s * 1.1, 0, 0]} color="#8D959C" />
          <Box size={[2.2, 0.16, 0.06]} position={[-s * 1.1, 0.2, 0.47]} color="#DDE2E7" />
        </group>
        <Box size={[0.4, 1.5, 0.8]} position={[s * 1.9, 0.75, 0]} color="#9DA2A6" />
      </group>
    ))}
  </group>
);

export const Firework = ({position, lit, time}: {position: Vec3; lit: number; time: number}) => (
  <group position={position}>
    <Limb from={[0, 0, 0]} to={[0, 1.2, 0]} radius={0.03} color="#B9793F" />
    <mesh position={[0, 1.35, 0]} castShadow><cylinderGeometry args={[0.28, 0.28, 1.2, 28]} /><meshStandardMaterial color="#D1203A" /></mesh>
    <mesh position={[0, 2.18, 0]} castShadow><coneGeometry args={[0.36, 0.5, 28]} /><meshStandardMaterial color="#FFD21F" /></mesh>
    <Label lines={["NICHT", "ANZÜNDEN"]} size={[0.46, 0.4]} position={[0, 1.45, 0.285]} paper="#FFFFFF" ink="#D1203A" />
    <Limb from={[0, 0.75, 0.2]} to={[-0.28, 0.72, 0.42]} radius={0.015} color="#F4F0E6" />
    {lit > 0 ? Array.from({length: 9}, (_, i) => {
      const p = (time * 3 + i / 9) % 1;
      return <mesh key={i} position={[-0.28 * (1 - lit) + Math.cos(i * 2.4) * p * 0.22, 0.73 + Math.sin(i * 2.4) * p * 0.22, 0.42 - lit * 0.2]}><sphereGeometry args={[0.035 * (1 - p) + 0.008, 8, 6]} /><meshBasicMaterial color={i % 2 ? "#FFD23A" : "#FF6A1A"} /></mesh>;
    }) : null}
  </group>
);

export const LooSeat = ({position}: {position: Vec3}) => (
  <mesh position={position} rotation={[Math.PI / 2 + 0.3, 0, 0]} castShadow>
    <torusGeometry args={[0.36, 0.06, 14, 36]} />
    <meshStandardMaterial color="#F7F8FA" roughness={0.2} />
  </mesh>
);

export const Dust = ({position, time, width = 3}: {position: Vec3; time: number; width?: number}) => <Smoke position={position} time={time * 2} width={width} strength={0.75} count={20} />;
