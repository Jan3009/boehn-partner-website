import {Composition, Still} from "remotion";
import {EPISODES, type EpisodeName} from "./episodes";
import {Film} from "./Film";
import {LookTest} from "./LookTest";
import {Avatar} from "./Avatar";
import {ProfileBackground} from "./ProfileBackground";
import {FPS} from "./theme";
import {loadScenes, TOTAL_SECONDS} from "./timeline";

export const Root = () => (
  <>
    {(Object.keys(EPISODES) as EpisodeName[]).map((episode) => (
      <Composition
        key={episode}
        id={episode}
        component={Film}
        defaultProps={{episode, scenes: []}}
        calculateMetadata={async () => ({props: {episode, scenes: await loadScenes(episode)}})}
        durationInFrames={TOTAL_SECONDS * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
    {[0, 1, 2].map((shot) => <Still key={shot} id={`look-${shot + 1}`} component={LookTest} defaultProps={{shot}} width={1080} height={1920} />)}
    <Still id="profilbild" component={Avatar} width={1080} height={1080} />
    <Still id="hintergrund-hoch" component={ProfileBackground} width={1080} height={1920} />
    <Still id="hintergrund-quer" component={ProfileBackground} width={1920} height={1080} />
  </>
);
