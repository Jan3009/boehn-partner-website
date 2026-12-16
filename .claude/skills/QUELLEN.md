# Herkunft der Skills

Externe Skills wurden vor der Installation vollständig gelesen (keine
Netzwerkzugriffe, keine Installationen, keine versteckten Anweisungen).
Zum Aktualisieren: Repo neu klonen, Diff lesen, erst dann übernehmen.

| Skill | Quelle | Stand |
|---|---|---|
| frontend-design, doc-coauthoring | github.com/anthropics/skills (Anthropic) | c82f95b, 14.12.2026 |
| mcp-builder, webapp-testing, canvas-design | github.com/anthropics/skills (Anthropic) | c82f95b, 16.12.2026 – webapp-testing um Node-Hinweis ergänzt; das Test-Skript von mcp-builder nennt ein altes Standardmodell, beim Aufruf aktuelles Modell angeben |
| systematic-debugging, verification-before-completion, receiving-code-review | github.com/obra/superpowers (MIT, Jesse Vincent) | 522986d, 14.12.2026 – Querverweis auf nicht installierten TDD-Skill angepasst |
| alle übrigen | selbst geschrieben für diese Projekte | – |

Bewusst NICHT übernommen (aus obra/superpowers): using-superpowers und
brainstorming (erzwingen Skill-Aufruf bzw. Brainstorming vor jeder Aufgabe –
bremst kleine Aufgaben aus), test-driven-development (zu starr für statische
Seiten), subagent-driven-development (viele parallele Agenten = teuer).
