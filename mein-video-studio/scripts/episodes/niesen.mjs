export default ({at, tap, plink, squish, squeak, whoosh, smash, cricket, coin, boom, rocket, fizz, bell, helicopter}) => {
  rocket(at("bus", "Du"), at("platzt", "platzt") - at("bus", "Du"), 0.1);
  bell(at("bus", "Du", 0.1));
  whoosh(at("bus", "Taschentuch"));
  coin(at("bus", "fertig"));
  boom(at("bus", "Denkst"));
  plink(at("halten", "gucken"));
  fizz(at("halten", "Also"), 1.4);
  boom(at("halten", "Ganz"));
  squeak(at("backen", "Augen"));
  squeak(at("backen", "Backen"));
  squeak(at("backen", "Kopf"));
  squeak(at("platzt", "wächst"));
  squeak(at("platzt", "wächst", 0, 2));
  smash(at("platzt", "platzt"));
  smash(at("platzt", "platzt", 0.15));
  coin(at("ballon", "Schnurrbart"));
  plink(at("socke", "Nasenspray", 0.5));
  helicopter(at("armee", "Die"), 1.6);
  boom(at("armee", "Keiner"));
  whoosh(at("feder", "angeflogen"));
  squeak(at("feder", "Ente"));
  plink(at("feder", "Feder"));
  boom(at("feder", "Nein"));
  for (const t of [0, 0.25, 0.5]) squeak(at("hatschi", "kitzelt", t));
  plink(at("hatschi", "Ha"));
  whoosh(at("hatschi", "Haaa"));
  smash(at("hatschi", "Hatschi"));
  boom(at("hatschi", "Hatschi"));
  rocket(at("hatschi", "Hatschi"), at("weg", "Der") - at("hatschi", "Hatschi"), 0.5);
  smash(at("weg", "Häuser"));
  whoosh(at("weg", "Wolken"));
  squish(at("weg", "Delle", -0.1));
  boom(at("weg", "Delle", -0.1));
  rocket(at("erde", "fliegt"), at("kalt", "Alles") - at("erde", "fliegt"), 0.35);
  whoosh(at("erde", "Mars"));
  whoosh(at("erde", "Saturn"));
  cricket(at("kalt", "Und"), at("gesundheit", "Da") - at("kalt", "Und"));
  for (const t of [0, 0.26, 0.52]) tap(at("gesundheit", "klopft", t));
  coin(at("gesundheit", "Gesundheit", 0.1));
  boom(at("ende", "Scheiße"));
  squeak(at("ende", "noch"));
  rocket(at("ende", "noch"), 1.9, 0.5);

  return [
    [at("halten", "und"), at("halten", "Also")],
    [at("socke", "Nimm"), at("armee", "Die")],
    [at("hatschi", "Sie"), at("hatschi", "Hatschi")],
    [at("kalt", "Alles"), at("ende", "Scheiße")],
  ];
};
