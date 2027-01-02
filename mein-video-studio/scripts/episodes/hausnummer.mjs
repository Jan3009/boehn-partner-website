export default ({at, tap, plink, squeak, whoosh, smash, clink, cricket, coin, boom, rocket, glass, drop, squish, bell, drill, fizz, quack, tuba, trumpet, burp, beep}) => {
  // Trockene Stellen bleiben still: Geräusche nur zwischen den Sätzen.
  smash(at("bett", "Justin", 0.45));
  boom(at("bett", "Bett", -0.02));
  burp(at("bett", "Bett", 0.7), 0.5);
  tap(at("vorher", "Drei", -0.1));
  drill(at("vorher", "Drei"), 0.8);
  clink(at("vorher", "Drei", 1.1));
  boom(at("vorher", "Scheiße", 0.02));
  trumpet(at("vorher", "Scheiße", 0.6), 0.45, 0.35);
  squeak(at("kuehl", "Mahlzeit", -0.25));
  burp(at("kuehl", "Mahlzeit", 1.1), 0.5);

  const tip = at("leise", "leise", 0.8);
  tap(tip + 0.45);
  cricket(tip + 0.55, 0.65);
  const crash = tip + 1.25;
  smash(crash + 0.1);
  boom(crash + 0.15);
  glass(crash + 0.3);
  smash(crash + 0.5);

  whoosh(at("telefon", "Küche", 0.25));
  smash(at("telefon", "Küche", 0.7));
  const shock = at("kueche", "Küche", 0.75);
  cricket(shock, 0.6);
  tap(shock + 1.15);
  const show = at("zettel", "Zettel", 0.75);
  squeak(show + 0.5);
  tuba(show + 1.1, 0.25, 0.45);
  boom(show + 1.45);
  coin(at("haus", "Küche", 0.45));
  trumpet(at("haus", "Küche", 0.5), 0.5, 0.35);

  boom(at("polizist", "Polizist", 0.55));
  cricket(at("polizist", "Polizist", 0.8), 0.4);
  quack(at("polizist", "Polizist", 1.3));
  const blink = at("polizist", "Beamtenrabatt", 1.0);
  cricket(blink, 0.45);
  plink(blink + 0.48);

  tap(at("neun", "Zehn", -0.1));
  const bang = at("neun", "raus", 0.55);
  for (const t of [0, 0.3, 0.55]) {
    smash(bang + t);
    boom(bang + t);
  }
  rocket(bang, 1.9, 0.45);
  glass(bang + 0.2);
  for (const t of [1.1, 1.4]) boom(bang + t);
  smash(bang + 1.15);

  squeak(at("dose", "Steckdose", 0.85));
  fizz(at("dose", "Das", -0.2), 0.35);
  beep(at("dose", "Das", -0.2));
  const map = at("dose", "so", 0.75);
  for (const t of [0.45, 0.65, 0.85, 1.05, 1.25]) boom(map + t);
  tuba(map + 1.3, 0.35, 0.4);
  const dark = map + 1.7;
  for (const t of [0.15, 0.35, 0.6]) plink(dark + t);
  quack(dark + 0.75);
  squish(dark + 1.5);
  bell(dark + 1.12);

  drop(at("bett", "Justin", 0.4), at("bett", "Warum"));
  drop(at("vorher", "Alles", 0, 3), at("kuehl", "Chef"));
  drop(at("neun", "Alles"), at("dose", "Ich"));
  return [
    [at("bett", "Bett"), at("vorher", "Hausnummer")],
    [at("kuehl", "Nette"), at("kuehl", "Mahlzeit")],
    [at("leise", "Chef"), crash],
    [at("kueche", "Ich", -0.1), at("haus", "Wo")],
    [at("polizist", "Ich"), at("polizist", "Dann")],
    [blink - 0.1, at("neun", "Zehn")],
    [at("dose", "Ich", -0.1), 61],
  ];
};
