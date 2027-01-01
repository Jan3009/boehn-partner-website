import {loadFont} from "./load-font";

export const FPS = 30;

// Farben aus PROJEKT-KONTEXT.md (Orange-Ton für dunklen Hintergrund)
export const colors = {
  navy: "#163A5C",
  navyDark: "#0F2740",
  orange: "#F4A65C",
  white: "#FFFFFF",
  text: "#14202E",
  muted: "#57647A",
  softOnDark: "#D5DFEA",
};

export const fonts = {
  head: loadFont("Fraunces", "fonts/fraunces-normal.woff2"),
  body: loadFont("Work Sans", "fonts/worksans.woff2"),
};
