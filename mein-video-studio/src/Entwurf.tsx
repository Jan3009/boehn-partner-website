import {ThreeCanvas} from "@remotion/three";
import type {ReactNode} from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";
import {PerspectiveCamera} from "three";
import {colors, fonts} from "./theme";
import {BackWall, DinnerTable, Duck, Jet, NeighbourRoom, Picture, Shell, Water} from "./three/Room";
import {Ball, Limb, type Vec3} from "./three/parts";
import {Person} from "./three/Person";

const hero = {shirt: "#F7F4EC", pants: "#3D5A80", hair: "#5A3420", moustache: true} as const;
const neighbour = {shirt: "#4F7D4A", pants: "#57483E", hair: "#C9C7C2", glasses: true} as const;

const Hammer = ({position, rotation}: {position: Vec3; rotation: Vec3}) => (
  <group position={position} rotation={rotation}>
    <Limb from={[0, -0.05, 0]} to={[0, 0.3, 0]} radius={0.02} color="#B9793F" />
    <Limb from={[-0.07, 0.33, 0]} to={[0.07, 0.33, 0]} radius={0.042} color="#59616B" />
  </group>
);

const NailShot = () => (
  <>
    <Shell />
    <BackWall />
    <Picture position={[-0.62, 0.95, 0.7]} tilt={0.06} />
    <Person position={[0.1, 0, 0.55]} mood="stolz" look={[-0.3, 0.2]} leftHand={[-0.34, 0.8, 0.2]} rightHand={[0.5, 1.28, 0.16]} {...hero} />
    <Hammer position={[0.6, 1.28, 0.74]} rotation={[0, 0, -0.35]} />
    <Limb from={[-0.45, 1.95, -0.02]} to={[-0.45, 1.97, 0.14]} radius={0.016} color="#6B727C" />
    <Ball position={[-0.45, 1.972, 0.15]} radius={0.04} scale={[1, 1, 0.35]} color="#6B727C" />
  </>
);

const WaterShot = ({time}: {time: number}) => (
  <>
    <Shell />
    <BackWall />
    <Ball position={[-0.42, 1.55, 0]} radius={0.1} scale={[1, 1, 0.25]} color="#2B1A14" />
    <Jet from={[-0.42, 1.55, 0]} level={0.62} time={time} />
    <Picture position={[-0.72, 0.72, 1.35]} tilt={-0.3} />
    <Person position={[0.42, 0, 0.5]} rotation={-0.18} mood="panik" look={[-0.9, 0]} leftHand={[-0.55, 1.28, -0.25]} rightHand={[0.42, 1.68, 0.1]} {...hero} />
    <Duck position={[0.5, 0.62, 1.3]} rotation={-2.6} />
    <Water level={0.62} />
  </>
);

const NeighbourShot = () => (
  <>
    <Shell />
    <BackWall broken />
    <NeighbourRoom />
    <Person position={[0.1, 0.08, -1.45]} mood="trocken" sitting look={[-0.5, 0.1]} leftHand={[-0.25, 0.86, 0.42]} rightHand={[0.2, 1.06, 0.42]} {...neighbour} />
    <Limb from={[0.3, 1.1, -1.0]} to={[0.25, 1.32, -0.95]} radius={0.012} color="#AEB4BB" />
    <DinnerTable position={[0.1, 0, -0.85]} />
    <Person position={[-0.52, 0, 0.6]} rotation={0.3} mood="panik" look={[0.2, 0]} leftHand={[-0.34, 0.72, 0.22]} rightHand={[0.34, 0.78, 0.25]} {...hero} />
    <Hammer position={[-0.13, 0.78, 0.76]} rotation={[0, 0, -2.6]} />
  </>
);

type Shot = {word: string; highlight: boolean; camera: Vec3; target: Vec3; fov: number; view: (time: number) => ReactNode};

// Ein Bild pro Entwurf: --frame=0, 1 oder 2
export const SHOTS: Shot[] = [
  {word: "Nagel", highlight: true, camera: [0.35, 1.5, 4.6], target: [0, 1.18, 0.4], fov: 42, view: () => <NailShot />},
  {word: "Wasserleitung", highlight: true, camera: [-0.2, 1.6, 4.95], target: [0.05, 1.12, 0.4], fov: 42, view: (time) => <WaterShot time={time} />},
  {word: "Nachbar", highlight: true, camera: [0.45, 1.5, 4.5], target: [-0.05, 1.12, -0.3], fov: 42, view: () => <NeighbourShot />},
];

const Caption = ({word, highlight}: {word: string; highlight: boolean}) => (
  <div
    style={{
      position: "absolute",
      top: 1290,
      width: "100%",
      textAlign: "center",
      fontFamily: fonts.caption,
      fontSize: 122,
      textTransform: "uppercase",
      color: highlight ? colors.yellow : colors.white,
      WebkitTextStroke: `22px ${colors.outline}`,
      paintOrder: "stroke fill",
    }}
  >
    {word}
  </div>
);

export const Entwurf = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const shot = SHOTS[frame];
  const camera = new PerspectiveCamera(shot.fov, width / height, 0.1, 60);
  camera.position.set(...shot.camera);
  camera.lookAt(...shot.target);
  return (
    <AbsoluteFill style={{background: "linear-gradient(#5DB7EA, #CDEBFA)"}}>
      <ThreeCanvas key={frame} width={width} height={height} camera={camera} shadows>
        <hemisphereLight args={["#DDF1FF", "#B98B5E", 1.5]} />
        <directionalLight
          position={[2.2, 4.6, 5]}
          intensity={2.6}
          color="#FFF1DC"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={4}
          shadow-camera-bottom={-4}
          shadow-bias={-0.0005}
          shadow-normalBias={0.03}
        />
        {shot.view(0.4)}
      </ThreeCanvas>
      <Caption word={shot.word} highlight={shot.highlight} />
    </AbsoluteFill>
  );
};
