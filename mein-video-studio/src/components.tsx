import type {CSSProperties, ReactNode} from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {colors, fonts} from "./theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

/** Wert von 0 bis 1, startet nach `delay` Sekunden. */
export const useProgress = (delay: number, duration: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return interpolate(frame / fps, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
};

/** Blendet Inhalt von unten ein. */
export const FadeUp = ({
  delay = 0,
  style,
  children,
}: {
  delay?: number;
  style?: CSSProperties;
  children: ReactNode;
}) => {
  const progress = useProgress(delay, 0.6);
  return (
    <div
      style={{
        ...style,
        opacity: progress,
        transform: `translateY(${(1 - progress) * 60}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** Szene mit Rand für Untertitel und die Bedienelemente von TikTok und Instagram. */
export const Scene = ({
  fadeOut = true,
  children,
}: {
  fadeOut?: boolean;
  children: ReactNode;
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const opacity = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - 0.3 * fps, durationInFrames],
        [1, 0],
        clamp,
      )
    : 1;
  return (
    <AbsoluteFill
      style={{
        padding: "300px 150px 640px 80px",
        justifyContent: "center",
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Headline = ({
  size = 92,
  children,
}: {
  size?: number;
  children: ReactNode;
}) => (
  <div
    style={{
      fontFamily: fonts.head,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.14,
      color: colors.white,
    }}
  >
    {children}
  </div>
);

export const Accent = ({children}: {children: ReactNode}) => (
  <span style={{color: colors.orange}}>{children}</span>
);
