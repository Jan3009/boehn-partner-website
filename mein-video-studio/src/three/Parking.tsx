import {useMemo, type ReactNode} from "react";
import * as THREE from "three";
import {Building} from "./City";
import {Label, TvTower} from "./Deposit";
import {Car} from "./Mower";
import {bounce, Googly} from "./Party";
import {Ball, Box, Limb, type Vec3} from "./parts";
import {Person, type PersonProps} from "./Person";

type Driver = Omit<PersonProps, "mood"> & {mood?: PersonProps["mood"]; time: number};

const Wheel = ({position, radius, spin = 0}: {position: Vec3; radius: number; spin?: number}) => (
  <group position={position} rotation={[spin, 0, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[radius, radius, radius * 0.75, 20]} /><meshStandardMaterial color="#22252B" roughness={0.9} /></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[radius * 0.5, radius * 0.5, radius * 0.8, 6]} /><meshStandardMaterial color="#C9CED4" /></mesh>
  </group>
);

/** Kleinwagen mit Fahrer, der oben herausschaut. Front zeigt nach +z. */
export const DriverCar = ({position, rotation = 0, color = "#F2C230", blink = false, squash = 1, driver}: {position?: Vec3; rotation?: number; color?: string; blink?: boolean; squash?: number; driver?: Driver}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <group scale={[1.6 * (2 - squash), 1.6 * squash, 1.6]}>
      <Car position={[0, 0, 0]} rotation={[0, -Math.PI / 2, 0]} color={color} />
      {[-0.19, 0.19].map((x) => <Ball key={x} position={[x, 0.33, 0.64]} radius={0.065} scale={[1, 1, 0.5]} color="#FFF7D0" />)}
      {[-0.28, 0.28].map((x) => <Ball key={x} position={[x, 0.24, 0.63]} radius={0.04} color={blink ? "#FF8A00" : "#8A4A10"} />)}
      <Box size={[0.3, 0.06, 0.03]} position={[0, 0.2, 0.65]} color="#FFFFFF" />
    </group>
    {driver ? <group position={[0, 0.55 - (1 - squash) * 0.7, 0]} scale={0.78}><Person mood="stolz" legs={false} {...driver} /></group> : null}
  </group>
);

/** Parkreihe mit freier Lücke bei x = 0; `neighbours` zeigt die Autos daneben. */
export const ParkingLot = ({neighbours = true, children}: {neighbours?: boolean; children?: ReactNode}) => (
  <>
    <Box size={[60, 0.3, 50]} position={[0, -0.15, -12]} color="#6A7078" />
    {[-0.85, 0.85, -2.55, 2.55].map((x) => <Box key={x} size={[0.08, 0.02, 2.8]} position={[x, 0.01, 0]} color="#FFFFFF" />)}
    {neighbours ? [[-1.7, "#2A7FC1"], [1.7, "#4E9A4B"]].map(([x, color]) => <DriverCar key={x} position={[x as number, 0, 0]} color={color as string} />) : null}
    {[-3.4, -1.9, -0.4, 1.1, 2.6, 4.1].map((x, i) => <Building key={x} position={[x, 0, -5]} size={[1.3, 2.6 + (i * 7 % 4) * 0.5, 1]} tone={i} />)}
    <Limb from={[-1.0, 0, -1.6]} to={[-1.0, 2.3, -1.6]} radius={0.04} color="#9AA3AB" />
    <Label lines={["P"]} size={[0.6, 0.6]} position={[-1.0, 2.4, -1.55]} paper="#1F5FB8" ink="#FFFFFF" />
    {children}
  </>
);

export const BobbyCar = ({position, rotation = 0, children}: {position?: Vec3; rotation?: number; children?: ReactNode}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box size={[0.42, 0.26, 0.95]} position={[0, 0.3, 0]} color="#D1203A" radius={0.12} />
    <Box size={[0.4, 0.16, 0.34]} position={[0, 0.45, 0.28]} color="#D1203A" radius={0.07} />
    {[-0.24, 0.24].map((x) => [-0.32, 0.32].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.16, z]} radius={0.16} />))}
    <Limb from={[0, 0.5, 0.25]} to={[0, 0.74, 0.15]} radius={0.025} color="#22252B" />
    <mesh position={[0, 0.75, 0.14]} rotation={[1.1, 0, 0]}><torusGeometry args={[0.14, 0.025, 10, 28]} /><meshStandardMaterial color="#22252B" /></mesh>
    <Googly position={[0, 0.42, 0.48]} size={0.5} />
    {children}
  </group>
);

