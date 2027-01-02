import {useCurrentFrame, useVideoConfig} from "remotion";
import {colors, fonts} from "./theme";
import {plain, type TimedScene, type Word} from "./timeline";

type Speakers = Record<string, {name?: string; color: string}>;

type CaptionsProps = {words: Word[]; highlights: string[]; spelling: Record<string, string>; speakers?: Speakers};

/** Ein Wort zur Zeit, groß und mit dunkler Kontur. */
export const Captions = ({words, highlights, spelling, speakers}: CaptionsProps) => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  const index = words.filter((w) => w.start <= seconds).length - 1;
  const word = words[index];
  if (!word || seconds > word.end + 0.35) return null;
  const spoken = plain(word.text);
  const text = spelling[spoken] ?? spoken;
  const strong = highlights.includes(spoken);
  const age = seconds - word.start;
  const scale = strong ? 1 + 0.35 * Math.exp(-age * 12) : 0.8 + 0.2 * Math.min(1, age / 0.07);
  const tilt = strong ? (index % 2 ? 4 : -4) : 0;
  return (
    <div
      style={{
        position: "absolute",
        top: 1290,
        width: "100%",
        textAlign: "center",
        fontFamily: fonts.caption,
        fontSize: Math.min(strong ? 150 : 118, 1380 / text.length),
        textTransform: "uppercase",
        color: (word.who && speakers?.[word.who]?.color) || (strong ? colors.yellow : colors.white),
        WebkitTextStroke: `22px ${colors.outline}`,
        paintOrder: "stroke fill",
        transform: `scale(${scale}) rotate(${tilt}deg)`,
      }}
    >
      {text}
    </div>
  );
};

/** Stellt jede Figur bei ihrem ersten Satz kurz mit Namen vor. */
export const NameTag = ({scenes, time, speakers}: {scenes: TimedScene[]; time: number; speakers?: Speakers}) => {
  if (!speakers) return null;
  const words = scenes.flatMap((scene) => scene.words);
  const current = words.filter((w) => w.start <= time).pop();
  const speaker = current?.who ? speakers[current.who] : undefined;
  const first = words.find((w) => w.who === current?.who);
  if (!speaker?.name || !first || time > first.start + 1.6) return null;
  const pop = Math.min(1, (time - first.start) / 0.12);
  return (
    <div style={{position: "absolute", top: 1450, width: "100%", textAlign: "center", transform: `scale(${pop})`}}>
      <span style={{background: speaker.color, border: `8px solid ${colors.outline}`, borderRadius: 24, padding: "4px 34px", fontFamily: fonts.caption, fontSize: 64, color: colors.outline, textTransform: "uppercase"}}>{speaker.name}</span>
    </div>
  );
};
