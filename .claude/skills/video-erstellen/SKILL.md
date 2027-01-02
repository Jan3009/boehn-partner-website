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
- Jede Folge hat einen Ordner `src/episodes/<Folge>/` mit `script.json` und
  `scenes.tsx` (je Szenen-ID ein Eintrag, gebaut aus `src/three/`). Neue Folge in
  `src/episodes/index.ts` eintragen. Alte Folgen bleiben unverändert.

## 3. Stimme

- Mehrere Stimmen: `voice.cast` im Skript ordnet Figuren Stimmen zu, im Text
  stehen Marken wie `{oleg} Justin! {justin} Okay! {pause 0.9}`. Jede Zeile wird
  einzeln gespeichert, unveränderte Zeilen kosten kein zweites Mal. `speakers`
  legt Namensschild und Untertitelfarbe fest. Vorlage: Folge `bau`.
- `npm run voice:check -- <Folge>` zeigt die Zeichenzahl, kostenlos.
- `npm run voice -- <Folge>` erzeugt die Stimme und **verbraucht ElevenLabs-Credits**.
  Nur mit freigegebenem Skript ausführen, nicht für reine Bildänderungen.
- Schlüssel nie in Chat, Code oder Repo. Fehlt er in der Cloud: sicheres
  Formular für `api.elevenlabs.io`, Header `xi-api-key`.
- Vor Veröffentlichungen, die Geld bringen sollen, darauf hinweisen, dass der
  ElevenLabs-Tarif gewerbliche Nutzung erlauben muss.

- Danach Geräusche in `scripts/episodes/<Folge>.mjs` an die Szenen anpassen und mit
  `npm run sounds -- <Folge>` erzeugen, kostenlos.
- Laute Knaller (`smash`, `rocket`) nicht auf kurze oder wichtige Wörter legen,
  sonst geht der Satz unter. Lieber kurz danach oder `boom` nehmen.

## 4. Untertitel

Entstehen automatisch aus den Zeitstempeln der Stimme. Gelbe Wörter stehen unter
`highlights` in der `script.json` der Folge. Prüfen: nichts überdeckt, keine Zeile breiter als der Platz.

## 5. Rendern und prüfen

Vor dem fertigen Video je Szene ein Standbild zeigen und **Freigabe abwarten**:
`npm run entwurf -- <Folge> out/entwurf` rendert gut 50 Bilder.

1. `npm run typecheck`, dann `npm run render -- <Folge> out/<Folge>.mp4`.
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
