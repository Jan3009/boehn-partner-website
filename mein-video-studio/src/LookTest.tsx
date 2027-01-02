import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {AbsoluteFill} from "remotion";
import type {ReactNode} from "react";
import {colors, fonts} from "./theme";
import {Label} from "./three/Deposit";
import {cast, Folk} from "./three/Folk";
import {Cow, Daylight, Deck, Digger, Horizon, Limousine, Rock, Slab, Tree, Tufts} from "./three/Land";
import {Ball, Limb, type Vec3} from "./three/parts";

const Camera = ({position, target, fov = 38}: {position: Vec3; target: Vec3; fov?: number}) => {
  const camera = useThree((s) => s.camera) as import("three").PerspectiveCamera;
  camera.fov = fov;
  camera.position.set(...position);
  camera.lookAt(...target);
  camera.updateProjectionMatrix();
  return null;
};

const GAP = 0.75;

/** Schlucht mit der zu kurzen Brücke, Fahrbahn auf Höhe 0. */
const Gorge = ({children}: {children?: ReactNode}) => (
  <>
    <Horizon y={-1.2} />
    <Deck position={[-GAP - 3, 0, 0]} length={6} edge={1} />
    <Deck position={[GAP + 3, 0, 0]} length={6} edge={-1} />
    {[-1, 1].map((s) => (
      <group key={s}>
        <Slab kind="gras" size={[14, 0.4, 16]} position={[s * 10.6, -0.35, -7]} />
        {Array.from({length: 13}, (_, i) => <Rock key={i} seed={i + (s > 0 ? 20 : 0)} position={[s * (3.9 + (i % 3) * 0.5), -1.2 - (i % 4) * 1.35, 1.6 - i * 1.15]} size={[1.5, 1.35, 1.5]} color={["#96836E", "#84715E", "#A18D77"][i % 3]} />)}
        <Slab kind="beton" size={[0.7, 6, 1.7]} position={[s * 2.3, -3.5, 0]} />
      </group>
    ))}
    <mesh position={[0, -5.4, -6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12, 34]} /><meshStandardMaterial color="#3E93B8" roughness={0.15} /></mesh>
    {Array.from({length: 16}, (_, i) => <Ball key={i} position={[((i * 37) % 11) * 0.35 - 1.8, -5.38, 2 - i * 1.1]} radius={0.3} scale={[1.7, 0.06, 0.5]} color="#D8F0F7" />)}
    {[[-5.4, -4.5, 1.3], [-7.2, -7, 1.6], [5.6, -5.2, 1.4], [7.4, -8, 1.7], [-5, -10, 1.5], [5, -11, 1.6]].map(([x, z, s], i) => <Tree key={i} position={[x, -0.2, z]} size={s} seed={i} kind={i % 3 === 1 ? "tanne" : "laub"} />)}
    {children}
  </>
);

