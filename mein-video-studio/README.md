# Mein Video-Studio

Remotion-Projekt für lustige 3D-Reels und TikToks (1080 × 1920, 30 fps).

```bash
npm ci              # einmalig: Pakete installieren
npm run voice:check # Zeichen zählen, kostenlos
npm run voice       # Stimme erzeugen, verbraucht ElevenLabs-Credits
npm run studio      # Vorschau im Browser
npm run entwurf     # Standbilder nach out/entwurf/ rendern
npm run typecheck   # Code prüfen
```

- `src/script.json`: Sprechertext, Stimme und Mindestlänge jeder Szene
- `src/Entwurf.tsx`: Standbilder der wichtigsten Szenen
- `src/three/`: 3D-Figuren, Raum und Requisiten
- `src/Captions.tsx`: Untertitel
- `styles/`: Stil-Vorlagen
- `src/theme.ts`: Farben und Schrift
- `public/`: Schriften, später Bilder, Clips und Ton
- `out/`: fertige Videos (werden nicht ins Repo übernommen)

Auf dem eigenen Computer erwartet `npm run voice` den Schlüssel in der
Umgebungsvariable `ELEVENLABS_API_KEY` und Node.js ab 22.21. Ohne Stimme
entsteht ein stummes Video.

Den Ablauf für neue Videos beschreibt der Skill `video-erstellen`.

Lizenz: Remotion ist für Einzelpersonen und kleine Firmen kostenlos, größere
Firmen brauchen eine Lizenz. Bedingungen: https://www.remotion.dev/license
