export default ({at, tap, plink, drill, water, squeak, whoosh, smash, cricket, coin, boom, rocket, fizz}) => {
  drill(at("rasen", "Du"), 1.2);
  coin(at("rasen", "fertig"));
  boom(at("rasen", "Denkst"));
  boom(at("neu", "Größer"));
  rocket(at("neu", "Lauter"), 0.55, 0.6);
  coin(at("neu", "Getränkehalter"));
  boom(at("neu", "Angeber"));
  for (const t of [0, 0.24, 0.48, 0.72]) tap(at("umbau", "baust", t));
  plink(at("umbau", "Motorradmotor"));
  plink(at("umbau", "zwei"));
  smash(at("umbau", "Flugzeugturbine"));
  whoosh(at("schnur", "ziehst"));
  plink(at("schnur", "Nichts", 0.3));
  whoosh(at("schnur", "ziehst", 0, 2));
  rocket(at("schnur", "Ach"), at("wanne", "Boleg") - at("schnur", "Ach"), 0.4);
  smash(at("los", "Das"));
  smash(at("los", "Zaun", -0.1));
  smash(at("los", "Haus", -0.1));
  fizz(at("wanne", "Boleg"), 1.7);
  plink(at("wanne", "zieht", 0.3));
  rocket(at("bremse", "Du"), at("berg", "Jetzt") - at("bremse", "Du"), 0.35);
  boom(at("bremse", "Vollidiot"));
  for (const t of [0, 0.3, 0.6]) smash(at("bayern", "Autobahn", t));
  boom(at("bayern", "Bayern"));
  whoosh(at("berg", "Spitze", -0.1));
  smash(at("berg", "Spitze"));
  coin(at("berg", "Parkplatz"));
  water(at("meer", "Dann"), at("meer", "Die") - at("meer", "Dann"), 0.45);
  boom(at("meer", "Egal"));
  plink(at("meer", "blöd", 0.1));
  rocket(at("welt", "Einmal"), at("welt", "krachst") - at("welt", "Einmal"), 0.3);
  whoosh(at("welt", "krachst", -0.3));
  smash(at("welt", "krachst", 0.35));
  coin(at("platt", "stolz"));
  cricket(at("halm", "Er"), at("ente", "Und") - at("halm", "Er"));
  plink(at("halm", "Halm"));
  squeak(at("ente", "Ente"));
  boom(at("ente", "Und", 0, 2));
  squeak(at("ente", "Millimeter", 0.5));

  return [
    [at("schnur", "Nichts"), at("schnur", "Du", 0, 2)],
    [at("wanne", "Boleg"), at("bremse", "Du")],
    [at("meer", "Die"), at("welt", "Einmal")],
    [at("halm", "Da"), at("ente", "Und", 0, 2)],
  ];
};
