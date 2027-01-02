export default ({at, tap, plink, squeak, whoosh, smash, clink, cricket, coin, boom, rocket, glass, drop, squish, bell, fizz, quack, tuba, trumpet, burp, beep, water, fire}) => {
  rocket(0, 0.5, 0.3);
  fizz(at("hook", "du", 0.5), 0.3);
  tap(at("kapitaen", "Eine", -0.1));
  bell(at("kapitaen", "Hier", -0.45));
  coin(at("kapitaen", "extra", 0.65));
  squeak(at("sitz", "Wo", -0.2));
  plink(at("sitz", "Sackkratzer", 1.0));
  whoosh(at("fenster", "Sau", 0.5));
  coin(at("fenster", "extra", 0.6));
  burp(at("grill", "Mahlzeit", 1.02), 0.7);
  fire(at("grill", "Mahlzeit", 1.1), 0.9, 0.3);
  squish(at("tuete", "kotzen", 0.75));
  coin(at("tuete", "zehn", 0.55));
  clink(at("schein", "Flugschein", 1.0));
  trumpet(at("schein", "Angelschein", 0.95), 0.4, 0.3);
  smash(at("motor", "abgefallen", 0.65));
  rocket(at("motor", "abgefallen", 0.55), 0.45, 0.3);
  coin(at("motor", "Sprit", 0.5));
  squeak(at("bremse", "Notbremse", 0.85));
  plink(at("bremse", "Notbremse", 1.05));
  fizz(at("bremse", "Notbremse", 1.1), 0.45);

  const dive = at("sturz", "Blyat", 0.85);
  rocket(dive, 2.1, 0.5);
  const hitLoo = dive + 0.75 + 0.62;
  smash(hitLoo);
  water(hitLoo + 0.3, 0.5, 0.4);
  const crash = dive + 0.75 + 1.15 + 0.3;
  for (const t of [0, 0.1, 0.25]) { smash(crash + t); boom(crash + t); }
  glass(crash + 0.15);
  cricket(at("haus", "Arschgesicht", 0.85), 0.35);
  tap(at("haus", "Bitte", -0.15));
  trumpet(at("haus", "Wohnzimmer", 0.85), 0.35, 0.3);
  cricket(at("koffer", "Koffer", 0.65), 0.45);
  const beach = at("koffer", "Mallorca", 0.85);
  water(beach, 3, 0.12);
  quack(beach + 0.7);
  plink(beach + 1.5);
  quack(beach + 2.3);
  beep(at("bremse", "Ganz", -0.25));
  tuba(at("sturz", "Blyat", -0.35), 0.3, 0.3);

  drop(at("sitz", "Nicht"), at("fenster", "Fenster"));
  drop(at("motor", "Chef"), at("motor", "Geil"));
  return [
    [0, 0.5],
    [at("hook", "Oh", -0.3), at("kapitaen", "Eine")],
    [at("grill", "Mahlzeit", -0.2), at("tuete", "Ich")],
    [at("schein", "Nein", -0.2), at("motor", "Chef")],
    [at("bremse", "Ganz", -0.2), dive],
    [crash, at("koffer", "Und")],
    [at("koffer", "Koffer", 0.6), beach],
  ];
};
