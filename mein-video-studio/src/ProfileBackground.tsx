import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {AbsoluteFill, useVideoConfig} from "remotion";
import type {PerspectiveCamera} from "three";
import {boleg, oleg} from "./scene-tools";
import {Bucket, Burning, DuckHelmet, Garden, Helicopter} from "./three/Garden";
import {Person} from "./three/Person";
import {Duck} from "./three/Room";

const Camera = ({portrait}: {portrait: boolean}) => {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  camera.fov = portrait ? 42 : 30;
  camera.position.set(0, 1.7, portrait ? 6.2 : 7.4);
  camera.lookAt(0, portrait ? 0.72 : 1.3, 0);
  camera.updateProjectionMatrix();
  return null;
};

/** Figuren oben, unten ruhige Fläche für Name und Profiltext. */
export const ProfileBackground = () => {
  const {width, height} = useVideoConfig();
  const portrait = height > width;
  return (
    <AbsoluteFill style={{background: "linear-gradient(#3FA3DF, #BFE6F8)"}}>
      <ThreeCanvas width={width} height={height} shadows camera={{near: 0.1, far: 60}}>
        <Camera portrait={portrait} />
        <hemisphereLight args={["#DDF1FF", "#B98B5E", 1.5]} />
        <directionalLight position={[2.2, 4.6, 5]} intensity={2.6} color="#FFF1DC" castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.03} />
        <Garden />
        <Burning time={1.3} hedge={1} fence={1} />
        <Helicopter position={[-0.45, portrait ? 3.05 : 2.95, -3.4]} rotation={0.35} time={0.42} />
        <Person position={[-0.68, 0, 0.3]} mood="wut" talk={0.8} steam={false} leftHand={[-0.4, 1.55, 0.15]} rightHand={[0.42, 1.5, 0.15]} {...oleg} />
        <Person position={[0.72, 0, 0.3]} mood="trocken" look={[-0.6, 0]} leftHand={[-0.2, 0.9, 0.4]} rightHand={[0.2, 0.9, 0.4]} {...boleg} />
        <Bucket position={[0.72, 0.88, 0.77]} />
        <group position={[0, 0.06, 1.5]} rotation={[0, -Math.PI / 2 + 0.2, 0]} scale={1.3}>
          <Duck position={[0, 0, 0]} />
          <DuckHelmet />
        </group>
      </ThreeCanvas>
      {portrait ? (
        <AbsoluteFill style={{background: "linear-gradient(transparent 68%, rgba(12, 40, 20, 0.75) 92%)"}} />
      ) : null}
    </AbsoluteFill>
  );
};
