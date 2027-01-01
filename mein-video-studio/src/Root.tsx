import {Composition} from "remotion";
import {Entwurf, SHOTS} from "./Entwurf";
import {FPS} from "./theme";

export const Root = () => (
  <Composition id="Entwurf" component={Entwurf} durationInFrames={SHOTS.length} fps={FPS} width={1080} height={1920} />
);
