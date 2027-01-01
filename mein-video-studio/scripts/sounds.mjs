// Erzeugt Geräusche und Musik rechnerisch, also ohne fremde Rechte.
// Die Zeitpunkte hängen an den Szenen aus public/voice/timings.json.
import {readFile, writeFile} from "node:fs/promises";

const RATE = 44100;
const SECONDS = 61;
const voiceDir = new URL("../public/voice/", import.meta.url);
const timings = JSON.parse(await readFile(new URL("timings.json", voiceDir), "utf8"));
const startOf = Object.fromEntries(timings.map((s) => [s.id, s.words[0].start]));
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

// Szene, Sekunden ab dem ersten Wort
const at = (scene, offset) => startOf[scene] + offset;
for (let i = 1; i < 4; i++) tap(at("nagel", 1.9 + (i * Math.PI) / 7.5));
plink(at("loch", 1.05));
plink(at("loch", 1.2));
drill(at("wasser", 2.4), 1.1);
water(at("wasser", 3.5), at("finger", 1.1) - at("wasser", 3.5), 0.55);
squish(at("finger", 1.0));
boom(at("finger", 3.5));
bell(at("paket", 0.35));
squish(at("kaugummi", 1.1));
for (let i = 0; i < 6; i++) step(at("kaugummi", 2.1 + i * 0.13));
water(at("ente", -0.15), 4.15, 0.3);
squeak(at("ente", 2.3));
squeak(at("ente", 5.25));
plink(at("hammer", 2.4));
whoosh(at("hammer", 4.5));
smash(at("hammer", 4.78));
clink(at("nachbar", 2.0));
clink(at("nachbar", 2.5));
cricket(at("blick", -0.1), 2.9);
squeak(at("blick", 3.4));
boom(at("schief", 1.8));
for (const t of [0.4, 1.1, 1.9, 2.6, 3.4, 4.1]) clink(at("essen", t));
for (const t of [5.0, 5.35, 5.7, 6.05, 6.4]) coin(at("ende", t));
squeak(at("ende", 7.1));

// Gezupfte Begleitung; schweigt beim Loch, bei der Explosion und beim Anstarren.
const pluck = (when, f, volume) => add(when, 0.4, volume, (t) => (sine(f, t) + 0.4 * sine(2 * f, t) + 0.15 * sine(3 * f, t)) * Math.exp(-t * 11));
const silent = [
  [at("wasser", 2.4), at("finger", 1.2)],
  [at("finger", 3.4), at("paket", 1.0)],
  [at("ente", 4.0), at("hammer", -0.1)],
  [at("hammer", 3.0), at("essen", -0.1)],
];
const C = 130.81;
const chords = [[1, 1.25, 1.5], [0.84, 1, 1.25], [0.667, 0.84, 1], [0.75, 0.944, 1.125]];
const BEAT = 60 / 126;
for (let beat = 0; beat * BEAT < SECONDS - 0.8; beat++) {
  const when = beat * BEAT;
  if (silent.some(([from, to]) => when >= from && when < to)) continue;
  const chord = chords[Math.floor(beat / 4) % 4];
  if (beat % 2 === 0) pluck(when, C * chord[beat % 4 ? 2 : 0], 0.11);
  else for (const note of chord) pluck(when, C * 2 * note, 0.035);
  if (beat % 4 === 3) pluck(when + BEAT / 2, C * 4 * chord[1], 0.04);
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
