---
name: video-erstellen
description: Erstellt Hochkant-Videos (Reels, TikToks) für Böhn & Partner mit Remotion, von Briefing und Skript über Stimme und Untertitel bis zum fertigen MP4. Nutzen bei „mach ein Video“, „neues Reel“, „TikTok erstellen“ oder Änderungen an einem bestehenden Video.
---

# Video erstellen

Projekt: `mein-video-studio/`. Befehle dort ausführen. Fehlt `node_modules/`,
zuerst `npm ci`.

## 1. Briefing

`PROJEKT-KONTEXT.md` (Zielgruppe, Farben, Ansprache), `feedback.md` neben dieser
Datei und die `stil.md` des gewählten Stils lesen. Ein Satz als Auftrag genügt,
zum Beispiel „Video über veraltete Websites“. Dann klären, was
der Nutzer noch nicht gesagt hat, höchstens drei Fragen auf einmal:

- Thema und eine Kernaussage
- Ziel: Anfragen, Bekanntheit oder Erklärung
- Stil aus `styles/`, Länge (Standard 15 bis 30 Sekunden), Stimme

## 2. Skript

- Der erste Satz muss ohne Vorwissen neugierig machen. Der Text dazu steht ab Bild 1.
- Du-Ansprache, kurze gesprochene Sätze, ein Gedanke pro Szene, am Ende genau
  eine Aufforderung.
- Keine erfundenen Zahlen, Kundenstimmen oder Erfolge, keine Ranking-Garantien,
  keine Preise. Statistiken nur mit geprüfter Quelle.
- Skript als Tabelle (Szene, Sprechertext, Bild) zeigen und **Freigabe abwarten**.
- Danach in `src/script.json` eintragen. Jede neue Szenen-ID braucht eine
  Komponente in `VISUALS` in `src/Reel.tsx`.

## 3. Stimme

- `npm run voice:check` zeigt die Zeichenzahl, kostenlos.
- `npm run voice` erzeugt die Stimme und **verbraucht ElevenLabs-Credits**.
  Nur mit freigegebenem Skript ausführen, nicht für reine Bildänderungen.
- Schlüssel nie in Chat, Code oder Repo. Fehlt er in der Cloud: sicheres
  Formular für `api.elevenlabs.io`, Header `xi-api-key`.
- Vor Werbenutzung darauf hinweisen, dass der ElevenLabs-Tarif gewerbliche
  Nutzung erlauben muss.

## 4. Untertitel

Entstehen automatisch aus den Zeitstempeln der Stimme. Szenenlängen passen sich
an. Prüfen: nichts überdeckt, keine Zeile breiter als der Platz.

## 5. Rendern und prüfen

Vor dem fertigen Video je Szene ein Standbild zeigen und **Freigabe abwarten**:
`npx remotion still Reel out/szene-1.png --frame=60`

1. `npm run typecheck`, dann `npm run render`.
2. Mit `ffprobe` prüfen: 1080 × 1920, H.264, yuv420p, Tonspur vorhanden.
3. Standbilder aus jeder Szene ansehen: Umbrüche, Ränder, Lesbarkeit. Rechts
   150 px und unten 470 px bleiben frei für die Bedienelemente der Apps.
4. `out/reel.mp4` dem Nutzer schicken. Offen sagen, dass Klang und Aussprache
   nur der Nutzer beurteilen kann.
5. Code auf dem Arbeitsbranch committen. Videos, Stimme und Referenzbilder
   nicht, das Repo ist öffentlich.

Beim Hochladen an die Kennzeichnung für KI-generierte Inhalte erinnern.

## 6. Feedback

Rückmeldungen umsetzen. Gilt eine auch für künftige Videos („Untertitel bitte
größer“), als kurze Regel in `feedback.md` eintragen. Einmalige Änderungen
gehören nicht hinein.
