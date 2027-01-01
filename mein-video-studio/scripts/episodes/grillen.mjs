export default ({at, plink, drill, water, squish, step, squeak, whoosh, smash, cricket, coin, boom, fire, helicopter}) => {
  coin(at("wurst", "fertig"));
  boom(at("wurst", "Denkst"));
  for (const t of [0, 0.35]) whoosh(at("kohle", "pustest", t));
  for (const t of [0, 0.25, 0.5]) whoosh(at("kohle", "wedelst", t));
  plink(at("kohle", "Nichts", 0.35));
  drill(at("foehn", "den"), at("foehn", "Und", 0, 2) - at("foehn", "den"));
  whoosh(at("foehn", "Kohle", -0.1));
  boom(at("foehn", "Föhn", 0, 2));
  smash(at("foehn", "verdammte"));
  fire(at("foehn", "Kohle"), at("aus", "aus") - at("foehn", "Kohle"));
  squeak(at("schlauch", "Ente"));
  plink(at("schlauch", "nichts", 0.4));
  boom(at("vieh", "Geh"));
  boom(at("vieh", "Drecksvieh"));
  cricket(at("vieh", "Die"), at("eimer", "Jetzt") - at("vieh", "Die"));
  squeak(at("vieh", "stehen", 0.1));
  for (let t = 0; t < 1.3; t += 0.16) step(at("eimer", "Jetzt", t));
  coin(at("eimer", "Endlich"));
  squish(at("eimer", "Kartoffelsalat"));
  boom(at("salat", "Was"));
  boom(at("salat", "Vollidiot"));
  plink(at("salat", "Salz", 0.3));
  boom(at("zaun", "verfickte"));
  helicopter(at("zaun", "und"), at("wasser", "Das") - at("zaun", "und"));
  water(at("wasser", "Wasser"), at("wasser", "Das", -0.3) - at("wasser", "Wasser"), 0.6);
  smash(at("wasser", "Genau"));
  boom(at("wasser", "weiter"));
  for (const t of [0, 0.2, 0.4]) step(at("aus", "geht", t));
  squeak(at("aus", "so"));
  water(at("aus", "Feuer"), 0.9, 0.5);
  boom(at("weg", "weg"));
  boom(at("weg", "weg", 0, 2));
  plink(at("weg", "Augenbrauen", 0.2));
  boom(at("roh", "Die"));
  squish(at("roh", "innen"));
  boom(at("roh", "roh"));
  boom(at("gas", "Gas"));
  squeak(at("ende", "Ente"));
  whoosh(at("ende", "schickt"));
  coin(at("ende", "Rechnung"));
  squeak(at("ende", "Einsatz", 0.6));

  return [
    [at("kohle", "Nichts"), at("foehn", "Also")],
    [at("vieh", "Die"), at("eimer", "Jetzt")],
    [at("eimer", "Da"), at("salat", "Was")],
    [at("salat", "Er"), at("zaun", "Inzwischen")],
    [at("aus", "Dann"), at("roh", "Aber")],
    [at("gas", "Und"), at("ende", "Und")],
  ];
};
