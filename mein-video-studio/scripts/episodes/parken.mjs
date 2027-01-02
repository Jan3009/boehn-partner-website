export default ({at, tap, plink, squeak, whoosh, smash, clink, coin, boom, rocket, glass, drop, squish, cricket, bell, beep, tuba, drill, gurgle}) => {
  tuba(0, 0.25, 0.3);
  rocket(0, at("krieg", "Parkplatz"), 0.2);
  boom(at("krieg", "Flugzeugträger", 0.9));
  smash(at("krieg", "Stadt", 0.35));
  boom(at("krieg", "Parkplatz", 0.5));
  tap(at("luecke", "Zehn", -0.1));
  for (let t = 0; t < 1.1; t += 0.14) plink(at("luecke", "Die", t));
  for (const t of [0, 0.2, 0.4, 0.6]) tap(at("luecke", "blinkst", t));
  squeak(at("bobbycar", "Zack", 0.35));
  boom(at("bobbycar", "Zack"));
  squeak(at("bobbycar", "Bobbycar", 0.6));
  boom(at("drauf", "Arschgeige", -0.1));
  whoosh(at("drauf", "einfach"));
  smash(at("drauf", "drauf", 0.35));
  drill(at("monster", "Boleg"), 0.9);
  drill(at("monster", "Monstertruck", 0.5), 0.5);
  smash(at("monster", "dir", 0.2));
  rocket(at("walze", "Du"), 1.5, 0.25);
  squish(at("walze", "Boleg", -0.15));
  squeak(at("walze", "Pizza", 0.25));
  for (const t of [0.1, 0.35, 0.6]) tap(at("flieger", "faltest", t));
  whoosh(at("flieger", "tschüss"));
  whoosh(at("flieger", "tschüss", 0.7));
  whoosh(at("flieger", "tschüss", 1.1));
  cricket(at("zurueck", "Er"), 1);
  tuba(at("zurueck", "Flugzeugträger", 1.1), 0.9, 0.5);
  rocket(at("zurueck", "Mit"), 2.4, 0.2);
  smash(at("zurueck", "Flugzeugträger", 1.1));
  smash(at("zurueck", "Flugzeugträger", 1.6));
  boom(at("dom", "Dom", 0.1));
  for (const t of [0.05, 0.55]) beep(at("dom", "parkst", t));
  smash(at("dom", "ein", 0.45));
  bell(at("dom", "ein", 0.6));
  boom(at("europa", "schiebt"));
  boom(at("europa", "drückt"));
  smash(at("europa", "Knack", 0.3));
  rocket(at("europa", "Europa"), 1.4, 0.2);
  whoosh(at("tor", "tritt"));
  boom(at("tor", "Sizilien", 0.6));
  smash(at("tor", "Tor", 0.25));
  rocket(at("tor", "Tooor", 0.2), 1.4, 0.4);
  for (const t of [0.5, 0.75, 1.0]) tuba(at("tor", "Tooor", t), 0.18, 0.35);
  plink(at("oma", "frei", 0.2));
  squeak(at("oma", "Oma", 0.1));
  for (const t of [0.5, 1.0]) beep(at("oma", "Rollator", t));
  beep(at("oma", "parkt", 0.15));
  coin(at("oma", "ein", 0.45));
  squeak(at("oma", "ein", 0.9));
  cricket(at("sonntag", "Und"), at("sonntag", "Alles") - at("sonntag", "Und") - 0.1);
  tap(at("sonntag", "Sonntag", 0.1));
  boom(at("sonntag", "Alles"));
  gurgle(at("sonntag", "zu", 0.1));
  const pop = at("sonntag", "zu", 0.45);
  smash(pop);
  glass(pop);
  rocket(pop, 0.7, 0.5);
  squeak(pop + 1.0);
  clink(pop + 1.5);

  drop(at("krieg", "Scheiße"), at("krieg", "Parkplatz", 0.8));
  drop(at("drauf", "Du"), at("monster", "Boleg"));
  drop(at("monster", "Und"), at("walze", "Boleg"));
  drop(at("zurueck", "Mit"), at("dom", "Und"));
  drop(at("europa", "Ihr"), at("oma", "Endlich"));
  return [
    [at("krieg", "Parkplatz", 0.8), at("bobbycar", "Zack")],
    [at("walze", "Und"), at("flieger", "Du")],
    [at("zurueck", "Er"), at("zurueck", "Mit")],
    [at("oma", "Da"), at("oma", "ein", 0.45)],
    [at("sonntag", "Und"), pop],
    [pop + 0.9, 61],
  ];
};
