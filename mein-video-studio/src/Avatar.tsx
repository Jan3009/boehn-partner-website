import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {AbsoluteFill} from "remotion";
import {oleg} from "./scene-tools";
import {Person} from "./three/Person";
import {Duck} from "./three/Room";

const Camera = () => {
  const camera = useThree((state) => state.camera);
  camera.position.set(0, 1.6, 2.3);
  camera.lookAt(0, 1.56, 0);
  return null;
};

/** Profilbild für TikTok und Instagram; beide schneiden es rund zu. */
export const Avatar = () => (
  <AbsoluteFill style={{background: "radial-gradient(circle, #5FD0F2 0%, #1E8FD0 72%)"}}>
    <ThreeCanvas width={1080} height={1080} camera={{fov: 36, near: 0.1, far: 20}} shadows>
      <Camera />
      <hemisphereLight args={["#DDF1FF", "#B98B5E", 1.5]} />
      <directionalLight position={[2.2, 4.6, 5]} intensity={2.6} color="#FFF1DC" castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.03} />
      <Person mood="wut" talk={0.7} steam={false} leftHand={[-0.34, 0.75, 0.15]} rightHand={[0.34, 0.75, 0.15]} {...oleg} />
      <group position={[0, 1.79, 0.02]} scale={1.15}>
        <Duck position={[0, 0, 0]} rotation={-Math.PI / 2 + 0.45} />
      </group>
    </ThreeCanvas>
  </AbsoluteFill>
);
