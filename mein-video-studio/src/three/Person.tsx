import {Ball, Limb, type Vec3} from "./parts";

type Mood = "stolz" | "panik" | "trocken";

export type PersonProps = {
  position?: Vec3;
  rotation?: number;
  mood: Mood;
  /** Zielpunkte der Hände, relativ zur Figur. */
  leftHand: Vec3;
  rightHand: Vec3;
  look?: [number, number];
  sitting?: boolean;
  shirt: string;
  pants: string;
  hair: string;
  moustache?: boolean;
  glasses?: boolean;
};

const SKIN = "#F0B48C";
const DARK = "#2A1710";

const Eye = ({x, mood, look}: {x: number; mood: Mood; look: [number, number]}) => {
  const size = mood === "panik" ? 0.088 : 0.07;
  return (
    <group position={[x, 0.07, 0.262]}>
      <Ball position={[0, 0, 0]} radius={size} color="#FFFFFF" roughness={0.25} />
      <Ball
        position={[look[0] * 0.03, look[1] * 0.03, size * (mood === "panik" ? 0.86 : 0.72)]}
        radius={mood === "panik" ? 0.024 : 0.034}
        color="#1A1210"
        roughness={0.15}
      />
      {mood === "trocken" ? (
        <mesh rotation={[0.25, 0, 0]}>
          <sphereGeometry args={[size * 1.08, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#D99A74" roughness={0.7} side={2} />
        </mesh>
      ) : null}
    </group>
  );
};

const Mouth = ({mood}: {mood: Mood}) => {
  if (mood === "panik") {
    return <Ball position={[0, -0.215, 0.235]} radius={0.075} scale={[1, 1.15, 0.5]} color="#5A1414" />;
  }
  if (mood === "trocken") {
    return <Limb from={[-0.05, -0.2, 0.285]} to={[0.05, -0.2, 0.285]} radius={0.011} color={DARK} />;
  }
  return (
    <mesh position={[0, -0.13, 0.292]} rotation={[0.25, 0, Math.PI * 1.15]}>
      <torusGeometry args={[0.1, 0.012, 10, 24, Math.PI * 0.7]} />
      <meshStandardMaterial color={DARK} />
    </mesh>
  );
};

const Head = ({mood, look, hair, moustache, glasses}: Required<Pick<PersonProps, "mood" | "look" | "hair" | "moustache" | "glasses">>) => {
  const browY = mood === "panik" ? 0.215 : mood === "stolz" ? 0.19 : 0.165;
  const tilt = mood === "panik" ? 0.045 : mood === "stolz" ? -0.012 : 0;
  return (
    <group>
      <Ball position={[0, 0, 0]} radius={0.32} scale={[0.98, 1.12, 0.92]} color={SKIN} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Ball position={[side * 0.315, 0, 0]} radius={0.07} scale={[0.6, 1, 0.8]} color={SKIN} />
          <Ball position={[side * 0.27, 0.12, -0.06]} radius={0.13} scale={[0.55, 0.9, 1.2]} color={hair} roughness={0.95} />
          <Eye x={side * 0.088} mood={mood} look={look} />
          <Limb
            from={[side * 0.045, browY + tilt, 0.305]}
            to={[side * 0.14, browY - tilt, 0.272]}
            radius={0.016}
            color={hair}
          />
          {glasses ? (
            <mesh position={[side * 0.092, 0.07, 0.34]}>
              <torusGeometry args={[0.082, 0.011, 10, 28]} />
              <meshStandardMaterial color="#22252B" roughness={0.3} />
            </mesh>
          ) : null}
          {moustache ? (
            <Limb from={[side * 0.02, -0.092, 0.315]} to={[side * 0.13, -0.135, 0.262]} radius={0.033} color={hair} />
          ) : null}
        </group>
      ))}
      {/* Drei tapfere Haare */}
      {[-1, 0, 1].map((n) => (
        <Limb key={n} from={[n * 0.03, 0.34, 0]} to={[n * 0.09, 0.45 - Math.abs(n) * 0.03, 0.02]} radius={0.007} color={hair} />
      ))}
      <Ball position={[0, -0.02, 0.34]} radius={0.068} scale={[1, 0.92, 1]} color="#E8996F" />
      <Mouth mood={mood} />
    </group>
  );
};

const middle = (a: Vec3, b: Vec3, bend: Vec3): Vec3 => [
  (a[0] + b[0]) / 2 + bend[0],
  (a[1] + b[1]) / 2 + bend[1],
  (a[2] + b[2]) / 2 + bend[2],
];

/** Eigene Hauptfigur: Unterhemd, kurze Hose, Socken in Sandalen. */
export const Person = ({
  position = [0, 0, 0],
  rotation = 0,
  mood,
  leftHand,
  rightHand,
  look = [0, 0],
  sitting = false,
  shirt,
  pants,
  hair,
  moustache = false,
  glasses = false,
}: PersonProps) => {
  const hip = 0.5;
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Ball position={[0, 0.74, 0.02]} radius={0.27} scale={[1, 1.05, 0.9]} color={shirt} />
      <Limb from={[0, 0.78, 0]} to={[0, 0.94, 0]} radius={0.2} color={shirt} />
      <Ball position={[0, hip + 0.03, 0]} radius={0.235} scale={[1, 0.62, 0.88]} color={pants} />
      <Limb from={[0, 1.04, 0]} to={[0, 1.14, 0]} radius={0.085} color={SKIN} />
      <group position={[0, 1.42, 0.03]}>
        <Head mood={mood} look={look} hair={hair} moustache={moustache} glasses={glasses} />
      </group>
      {([[-1, leftHand], [1, rightHand]] as const).map(([side, hand]) => {
        const shoulder: Vec3 = [side * 0.22, 1.0, 0];
        const elbow = middle(shoulder, hand, [side * 0.1, -0.06, 0]);
        const legX = side * 0.12;
        const knee: Vec3 = sitting ? [legX, hip, 0.34] : [legX, 0.33, 0];
        const ankle: Vec3 = sitting ? [legX, 0.12, 0.36] : [legX, 0.1, 0];
        return (
          <group key={side}>
            <Limb from={shoulder} to={elbow} radius={0.062} color={SKIN} />
            <Limb from={elbow} to={hand} radius={0.055} color={SKIN} />
            <Ball position={hand} radius={0.085} color={SKIN} />
            <Limb from={[legX, hip - 0.02, 0]} to={[knee[0], knee[1] + 0.06, knee[2]]} radius={0.105} color={pants} />
            <Limb from={knee} to={ankle} radius={0.06} color={SKIN} />
            <Limb from={[ankle[0], ankle[1] + 0.09, ankle[2]]} to={ankle} radius={0.068} color="#F7F4EC" />
            <Ball position={[ankle[0], 0.06, ankle[2] + 0.06]} radius={0.085} scale={[0.9, 0.65, 1.5]} color="#F7F4EC" />
            <Ball position={[ankle[0], 0.02, ankle[2] + 0.06]} radius={0.1} scale={[0.95, 0.25, 1.55]} color="#6B4226" />
            <Limb from={[ankle[0] - 0.07, 0.07, ankle[2] + 0.1]} to={[ankle[0] + 0.07, 0.07, ankle[2] + 0.1]} radius={0.032} color="#6B4226" />
          </group>
        );
      })}
    </group>
  );
};
