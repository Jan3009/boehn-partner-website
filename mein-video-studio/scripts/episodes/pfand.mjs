export default ({at, tap, plink, squeak, whoosh, smash, clink, coin, boom, rocket, phone, glass, drop, burp, quack, trumpet, squish, cricket, bell, gurgle, beep}) => {
  coin(at("weg", "Cent", 0.1));
  squish(at("spuckt", "spuckt", 0.05));
  tap(at("spuckt", "rein", 0.1));
  squish(at("spuckt", "spuckt", 0.05, 2));
  boom(at("spuckt", "Nimm"));
  phone(at("noe", "Der"));
  plink(at("noe", "Nö", 0.3));
  boom(at("noe", "Säcken", 0.2));
  boom(at("tritt", "trittst", 0.2));
  tap(at("tritt", "trittst", 0.22));
  boom(at("tritt", "tritt", 0.1));
  smash(at("tritt", "zurück", 0.35));
  whoosh(at("flug", "fliegst"));
  squish(at("flug", "Wursttheke", 0.55));
  whoosh(at("flug", "Klopapier", 0.3));
  boom(at("flug", "Kassenband", 0.3));
  beep(at("flug", "Piep", -0.05));
  boom(at("zug", "verfickte", -0.1));
  trumpet(at("zug", "Mit", -0.3), 0.3, 0.35);
  rocket(at("zug", "Mit"), 1.1, 0.3);
  smash(at("zug", "Güterzug", 0.5));
  gurgle(at("ruelps", "Zug", 0.15));
  burp(at("ruelps", "rülpst", 0.34), 0.4);
  coin(at("ruelps", "Cent", 0.15));
  boom(at("hunger", "Hunger"));
  smash(at("hunger", "Supermarkt", 0.45));
  gurgle(at("hunger", "Filialleiter", 0.45));
  squeak(at("hunger", "winkt", 0.3));
  boom(at("paris", "Er"));
  smash(at("paris", "Berlin", 0.35));
  boom(at("paris", "Paris"));
  clink(at("paris", "Zahnstocher", 0.1));
  clink(at("paris", "Zahnstocher", 0.35));
  gurgle(at("mond", "Mond", 0.2));
  squish(at("mond", "aus", 0.1));
  whoosh(at("mond", "Bolegs"));
  smash(at("mond", "Auto", 0.15));
  boom(at("magen", "Erde", 0.3));
  cricket(at("magen", "Steht"), 1.4);
  bell(at("magen", "offen", 0.2));
  plink(at("bing", "Bing"));
  bell(at("bing", "Bing", 0.1));
  burp(at("bing", "Automat", -0.15), 0.35);
  rocket(at("bing", "kotzt"), 1.5, 0.16);
  boom(at("bing", "aus", 0.15));
  coin(at("ente", "Achtzig", -0.1));
  for (const t of [0.05, 0.17, 0.29]) coin(at("ente", "Euro", t));
  whoosh(at("ente", "Windstoß", 0.4));
  whoosh(at("ente", "fängt"));
  boom(at("ente", "verfickte"));
  const quak = at("ente", "Ente", 0.55);
  for (const t of [0, 0.32, 0.64]) quack(quak + t);
  smash(quak);
  whoosh(at("ente", "Ente", 1.3));
  tap(at("ente", "Ente", 1.75));
  plink(at("ente", "Ente", 1.78));

  drop(at("zug", "Du"), at("ruelps", "Und"));
  drop(at("hunger", "Er"), at("hunger", "Der"));
  drop(at("paris", "Er"), at("paris", "Den"));
  drop(at("magen", "Dann"), at("magen", "Und"));
  drop(at("bing", "Der"), at("ente", "Und"));
  drop(quak, quak + 1.1);
  return [
    [at("noe", "sagt", 0.3), at("noe", "Hinter")],
    [at("flug", "Piep", -0.1), at("zug", "Jetzt")],
    [at("ruelps", "Und"), at("hunger", "Jetzt")],
    [at("mond", "Kein"), at("mond", "Und")],
    [at("magen", "Und"), at("magen", "Und", 0, 2)],
    [at("bing", "Da"), at("bing", "Bing")],
    [at("ente", "Ein"), at("ente", "Und", 0, 2)],
    [quak + 1.1, 61],
  ];
};