export const MonsterTruck = ({position, time, driver}: {position: Vec3; time: number; driver?: Driver}) => (
  <group position={position}>
    {[-0.75, 0.75].map((x) => [-0.75, 0.75].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.62, z]} radius={0.62} spin={time * 5} />))}
    <Limb from={[-0.7, 0.62, 0.75]} to={[0.7, 1.15, 0.5]} radius={0.05} color="#C9CED4" />
    <Limb from={[0.7, 0.62, 0.75]} to={[-0.7, 1.15, 0.5]} radius={0.05} color="#C9CED4" />
    <Box size={[1.25, 0.55, 2.2]} position={[0, 1.4, 0]} color="#4F7D4A" radius={0.12} />
    <Box size={[1.05, 0.45, 0.9]} position={[0, 1.82, -0.3]} color="#BFE3F2" radius={0.1} />
    {[-0.42, 0.42].map((x) => <Ball key={x} position={[x, 1.48, 1.1]} radius={0.13} scale={[1, 1, 0.5]} color="#FFF7D0" />)}
    <Box size={[0.9, 0.14, 0.06]} position={[0, 1.25, 1.12]} color="#FFFFFF" />
    {[-0.2, 0, 0.2].map((x) => <mesh key={x} position={[x, 1.16, 1.14]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.06, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>)}
    {driver ? <group position={[0, 1.55, -0.2]} scale={0.75}><Person mood="stolz" legs={false} {...driver} /></group> : null}
  </group>
);

/** Walze rollt nach +z. */
export const SteamRoller = ({position, time, driver}: {position: Vec3; time: number; driver?: Driver}) => (
  <group position={position}>
    <group position={[0, 0.55, 0.9]} rotation={[time * 4, 0, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.55, 0.55, 1.5, 32]} /><meshStandardMaterial color="#8D959C" metalness={0.3} roughness={0.5} /></mesh>
      {[0, 1, 2, 3].map((i) => <Box key={i} size={[1.5, 0.05, 0.1]} position={[0, Math.cos(i * 1.57) * 0.545, Math.sin(i * 1.57) * 0.545]} rotation={[i * 1.57, 0, 0]} color="#6A7078" />)}
    </group>
    {[-0.82, 0.82].map((x) => <Limb key={x} from={[x, 0.55, 0.9]} to={[x, 0.9, -0.1]} radius={0.07} color="#E08A1E" />)}
    <Box size={[1.5, 0.6, 1.3]} position={[0, 0.9, -0.5]} color="#F2A81E" radius={0.1} />
    {[-0.7, 0.7].map((x) => <Wheel key={x} position={[x, 0.45, -0.8]} radius={0.45} spin={time * 4} />)}
    {driver ? <group position={[0, 0.72, -0.4]} scale={0.95}><Person mood="wut" legs={false} {...driver} /></group> : null}
  </group>
);

/** Zweidimensionale Figur, flattert im Wind. */
export const FlatPerson = ({position, time, ...person}: {position?: Vec3} & Driver) => (
  <group position={position} rotation={[0, Math.sin(time * 7) * 0.5, Math.sin(time * 9) * 0.12]} scale={[1.3, 1.08, 0.05]}>
    <Person mood="wut" time={time} {...person} />
  </group>
);

const Tri = ({points, color}: {points: [Vec3, Vec3, Vec3]; color: string}) => {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(points.flat(), 3));
    g.computeVertexNormals();
    return g;
    // Feste Form, einmaliges Erzeugen genügt.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <mesh geometry={geometry} castShadow><meshStandardMaterial color={color} side={2} roughness={0.9} /></mesh>;
};

