# Mein Video-Studio

Remotion-Projekt für Reels und TikToks von Böhn & Partner (1080 × 1920, 30 fps).

```bash
npm ci              # einmalig: Pakete installieren
npm run studio      # Vorschau im Browser
npm run render      # Video nach out/reel.mp4 rendern
npm run typecheck   # Code prüfen
```

- `src/Reel.tsx`: Texte, Szenen und Szenenlängen
- `src/theme.ts`: Farben und Schriften
- `public/`: Schriften, später Bilder, Clips und Ton
- `out/`: fertige Videos (werden nicht ins Repo übernommen)

Lizenz: Remotion ist für Einzelpersonen und kleine Firmen kostenlos, größere
Firmen brauchen eine Lizenz. Bedingungen: https://www.remotion.dev/license
