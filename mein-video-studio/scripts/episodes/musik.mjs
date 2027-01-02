export default ({at, tap, plink, bell, squeak, whoosh, smash, clink, coin, boom, rocket, phone, tuba, trumpet, glass, drop, cricket}) => {
  plink(at("radio", "Musik"));
  plink(at("radio", "leise", 0.3));
  boom(at("radio", "Denkst"));
  for (const t of [0, 0.2, 0.4]) tap(at("leiser", "klopft", t));
  boom(at("leiser", "Fick"));
  boom(at("leiser", "recht"));
  for (const t of [0, 0.12, 0.24, 0.36]) tap(at("zehn", "drehst", t));
  glass(at("zehn", "platzen", 0.3));
  for (let t = 0; t < 1.4; t += 0.18) clink(at("zehn", "Gebiss", t));
  tuba(at("tuba", "Tuba", 0.15), 0.55);
  whoosh(at("tuba", "Ach"));
  boom(at("tuba", "Drecksack"));
  boom(at("boxen", "Alle"));
  rocket(at("boxen", "Atomkraftwerk", 0.35), 0.8, 0.4);
  smash(at("bumm", "Bumm", 0.05));
  squeak(at("bumm", "twerken", 0.2));
  bell(at("tanz", "Die"));
  coin(at("tanz", "Und", -0.1));
  coin(at("tanz", "Und", -0.1, 2));
  whoosh(at("tanz", "Spagat"));
  glass(at("tanz", "Ratsch", 0.25));
  boom(at("berge", "Die"));
  rocket(at("berge", "Konfetti", 0.1), 0.8, 0.4);
  whoosh(at("aliens", "Dann"));
  phone(at("aliens", "landen"));
  cricket(at("aliens", "Mit"), at("elf", "Ruhestörung") - at("aliens", "Mit") - 0.2);
  boom(at("elf", "Ruhestörung"));
  smash(at("elf", "platzen", 0.35));
  smash(at("elf", "platzt", 0.3));
  plink(at("elf", "kündige", 0.5));
  plink(at("geht", "sagt", 0.3));
  squeak(at("ente", "Ente", 0.1));
  const blow = at("ente", "raus", 0.75);
  trumpet(blow, 1.55);
  smash(blow);
  rocket(blow, 1.6, 0.5);
  smash(blow + 1.5);
  glass(blow + 1.5);
  glass(blow + 1.6);
  squeak(blow + 2.4);

  drop(at("zehn", "zehn", 0.2), at("tuba", "Da"));
  drop(at("bumm", "Bumm"), at("tanz", "Die"));
  drop(at("tanz", "Und", 0), at("tanz", "Die", 0, 2));
  drop(at("tanz", "Und", 0, 2), at("aliens", "Dann"));
  drop(at("elf", "elf", 0.2), at("elf", "Die", 0, 2));
  return [
    [at("leiser", "Leiser"), at("leiser", "Fick")],
    [at("tuba", "Da"), at("boxen", "Du")],
    [at("aliens", "Mit"), at("elf", "Du")],
    [at("elf", "Die", 0, 2), 61],
  ];
};
