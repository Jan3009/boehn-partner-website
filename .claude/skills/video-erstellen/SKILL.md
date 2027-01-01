---
name: video-erstellen
description: Erstellt lustige 3D- und Zeichentrick-Videos (Reels, TikToks) mit Remotion, von Idee und Skript über Stimme und Untertitel bis zum fertigen MP4. Nutzen bei „mach ein Video“, „neues Reel“, „TikTok erstellen“ oder Änderungen an einem bestehenden Video.
---

# Video erstellen

Projekt: `mein-video-studio/`. Befehle dort ausführen. Fehlt `node_modules/`,
zuerst `npm ci`.

## 1. Briefing

`feedback.md` neben dieser Datei und die `stil.md` des gewählten Stils in
`mein-video-studio/styles/` lesen. Ein Satz als Auftrag genügt. Fehlt das Thema,
drei eigene lustige Ideen vorschlagen.

## 2. Skript

- Alltag, den jeder kennt, und dann Schritt für Schritt absurder. Trocken erzählt.
- Der erste Satz setzt die Situation, alle 3 bis 5 Sekunden passiert etwas Neues.
- Etwas Kleines vom Anfang kommt am Ende als Pointe zurück.
- Eigene Ideen und Figuren, keine Nacherzählung der Vorlagen.
- Skript als Tabelle (Szene, Sprechertext, Bild) zeigen und **Freigabe abwarten**.
- Danach in `src/script.json` eintragen. Jede Szenen-ID bekommt einen Eintrag in
  `src/scenes.tsx`, gebaut aus `src/three/` (Figuren, Raum, Requisiten).

## 3. Stimme

- `npm run voice:check` zeigt die Zeichenzahl, kostenlos.
- `npm run voice` erzeugt die Stimme und **verbraucht ElevenLabs-Credits**.
  Nur mit freigegebenem Skript ausführen, nicht für reine Bildänderungen.
- Schlüssel nie in Chat, Code oder Repo. Fehlt er in der Cloud: sicheres
  Formular für `api.elevenlabs.io`, Header `xi-api-key`.
- Vor Veröffentlichungen, die Geld bringen sollen, darauf hinweisen, dass der
  ElevenLabs-Tarif gewerbliche Nutzung erlauben muss.

- Danach Geräusche in `scripts/sounds.mjs` an die Szenen anpassen und mit
  `npm run sounds` erzeugen, kostenlos.

## 4. Untertitel

Entstehen automatisch aus den Zeitstempeln der Stimme. Gelbe Wörter stehen unter
`highlights` in `src/script.json`. Prüfen: nichts überdeckt, keine Zeile breiter als der Platz.

## 5. Rendern und prüfen

Vor dem fertigen Video je Szene ein Standbild zeigen und **Freigabe abwarten**:
`npm run entwurf` rendert alle zwei Sekunden ein Bild nach `out/entwurf/`.

1. `npm run typecheck`, dann das fertige Video rendern.
2. Mit `ffprobe` prüfen: 1080 × 1920, H.264, yuv420p, Tonspur vorhanden.
3. Standbilder aus jeder Szene ansehen: Umbrüche, Ränder, Lesbarkeit. Rechts
   150 px und unten 470 px bleiben frei für die Bedienelemente der Apps.
4. Das MP4 dem Nutzer schicken. Offen sagen, dass Klang und Aussprache
   nur der Nutzer beurteilen kann.
5. Code auf dem Arbeitsbranch committen. Videos, Stimme und Referenzbilder
   nicht, das Repo ist öffentlich.

Beim Hochladen an die Kennzeichnung für KI-generierte Inhalte erinnern.

## 6. Feedback

Rückmeldungen umsetzen. Gilt eine auch für künftige Videos („Untertitel bitte
größer“), als kurze Regel in `feedback.md` eintragen. Einmalige Änderungen
gehören nicht hinein.
