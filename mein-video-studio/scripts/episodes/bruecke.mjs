export default ({at, tap, squeak, whoosh, smash, clink, cricket, coin, boom, rocket, glass, drop, squish, bell, fizz, quack, tuba, trumpet, burp, plink}) => {
  // Trockene Pointen bleiben still: Geräusche nur zwischen den Sätzen.
  squeak(at("haengt", "gebaut", 0.55));
  fizz(at("haengt", "Oh", -0.35), 0.25);
  tap(at("vorher", "Eine", -0.1));
  plink(at("vorher", "Meter", 0.55));
  clink(at("auge", "gemessen", 0.65));
  fizz(at("auge", "kostenlos", 0.75), 0.3);
  rocket(at("hammer", "Garantie", 0.45), 0.6, 0.25);
  plink(at("hammer", "Danke", -0.35));
  clink(at("plan", "Betonbirne", 0.75));
  smash(at("plan", "Blyat", -0.08));
  burp(at("plan", "Mahlzeit", 0.72), 0.75);

  cricket(at("aussicht", "Lücke", 0.55), 0.3);
  coin(at("aussicht", "Aussicht", 0.8));
  cricket(at("aussicht", "Aussicht", 0.95), 0.55);
  cricket(at("anlauf", "rüber", 0.55), 0.35);
  const drive = at("anlauf", "Anlauf", 0.8);
  rocket(drive, 0.8, 0.5);
  whoosh(drive + 0.35);
  for (const t of [0, 0.12]) smash(drive + 0.8 + t);
  boom(drive + 0.8);
  glass(drive + 0.95);
  squeak(drive + 1.35);
  fizz(drive + 1.2, 0.3);

  const go = at("schieben", "Blyat", 0.45);
  boom(at("schieben", "Raz", 0.3));
  boom(at("schieben", "Dwa", 0.3));
  tuba(go, 1.0, 0.45);
  for (const t of [0.15, 0.5, 0.85, 1.15]) smash(go + t);
  squeak(go + 1.3);
  tap(at("gefeuert", "Sagen", -0.25));
  const fall = at("gefeuert", "sind", 0.75, 2);
  cricket(fall, 0.3);
  rocket(fall + 0.35, 1.0, 0.45);
  for (const t of [1.37, 1.5, 1.7]) {
    boom(fall + t);
    smash(fall + t);
  }
  glass(fall + 1.45);
  bell(fall + 1.9);

  const last = at("zu", "schön", 0.75);
  trumpet(at("zu", "schön", 0.6), 0.5, 0.35);
  for (const t of [0.1, 0.45, 0.8]) squish(last + t);
  quack(last + 1.0);
  const belch = last + 1.25;
  burp(belch, 0.45);
  smash(belch + 0.5);
  boom(belch + 0.5);
  quack(belch + 0.95);

  drop(at("viel", "Dann"), at("gefeuert", "Sie"));
  return [
    [at("haengt", "Oh", -0.3), at("auge", "Oleg")],
    [at("auge", "Mit"), at("auge", "kostenlos", 0.6)],
    [at("hammer", "Danke", -0.5), at("plan", "Boleg")],
    [at("plan", "Mahlzeit", -0.2), at("plan", "Mahlzeit", 1)],
    [at("aussicht", "Aussicht", 0.5), drive],
    [at("gefeuert", "Sagen", -0.2), fall + 0.35],
    [at("zu", "Chef", -0.1), 61],
  ];
};
