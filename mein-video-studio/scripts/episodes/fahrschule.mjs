export default ({at, tap, plink, squeak, whoosh, smash, clink, cricket, coin, boom, rocket, drop, quack, tuba, trumpet, burp, fizz, bell, step}) => {
  trumpet(0, 0.3, 0.35);
  fizz(at("hook", "links", 0.6), 0.3);
  tap(at("lehrer", "Eine", -0.1));
  clink(at("lehrer", "gestern", 0.6));
  squeak(at("bremse", "Wo", -0.3));
  coin(at("bremse", "verkauft", 0.65));
  const sign = at("schild", "Vorschlag", 0.65);
  smash(sign); boom(sign); bell(sign + 0.05);
  trumpet(at("rot", "Dunkelgrün", -0.45), 0.25, 0.3);
  squeak(at("rot", "Paragrafenfurz", 1.0));
  burp(at("kalle", "Mahlzeit", 0.95), 0.6);
  bell(at("navi", "Bitte", -0.25));
  const jump = at("navi", "Abkürzung", 0.7);
  rocket(jump, 1.4, 0.3);
  tuba(jump + 0.6, 0.6, 0.4);
  for (const t of [1.55, 1.65]) { boom(jump + t); smash(jump + t); }
  trumpet(at("polizei", "Polizei", -0.45), 0.35, 0.35);
  const wide = at("tunnel", "Tunnel", 0.65);
  rocket(wide, 0.5, 0.35);
  for (const t of [0.5, 0.6, 0.8]) smash(wide + t);
  boom(wide + 0.5);
  coin(at("tunnel", "extra", 0.65));
  const land = at("parken", "Blyat", 0.7);
  whoosh(land);
  for (const t of [0.39, 0.5]) { boom(land + t); smash(land + t); }
  trumpet(land + 0.6, 0.35, 0.3);
  whoosh(land + 1.05);
  whoosh(land + 1.4);
  boom(land + 1.9); smash(land + 1.9); squeak(land + 2.05);
  plink(at("ende", "Bestanden", 0.9));
  cricket(at("ende", "Fahrlehrer", 0.75), 0.3);
  const last = at("ende", "keinen", 0.75);
  for (const t of [0.5, 0.8, 1.1, 1.4]) step(last + t);
  quack(last + 1.5);
  const belch = last + 1.9;
  burp(belch, 0.45);
  for (const t of [0.55, 0.68, 0.85]) { smash(belch + t); boom(belch + t); }
  quack(belch + 1.6);

  drop(at("navi", "Abkürzung"), at("polizei", "Polizei", -0.45));
  drop(at("tunnel", "Tunnel"), at("tunnel", "Jetzt", -0.2));
  drop(at("parken", "Blyat"), at("ende", "Bestanden", -0.6));
  return [
    [at("hook", "Oh", -0.3), at("lehrer", "Eine")],
    [at("bremse", "Bremse", -0.1, 2), at("schild", "Was")],
    [at("schild", "Falsch", -0.1), sign],
    [at("kalle", "Mahlzeit", -0.2), at("navi", "Abkürzung")],
    [at("tunnel", "Jetzt", -0.2), at("parken", "Blyat")],
    [at("ende", "Bestanden", -0.5), last],
    [belch - 0.1, belch + 0.55],
    [60.2, 61],
  ];
};
