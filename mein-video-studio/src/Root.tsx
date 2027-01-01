import {Composition} from "remotion";
import {Film, type FilmProps} from "./Film";
import {FPS} from "./theme";
import {loadScenes, TOTAL_SECONDS} from "./timeline";

const defaultProps: FilmProps = {scenes: []};

export const Root = () => (
  <Composition
    id="Film"
    component={Film}
    defaultProps={defaultProps}
    calculateMetadata={async () => ({props: {scenes: await loadScenes()}})}
    durationInFrames={TOTAL_SECONDS * FPS}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