const SHOTS: {camera: Vec3; target: Vec3; fov?: number; word: string; strong?: boolean; view: ReactNode}[] = [
  {
    camera: [0.7, 2.5, 12.2], target: [0.25, 0.1, 0], word: "BRÜCKE", strong: true,
    view: (
      <Gorge>
        <Limousine position={[-0.75, 0.05, 0.1]} rotation={[0, 0, -0.27]} />
        <Folk look={cast.mayor} position={[-0.75, 0.62, 0.15]} face="panik" talk={0.9} left={[-0.42, 1.62, 0.1]} right={[0.42, 1.6, 0.1]} leftGrip="offen" rightGrip="offen" sitting lean={[0, 0.15]} />
        <Folk look={cast.chef} position={[1.25, 0, 0.75]} rotation={-0.45} face="wut" talk={1} left={[-0.5, 1.35, 0.25]} right={[0.42, 1.6, 0.15]} leftGrip="zeigen" eyes={[-0.6, 0]} lean={[0.1, 0.05]} time={0.4} />
        <Folk look={cast.oleg} position={[2.2, 0, 0.35]} rotation={-0.35} face="stolz" left={[-0.34, 0.82, 0.16]} right={[0.3, 1.25, 0.38]} rightGrip="daumen" time={0.4} />
        <Cow position={[-5.2, -0.13, -2.2]} rotation={-0.3} />
      </Gorge>
    ),
  },
  {
    camera: [0.05, 1.5, 4.35], target: [0, 1.22, 0], word: "AUGENMASS", strong: true,
    view: (
      <>
        <Horizon />
        <Slab kind="erde" size={[40, 0.3, 30]} position={[0, -0.15, -4]} />
        <Slab kind="gras" size={[40, 0.34, 18]} position={[0, -0.15, -14]} />
        <Digger position={[1.1, 0, -3.4]} rotation={-0.5} />
        <Tree position={[-2.3, 0, -5.6]} size={1.25} seed={2} /><Tree position={[-0.7, 0, -8]} size={1.3} seed={5} kind="tanne" /><Tree position={[3.2, 0, -7.2]} size={1.4} seed={8} />
        {Array.from({length: 11}, (_, i) => <group key={i}><Limb from={[-3.4 + i * 0.68, 0, -4.9]} to={[-3.4 + i * 0.68, 0.95, -4.9]} radius={0.05} color="#8A6238" /></group>)}
        {[0.4, 0.75].map((y) => <Limb key={y} from={[-3.6, y, -4.85]} to={[3.6, y, -4.85]} radius={0.04} color="#9C7145" />)}
        {Array.from({length: 9}, (_, i) => <Rock key={i} seed={i} position={[-1.9 + (i % 4) * 0.22, 0.1 + Math.floor(i / 4) * 0.16, -1.9 - (i % 3) * 0.25]} size={[0.2, 0.15, 0.18]} color={["#B5573B", "#A64C33", "#C9684A"][i % 3]} />)}
        <Folk look={cast.chef} position={[-0.43, 0, 0]} rotation={0.45} face="wut" talk={0.8} left={[-0.48, 1.38, 0.22]} right={[0.4, 1.02, 0.42]} rightGrip="offen" eyes={[0.7, 0.1]} lean={[0.08, -0.04]} time={0.6} />
        <Folk look={cast.oleg} position={[0.45, 0, 0.1]} rotation={-0.18} face="stolz" left={[-0.34, 0.8, 0.2]} right={[0.2, 1.42, 0.5]} rightGrip="daumen" wink={-1} eyes={[0.3, 0]} head={[0, 0, -0.14]} time={0.6} />
      </>
    ),
  },
  {
    camera: [0.05, 2.0, 7.2], target: [0.02, 1.0, 0], word: "AUSSICHT",
    view: (
      <>
        <Horizon />
        <Slab kind="platten" size={[40, 0.3, 12]} position={[0, -0.15, 4]} repeat={[22, 7]} />
        <Slab kind="gras" size={[40, 0.3, 20]} position={[0, -0.17, -12]} />
        <Tufts count={110} area={[11, 3.4]} center={[0, -0.02, -3.8]} />
        <Cow position={[1.45, 0, -4.2]} rotation={Math.PI - 0.5} />
        <Tree position={[-2.6, 0, -5]} size={1.35} seed={3} /><Tree position={[3.2, 0, -7.5]} size={1.5} seed={6} /><Tree position={[-0.5, 0, -9]} size={1.4} seed={9} kind="tanne" />
        <group position={[0.1, 0, -2.3]} rotation={[0, 0, 0]}><Limb from={[-0.4, 0, 0]} to={[-0.4, 2.75, 0]} radius={0.04} color="#8A6238" /><Limb from={[0.4, 0, 0]} to={[0.4, 2.75, 0]} radius={0.04} color="#8A6238" /><Label lines={["NEUE BRÜCKE", "Pfusch & Söhne", "Hält schon."]} size={[1.25, 0.8]} position={[0, 2.35, 0.06]} paper="#F2D9A0" ink="#7A1D12" /></group>
        <Folk look={cast.kalle} position={[1.12, 0, -0.55]} rotation={-0.3} face="genervt" left={[-0.14, 1.2, 0.38]} right={[0.34, 0.75, 0.2]} eyes={[-0.6, 0]} time={1}><Ball position={[-0.14, 1.32, 0.45]} radius={0.09} scale={[1.2, 0.7, 0.9]} color="#D99A4E" /></Folk>
        <Folk look={cast.justin} position={[-1.12, 0, -0.55]} rotation={0.25} face="ruhig" left={[-0.1, 1.05, 0.38]} right={[0.12, 1.05, 0.38]} eyes={[0.1, -0.9]} head={[0.25, 0, 0]} time={1} />
        <Folk look={cast.chef} position={[-0.4, 0, 0.35]} rotation={0.25} face="stolz" talk={0.7} left={[-0.5, 1.3, 0.25]} right={[0.36, 0.8, 0.3]} leftGrip="offen" eyes={[0.5, 0]} time={1} />
        <Folk look={cast.mayor} position={[0.5, 0, 0.3]} rotation={-0.25} face="ruhig" left={[-0.3, 0.75, 0.2]} right={[0.13, 1.25, 0.36]} eyes={[-0.6, 0.2]} head={[0, -0.1, 0.06]} time={1} />
      </>
    ),
  },
];

/** Testbilder für den neuen Look, ohne Stimme. */
export const LookTest = ({shot}: {shot: number}) => {
  const {camera, target, fov, word, strong, view} = SHOTS[shot];
  return (
    <AbsoluteFill style={{background: "linear-gradient(#4F9FD8, #A9D3EC 55%, #E6F2F5)"}}>
      <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{near: 0.1, far: 80}}>
        <Camera position={camera} target={target} fov={fov} />
        <Daylight>{view}</Daylight>
      </ThreeCanvas>
      <div style={{position: "absolute", top: 1330, width: "100%", textAlign: "center", fontFamily: fonts.caption, fontSize: 126, color: strong ? colors.yellow : colors.white, WebkitTextStroke: `20px ${colors.outline}`, paintOrder: "stroke fill"}}>{word}</div>
    </AbsoluteFill>
  );
};
