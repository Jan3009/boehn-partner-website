export default ({at, tap, plink, squeak, whoosh, smash, clink, cricket, coin, boom, rocket, drop, squish, bell, fizz, quack, tuba, trumpet, burp, water, gurgle}) => {
  water(0, 2.3, 0.22);
  tap(at("hook", "Oh", -0.3));
  fizz(at("hook", "Stöpsel", 0.65, 2), 0.25);
  tap(at("meister", "Eine", -0.1));
  squeak(at("meister", "Hier", -0.35));
  water(at("warm", "warm", 0.55), 0.55, 0.2);
  plink(at("warm", "schön", 0.6, 2));
  cricket(at("warm", "schön", 0.75, 2), 0.7);
  clink(at("dach", "Dach", 0.5));
  const jump = at("bombe", "Arschbombe", 0.95);
  whoosh(jump);
  whoosh(jump + 0.3);
  const hit = jump + 0.75;
  boom(hit); boom(hit + 0.1); smash(hit);
  water(hit, 1.4, 0.55);
  water(at("ertrinken", "Hilfe", -0.1), 2.2, 0.14);
  tap(at("ertrinken", "Ist", -0.2));
  quack(at("ertrinken", "Kinderbecken", 0.9));
  tuba(at("hai", "Da", -0.45), 0.35, 0.35);
  water(at("hai", "hat", -0.05), 0.35, 0.2);
  trumpet(at("hai", "Zehnerkarte", 0.95), 0.4, 0.3);
  water(at("bier", "Blyat", 0.55), 0.3, 0.25);
  cricket(at("bier", "reingefallen", 0.75), 0.4);
  squeak(at("bier", "raus", 0.55));
  boom(at("bier", "raus", 0.8));
  squish(at("bier", "raus", 0.82));
  const wide = at("strudel", "Hilfe", 0.8);
  water(wide, 2.3, 0.4);
  gurgle(wide + 1.5);
  gurgle(wide + 2.0);
  cricket(at("geld", "zurück", 0.55), 0.6);
  clink(at("ende", "Bier", -0.25));
  const late = at("ende", "Parkplatz", 0.8);
  coin(late + 0.1);
  quack(late + 0.5);
  coin(late + 0.9);
  const belch = late + 1.5;
  burp(belch, 0.7);
  rocket(belch + 0.95, 1.6, 0.2);
  bell(belch + 1.2);
  quack(belch + 2.4);

  drop(at("bombe", "Arschbombe"), at("ertrinken", "Hilfe"));
  drop(at("strudel", "Hilfe"), at("geld", "Ich", -0.3));
  return [
    [at("hook", "Oh", -0.3), at("meister", "Eine")],
    [at("warm", "Bitte", -0.2), at("warm", "Du")],
    [at("dach", "Nur", -0.1), at("bombe", "Arschbombe")],
    [at("ertrinken", "Ist", -0.2), at("hai", "Da")],
    [at("hai", "Hai", -0.1, 3), at("bier", "Blyat")],
    [at("bier", "reingefallen", 0.6), at("strudel", "Hilfe")],
    [at("geld", "Ich", -0.3), at("ende", "Und")],
    [at("ende", "Bier", -0.2), at("ende", "Rest")],
    [belch - 0.15, belch + 0.9],
    [60, 61],
  ];
};
