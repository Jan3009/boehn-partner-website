import type {ComponentType} from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {Captions} from "./Captions";
import {Accent, FadeUp, Headline, Scene, useProgress} from "./components";
import {colors, fonts} from "./theme";
import type {TimedScene} from "./timeline";

export type ReelProps = {scenes: TimedScene[]};

const SEARCH_TEXT = "Malerbetrieb in meiner Nähe";
const SERVICES = [
  "Website",
  "Google & Social Ads",
  "Laufende Betreuung",
  "Branding",
];

const SearchBar = () => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  const typed = Math.min(1, Math.max(0, (seconds - 1) / 1.8));
  const cursor = seconds % 1 < 0.5 ? "|" : " ";
  return (
    <div
      style={{
        marginTop: 70,
        height: 120,
        padding: "0 48px",
        display: "flex",
        alignItems: "center",
        gap: 26,
        borderRadius: 60,
        background: colors.white,
        color: colors.text,
        fontSize: 44,
        whiteSpace: "pre",
      }}
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke={colors.muted}
        strokeWidth="2.5"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="M15.5 15.5 22 22" />
      </svg>
      {SEARCH_TEXT.slice(0, Math.floor(typed * SEARCH_TEXT.length)) + cursor}
    </div>
  );
};

const Hook = () => (
  <Scene>
    {/* Steht ab dem ersten Bild, damit auch das Vorschaubild Text zeigt. */}
    <Headline>
      Bevor jemand bei dir anruft, hat er dich <Accent>längst gegoogelt.</Accent>
    </Headline>
    <FadeUp>
      <SearchBar />
    </FadeUp>
  </Scene>
);

const Problem = () => (
  <Scene>
    <FadeUp>
      <Headline>
        Was er dort findet, <Accent>entscheidet.</Accent>
      </Headline>
    </FadeUp>
    <FadeUp
      delay={0.3}
      style={{
        marginTop: 44,
        fontSize: 46,
        lineHeight: 1.4,
        color: colors.softOnDark,
      }}
    >
      Ob er bei dir anruft. Oder bei der Konkurrenz.
    </FadeUp>
  </Scene>
);

const Services = () => (
  <Scene>
    <FadeUp style={{marginBottom: 36}}>
      <Headline>
        Du machst dein Handwerk. <Accent>Wir den Rest.</Accent>
      </Headline>
    </FadeUp>
    {SERVICES.map((service, index) => (
      <FadeUp
        key={service}
        delay={0.3 * (index + 1)}
        style={{
          marginTop: 28,
          padding: "38px 44px",
          borderRadius: 28,
          borderLeft: `14px solid ${colors.orange}`,
          background: colors.white,
          color: colors.text,
          fontSize: 46,
          fontWeight: 600,
        }}
      >
        {service}
      </FadeUp>
    ))}
  </Scene>
);

const CallToAction = () => {
  const underline = useProgress(0.4, 0.8);
  return (
    <Scene fadeOut={false}>
      <FadeUp style={{alignSelf: "flex-start", marginBottom: 60}}>
        <div
          style={{
            fontFamily: fonts.head,
            fontWeight: 700,
            fontSize: 78,
            letterSpacing: 2,
            whiteSpace: "nowrap",
          }}
        >
          BÖHN & PARTNER
        </div>
        <div
          style={{
            height: 10,
            marginTop: 20,
            background: colors.orange,
            transform: `scaleX(${underline})`,
            transformOrigin: "left",
          }}
        />
      </FadeUp>
      <FadeUp delay={0.3}>
        <Headline size={78}>Websites, die Vertrauen schaffen.</Headline>
      </FadeUp>
      <FadeUp
        delay={0.6}
        style={{
          alignSelf: "flex-start",
          marginTop: 60,
          padding: "34px 52px",
          borderRadius: 20,
          background: colors.orange,
          color: colors.navyDark,
          fontSize: 46,
          fontWeight: 700,
        }}
      >
        Kostenloses Erstgespräch
      </FadeUp>
      <FadeUp delay={0.9} style={{marginTop: 44, fontSize: 46, fontWeight: 600}}>
        böhnpartner.de
      </FadeUp>
    </Scene>
  );
};

// Bild zu jeder Szenen-ID aus script.json
const VISUALS: Record<string, ComponentType> = {
  hook: Hook,
  problem: Problem,
  services: Services,
  cta: CallToAction,
};

const getVisual = (id: string) => {
  const Visual = VISUALS[id];
  if (!Visual) throw new Error(`Keine Szene für „${id}“ in Reel.tsx`);
  return Visual;
};

export const Reel = ({scenes}: ReelProps) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(165deg, ${colors.navy}, ${colors.navyDark} 70%)`,
      color: colors.white,
      fontFamily: fonts.body,
    }}
  >
    <Series>
      {scenes.map(({id, durationInFrames, words, audio}) => {
        const Visual = getVisual(id);
        return (
          <Series.Sequence key={id} durationInFrames={durationInFrames}>
            <Visual />
            <Captions words={words} />
            {audio ? (
              <Sequence from={audio.delay} layout="none">
                <Audio
                  src={staticFile("voice/voice.mp3")}
                  trimBefore={audio.from}
                  trimAfter={audio.to}
                />
              </Sequence>
            ) : null}
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
