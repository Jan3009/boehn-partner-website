export default ({at, tap, squeak, whoosh, smash, cricket, coin, boom, fire, rocket, glass, drop, squish, bell, drill, gurgle, fizz, quack, tuba, clink}) => {
  // Klo am Kran
  rocket(0, 0.9, 0.12);
  squeak(at("hook", "Kacken", 0.75));
  boom(at("hook", "Kacken", 0.55));
  squeak(at("hook", "Mahlzeit", 0.8));
  tap(at("vorher", "Zehn", -0.1));
  tap(at("vorher", "Ihr", -0.05));
  const shut = at("vorher", "Chef", 0.5);
  boom(shut);
  tap(shut + 0.03);
  squeak(shut + 0.45);
  smash(shut + 0.95);
  boom(shut + 0.97);
  cricket(at("wand", "so", 0.3), 0.5);

  drill(at("mischer", "Wirf"), 1.2);
  const mixer = at("mischer", "Okay", 0.6);
  whoosh(mixer);
  smash(mixer + 0.5);
  squish(mixer + 0.62);
  squish(mixer + 0.85);
  const saw = at("saege", "Okay", 0.55);
  drill(saw, 1.2);
  whoosh(saw);
  smash(saw + 0.38);
  whoosh(saw + 0.75);
  const hammer = at("hauab", "Okay", 0.95);
  whoosh(hammer - 0.3);
  clink(hammer);
  boom(hammer);
  squeak(hammer + 0.25);

  squeak(at("kran", "Halt", -0.1));
  const grab = at("kran", "Mahlzeit", 0.85);
  clink(grab);
  drill(grab + 0.3, 0.8);
  fire(at("birne", "Wieso", -0.1), 1.3, 0.12);
  for (const [word, n, late] of [["Kacken", 1, 0.5], ["Besetzt", 1, 0.75], ["Besetzt", 2, 0.75]]) {
    const hit = at("birne", word, late + 0.22, n);
    whoosh(hit - 0.25);
    smash(hit);
    boom(hit + 0.02);
  }
  bell(at("birne", "Besetzt", 1.05));
  quack(at("norm", "Die", -0.35));
  quack(at("norm", "Norm", 0.45));

  const plan = at("kundin", "Gartenhäuschen", 1.1);
  tuba(plan + 0.3, 0.45, 0.4);
  whoosh(plan + 0.75);
  boom(plan + 1.2);
  squish(plan + 1.22);
  coin(at("garten", "süß", 0.5));
  for (const word of ["Wer", "war", "das"]) tap(at("wer", word, 0.42));
  gurgle(at("wer", "das", 0.6));

  const light = at("feuer", "Okay", 0.4);
  fizz(light, 0.85);
  const bang = light + 0.8;
  boom(bang);
  smash(bang);
  glass(bang + 0.1);
  rocket(bang, 1.2, 0.45);
  const end = at("feuer", "Mahlzeit", 1.15);
  for (const t of [0.1, 0.7, 1.4, 2.0]) whoosh(end + t);
  for (const t of [0.4, 1.0, 1.7]) boom(end + t);
  quack(end + 1.35);
  quack(end + 2.0);
  tuba(end + 2.45, 0.5, 0.5);

  drop(0, at("hook", "Mahlzeit"));
  drop(at("mischer", "Okay"), at("beton", "werfen"));
  drop(at("hauab", "Alter"), at("kran", "Mahlzeit"));
  drop(at("birne", "Ich"), at("norm", "Die"));
  drop(at("feuer", "Ihr"), at("feuer", "Mahlzeit"));
  return [
    [at("hook", "Mahlzeit", -0.05), at("vorher", "Ich")],
    [shut, at("mischer", "Justin")],
    [grab - 0.9, grab],
    [at("birne", "Wieso"), at("birne", "Ich")],
    [plan, plan + 1.2],
    [at("wer", "Wer", -0.3), at("feuer", "Ihr")],
    [light, bang],
    [at("feuer", "Mahlzeit", -0.05), end],
  ];
};