/** Papierflieger, Spitze nach +z. */
export const PaperPlane = ({position, rotation = [0, 0, 0], size = 1, driver}: {position: Vec3; rotation?: Vec3; size?: number; driver: Driver}) => (
  <group position={position} rotation={rotation} scale={size}>
    {[-1, 1].map((s) => (
      <group key={s}>
        <Tri points={[[0, 0, 1.3], [s * 1.15, 0.22, -0.9], [s * 0.1, 0.1, -0.9]]} color={s > 0 ? "#A9DB9C" : "#8FCB82"} />
        <Tri points={[[0, 0, 1.3], [s * 0.1, 0.1, -0.9], [0, -0.4, -0.8]]} color="#6FA068" />
      </group>
    ))}
    <group position={[0, -0.62, -0.25]} scale={[0.85, 0.85, 0.3]}><Person mood="wut" legs={false} {...driver} /></group>
  </group>
);

/** Flugzeugträger, Bug nach +z, Deck auf 1,9. */
export const Carrier = ({position, rotation = 0, size = 1, time, children}: {position: Vec3; rotation?: number; size?: number; time: number; children?: ReactNode}) => {
  const [hull, deck, keel] = useMemo(() => {
    const shape = (w: number, nose: number) => new THREE.Shape([[-w, -5], [w, -5], [w, 1], [0, nose], [-w, 1]].map(([x, y]) => new THREE.Vector2(x, y)));
    return [new THREE.ExtrudeGeometry(shape(0.95, 2.6), {depth: 1.7, bevelEnabled: false}), new THREE.ExtrudeGeometry(shape(1.35, 3.1), {depth: 0.2, bevelEnabled: false}), new THREE.ExtrudeGeometry(shape(0.99, 2.66), {depth: 0.5, bevelEnabled: false})];
  }, []);
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={size}>
      {/* Die Grundform liegt in der xy-Ebene und wird auf den Boden gekippt. */}
      <mesh geometry={hull} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.7, 0]} castShadow><meshStandardMaterial color="#7F8B97" roughness={0.6} /></mesh>
      <mesh geometry={deck} rotation={[Math.PI / 2, 0, 0]} position={[0, 1.9, 0]} castShadow><meshStandardMaterial color="#4B535D" roughness={0.9} /></mesh>
      <mesh geometry={keel} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.5, 0]} castShadow><meshStandardMaterial color="#C4302B" roughness={0.6} /></mesh>
      <Label lines={["MS BOLEG"]} size={[2.3, 0.55]} position={[0.97, 1.12, -0.4]} rotation={[0, Math.PI / 2, 0]} paper="#7F8B97" ink="#FFFFFF" />
      {[1.2, 0.2, -0.8, -1.8].map((z) => <Box key={z} size={[0.1, 0.02, 0.6]} position={[0, 1.91, z]} color="#FFFFFF" />)}
      <Box size={[0.55, 1.3, 1.3]} position={[0.95, 2.5, -1.6]} color="#98A3AE" />
      <Box size={[0.6, 0.2, 1.35]} position={[0.95, 2.8, -1.6]} color="#1E3A5F" />
      <Limb from={[0.95, 3.1, -1.6]} to={[0.95, 4, -1.6]} radius={0.04} color="#C9CED4" />
      <Box size={[0.5, 0.06, 0.1]} position={[0.95, 3.7, -1.6]} rotation={[0, time * 6, 0]} color="#C9CED4" />
      {[-0.9, -2.2].map((z) => (
        <group key={z} position={[-0.75, 2.08, z]}>
          <Limb from={[0, 0, -0.35]} to={[0, 0, 0.35]} radius={0.1} color="#C9D2DA" />
          <Box size={[0.8, 0.04, 0.25]} position={[0, 0, -0.1]} color="#AEB8C2" />
          <Box size={[0.04, 0.25, 0.18]} position={[0, 0.14, -0.35]} color="#AEB8C2" />
        </group>
      ))}
      <Googly position={[0, 1.15, 2.12]} size={2} look={[0, -0.5]} />
      {children}
    </group>
  );
};

