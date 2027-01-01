export default ({at, tap, plink, squish, squeak, whoosh, smash, cricket, coin, boom, fire, rocket, fizz, phone}) => {
  plink(at("wand", "Spinne"));
  coin(at("wand", "fertig"));
  boom(at("wand", "Denkst"));
  whoosh(at("pantoffel", "zu", -0.2));
  smash(at("pantoffel", "Daneben", -0.05));
  plink(at("pantoffel", "Loch", 0.2));
  rocket(at("sauger", "den"), at("sauger", "Ente", 0.6) - at("sauger", "den"), 0.3);
  whoosh(at("sauger", "Teppich"));
  whoosh(at("sauger", "Gardine"));
  squeak(at("sauger", "Ente"));
  squish(at("sauger", "Ente", 0.45));
  boom(at("flammen", "Spinne"));
  fizz(at("flammen", "Flammenwerfer", 0.2), 0.9);
  fire(at("flammen", "Flammenwerfer", 0.2), at("brand", "Boleg") - at("flammen", "Flammenwerfer", 0.2), 0.35);
  for (const t of [0, 0.2, 0.4]) tap(at("brand", "klopft", t));
  plink(at("brand", "wieder", 0.3));
  boom(at("panzer", "Jetzt"));
  boom(at("panzer", "Mistvieh"));
  rocket(at("panzer", "Du"), at("bumm", "Bumm") - at("panzer", "Du"), 0.35);
  for (const n of [1, 2]) smash(at("bumm", "Bumm", 0, n));
  // Beim Rathaus leiser, sonst geht der kurze Satz im Knall unter
  for (const n of [1, 2, 3]) boom(at("bumm", "Bumm", 0, n));
  smash(at("bumm", "Das", 0.1));
  smash(at("bumm", "Die", 0.1));
  boom(at("bumm", "Das", 0.1, 2));
  coin(at("news", "Im"));
  boom(at("news", "Irrer"));
  phone(at("kanzler", "Dann"));
  boom(at("kanzler", "Bundeskanzler"));
  coin(at("sieg", "gewonnen"));
  coin(at("sieg", "geiler"));
  cricket(at("still", "Aber"), at("kopf", "Die") - at("still", "Aber"));
  boom(at("kopf", "Kopf"));
  whoosh(at("schnapp", "macht"));
  squish(at("schnapp", "schnapp"));
  squeak(at("schnapp", "weg"));
  boom(at("schnapp", "Das"));
  squeak(at("schnapp", "Drecksvieh", 0.5));

  return [
    [at("brand", "Boleg"), at("panzer", "Jetzt")],
    [at("kanzler", "Er"), at("sieg", "Du")],
    [at("still", "Aber"), at("schnapp", "schnapp")],
  ];
};
