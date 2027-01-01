export default ({at, tap, plink, squish, step, squeak, whoosh, smash, clink, cricket, coin, boom, helicopter, rocket, gurgle, fizz, phone}) => {
  for (const t of [0, 0.28, 0.56, 0.84, 1.12]) squish(at("bad", "Einmal", t));
  coin(at("bad", "fertig"));
  boom(at("bad", "Denkst"));
  gurgle(at("cola", "gluckert"));
  fizz(at("cola", "kippst"), 1.1);
  for (let i = 0; i < 8; i++) tap(at("cola", "zwanzig", i * 0.07));
  fizz(at("cola", "Mentos"), 0.9);
  plink(at("schnaps", "Nichts", 0.3));
  clink(at("schnaps", "Schnaps"));
  coin(at("schnaps", "Schnaps"));
  fizz(at("schnaps", "Der"), 1.9);
  rocket(at("sitzen", "damit"), at("start", "Drei") - at("sitzen", "damit"), 0.25);
  boom(at("sitzen", "Ganz"));
  boom(at("sitzen", "Vollidiot"));
  for (const word of ["Drei", "Zwei", "Eins"]) tap(at("start", word));
  cricket(at("start", "Eins", 0.3), 0.45);
  smash(at("start", "Das"));
  rocket(at("start", "Das"), at("decke", "Er") - at("start", "Das"));
  smash(at("decke", "durch"));
  smash(at("decke", "Und"));
  boom(at("decke", "Anklopfen"));
  rocket(at("himmel", "Du"), at("himmel", "Der") - at("himmel", "Du"), 0.3);
  squeak(at("himmel", "Taube"));
  whoosh(at("himmel", "Flugzeug"));
  helicopter(at("himmel", "Der"), at("himmel", "Du", 0, 2) - at("himmel", "Der"));
  boom(at("himmel", "Hose"));
  coin(at("news", "In"));
  boom(at("news", "Unbekanntes"));
  rocket(at("raketen", "schießt"), at("raketen", "Mit") - at("raketen", "schießt"), 0.35);
  whoosh(at("raketen", "schießt"));
  smash(at("raketen", "wehrst", 0.15));
  smash(at("raketen", "ab", 0.05, 2));
  coin(at("raketen", "Klobürste"));
  plink(at("weltall", "Klopapier"));
  boom(at("weltall", "alle"));
  whoosh(at("mond", "knallst"));
  smash(at("mond", "Mond", 0.1));
  coin(at("haus", "Endlich"));
  for (const t of [0, 0.25, 0.5]) step(at("haus", "rennst", t));
  for (let i = 0; i < 8; i++) tap(at("haus", "reißt", i * 0.11));
  squeak(at("besetzt", "quakt", 0.2));
  squeak(at("besetzt", "Besetzt", 0.5));
  phone(at("ende", "Da"));
  gurgle(at("ende", "verstopft", 0.3));
  boom(at("ende", "verstopft", 0.65));

  return [
    [at("schnaps", "Nichts"), at("schnaps", "Also")],
    [at("start", "Drei"), at("start", "Das")],
    [at("decke", "Er"), at("himmel", "Du")],
    [at("weltall", "Dann"), at("mond", "Und")],
    [at("besetzt", "Und"), at("ende", "Und")],
    [at("ende", "Dein"), at("ende", "verstopft", 0.65)],
  ];
};
