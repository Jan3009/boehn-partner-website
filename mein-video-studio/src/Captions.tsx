import {useCurrentFrame, useVideoConfig} from "remotion";
import script from "./script.json";
import {colors, fonts} from "./theme";
import {plain, type Word} from "./timeline";

const highlights = new Set(script.highlights);
/** Schreibweise im Untertitel, zum Beispiel mit Sternchen. */
const spelling: Record<string, string> = script.captions;

/** Ein Wort zur Zeit, groß und mit dunkler Kontur. */
export const Captions = ({words}: {words: Word[]}) => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  const index = words.filter((w) => w.start <= seconds).length - 1;
  const word = words[index];
  if (!word || seconds > word.end + 0.35) return null;
  const spoken = plain(word.text);
  const text = spelling[spoken] ?? spoken;
  const strong = highlights.has(spoken);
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
        fontSize: Math.min(strong ? 150 : 118, 1480 / text.length),
        textTransform: "uppercase",
        color: strong ? colors.yellow : colors.white,
        WebkitTextStroke: `22px ${colors.outline}`,
        paintOrder: "stroke fill",
        transform: `scale(${scale}) rotate(${tilt}deg)`,
      }}
    >
      {text}
    </div>
  );
};
