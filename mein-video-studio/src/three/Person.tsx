import {Ball, Limb, type Vec3} from "./parts";

type Mood = "stolz" | "panik" | "trocken" | "wut";

export type PersonProps = {
  position?: Vec3;
  rotation?: number;
  mood: Mood;
  /** Zielpunkte der Hände, relativ zur Figur. */
  leftHand: Vec3;
  rightHand: Vec3;
  look?: [number, number];
  sitting?: boolean;
  /** Aus, wenn die Beine in einem Fahrzeug verschwinden. */
  legs?: boolean;
  shirt: string;
  pants: string;
  hair: string;
  moustache?: boolean;
  glasses?: boolean;
  cap?: string;
  /** Sekunden, für Blinzeln und leichtes Wippen. */
  time?: number;
  /** 0 bis 1, wie weit der Mund beim Sprechen offen ist. */
  talk?: number;
  running?: boolean;
  /** Ohne Augenbrauen und mit Rußflecken. */
  burnt?: boolean;
  /** Dampf aus den Ohren bei Wut. */
  steam?: boolean;
  /** Ohne die drei letzten Haare. */
  bald?: boolean;
  /** Farbe des Bauhelms. */
  helmet?: string;
  smokes?: "kippe" | "zigarre";
  /** Abweichende Hautfarbe, zum Beispiel nach einem Farbunfall. */
  skin?: string;
  /** Neigung der Brauen: positiv ist freundlich, negativ böse. */
  brows?: number;
  /** Aufblähen: 1 ist normal, Backen 0 bis 1. */
  swell?: {eyes?: number; cheeks?: number; head?: number; body?: number};
};

const SKIN = "#F0B48C";
const DARK = "#2A1710";

