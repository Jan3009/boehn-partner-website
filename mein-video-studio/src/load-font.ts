import {cancelRender, continueRender, delayRender, staticFile} from "remotion";

/** Lädt eine variable Schrift aus public/ und hält das Rendern so lange an. */
export const loadFont = (family: string, file: string): string => {
  const handle = delayRender(`Schrift laden: ${family}`);
  new FontFace(family, `url(${staticFile(file)})`, {weight: "100 900"})
    .load()
    .then((font) => {
      document.fonts.add(font);
      continueRender(handle);
    })
    .catch((error) => cancelRender(error));
  return family;
};