const Spire = ({x}: {x: number}) => (
  <group position={[x, 0, 0]}>
    <Box size={[0.62, 2.0, 0.62]} position={[0, 1.0, 0]} color="#77716B" />
    {[0.55, 1.2, 1.75].map((y) => <Box key={y} size={[0.68, 0.06, 0.68]} position={[0, y, 0]} color="#5D5853" />)}
    {[0.85, 1.48].map((y) => <Box key={y} size={[0.18, 0.4, 0.04]} position={[0, y, 0.32]} color="#2E2B2A" radius={0.08} />)}
    <mesh position={[0, 2.75, 0]} castShadow><coneGeometry args={[0.36, 1.6, 8]} /><meshStandardMaterial color="#6A645E" flatShading /></mesh>
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => <mesh key={`${a}${b}`} position={[a * 0.27, 2.2, b * 0.27]}><coneGeometry args={[0.07, 0.45, 6]} /><meshStandardMaterial color="#5D5853" /></mesh>)}
    <Limb from={[0, 3.5, 0]} to={[0, 3.7, 0]} radius={0.03} color="#C9A24A" />
  </group>
);

/** Dom auf Rädern, Türme vorn bei +z. */
export const Cathedral = ({position, rotation = 0, size = 1, time, reverse = false, children}: {position: Vec3; rotation?: number; size?: number; time: number; reverse?: boolean; children?: ReactNode}) => (
  <group position={position} rotation={[0, rotation, 0]} scale={size}>
    <group position={[0, 0.3, 0]}>
      {[-0.42, 0.42].map((x) => <Spire key={x} x={x} />)}
      <Box size={[0.9, 1.3, 2.2]} position={[0, 0.65, -1.3]} color="#857F78" />
      <mesh position={[0, 1.55, -1.3]} rotation={[0, 0, Math.PI / 4]} castShadow><boxGeometry args={[0.66, 0.66, 2.2]} /><meshStandardMaterial color="#56707A" /></mesh>
      <Box size={[0.36, 0.7, 0.06]} position={[0, 0.35, 0.3]} color="#3A2A22" radius={0.1} />
      <mesh position={[0, 1.05, 0.3]}><torusGeometry args={[0.14, 0.03, 10, 28]} /><meshStandardMaterial color="#D9A441" /></mesh>
      {[-0.66, 0.66].map((x) => <Ball key={x} position={[x, 0.25, 0.3]} radius={0.1} color={reverse && Math.floor(time * 6) % 2 ? "#FFFFFF" : "#D1203A"} roughness={0.1} />)}
    </group>
    {[-0.7, 0.7].map((x) => [0.05, -1.1, -2.1].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.25, z]} radius={0.25} spin={time * 5} />))}
    {children}
  </group>
);

type Coast = [number, number][];
const MAINLAND: Coast = [[-9, 37], [-9, 43], [-2, 43.5], [-1, 46], [-4.5, 48.5], [0, 49.5], [4, 52], [8, 54], [8, 57], [10.5, 57.5], [11, 54], [14, 54], [19, 54.5], [24, 57], [28, 59.5], [40, 60], [40, 47], [34, 46], [29, 45], [28, 41], [23, 40], [24, 38], [21.5, 37], [19.5, 41], [14, 45.5], [8.5, 44.3], [4, 43.4], [3, 42], [0, 39.5], [-2, 36.8], [-5.5, 36]];
const SCANDINAVIA: Coast = [[5, 59], [5, 62], [12, 66], [18, 70], [28, 71], [29, 63], [23, 60.5], [22, 64], [17.5, 61], [18, 59], [14, 55.5], [11, 59], [8, 58]];
const BRITAIN: Coast = [[-5, 50], [-3, 53], [-5, 56], [-5, 58.5], [-2, 57.5], [0, 53], [1.5, 52], [1, 51]];
const BOOT: Coast = [[7.5, 44.2], [8, 46], [13.5, 46], [12.5, 44.3], [14, 42.3], [16, 41.8], [18.4, 40], [16.8, 40.4], [16.9, 39.2], [15.7, 38], [15.9, 40], [13, 41.2], [10.5, 43]];