const Eye = ({x, mood, look, closed, grow}: {x: number; mood: Mood; look: [number, number]; closed: boolean; grow: number}) => {
  const size = (mood === "panik" ? 0.088 : 0.07) * grow;
  return (
    <group position={[x, 0.07, 0.262]}>
      <Ball position={[0, 0, 0]} radius={size} color="#FFFFFF" roughness={0.25} />
      {closed ? <Limb from={[-size * 0.7, -0.01, size * 1.05]} to={[size * 0.7, -0.01, size * 1.05]} radius={0.007} color={DARK} /> : <Ball
        position={[look[0] * 0.03, look[1] * 0.03, size * (mood === "panik" ? 0.86 : 0.72)]}
        radius={mood === "panik" ? 0.024 : 0.034}
        color="#1A1210"
        roughness={0.15}
      />}
      {closed ? (
        <Ball position={[0, 0, 0.004]} radius={size * 1.1} color="#E3A57E" />
      ) : mood === "trocken" ? (
        <mesh rotation={[0.25, 0, 0]}>
          <sphereGeometry args={[size * 1.08, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#D99A74" roughness={0.7} side={2} />
        </mesh>
      ) : null}
    </group>
  );
};

const Mouth = ({mood, talk}: {mood: Mood; talk: number}) => {
  if (mood === "wut") {
    const open = 0.55 + talk * 0.75;
    return (
      <group position={[0, -0.215, 0.235]}>
        <Ball position={[0, 0, 0]} radius={0.1} scale={[1.15, open, 0.5]} color="#4A0E0E" />
        <Limb from={[-0.05, 0.045 * open, 0.045]} to={[0.05, 0.045 * open, 0.045]} radius={0.016} color="#FFFFFF" />
      </group>
    );
  }
  if (talk > 0) {
    return <Ball position={[0, -0.2, 0.25]} radius={0.06} scale={[1, 0.25 + talk * 0.9, 0.5]} color="#5A1414" />;
  }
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

const Smoking = ({kind, time}: {kind: "kippe" | "zigarre"; time: number}) => {
  const thick = kind === "zigarre" ? 0.032 : 0.016;
  const tip: Vec3 = [0.17, -0.19, 0.5];
  return (
    <group>
      <Limb from={[0.05, -0.2, 0.29]} to={tip} radius={thick} color={kind === "zigarre" ? "#7A4A26" : "#FFFFFF"} />
      <mesh position={tip}>
        <sphereGeometry args={[thick * 1.25, 14, 10]} />
        <meshBasicMaterial color={Math.sin(time * 5) > 0 ? "#FF7A1A" : "#E23A12"} />
      </mesh>
      {Array.from({length: 7}, (_, i) => {
        const life = (i / 7 + time * 0.55) % 1;
        return (
          <mesh key={i} position={[tip[0] + Math.sin(life * 7 + i) * 0.05 * life, tip[1] + 0.04 + life * 0.75, tip[2]]}>
            <sphereGeometry args={[thick * 1.2 + life * 0.075, 12, 10]} />
            <meshStandardMaterial color="#F1F1F1" transparent opacity={0.6 * (1 - life)} depthWrite={false} roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
};

type HeadProps = Required<Pick<PersonProps, "mood" | "look" | "hair" | "moustache" | "glasses" | "talk" | "bald" | "skin">> & {brows?: number; cap?: string; helmet?: string; smokes?: PersonProps["smokes"]; closed: boolean; time: number; burnt: boolean; steam: boolean; eyes: number; cheeks: number};

const Head = ({mood, look, hair, moustache, glasses, talk, cap, closed, time, burnt, steam, eyes, cheeks, bald, skin: base, helmet, smokes, brows}: HeadProps) => {
  const skin = mood === "wut" && base === SKIN ? "#E2452F" : base;
  const browY = helmet ? 0.155 : mood === "panik" ? 0.215 : mood === "stolz" ? 0.19 : 0.165;
  const tilt = brows ?? (mood === "panik" ? 0.045 : mood === "stolz" ? -0.012 : mood === "wut" ? -0.045 : 0);
  return (
    <group>
      <Ball position={[0, 0, 0]} radius={0.32} scale={[0.98, 1.12, 0.92]} color={skin} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Ball position={[side * 0.315, 0, 0]} radius={0.07} scale={[0.6, 1, 0.8]} color={skin} />
          <Ball position={[side * 0.27, 0.12, -0.06]} radius={0.13} scale={[0.55, 0.9, 1.2]} color={hair} roughness={0.95} />
          <Eye x={side * (0.088 + (eyes - 1) * 0.05)} mood={mood} look={look} closed={closed} grow={eyes} />
          {cheeks > 0 ? <Ball position={[side * (0.17 + cheeks * 0.06), -0.13, 0.16]} radius={0.1 + cheeks * 0.13} color="#F29A80" /> : null}
          {burnt ? (
            <Ball position={[side * 0.16, side * 0.06 - 0.1, 0.235]} radius={0.045} scale={[1.3, 0.8, 0.35]} color="#4A4643" roughness={1} />
          ) : (
            <Limb
              from={[side * 0.045, browY + tilt, 0.305]}
              to={[side * 0.14, browY - tilt, 0.272]}
              radius={0.016}
              color={hair}
            />
          )}
          {mood === "wut" && steam ? (
            <Ball position={[side * (0.4 + ((time * 1.7) % 1) * 0.3), 0.12 + ((time * 1.7) % 1) * 0.25, 0]} radius={0.05 + ((time * 1.7) % 1) * 0.07} color="#FFFFFF" roughness={1} />
          ) : null}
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
      {cap ? (
        <group>
          <Ball position={[0, 0.17, 0]} radius={0.315} scale={[1, 0.72, 0.98]} color={cap} />
          <Ball position={[0, 0.2, 0.3]} radius={0.2} scale={[1.15, 0.16, 1]} color={cap} />
        </group>
      ) : null}
      {/* Drei tapfere Haare */}
      {(cap || helmet || bald ? [] : [-1, 0, 1]).map((n) => (
        <Limb key={n} from={[n * 0.03, 0.34, 0]} to={[n * 0.09, 0.45 - Math.abs(n) * 0.03, 0.02]} radius={0.007} color={hair} />
      ))}
      <Ball position={[0, -0.02, 0.34]} radius={0.068} scale={[1, 0.92, 1]} color={base !== SKIN ? base : mood === "wut" ? "#C22F20" : "#E8996F"} />
      <Mouth mood={mood} talk={talk} />
      {helmet ? (
        <group position={[0, 0.2, 0]}>
          <Ball position={[0, 0, 0]} radius={0.34} scale={[1, 0.82, 0.98]} color={helmet} roughness={0.25} />
          <Ball position={[0, 0.01, 0.06]} radius={0.4} scale={[0.98, 0.09, 1.05]} color={helmet} roughness={0.25} />
          <Ball position={[0, 0.03, 0]} radius={0.34} scale={[0.2, 0.84, 1.02]} color={helmet} roughness={0.25} />
        </group>
      ) : null}
      {smokes ? <Smoking kind={smokes} time={time} /> : null}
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
  legs = true,
  shirt,
  pants,
  hair,
  moustache = false,
  glasses = false,
  cap,
  time = 0,
  talk = 0,
  running = false,
  burnt = false,
  steam = true,
  bald = false,
  helmet,
  smokes,
  skin = SKIN,
  brows,
  swell = {},
}: PersonProps) => {
  const {eyes = 1, cheeks = 0, head = 1, body = 1} = swell;
  const puff = body - 1;
  const ground = -puff * 0.24;
  const hip = 0.5 + ground;
  const closed = (mood === "stolz" || mood === "trocken") && time % 2.9 > 2.78;
  const bob = running ? Math.abs(Math.sin(time * 13)) * 0.07 : Math.sin(time * 2.6) * 0.008;
  const stride = (side: number) => (running ? Math.sin(time * 13) * side : 0);
  return (
    <group position={[position[0], position[1] + (running ? bob : 0), position[2]]} rotation={[0, rotation, 0]}>
      <Ball position={[0, 0.74, 0.02]} radius={0.27 * body} scale={[1, 1.05, 0.9]} color={shirt} />
      <Limb from={[0, 0.78, 0]} to={[0, 0.94, 0]} radius={0.2} color={shirt} />
      <Ball position={[0, hip + 0.03, 0]} radius={0.235} scale={[1, 0.62, 0.88]} color={pants} />
      <Limb from={[0, 1.04, 0]} to={[0, 1.14 + puff * 0.28, 0]} radius={0.085} color={skin} />
      <group position={[0, 1.42 + bob + puff * 0.28 + (head - 1) * 0.3, 0.03]} rotation={[0, 0, Math.sin(time * 1.7) * 0.025]} scale={head}>
        <Head mood={mood} look={look} hair={hair} moustache={moustache} glasses={glasses} talk={talk} cap={cap} closed={closed} time={time} burnt={burnt} steam={steam} eyes={eyes} cheeks={cheeks} bald={bald} helmet={helmet} smokes={smokes} skin={skin} brows={brows} />
      </group>
      {([[-1, leftHand], [1, rightHand]] as const).map(([side, hand]) => {
        const shoulder: Vec3 = [side * (0.22 + puff * 0.2), 1.0, 0];
        const elbow = middle(shoulder, hand, [side * 0.1, -0.06, 0]);
        const legX = side * 0.12;
        const knee: Vec3 = sitting ? [legX, hip, 0.34] : [legX, hip - 0.17, stride(side) * 0.16];
        const ankle: Vec3 = sitting ? [legX, 0.12, 0.36] : [legX, hip - 0.4 + Math.max(0, -stride(side)) * 0.12, stride(side) * 0.3];
        return (
          <group key={side}>
            <Limb from={shoulder} to={elbow} radius={0.062} color={skin} />
            <Limb from={elbow} to={hand} radius={0.055} color={skin} />
            <Ball position={hand} radius={0.085} color={skin} />
            {legs ? (
              <>
            <Limb from={[legX, hip - 0.02, 0]} to={[knee[0], knee[1] + 0.06, knee[2]]} radius={0.105} color={pants} />
            <Limb from={knee} to={ankle} radius={0.06} color={skin} />
            <Limb from={[ankle[0], ankle[1] + 0.09, ankle[2]]} to={ankle} radius={0.068} color="#F7F4EC" />
            <Ball position={[ankle[0], ground + 0.06, ankle[2] + 0.06]} radius={0.085} scale={[0.9, 0.65, 1.5]} color="#F7F4EC" />
            <Ball position={[ankle[0], ground + 0.02, ankle[2] + 0.06]} radius={0.1} scale={[0.95, 0.25, 1.55]} color="#6B4226" />
            <Limb from={[ankle[0] - 0.07, ground + 0.07, ankle[2] + 0.1]} to={[ankle[0] + 0.07, ground + 0.07, ankle[2] + 0.1]} radius={0.032} color="#6B4226" />
              </>
            ) : null}
          </group>
        );
      })}
    </group>
  );
};
