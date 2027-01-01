// Erzeugt Geräusche und Musik rechnerisch, also ohne fremde Rechte.
// Die Zeitpunkte hängen an den Szenen aus public/voice/timings.json.
import {readFile, writeFile} from "node:fs/promises";

const RATE = 44100;
const SECONDS = 61;
const voiceDir = new URL("../public/voice/", import.meta.url);
const timings = JSON.parse(await readFile(new URL("timings.json", voiceDir), "utf8"));
const mix = new Float32Array(RATE * SECONDS);

const noise = () => Math.random() * 2 - 1;
const sine = (frequency, t) => Math.sin(2 * Math.PI * frequency * t);

const add = (at, length, volume, sample) => {
  const first = Math.round(at * RATE);
  const count = Math.round(length * RATE);
  for (let i = 0; i < count && first + i < mix.length; i++) {
    if (first + i < 0) continue;
    const t = i / RATE;
    const edge = Math.min(1, t / 0.003, (length - t) / 0.01);
    mix[first + i] += sample(t) * volume * edge;
  }
};
/** Rauschen mit Tiefpass; kleiner Wert klingt dumpfer. */
const lowNoise = (amount) => {
  let last = 0;
  return () => (last += (noise() - last) * amount);
};

const tap = (at) => add(at, 0.12, 0.5, (t) => (sine(900, t) * 0.5 + sine(2300, t) * 0.3 + noise() * 0.3) * Math.exp(-t * 45));
const plink = (at) => add(at, 0.35, 0.3, (t) => (sine(3100, t) + sine(4700, t) * 0.5) * Math.exp(-t * 14));
const drill = (at, length) => add(at, length, 0.16, (t) => {
  const f = 165 + Math.min(1, t * 4) * 70;
  return ((t * f) % 1) * 2 - 1 + 0.5 * sine(f * 6.1, t) + noise() * 0.25;
});
const water = (at, length, volume) => {
  const soft = lowNoise(0.35);
  add(at, length, volume, (t) => soft() * (0.85 + 0.15 * sine(3.1, t)) * Math.min(1, t * 12));
};
const bell = (at) => {
  for (const [offset, f] of [[0, 659], [0.38, 523]]) {
    add(at + offset, 0.9, 0.34, (t) => (sine(f, t) + 0.35 * sine(f * 2.01, t) + 0.15 * sine(f * 3.9, t)) * Math.exp(-t * 4.5));
  }
};
const squish = (at) => {
  const soft = lowNoise(0.12);
  add(at, 0.28, 0.9, (t) => (soft() * 2 + sine(210 - t * 380, t) * 0.4) * Math.sin(Math.PI * Math.min(1, t / 0.28)));
};
const step = (at) => add(at, 0.07, 0.4, (t) => (sine(140, t) + noise() * 0.3) * Math.exp(-t * 55));
/** Gummiente: zwei kurze, hohe Quietscher. */
const squeak = (at) => {
  for (const [offset, length, base] of [[0, 0.13, 1050], [0.16, 0.2, 1250]]) {
    let phase = 0;
    add(at + offset, length, 0.26, (t) => {
      phase += (base + 500 * Math.sin((Math.PI * t) / length)) / RATE;
      return (Math.sin(2 * Math.PI * phase) + 0.45 * Math.sin(4 * Math.PI * phase)) * Math.sin((Math.PI * t) / length);
    });
  }
};
const whoosh = (at) => {
  const soft = lowNoise(0.2);
  add(at, 0.35, 0.7, (t) => soft() * Math.sin((Math.PI * t) / 0.35) ** 2);
};
const smash = (at) => {
  const soft = lowNoise(0.08);
  add(at, 1.4, 1, (t) => soft() * 3.2 * Math.exp(-t * 4) + sine(58, t) * 0.7 * Math.exp(-t * 6));
  for (let i = 0; i < 16; i++) add(at + 0.2 + Math.random() * 1.0, 0.09, 0.28, (t) => (noise() + sine(260 + i * 30, t)) * Math.exp(-t * 50));
};
const clink = (at) => add(at, 0.25, 0.12, (t) => (sine(3700, t) + sine(5300, t) * 0.6) * Math.exp(-t * 22));
const cricket = (at, length) => add(at, length, 0.07, (t) => sine(4300, t) * (t % 0.75 < 0.32 ? Math.max(0, sine(28, t)) : 0));
const coin = (at) => add(at, 0.4, 0.2, (t) => (sine(1976, Math.min(t, 0.07)) * (t < 0.07 ? 1 : 0) + (t >= 0.07 ? sine(2637, t) : 0)) * Math.exp(-t * 8));
const boom = (at) => add(at, 0.5, 0.45, (t) => sine(95 - t * 60, t) * Math.exp(-t * 9));

