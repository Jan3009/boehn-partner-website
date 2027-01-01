import {useCurrentFrame, useVideoConfig} from "remotion";
import script from "./script.json";
import {colors, fonts} from "./theme";
import type {Word} from "./timeline";

const highlights = new Set(script.highlights);
const plain = (text: string) => text.replace(/[.,!?:]/g, "");

/** Ein Wort zur Zeit, groß und mit dunkler Kontur. */
export const Captions = ({words}: {words: Word[]}) => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  const word = words.filter((w) => w.start <= seconds).pop();
  if (!word || seconds > word.end + 0.45) return null;
  const text = plain(word.text);
  const pop = Math.min(1, (seconds - word.start) / 0.1);
  return (
    <div
      style={{
        position: "absolute",
        top: 1290,
        width: "100%",
        textAlign: "center",
        fontFamily: fonts.caption,
        fontSize: Math.min(122, 1500 / text.length),
        textTransform: "uppercase",
        color: highlights.has(text) ? colors.yellow : colors.white,
        WebkitTextStroke: `22px ${colors.outline}`,
        paintOrder: "stroke fill",
        transform: `scale(${0.82 + 0.18 * pop})`,
      }}
    >
      {text}
    </div>
  );
};
