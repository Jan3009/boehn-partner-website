---
name: kaltakquise-demo
description: Neue unverbindliche Website-Demo für einen Kaltakquise-Lead (Handwerker, regionaler Dienstleister) bauen oder eine bestehende Demo unter demo/ überarbeiten - Recherche, Wahl zwischen YAML-Mehrseiter und eigenständigem One-Pager, Texte, Fotos, Build, Prüfung, Commit. Nutzen bei "Demo für <Betrieb>", "Entwurf für Kaltakquise", "neue Kunden-Demo", oder Änderungen an demo-vorlage/.
---

# Kaltakquise-Demo

Grundlage: `demo-vorlage/README.md` (technischer Ablauf) und
`PROJEKT-KONTEXT.md` (Positionierung, Zielgruppe). Beide zuerst lesen. Dieser
Skill ergänzt sie um die Lehren aus den bisherigen Demos.

## 1. Vorab klären (Rückfrage, falls offen)

- **Zielgruppe passt?** Keine Ärzte, Heilpraktiker, Physios, Apotheken,
  Anwälte, Steuerberater, Finanz-/Versicherungsberater, Bestatter,
  Nahrungsergänzung (siehe PROJEKT-KONTEXT). Bei solchen Leads nachfragen,
  bevor gebaut wird.
- **Welche Bauart?**

  | | YAML-Mehrseiter (`src/content/demos/<slug>.yaml`) | Eigenständiger One-Pager (`src/pages/<slug>.astro`) |
  |---|---|---|
  | Aufwand | 30–50 Min. | deutlich mehr |
  | Look | Preset (editorial, schwarzgold, kontrast, kontrast-dunkel) + Akzentfarbe | komplett eigenes Design, Farben aus dem echten Logo |
  | Gut für | schnelle Masse, Betriebe ohne starke Marke | Leads mit Logo/Branding, oder wenn "komplett neues Design" gewünscht |
  | Beispiele | malerbetrieb-mueller, walsroder-doener | fliesen-hoelscher, fliesen-yildiz-emmerich |

  Ohne Vorgabe: Empfehlung mit kurzer Begründung geben, nicht stillschweigend wählen.

## 2. Recherche (nur öffentliche Quellen, Quellen im Code-Kommentar notieren)

Google-Unternehmensprofil, eigene Facebook-/Instagram-Seite, alte Website
(bei toter Domain: Wayback Machine). Im Kopfkommentar der Seite festhalten:
Datum, Quellen, was übernommen wurde (Vorbild: `fliesen-hoelscher.astro`).

## 3. Inhalt – harte Regeln

- **Nichts erfinden**: keine Bewertungen, Sterne, Kundenzahlen, Jahre,
  Zertifikate, Zitate, die nicht belegbar sind. Fehlt etwas -> weglassen oder
  sichtbarer Platzhalter. (Es ist eine Demo im Namen eines echten Betriebs.)
- **Ansprache auf Kunden-Demos: „Sie“** (so in allen bisherigen Demos).
  „Du“ gilt nur für böhnpartner.de selbst.
- **Keine doppelten Bindestriche „--“** in sichtbarem Text (Commit 5616b3a).
  In Code-Kommentaren ok.
- **Fotos**: nur eigene des Betriebs (Google-Profil, eigene Social-Media).
  Keine Stockfotos, keine Fotos vom alten Webdesigner ungeprüft. Fehlt ein
  Foto -> `src` weglassen (Platzhalter). Vorher Skill `medien-optimieren`.
- Kein Logo vorhanden -> Wortmarke, keine erfundenen Symbole.

## 4. Design

Für eigenständige One-Pager den Skill `frontend-design` nutzen
(Plan -> gegen Brief prüfen -> bauen -> per Screenshot kritisieren).
Farben aus dem echten Logo / Fahrzeug / Visitenkarte ableiten, Kontrast
prüfen (WCAG AA). Bei YAML-Demos:

- **Geteilte Presets in `presets.ts` nie umdefinieren**, wenn andere Demos sie
  nutzen – sonst ändert der nächste Build still deren Look (so passiert bei
  walsroder-doener, siehe ffa96fe). Stattdessen neues Preset anlegen oder
  per-Demo-Override (bg/surface/dark) in der YAML.
- **Mobil zuerst denken**: Hero-Zuschnitt (eingebrannter Bildtext!),
  Header-Höhe, Telefon-Button im mobilen Header, Menü nach dem Scrollen,
  gepinnte Scroll-Animationen (GSAP) auf Mobil deaktivieren.
- Favicon aus dem Logo erzeugen (`medien-optimieren`).

## 5. Build, Prüfen, Commit

```bash
cd demo-vorlage && npm install && npm run build && cd ..
git status --short demo/            # neue CSS-Bundles unter demo/_astro/ sichtbar?
git add demo/ demo-vorlage/
node .claude/skills/seiten-check/check.mjs demo/<slug> --browser
```

- **Ein Build baut ALLE Demos neu.** `git diff --stat demo/` ansehen: ändern
  sich andere Demos unerwartet (nicht nur Bundle-Hashes), erst klären warum.
- Verwaiste alte Bundles in `demo/_astro/` dürfen weg, aber nur, wenn
  `seiten-check` für alle Demos danach 0 Fehler meldet
  (`node .claude/skills/seiten-check/check.mjs demo`).
- Commit-Nachricht nach Muster: „Add bespoke <Betrieb> one-pager
  (Kaltakquise-Demo)“ bzw. „Add <Betrieb> demo site“, Quellen im Body.

## 6. Abschluss an den Nutzer

- Link: `https://böhnpartner.de/demo/<slug>/` (live erst nach Merge/Deploy).
- Was übernommen wurde und woher, was bewusst weggelassen/Platzhalter ist.
- Offene Punkte (fehlende Fotos, unklare Leistungen), die im Gespräch mit dem
  Betrieb zu klären sind.
