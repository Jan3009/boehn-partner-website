# Böhn & Partner – Website und Kunden-Demos

Vor inhaltlicher Arbeit `PROJEKT-KONTEXT.md` lesen (Positionierung,
Zielgruppe, Design-System, offene Punkte). Bei Widersprüchen oder fehlenden
Infos beim Nutzer nachfragen statt anzunehmen.

## Aufbau

- Root (`index.html`, `leistungen.html`, …, `style.css`, `main.js`): eigene
  Website böhnpartner.de, statisches HTML, GitHub Pages "Deploy from branch".
- `demo-vorlage/`: Astro-Projekt für Kaltakquise-Demos, baut nach `demo/`
  (Build-Ausgabe wird committet, `demo/_astro/` enthält gehashte Bundles).

## Feste Regeln

- böhnpartner.de spricht mit „Du“, Kunden-Demos mit „Sie“.
- Keine erfundenen Zahlen, Bewertungen oder Referenzen – nirgends.
- Zwei Orange-Töne (`#C2541F` auf hell, `#F4A65C` auf dunkel) bewusst
  getrennt halten (Kontrast).
- Vor jedem Push mit geändertem HTML: Skill `seiten-check`.

## Projekt-Skills (`.claude/skills/`)

| Skill | Wofür |
|---|---|
| `kaltakquise-demo` | Neue Demo bauen / bestehende überarbeiten |
| `seiten-check` | Fehlende Bundles, Medien, Mobil-Layout vor dem Push prüfen |
| `medien-optimieren` | Fotos/Videos/Favicons web-tauglich machen |
| `marktluecken-finder` | Geschäftsideen finden, belegen, kritisch prüfen, präsentieren |
| `boehn-partner-marke` | Eigene Materialien (Angebote, Präsentationen, Social Media) im CI |
| `frontend-design` | Eigenständige Designs ohne KI-Template-Look (von github.com/anthropics/skills) |
| `canvas-design` | Plakate, Social-Media-Grafiken als PNG/PDF (anthropics/skills) |
| `mcp-builder` | Tools/Anbindungen an externe Dienste (MCP-Server) bauen (anthropics/skills) |
| `webapp-testing` | Web-Apps mit Playwright testen (anthropics/skills) |

Allgemeine Arbeitsweise-Skills: `systematic-debugging`, `verification-before-completion`,
`receiving-code-review`, `doc-coauthoring` – Herkunft siehe `.claude/skills/QUELLEN.md`.