const sceneOf = Object.fromEntries(timings.map((s) => [s.id, s.words]));
/** Zeitpunkt des n-ten Vorkommens eines Wortes in einer Szene. */
const at = (scene, word, offset = 0, n = 1) => {
  const match = sceneOf[scene].filter((w) => w.text.replace(/[.,!?:]/g, "") === word)[n - 1];
  if (!match) throw new Error(`„${word}“ fehlt in Szene „${scene}“`);
  return match.start + offset;
};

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

// Schnelle Polka mit Schlagzeug; setzt für die Gags kurz aus.
const pluck = (when, f, volume) => add(when, 0.3, volume, (t) => (sine(f, t) + 0.5 * sine(2 * f, t) + 0.25 * sine(3 * f, t)) * Math.exp(-t * 13));
const kick = (when) => add(when, 0.18, 0.3, (t) => sine(120 * Math.exp(-t * 14) + 42, t) * Math.exp(-t * 16));
const snare = (when) => add(when, 0.12, 0.1, (t) => (noise() + 0.4 * sine(190, t)) * Math.exp(-t * 32));
const hat = (when) => add(when, 0.04, 0.035, (t) => noise() * Math.exp(-t * 90));
const silent = [
  [at("loch", "fällt"), at("loch", "und")],
  [at("finger", "Du"), at("paket", "Und")],
  [at("ente", "Du"), at("hammer", "Scheiß")],
  [at("hammer", "Ganz"), at("hammer", "Mit")],
  [at("hammer", "Vorschlaghammer", 0.95), at("nachbar", "frisst")],
  [at("blick", "Er"), at("wut", "Alter")],
];
const C = 130.81;
const chords = [[1, 1.26, 1.5], [1.335, 1.682, 2], [1.5, 1.888, 2.245], [1, 1.26, 1.5]];
const melody = [4, 5.04, 6, 5.04, 5.34, 5.04, 4.49, 4, 4.49, 5.04, 5.34, 6, 6.73, 6, 5.04, 4.49];
const BEAT = 60 / 164;
for (let beat = 0; beat * BEAT < SECONDS - 0.5; beat++) {
  const when = beat * BEAT;
  if (silent.some(([from, to]) => when >= from && when < to)) continue;
  const chord = chords[Math.floor(beat / 4) % 4];
  if (beat % 2 === 0) {
    kick(when);
    pluck(when, (C / 2) * chord[beat % 4 ? 2 : 0], 0.16);
  } else {
    snare(when);
    for (const note of chord) pluck(when, C * 2 * note, 0.04);
  }
  hat(when);
  hat(when + BEAT / 2);
  pluck(when, C * melody[beat % 16], 0.045);
}

const wav = Buffer.alloc(44 + mix.length * 2);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + mix.length * 2, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(RATE, 24);
wav.writeUInt32LE(RATE * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(mix.length * 2, 40);
mix.forEach((value, i) => wav.writeInt16LE(Math.round(Math.tanh(value) * 0.8 * 32767), 44 + i * 2));
await writeFile(new URL("sounds.wav", voiceDir), wav);
console.log("Geräusche und Musik erzeugt");
