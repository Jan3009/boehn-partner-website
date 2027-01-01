export default ({at, tap, plink, drill, water, bell, squish, step, squeak, whoosh, smash, clink, cricket, coin, boom}) => {
  for (let i = 1; i <= 5; i++) tap(at("nagel", "Nagel", 0.1 + (i * Math.PI) / 13));
  coin(at("nagel", "fertig"));
  plink(at("loch", "fällt", 0.4));
  plink(at("loch", "fällt", 0.52));
  boom(at("loch", "Loch"));
  drill(at("wasser", "triffst"), at("wasser", "Wasserleitung") - at("wasser", "triffst"));
  smash(at("wasser", "Wasserleitung"));
  water(at("wasser", "Wasserleitung"), at("finger", "drauf", 0.1) - at("wasser", "Wasserleitung"), 0.5);
  squish(at("finger", "drauf", -0.05));
  coin(at("finger", "super"));
  boom(at("finger", "du"));
  bell(at("paket", "klingelt"));
  whoosh(at("paket", "Paket", -0.1));
  boom(at("paket", "Paket"));
  boom(at("paket", "Drecksding"));
  whoosh(at("kaugummi", "rein", -0.35));
  squish(at("kaugummi", "rein", -0.1));
  for (let t = at("kaugummi", "los"); t < at("ente", "Aber"); t += 0.105) step(t);
  whoosh(at("kaugummi", "Renn", -0.1));
  water(at("ente", "Aber"), at("ente", "Du") - at("ente", "Aber"), 0.26);
  squeak(at("ente", "Ente"));
  boom(at("ente", "Was"));
  squeak(at("ente", "Ente", 0.3, 2));
  boom(at("hammer", "Scheiß"));
  plink(at("hammer", "vorsichtig", 0.3));
  whoosh(at("hammer", "Vorschlaghammer", 0.7));
  smash(at("hammer", "Vorschlaghammer", 0.95));
  for (const t of [0, 0.25, 0.5, 0.75]) clink(at("nachbar", "frisst", t));
  cricket(at("blick", "Er"), at("blick", "Die") - at("blick", "Er"));
  squeak(at("blick", "Depp"));
  boom(at("schief", "schief"));
  boom(at("wut", "Alter"));
  boom(at("wut", "Welches"));
  smash(at("wut", "Wand"));
  for (let t = 0.2; t < 3.2; t += 0.4) clink(at("essen", "Jetzt", t));
  for (let i = 0; i < 8; i++) coin(at("ende", "zahlt", i * 0.2));
  squeak(at("ende", "Miete", 0.75));

  return [
    [at("loch", "fällt"), at("loch", "und")],
    [at("finger", "Du"), at("paket", "Und")],
    [at("ente", "Du"), at("hammer", "Scheiß")],
    [at("hammer", "Ganz"), at("hammer", "Mit")],
    [at("hammer", "Vorschlaghammer", 0.95), at("nachbar", "frisst")],
    [at("blick", "Er"), at("wut", "Alter")],
  ];
};
