import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import type {PerspectiveCamera} from "three";
import {Captions, NameTag} from "./Captions";
import {type EpisodeName, getEpisode} from "./episodes";
import type {Shot} from "./scene-tools";
import {colors, fonts} from "./theme";
import {Daylight} from "./three/Land";
import {plain, type TimedScene, wordTime} from "./timeline";

export type FilmProps = {episode: EpisodeName; scenes: TimedScene[]};

/** Der Schnitt liegt kurz vor dem ersten Wort der neuen Szene. */
const CUT_LEAD = 0.05;

/** Schlag auf betonte Wörter: 1 beim Wortbeginn, klingt schnell ab. */
const punchAt = (scene: TimedScene, time: number, highlights: string[]) => {
  const word = scene.words.filter((w) => w.start <= time && highlights.includes(plain(w.text))).pop();
  return word ? Math.exp(-(time - word.start) * 9) : 0;
};

const Camera = ({shot, time, punch}: {shot: Shot; time: number; punch: number}) => {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const shake = (shot.shake ?? 0) + punch * 0.022;
  const [x, y, z] = shot.camera;
  camera.fov = (shot.fov ?? 42) - punch * 6;
  // Leichtes Schwanken wie aus der Hand gefilmt, dazu harte Stöße.
  camera.position.set(
    x + Math.sin(time * 2.3) * 0.025 + Math.sin(time * 71) * shake,
    y + Math.sin(time * 3.1) * 0.018 + Math.sin(time * 97) * shake,
    z,
  );
  camera.lookAt(...shot.target);
  camera.rotateZ(Math.sin(time * 1.9) * 0.012 + Math.sin(time * 60) * shake * 0.35);
  camera.updateProjectionMatrix();
  return null;
};

const ClassicLight = () => (
  <>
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
  </>
);

const SpeedLines = ({time}: {time: number}) => {
  // Alle drei Bilder neu gewürfelt, wie im Comic.
  const seed = Math.floor(time * 10);
  const lines = Array.from({length: 46}, (_, i) => {
    const random = (n: number) => Math.abs(Math.sin((i + 1) * n + seed * 3.7) * 43758.5453) % 1;
    const angle = ((i + random(12.9)) / 46) * Math.PI * 2;
    const inner = 760 + random(78.2) * 260;
    const width = 0.006 + random(37.7) * 0.014;
    const point = (radius: number, a: number) =>
      `${540 + Math.cos(a) * radius * 0.72},${900 + Math.sin(a) * radius}`;
    return `${point(inner, angle)} ${point(1800, angle - width)} ${point(1800, angle + width)}`;
  });
  return (
    <svg width="1080" height="1920" style={{position: "absolute"}}>
      {lines.map((points) => (
        <polygon key={points} points={points} fill="#FFFFFF" opacity={0.8} />
      ))}
    </svg>
  );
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

export const Film = ({episode, scenes}: FilmProps) => {
  const {script, scenes: shots} = getEpisode(episode);
  const {width, height, fps} = useVideoConfig();
  const time = useCurrentFrame() / fps;
  const scene = scenes.filter((s, i) => i === 0 || s.voiceStart - CUT_LEAD <= time).pop();
  if (!scene) return null;
  const shot = shots[scene.id](time - scene.voiceStart, (word, n) => wordTime(scene, word, n));
  const punch = punchAt(scene, time, script.highlights);
  return (
    <AbsoluteFill style={{background: shot.sky ?? (script.look === "neu" ? "linear-gradient(#4F9FD8, #A9D3EC 55%, #E6F2F5)" : "linear-gradient(#5DB7EA, #CDEBFA)")}}>
      <ThreeCanvas width={width} height={height} shadows camera={{near: 0.1, far: 80}}>
        <Camera shot={shot} time={time} punch={punch} />
        {script.look === "neu" ? <Daylight /> : <ClassicLight />}
        <group key={scene.id}>{shot.view}</group>
      </ThreeCanvas>
      {shot.lines ? <SpeedLines time={time} /> : null}
      <AbsoluteFill style={{background: "#FFFFFF", opacity: shot.flash ?? 0}} />
      {shot.sign ? <Sign text={shot.sign} /> : null}
      <Captions words={scene.words} highlights={script.highlights} spelling={script.captions} speakers={script.speakers} />
      <NameTag scenes={scenes} time={time} speakers={script.speakers} />
      <Audio src={staticFile(`voice/${episode}/voice.mp3`)} />
      <Audio src={staticFile(`voice/${episode}/sounds.wav`)} />
    </AbsoluteFill>
  );
};
