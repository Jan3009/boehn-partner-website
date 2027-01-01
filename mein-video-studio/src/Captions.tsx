import {useCurrentFrame, useVideoConfig} from "remotion";
import {colors} from "./theme";
import type {Word} from "./timeline";

const MAX_CHARS = 24;

/** Gruppiert Wörter zu kurzen Zeilen; Satzzeichen beenden eine Zeile. */
const toLines = (words: Word[]): Word[][] => {
  const lines: Word[][] = [];
  for (const word of words) {
    const line = lines[lines.length - 1];
    const length = line?.map((w) => w.text).join(" ").length ?? 0;
    const full = length + 1 + word.text.length > MAX_CHARS;
    if (!line || full || /[.,!?]$/.test(line[line.length - 1].text)) {
      lines.push([word]);
    } else {
      line.push(word);
    }
  }
  return lines;
};

export const Captions = ({words}: {words: Word[]}) => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  const line = toLines(words)
    .filter(([first]) => first.start <= seconds)
    .pop();
  if (!line || seconds > line[line.length - 1].end + 0.4) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 1330,
        left: 80,
        right: 150,
        display: "flex",
        justifyContent: "center",
        gap: 16,
        fontSize: 58,
        fontWeight: 700,
        whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0, 0, 0, 0.6)",
      }}
    >
      {line.map((word) => (
        <span
          key={word.start}
          style={{
            color:
              seconds >= word.start && seconds <= word.end + 0.08
                ? colors.orange
                : colors.white,
          }}
        >
          {word.text}
        </span>
      ))}
    </div>
  );
};
