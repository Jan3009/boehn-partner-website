export default ({at, tap, plink, squeak, whoosh, smash, clink, cricket, coin, boom, rocket, glass, drop, quack, tuba, trumpet, burp, fizz, bell, step}) => {
  whoosh(0);
  fizz(at("hook", "mitnehmen", 0.6), 0.3);
  tap(at("klavier", "Eine", -0.1));
  squeak(at("klavier", "Vorsicht", -0.45));
  const snap = at("klavier", "Profis", 0.6);
  squeak(snap - 0.1);
  for (const t of [0.55, 0.65, 0.85]) { smash(snap + t); boom(snap + t); }
  for (const t of [0.6, 0.72, 0.9, 1.1]) plink(snap + t);
  tuba(snap + 0.58, 0.4, 0.35);
  plink(at("tragbar", "tragbar", 0.65));
  const belch = at("vase", "weg", 0.5);
  burp(belch, 0.5);
  glass(belch + 0.3);
  glass(belch + 0.4);
  const burst = at("sofa", "Lauchstange", 0.95);
  for (const t of [0, 0.12, 0.3, 0.55]) { smash(burst + t); boom(burst + t); }
  squeak(at("mahlzeit", "Mahlzeit", -0.35));
  burp(at("mahlzeit", "Mahlzeit", 1.1), 0.7);
  const lift = at("haus", "Haus", 0.5);
  squeak(lift + 0.05);
  tuba(lift + 0.1, 0.9, 0.35);
  for (const t of [1.35, 1.45]) { smash(lift + t); boom(lift + t); }
  trumpet(at("polizei", "Haben", -0.5), 0.35, 0.3);
  bell(at("polizei", "Balkon", 0.75));
  const cut = at("bruecke", "einziehen", 0.75);
  rocket(cut, 0.8, 0.35);
  for (const t of [0.85, 0.95, 1.15]) smash(cut + t);
  boom(cut + 0.85);
  cricket(at("adresse", "Adresse", 0.7), 0.4);
  cricket(at("adresse", "Arschkrampe", 0.95), 0.6);
  trumpet(at("ende", "vorher", 0.6), 0.4, 0.3);
  coin(at("ende", "Euro", 0.4));
  const last = at("ende", "Klavier", 0.8);
  for (const t of [0.1, 0.5, 0.9]) step(last + t);
  quack(last + 0.45);
  squeak(last + 0.75);
  squeak(last + 1.35);
  for (const t of [2.28, 2.4, 2.6]) { smash(last + t); boom(last + t); }
  quack(last + 3.2);
  clink(at("adresse", "So", -0.25));

  drop(at("sofa", "Dann"), burst);
  drop(at("bruecke", "Köpfe"), at("adresse", "So", -0.2));
  return [
    [at("hook", "Oh", -0.3), at("klavier", "Eine")],
    [at("klavier", "Profis"), at("vase", "Die")],
    [at("vase", "Dann", -0.1), at("sofa", "Chef")],
    [at("mahlzeit", "Mahlzeit", -0.2), at("haus", "Das")],
    [at("haus", "Egal", -0.1), lift],
    [at("adresse", "So", -0.2), at("adresse", "Das")],
    [at("adresse", "Arschkrampe", 0.8), at("ende", "Macht")],
    [at("ende", "Klavier"), 61],
  ];
};
