import {Ball, Box, Limb, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";

export type DinoProps = {
  position?: Vec3;
  rotation?: number;
  size?: number;
  time: number;
  /** 0 bis 1, Maul offen. */
  open?: number;
  /** Richtung, in die der linke Arm zeigt, sonst Gewedel. */
  point?: Vec3;
  walking?: boolean;
  happy?: boolean;
  hat?: boolean;
};

const GREEN = "#63B84E";
const BELLY = "#F2E6A0";

/** Steht auf y = 0, ist 1.75 hoch und schaut nach +z. */
export const Dino = ({position = [0, 0, 0], rotation = 0, size = 1, time, open = 0, point, walking = false, happy = false, hat = false}: DinoProps) => {
  const step = walking ? Math.sin(time * 7) : 0;
  return (
    <group position={position} rotation={[0, rotation, step * 0.06]} scale={size}>
      <Ball position={[0, 0.62, 0]} radius={0.38} scale={[1, 1.15, 0.95]} color={GREEN} roughness={0.7} />
      <Ball position={[0, 0.58, 0.1]} radius={0.31} scale={[0.95, 1.15, 0.95]} color={BELLY} roughness={0.7} />
      {[0, 1, 2, 3, 4].map((i) => <Ball key={i} position={[Math.sin(time * 4 + i * 0.5) * 0.05 * i, 0.4 - i * 0.055, -0.32 - i * 0.17]} radius={0.24 - i * 0.042} color={GREEN} roughness={0.7} />)}
      {[-1, 1].map((side) => {
        const lift = Math.max(0, side * step) * 0.2;
        return (
          <group key={side}>
            <Ball position={[side * 0.25, 0.3 + lift, 0.04]} radius={0.18} scale={[0.85, 1.2, 1]} color={GREEN} roughness={0.7} />
            <Ball position={[side * 0.27, 0.08 + lift, 0.16]} radius={0.15} scale={[0.95, 0.5, 1.35]} color={GREEN} roughness={0.7} />
            {[-1, 0, 1].map((n) => <Ball key={n} position={[side * 0.27 + n * 0.08, 0.06 + lift, 0.34]} radius={0.032} color="#FFFFFF" />)}
            {side === -1 && point ? <Limb from={[-0.3, 0.82, 0.18]} to={point} radius={0.06} color={GREEN} /> : <Limb from={[side * 0.3, 0.82, 0.18]} to={[side * 0.36, 0.76 + Math.sin(time * 11 + side) * 0.06, 0.42]} radius={0.055} color={GREEN} />}
          </group>
        );
      })}
      <group position={[0, 1.25, 0.08]} rotation={[-open * 0.15, 0, Math.sin(time * 3) * 0.05]}>
        <Ball position={[0, 0.06, 0]} radius={0.36} scale={[1.05, 0.95, 0.95]} color={GREEN} roughness={0.7} />
        <Ball position={[0, -0.02, 0.28]} radius={0.25} scale={[1.1, 0.68, 1]} color={GREEN} roughness={0.7} />
        {open > 0.05 ? (
          <>
            <Ball position={[0, -0.13 - open * 0.05, 0.36]} radius={0.19} scale={[1.05, 0.15 + open * 0.75, 0.8]} color="#5A1420" />
            <Ball position={[0, -0.16 - open * 0.16, 0.42]} radius={0.11} scale={[1, 0.35, 0.9]} color="#F06B7E" />
            {[-0.12, -0.04, 0.04, 0.12].map((x) => <Ball key={x} position={[x, -0.1, 0.5]} radius={0.032} scale={[1, 1.5, 0.7]} color="#FFFFFF" />)}
            <Ball position={[0, -0.18 - open * 0.24, 0.24]} radius={0.22} scale={[1, 0.4, 0.95]} color={GREEN} roughness={0.7} />
          </>
        ) : (
          <>
            <Limb from={[-0.13, -0.08, 0.49]} to={[0, -0.12, 0.525]} radius={0.014} color="#2E5E26" />
            <Limb from={[0.13, -0.08, 0.49]} to={[0, -0.12, 0.525]} radius={0.014} color="#2E5E26" />
            <Ball position={[0.07, -0.12, 0.51]} radius={0.028} scale={[1, 1.3, 0.6]} color="#FFFFFF" />
          </>
        )}
        {[-1, 1].map((side) => (
          <group key={side}>
            <Ball position={[side * 0.07, 0.07, 0.49]} radius={0.02} color="#2E5E26" />
            <Ball position={[side * 0.16, 0.22, 0.24]} radius={0.125} color="#FFFFFF" roughness={0.2} />
            {happy ? <Limb from={[side * 0.16 - 0.07, 0.23, 0.36]} to={[side * 0.16 + 0.07, 0.23, 0.36]} radius={0.02} color="#1A1210" /> : (
              <>
                <Ball position={[side * 0.15, 0.22, 0.335]} radius={0.062} scale={[1, 1, 0.5]} color="#1A1210" roughness={0.1} />
                <Ball position={[side * 0.15 + 0.022, 0.25, 0.365]} radius={0.018} color="#FFFFFF" />
              </>
            )}
            <Ball position={[side * 0.28, 0.0, 0.24]} radius={0.06} scale={[1, 0.7, 0.5]} color="#F59BB0" />
          </group>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, 0.42 - i * i * 0.05, 0.05 - i * 0.14]} rotation={[-i * 0.45, 0, 0]}>
            <coneGeometry args={[0.07, 0.17, 4]} />
            <meshStandardMaterial color="#F28A3A" />
          </mesh>
        ))}
        {hat ? <mesh position={[0, 0.42, 0.02]} castShadow><sphereGeometry args={[0.3, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#FFF3DC" flatShading side={2} /></mesh> : null}
      </group>
    </group>
  );
};

export const Egg = ({position, size = 1, crack = 0, wobble = 0}: {position: Vec3; size?: number; crack?: number; wobble?: number}) => (
  <group position={position} rotation={[0, 0, wobble]} scale={size}>
    <Ball position={[0, 0.26, 0]} radius={0.2} scale={[1, 1.3, 1]} color="#FFF3DC" roughness={0.45} />
    {crack > 0 ? [0, 1, 2, 3, 4, 5].slice(0, Math.ceil(crack * 6)).map((i) => {
      const x = (i - 3) * 0.055;
      const surface = (px: number, py: number): Vec3 => [px, py, 0.204 * Math.sqrt(Math.max(0, 1 - (px / 0.2) ** 2 - ((py - 0.26) / 0.26) ** 2))];
      return <Limb key={i} from={surface(x, 0.31 + (i % 2) * 0.05)} to={surface(x + 0.055, 0.31 + ((i + 1) % 2) * 0.05)} radius={0.008} color="#3A2A1C" />;
    }) : null}
  </group>
);

/** Untere Schalenhälfte mit gezacktem Rand. */
export const Shell = ({position, size = 1}: {position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <mesh position={[0, 0.27, 0]} scale={[1, 1.3, 1]} castShadow>
      <sphereGeometry args={[0.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color="#FFF3DC" side={2} />
    </mesh>
    {Array.from({length: 10}, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return (
        <mesh key={i} position={[Math.cos(a) * 0.195, 0.29, Math.sin(a) * 0.195]}>
          <coneGeometry args={[0.055, 0.08, 4]} />
          <meshStandardMaterial color="#FFF3DC" />
        </mesh>
      );
    })}
  </group>
);

export const Pot = ({position, time}: {position: Vec3; time: number}) => (
  <group position={position}>
    <mesh position={[0, 0.16, 0]} castShadow>
      <cylinderGeometry args={[0.32, 0.3, 0.32, 36, 1, true]} />
      <meshStandardMaterial color="#B9C0C8" metalness={0.4} roughness={0.3} side={2} />
    </mesh>
    <mesh position={[0, 0.27, 0]}>
      <cylinderGeometry args={[0.31, 0.31, 0.02, 36]} />
      <meshStandardMaterial color="#8FD3F0" roughness={0.15} />
    </mesh>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Ball key={i} position={[Math.cos(i * 2.4) * 0.22, 0.28 + ((time * 1.5 + i * 0.3) % 1) * 0.06, Math.sin(i * 2.4) * 0.22]} radius={0.03 + (i % 3) * 0.01} color="#DDF4FF" roughness={0.1} />)}
    {[-1, 1].map((side) => <Limb key={side} from={[side * 0.32, 0.24, 0]} to={[side * 0.43, 0.24, 0]} radius={0.03} color="#22252B" />)}
  </group>
);

export const Kitchen = ({fridge = true}: {fridge?: boolean}) => (
  <group>
    <Box size={[8, 0.1, 6]} position={[0, -0.05, 1.5]} color="#E7DCC8" />
    <Box size={[8, 4.4, 0.1]} position={[0, 2.2, -0.75]} color="#A9D2E0" />
    {[-1.05, 0.55].map((x) => (
      <group key={x}>
        <Box size={[1.1, 0.7, 0.35]} position={[x, 2.25, -0.5]} color="#F2B85C" />
        <Ball position={[x + 0.4, 2.0, -0.3]} radius={0.03} color="#FFFFFF" />
      </group>
    ))}
    {fridge ? <Fridge position={[1.0, 0, -0.35]} /> : null}
  </group>
);

export const Counter = ({position}: {position: Vec3}) => (
  <group position={position}>
    <Box size={[2.6, 0.82, 0.62]} position={[0, 0.41, 0]} color="#F2B85C" />
    <Box size={[2.7, 0.07, 0.7]} position={[0, 0.85, 0]} color="#F4EFE4" />
    {[-0.65, 0, 0.65].map((x) => <Limb key={x} from={[x - 0.1, 0.6, 0.33]} to={[x + 0.1, 0.6, 0.33]} radius={0.016} color="#8A9099" />)}
  </group>
);

export const Fridge = ({position, rotation = [0, 0, 0], size = 1}: {position: Vec3; rotation?: Vec3; size?: number}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Box size={[0.75, 1.75, 0.6]} position={[0, 0.88, 0]} color="#F7F7F4" radius={0.07} />
    <Box size={[0.76, 0.02, 0.61]} position={[0, 1.2, 0]} color="#AEB4BB" />
    <Limb from={[-0.28, 1.3, 0.33]} to={[-0.28, 1.6, 0.33]} radius={0.02} color="#8A9099" />
    <Limb from={[-0.28, 0.7, 0.33]} to={[-0.28, 1.1, 0.33]} radius={0.02} color="#8A9099" />
    <Box size={[0.14, 0.12, 0.01]} position={[0.15, 1.45, 0.305]} color="#F2C230" />
  </group>
);

/** Zeigt nach -x; `sad` lässt sie weinen. */
export const Chainsaw = ({position, rotation = [0, 0, 0], time, sad = false}: {position: Vec3; rotation?: Vec3; time: number; sad?: boolean}) => (
  <group position={position} rotation={rotation}>
    <Box size={[0.42, 0.3, 0.22]} position={[0.2, 0, 0]} color="#F28A2E" radius={0.07} />
    <Limb from={[0.08, 0.15, 0]} to={[0.16, 0.27, 0]} radius={0.025} color="#22252B" />
    <Limb from={[0.16, 0.27, 0]} to={[0.34, 0.15, 0]} radius={0.025} color="#22252B" />
    <group rotation={[0, 0, sad ? 0.45 : 0]}>
      <Box size={[0.7, 0.14, 0.04]} position={[-0.34, -0.02, 0]} color="#C9CED4" radius={0.02} />
      {Array.from({length: 9}, (_, i) => {
        const x = -0.04 - ((i * 0.075 + (sad ? 0 : time * 2)) % 0.66);
        return [0.065, -0.105].map((y) => <Box key={`${i}${y}`} size={[0.035, 0.035, 0.05]} position={[x, y, 0]} color="#5B626C" radius={0.005} />);
      })}
    </group>
    {sad ? (
      <>
        {[-1, 1].map((side) => {
          const drop = (time * 1.6 + (side + 1) * 0.25) % 1;
          return (
            <group key={side} position={[0.2 + side * 0.09, 0.02, 0.12]}>
              <Ball position={[0, 0, 0]} radius={0.06} color="#FFFFFF" />
              <Ball position={[0, -0.015, 0.05]} radius={0.024} color="#111111" />
              <Limb from={[side * 0.05, 0.065, 0.04]} to={[-side * 0.04, 0.1, 0.04]} radius={0.012} color="#22252B" />
              <Ball position={[side * 0.02, -0.08 - drop * 0.35, 0.05]} radius={0.03} scale={[0.8, 1.3, 0.8]} color="#7FD0F5" roughness={0.1} />
            </group>
          );
        })}
        <Limb from={[0.15, -0.11, 0.12]} to={[0.2, -0.085, 0.125]} radius={0.01} color="#22252B" />
        <Limb from={[0.25, -0.11, 0.12]} to={[0.2, -0.085, 0.125]} radius={0.01} color="#22252B" />
      </>
    ) : null}
  </group>
);

/** Seil hängt an `anchor`; `angle` schwingt die Kugel. */
export const WreckingBall = ({anchor, angle, length = 3}: {anchor: Vec3; angle: number; length?: number}) => (
  <group position={anchor} rotation={[0, 0, angle]}>
    <Limb from={[0, 0, 0]} to={[0, -length, 0]} radius={0.03} color="#3A3F46" />
    <Ball position={[0, -length - 0.4, 0]} radius={0.5} color="#3F4650" roughness={0.3} />
  </group>
);

/** Steht bei x = 0, `lift` kippt die Leiter in Richtung +y. */
export const FireTruck = ({position, rotation = 0, lift, length}: {position: Vec3; rotation?: number; lift: number; length: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[2, 0.55, 0.75]} position={[0, 0.5, 0]} color="#D1203A" radius={0.06} />
    <Box size={[0.6, 0.5, 0.75]} position={[-0.68, 0.95, 0]} color="#D1203A" radius={0.08} />
    <Box size={[0.4, 0.26, 0.77]} position={[-0.74, 1.0, 0]} color="#BFE3F2" radius={0.04} />
    <Box size={[2.02, 0.07, 0.77]} position={[0, 0.5, 0]} color="#FFFFFF" />
    <Ball position={[-0.68, 1.24, 0]} radius={0.09} color="#3EA0FF" />
    {[-0.62, 0.15, 0.62].map((x) => [-0.36, 0.36].map((z) => <Ball key={`${x}${z}`} position={[x, 0.2, z]} radius={0.2} scale={[1, 1, 0.4]} color="#22252B" />))}
    <group position={[0.6, 0.82, 0]} rotation={[0, 0, lift]}>
      {[-0.14, 0.14].map((z) => <Limb key={z} from={[0, 0, z]} to={[length, 0, z]} radius={0.028} color="#DDE2E7" />)}
      {Array.from({length: Math.floor(length / 0.24)}, (_, i) => <Limb key={i} from={[0.12 + i * 0.24, 0, -0.14]} to={[0.12 + i * 0.24, 0, 0.14]} radius={0.02} color="#DDE2E7" />)}
    </group>
  </group>
);

export const ArmyHelmet = ({position, size = 1}: {position: Vec3; size?: number}) => (
  <group position={position} scale={size}>
    <mesh scale={[1.08, 0.9, 1.08]} castShadow>
      <sphereGeometry args={[0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#5F7A4A" side={2} />
    </mesh>
    <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.385, 0.03, 10, 36]} />
      <meshStandardMaterial color="#4C6139" />
    </mesh>
  </group>
);

export const Gust = ({from, t, color = "#C9DB6A"}: {from: Vec3; t: number; color?: string}) =>
  t <= 0 ? null : (
    <group position={from}>
      {Array.from({length: 16}, (_, i) => {
        const p = Math.min(1, t * 1.3 + i * 0.04);
        return <mesh key={i} position={[p * (1.4 + (i % 5) * 0.35), Math.sin(i * 2.4) * p * 0.8, Math.cos(i * 1.7) * p * 0.5]}><sphereGeometry args={[0.16 + p * 0.32, 18, 14]} /><meshStandardMaterial color={color} transparent opacity={Math.max(0, 0.75 - t * 0.4)} /></mesh>;
      })}
    </group>
  );


export const Soldier = ({position, time, mood = "panik", talk = 0, look}: {position: Vec3; time: number; mood?: PersonProps["mood"]; talk?: number; look?: [number, number]}) => (
  <group position={position}>
    <Person mood={mood} talk={talk} steam={false} look={look} leftHand={[-0.25, 1.05, 0.4]} rightHand={[0.25, 1.05, 0.4]} shirt="#5F7A4A" pants="#4C6139" hair="#3B2A1C" time={time} />
    <ArmyHelmet position={[0, 1.58, 0.02]} />
  </group>
);