const Land = ({coast, color, depth = 0.25}: {coast: Coast; color: string; depth?: number}) => {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape(coast.map(([lon, lat]) => new THREE.Vector2((lon - 13) * 0.065, (lat - 48) * 0.1)));
    return new THREE.ExtrudeGeometry(shape, {depth, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2});
  }, [coast, depth]);
  return <mesh geometry={geometry} castShadow receiveShadow><meshStandardMaterial color={color} roughness={0.85} /></mesh>;
};

/** Europa als Relief, Norden nach +y, Dicke nach +z. */
export const Europe = ({position = [0, 0, 0], rotation = [0, 0, 0], size = 1, boot = true}: {position?: Vec3; rotation?: Vec3; size?: number; boot?: boolean}) => (
  <group position={position} rotation={rotation} scale={size}>
    <Land coast={MAINLAND} color="#6DB35E" />
    <Land coast={SCANDINAVIA} color="#8CC47A" />
    <Land coast={BRITAIN} color="#8CC47A" />
    {boot ? <Land coast={BOOT} color="#F2C230" depth={0.28} /> : null}
  </group>
);

/** Italien als Fußballer, dreht um die Alpen. */
export const ItalyBoot = ({position, swing, time, size = 1, happy = false}: {position: Vec3; swing: number; time: number; size?: number; happy?: boolean}) => (
  <group position={position} rotation={[0, 0, swing]} scale={size}>
    <group scale={3.4} position={[0.35, 0.55, 0]}><Land coast={BOOT} color="#F2C230" depth={0.1} /></group>
    <Googly position={[-0.3, -0.45, 0.5]} size={1.3} look={[0.8, -0.6]} />
    <Ball position={[0.02, -0.86, 0.5]} radius={0.1} scale={[1.3, happy ? 1.1 : 0.4, 0.4]} color="#5A1414" />
    {[-1, 1].map((s) => <Limb key={s} from={[-0.3 + s * 0.42, -0.35, 0.2]} to={[-0.3 + s * 0.85, (happy ? 0.35 : -0.6) + Math.sin(time * 16) * 0.12, 0.3]} radius={0.07} color="#F0B48C" />)}
  </group>
);

export const Sicily = ({position, spin, size = 1}: {position: Vec3; spin: number; size?: number}) => (
  <group position={position} rotation={[0, 0, spin]} scale={size}>
    <mesh rotation={[Math.PI / 2, Math.PI / 6, 0]} castShadow><cylinderGeometry args={[0.36, 0.36, 0.3, 3]} /><meshStandardMaterial color="#F08A24" /></mesh>
    <Googly position={[0, 0, 0.2]} size={0.75} />
  </group>
);

