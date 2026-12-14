---
name: seiten-check
description: Prüft böhnpartner.de oder eine Kaltakquise-Demo vor dem Commit/Push auf genau die Fehler, die hier schon live gegangen sind - nicht committete CSS-Bundles (ungestylte Seite), fehlende Bilder, MP4 ohne faststart, fehlendes noindex/viewport, horizontales Scrollen auf dem Handy, 404s und JS-Fehler. Nutzen nach jedem Demo-Build, nach Mobile-Fixes und immer vor einem Push, der HTML unter demo/ oder im Root ändert.
---

# Seiten-Check

## Warum es diesen Skill gibt

In der Historie sind mehrfach dieselben Fehler live gegangen:

| Fehler | Folge | Commits |
|---|---|---|
| Neues CSS-Bundle unter `demo/_astro/` nicht mit `git add` erfasst | Live-Seite komplett ungestylt | 503c14f, f119944 |
| Video ohne `faststart` | Hero-Video spielt mobil nicht | 29689f7 |
| Mobile-Layout nicht geprüft | ~10 Folge-Commits mit Mobile-Fixes | 21f6e2a, 530f883, 315fe5f, … |

## Ablauf

1. **Erst `git add`**, dann prüfen – das Skript meldet alles, was referenziert,
   aber nicht in Git ist (genau der „CSS vergessen“-Fehler):
   ```bash
   git add demo/                     # bzw. die geänderten Dateien
   node .claude/skills/seiten-check/check.mjs demo/<slug> --browser
   ```
   - Hauptseite: `node .claude/skills/seiten-check/check.mjs . --browser`
   - Ohne `--browser` nur die schnellen Datei-Checks (Sekunden).
2. **Exit-Code 1 = nicht pushen.** Jeden `FEHLER` beheben, dann erneut laufen lassen.
   `WARNUNG` bewerten (z. B. großes Bild -> Skill `medien-optimieren`).
3. **Screenshots ansehen** (`.claude/seiten-check-output/*-mobil.png` und
   `*-desktop.png`, per Read-Tool). Speziell auf dem Handy achten auf:
   Hero-Zuschnitt (eingebrannte Bildtexte abgeschnitten?), Header-Höhe,
   Button-Größe, Lücken unter dem Menü, Lesbarkeit der Schmuckschrift.
4. Dem Nutzer das Ergebnis kurz berichten (Fehler gefunden/behoben, was in
   den Screenshots auffiel). Der Ausgabeordner ist per `.gitignore`
   ausgeschlossen und wird nicht committet.

## Grenzen (ehrlich benennen)

- Screenshots zeigen nur den ersten Bildschirm, nicht die ganze Seite. Für
  einen Bereich weiter unten eigenes kurzes Playwright-Skript mit `scrollIntoView`.
- Prüft maximal 12 Seiten im Browser.
- Kein Ersatz für einen Blick auf einem echten Handy (iOS-Safari-Eigenheiten
  wie Autoplay-Regeln werden von Chromium nicht abgebildet).
- Der Server bildet nur die Repo-Struktur nach, nicht GitHub Pages selbst
  (Weiterleitungen, Groß-/Kleinschreibung auf dem Live-Server).
