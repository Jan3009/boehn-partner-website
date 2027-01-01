export default ({at, tap, plink, drill, bell, squish, squeak, whoosh, smash, clink, coin, boom, fizz, gurgle, rocket, cricket}) => {
  fizz(at("topf", "Du"), 2);
  coin(at("topf", "fertig"));
  boom(at("topf", "Denkst"));
  for (const t of [0, 0.28, 0.56]) clink(at("loeffel", "haust", t));
  plink(at("loeffel", "Nichts", 0.2));
  boom(at("loeffel", "krumm"));
  for (const t of [0, 0.39]) tap(at("hammer", "nimmst", t));
  smash(at("hammer", "zerbricht"));
  drill(at("hammer", "Dann"), at("hammer", "Die") - at("hammer", "Dann"));
  squeak(at("hammer", "weint"));
  squeak(at("hammer", "weint", 0.3));
  boom(at("birne", "Jetzt"));
  whoosh(at("birne", "Abrissbirne", 0.2));
  smash(at("kratzer", "Das"));
  clink(at("kratzer", "nicht"));
  plink(at("boleg", "weich", 0.3));
  clink(at("knack", "knack"));
  clink(at("knack", "allein"));
  coin(at("knack", "Endlich"));
  whoosh(at("dino", "Da"));
  boom(at("dino", "Dinosaurier"));
  coin(at("mama", "süß"));
  squeak(at("mama", "Mama"));
  squish(at("frisst", "Kühlschrank", 0.35));
  squish(at("frisst", "Auto", 0.35));
  rocket(at("frisst", "Und"), 1.2, 0.3);
  boom(at("frisst", "Hochhaus"));
  for (const t of [0, 0.45, 0.9, 1.35]) boom(at("stadt", "Er", t));
  gurgle(at("stadt", "pupst", 0.35));
  rocket(at("stadt", "pupst", 0.35), 0.7, 0.35);
  whoosh(at("stadt", "Rathaus"));
  boom(at("armee", "Wem"));
  plink(at("armee", "dich"));
  for (const t of [0, 0.35, 0.7]) tap(at("baeuerchen", "Also", t));
  gurgle(at("baeuerchen", "Bäuerchen"));
  bell(at("baeuerchen", "Feuerwehrleiter"));
  plink(at("ende", "Ei"));
  squeak(at("ende", "Ente"));
  for (const t of [0, 0.3, 0.6]) tap(at("ende", "wackelt", t));
  clink(at("ende", "schon", 0.2));
  cricket(at("boleg", "Boleg"), at("boleg", "Hart") - at("boleg", "Boleg"));

  return [
    [at("loeffel", "Nichts"), at("loeffel", "Der")],
    [at("boleg", "Boleg"), at("knack", "Endlich")],
    [at("mama", "Er"), at("frisst", "Dann")],
    [at("ende", "Und"), at("ende", "Und", 0, 2)],
  ];
};