export const Goal = ({position, rotation = 0, bulge = 0}: {position: Vec3; rotation?: number; bulge?: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    {[-1, 1].map((x) => <Limb key={x} from={[x, 0, 0]} to={[x, 1.5, 0]} radius={0.05} color="#FFFFFF" />)}
    <Limb from={[-1, 1.5, 0]} to={[1, 1.5, 0]} radius={0.05} color="#FFFFFF" />
    {Array.from({length: 9}, (_, i) => <Limb key={`v${i}`} from={[-1 + i * 0.25, 1.5, 0]} to={[-1 + i * 0.25, 0, -0.7 - bulge * (1 - Math.abs(i - 4) / 4)]} radius={0.01} color="#E8EDF2" />)}
    {Array.from({length: 6}, (_, i) => <Limb key={`h${i}`} from={[-1, 1.5 - i * 0.28, -i * 0.13]} to={[1, 1.5 - i * 0.28, -i * 0.13]} radius={0.01} color="#E8EDF2" />)}
  </group>
);

/** Oma mit Rollator, Blick nach +z. Der Finger ist verpixelt. */
export const Granny = ({position, rotation = 0, time, rude = false, milk = false}: {position: Vec3; rotation?: number; rude?: boolean; milk?: boolean; time: number}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Person mood="trocken" shirt="#A06CC0" pants="#7A4E96" hair="#E4E2DE" glasses leftHand={[-0.24, 0.9, 0.5]} rightHand={rude ? [0.42, 1.25, 0.4] : milk ? [0.14, 1.12, 0.46] : [0.24, 0.9, 0.5]} time={time} />
    <Ball position={[0, 1.78, -0.05]} radius={0.15} color="#E4E2DE" />
    <Ball position={[0, 1.66, -0.08]} radius={0.27} scale={[1.05, 0.6, 0.95]} color="#E4E2DE" />
    <group position={[0, 0, 0.55]}>
      {[-0.28, 0.28].map((x) => (
        <group key={x}>
          <Limb from={[x, 0.9, -0.08]} to={[x, 0.15, 0.2]} radius={0.025} color="#C9CED4" />
          <Limb from={[x, 0.7, 0]} to={[x, 0.15, -0.25]} radius={0.025} color="#C9CED4" />
          {[0.2, -0.25].map((z) => <Wheel key={z} position={[x, 0.1, z]} radius={0.1} spin={time * 6} />)}
        </group>
      ))}
      <Box size={[0.5, 0.25, 0.3]} position={[0, 0.5, 0.08]} color="#D1203A" />
      {[-0.18, 0.18].map((x) => <Ball key={x} position={[x, 0.5, 0.24]} radius={0.05} color={Math.floor(time * 6) % 2 ? "#FFFFFF" : "#FF8A00"} roughness={0.1} />)}
    </group>
    {rude ? (
      <group position={[0.42, 1.42, 0.45]}>
        {Array.from({length: 20}, (_, i) => <Box key={i} size={[0.07, 0.07, 0.07]} position={[((i % 4) - 1.5) * 0.07, (Math.floor(i / 4) - 2) * 0.07, 0]} color={["#F0B48C", "#DFA079", "#F7C6A3", "#CF8F68"][(i * 7 + Math.floor(time * 10)) % 4]} radius={0.002} />)}
      </group>
    ) : null}
    {milk ? <group position={[0.06, 1.24, 0.52]} rotation={[-0.5, 0, 0]}><Milk /></group> : null}
  </group>
);

export const Milk = ({size = 1}: {size?: number}) => (
  <group scale={size}>
    <Box size={[0.2, 0.3, 0.2]} color="#FFFFFF" radius={0.01} />
    <Box size={[0.21, 0.09, 0.21]} position={[0, -0.07, 0]} color="#2A7FC1" radius={0.01} />
    <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.14, 0.12, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
    <Label lines={["MILCH"]} size={[0.18, 0.08]} position={[0, 0.06, 0.105]} ink="#2A7FC1" />
  </group>
);

/** Häuserzeile, die ab `hit` Sekunden zur Seite kippt. */
export const FallingCity = ({t}: {t: number}) => (
  <>
    {[-1, 1].map((side) => [0, 1, 2].map((i) => {
      const fall = Math.min(1, Math.max(0, t * 1.1 - 0.1 - (2 - i) * 0.28));
      return (
        <group key={`${side}${i}`} position={[side * (1.35 + i * 0.35), 0, 0.4 - i * 2]} rotation={[0, 0, -side * fall * fall * 1.1]}>
          <Building position={[side * 0.3, 0, 0]} size={[1.1, 2.8 + i * 0.7, 1]} tone={i + (side > 0 ? 2 : 0)} />
        </group>
      );
    }))}
    <TvTower position={[-3, 0, -9]} size={2} />
  </>
);

export const ClosedShop = ({position}: {position?: Vec3}) => (
  <group position={position}>
    <Box size={[7, 5, 0.3]} position={[0, 2.5, -0.2]} color="#F1DFC5" />
    <Label lines={["SUPERMARKT"]} size={[2.2, 0.4]} position={[0, 3.0, 0]} paper="#B3261E" ink="#FFFFFF" />
    <Box size={[2.3, 2.3, 0.1]} position={[0, 1.15, 0]} color="#8D959C" />
    {Array.from({length: 11}, (_, i) => <Box key={i} size={[2.2, 0.05, 0.05]} position={[0, 0.1 + i * 0.21, 0.07]} color="#6A7078" />)}
    <group position={[0, 2.05, 0.14]} rotation={[0, 0, -0.06]}><Label lines={["SONNTAG", "GESCHLOSSEN"]} size={[1.3, 0.56]} ink="#D1203A" /></group>
  </group>
);

export const hop = (t: number) => bounce(t) * 0.06;
