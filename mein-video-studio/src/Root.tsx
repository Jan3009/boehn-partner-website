import {Composition} from "remotion";
import {DURATION_IN_FRAMES, Reel} from "./Reel";
import {FPS} from "./theme";

export const Root = () => (
  <Composition
    id="Reel"
    component={Reel}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
