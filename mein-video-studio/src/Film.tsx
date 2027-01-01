import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import type {PerspectiveCamera} from "three";
import {Captions} from "./Captions";
import {SCENES, type Shot} from "./scenes";
import {colors, fonts} from "./theme";
import type {TimedScene} from "./timeline";

export type FilmProps = {scenes: TimedScene[]};

/** Der Schnitt liegt kurz vor dem ersten Wort der neuen Szene. */
const CUT_LEAD = 0.15;

const Camera = ({shot, time}: {shot: Shot; time: number}) => {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const shake = shot.shake ?? 0;
  const [x, y, z] = shot.camera;
  camera.fov = shot.fov ?? 42;
  camera.position.set(x + Math.sin(time * 71) * shake, y + Math.sin(time * 97) * shake, z);
  camera.lookAt(...shot.target);
  camera.updateProjectionMatrix();
  return null;
};

const Sign = ({text}: {text: string}) => (
  <div
    style={{
      position: "absolute",
      top: 330,
      width: "100%",
      textAlign: "center",
      fontFamily: fonts.caption,
      fontSize: 128,
      color: "#FF5A3C",
      WebkitTextStroke: `24px ${colors.outline}`,
      paintOrder: "stroke fill",
      transform: "rotate(-5deg)",
    }}
  >
    {text}
  </div>
);

export const Film = ({scenes}: FilmProps) => {
  const {width, height, fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const scene = scenes.filter((s, i) => i === 0 || s.voiceStart - CUT_LEAD <= time).pop();
  if (!scene) return null;
  const shot = SCENES[scene.id](time - scene.voiceStart);
  return (
    <AbsoluteFill style={{background: "linear-gradient(#5DB7EA, #CDEBFA)"}}>
      <ThreeCanvas width={width} height={height} shadows camera={{near: 0.1, far: 60}}>
        <Camera shot={shot} time={time} />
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
        <group key={scene.id}>{shot.view}</group>
      </ThreeCanvas>
      <AbsoluteFill style={{background: "#FFFFFF", opacity: shot.flash ?? 0}} />
      {shot.sign ? <Sign text={shot.sign} /> : null}
      <Captions words={scene.words} />
      <Audio src={staticFile("voice/voice.mp3")} />
      <Audio src={staticFile("voice/sounds.wav")} />
    </AbsoluteFill>
  );
};
