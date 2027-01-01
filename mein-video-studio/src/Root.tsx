import {Composition} from "remotion";
import {Reel, type ReelProps} from "./Reel";
import {FPS} from "./theme";
import {buildTimeline} from "./timeline";

const defaultProps: ReelProps = {scenes: []};

export const Root = () => (
  <Composition
    id="Reel"
    component={Reel}
    defaultProps={defaultProps}
    calculateMetadata={async () => {
      const scenes = await buildTimeline();
      return {
        props: {scenes},
        durationInFrames: scenes.reduce(
          (sum, scene) => sum + scene.durationInFrames,
          0,
        ),
      };
    }}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
