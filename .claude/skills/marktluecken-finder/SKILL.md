---
name: marktluecken-finder
description: Systematisch Geschäftsideen und Marktlücken für Böhn & Partner finden, belegen, kritisch prüfen und als Entscheidungsvorlage präsentieren - Ziel sind wiederkehrende, gut verkaufbare Umsätze (B2B um 500-1.000 EUR pro Kunde und Monat, aber auch Endkunden-Produkte mit vielen kleineren Abos), umsetzbar von zwei Gründern mit Claude. Nutzen bei "Ideen für neue Projekte", "Marktlücke", "was könnten wir verkaufen", "Nebeneinkommen aufbauen", "neues Produkt/Angebot", oder um eine konkrete Idee auf Tragfähigkeit zu prüfen.
---

# Marktlücken-Finder

Ziel ist **nicht** eine lange Ideenliste, sondern 3–5 belegte, kritisch
geprüfte Chancen, von denen jede in wenigen Wochen am echten Markt getestet
werden kann. Lieber eine langweilige Idee mit zahlenden Kunden als eine
spannende ohne.

Grundregeln (gelten in jeder Phase):
- **Nichts erfinden.** Jede Marktaussage (Preise, Anbieter, Gesetzesfristen,
  Marktgrößen) mit Quelle und Abrufdatum. Was geschätzt ist, steht als
  „Annahme“ da. Keine Fantasie-Marktgrößen („Milliardenmarkt“).
- **Gesetzesfristen und Pflichten immer live nachprüfen** (WebSearch, Primärquelle
  wie BMF, BMJ, Bundesanzeiger, EUR-Lex) – Termine verschieben sich oft.
- Kritisch statt begeistert: jede Idee bekommt einen „Advocatus Diaboli“.

## Phase 0 – Ausgangslage klären

Feste Fakten aus `PROJEKT-KONTEXT.md` lesen (Zielgruppe, ausgeschlossene
Branchen, Fixkosten, Stärken). Dazu den Nutzer fragen, falls noch nicht
bekannt (in einer Nachricht, max. 4 Fragen):

1. Zeit pro Woche (beide zusammen) für das neue Projekt?
2. Startbudget, das verloren gehen dürfte?
3. Wie viel Betreuung/Service ist ok (Kundentermine, Telefon), oder soll es
   möglichst automatisch laufen?
4. Gibt es Themen, die sie reizen oder ausdrücklich nicht?
5. Nur Unternehmen als Kunden, oder auch Endkunden (B2C)? Standard: beides prüfen.
   Bei B2C statt „Nutzen ≥ 3× Preis“ prüfen: Wie wird das Produkt günstig gefunden
   (Reichweite, Suche, Social Media), und wie viele zahlende Nutzer braucht es für das Ziel?

Bekannte Stärken/Kanäle, die Ideen bevorzugt nutzen sollen:
- Direkter Zugang zu Handwerksbetrieben und regionalen Dienstleistern
  (Kaltakquise, Demos, Region Walsrode / Niedersachsen)
- Websites, Google-/Meta-Ads, Tracking, Social-Media-Redaktionspläne
- Mit Claude schnell Software bauen (Web, Python, Automatisierung, Bots)
- Erfahrung mit Datenanalyse/Backtesting (Trading-Bot-Projekt)

Ausschlüsse übernehmen: keine Heilberufe, Rechts-/Steuerberatung, Finanz-/
Anlageberatung, Versicherungen und keine Ideen, die eine Erlaubnis oder
Zulassung voraussetzen. Keine Ideen, die vom Kunden echte Haftung für
Rechtssicherheit verlangen, ohne dass ein Fachanbieter dahintersteht.

## Phase 1 – Signale sammeln (Recherche)

Mit WebSearch (für Fristen, Preise, aktuelle Entwicklungen Modus „extended“)
und gezielten Seitenabrufen. Pro Quelle notieren: was, wer, Link, Datum.
Mindestens 4 der folgenden Signalarten abdecken:

| Signal | Wo suchen | Was es verrät |
|---|---|---|
| Neue Pflichten / Fristen | Bundesgesetze, Kammern (HWK, IHK), Verbände | Betriebe müssen handeln, ob sie wollen oder nicht |
| Wiederkehrende Stellenanzeigen | Jobportale: „Bürokraft Handwerk“, „Disponent“, „Social Media Teilzeit“ | Aufgaben, für die Betriebe heute Gehalt zahlen |
| Beschwerden über bestehende Tools | Bewertungsportale (OMR Reviews, Capterra, App-Stores), Foren, Reddit | Konkrete Lücken bei Anbietern, oft mit Zitaten |
| Was Kunden selbst erzählen | Gespräche aus der Kaltakquise, Rückfragen von Bestandskunden | Am wertvollsten – beim Nutzer aktiv nachfragen |
| „Langweilige“ Dienstleister mit Abo | Branchenverzeichnisse, Anbieterlisten | Zeigt, dass Betriebe für so etwas monatlich zahlen |
| Engpässe der Branche | Fachkräftemangel, Terminchaos, Angebotserstellung, Dokumentation | Wo Zeit verbrennt |

Ausgangsfragen, die sich bewährt haben:
- Wofür bezahlt ein Handwerksbetrieb heute schon jeden Monat einen Menschen
  oder Dienstleister, was sich zu 70 % automatisieren ließe?
- Welche Aufgabe macht der Chef abends am Küchentisch, obwohl er sie hasst?
- Wo verliert der Betrieb nachweislich Geld (verlorene Anfragen, nicht
  nachgefasste Angebote, vergessene Wartungstermine, schlechte Bewertungen)?

## Phase 2 – Rohideen bilden und filtern

Aus den Signalen 10–15 Rohideen bilden. Jede muss in einem Satz sagen:
**Für wen** – **welches Problem** – **wie gelöst** – **was es kostet**.

Harte Ausschlusskriterien (eins erfüllt = raus):
- Kein klarer Entscheider mit Budget beim Kunden
- Nutzen für den Kunden nicht in Euro oder Stunden ausdrückbar
- Ein etablierter Anbieter löst es bereits gut und günstig, und es gibt
  keinen klaren Grund, warum Kunden wechseln sollten
- Für zwei Leute nicht in ~8 Wochen als testbare erste Version baubar
- Fällt unter die Ausschlüsse aus Phase 0
- **„Hans-und-Franz-Test“ nicht bestanden**: Kann ein Laie oder Wettbewerber
  das Kernangebot mit kostenlosen oder billigen Tools (Baukästen, Meta-Ads,
  ChatGPT, Formulare) an einem Nachmittag nachbauen, fliegt die Idee raus –
  auch wenn Agenturen heute Geld dafür nehmen. (Vom Nutzer am 16.12.2026 so
  begründet, als er „Bewerbungs-Autopilot“ verworfen hat.) Es muss einen
  echten Schutzwall geben: eigene Daten, schwierige Technik, tiefe Anbindung
  an Branchensoftware, Netzwerkeffekt, Hardware, seltenes Fachwissen.

## Phase 3 – Bewerten

Verbleibende Ideen in einer Tabelle bewerten (1–5, Gewichtung in Klammern):

| Kriterium | Frage |
|---|---|
| Schmerz (×3) | Wie dringend und wiederkehrend ist das Problem? |
| Zahlungsbereitschaft (×3) | Ist 500–1.000 €/Monat durch den Nutzen gedeckt (Ziel: Nutzen ≥ 3× Preis)? |
| Zugang (×2) | Erreichen wir die Kunden über bestehende Kanäle? |
| Baubarkeit (×2) | Mit Claude + 2 Personen in Wochen statt Monaten? |
| Wiederkehrend (×2) | Natürlicher Grund für ein Monatsabo, nicht nur einmalige Leistung? |
| Schutzwall (×3) | Was hält Nachahmer und große Anbieter fern (eigene Daten, Technik, Integration, Netzwerkeffekt)? Service allein zählt nicht. |
| Risiko (×1, invers) | Haftung, Abhängigkeit von einer Plattform/API, Rechtliches |

Punktzahl ist eine Entscheidungshilfe, kein Ergebnis – Ausreißer begründen.

## Phase 4 – Advocatus Diaboli (pro Top-Idee Pflicht)

Für die besten 5 Ideen gezielt nach Gegenbeweisen suchen:
1. **Wer macht das schon?** Konkrete Anbieter mit Namen, Preis, Stärken und
   Schwächen (aus Bewertungen). „Keine Konkurrenz gefunden“ heißt meist:
   falsch gesucht oder kein Markt – genauer prüfen.
2. **Warum gibt es das noch nicht in gut?** Plausible Antwort nötig
   (zu kleine Nische für Große, neue Pflicht, neue Technik wie KI erst jetzt
   brauchbar, …).
3. **Warum sagt ein Kunde Nein?** Die drei wahrscheinlichsten Einwände.
4. **Was bricht uns das Genick?** (z. B. Plattform ändert API, Haftungsfall,
   Kunden kündigen nach 3 Monaten.)

Ideen, die das nicht überstehen, ehrlich aussortieren und im Ergebnis mit
Grund nennen – das schafft Vertrauen in die übrigen.

## Phase 5 – Ergebnis präsentieren

Als Dokument/Artefakt (nicht nur im Chat), auf Deutsch, Aufbau:

1. **Kurzfassung**: Top-3 in je 2 Sätzen + Empfehlung, womit man anfangen sollte und warum.
2. **Pro Idee** (eine Seite):
   - Problem und Zielkunde (konkret: „Dachdecker mit 5–20 Mitarbeitern“)
   - Belege mit Quellen
   - Wettbewerb mit Preisen, eigene Abgrenzung
   - Angebot: was genau, was ist Software, was Service
   - Preis und **Nutzenrechnung für den Kunden** (Annahmen offen gelegt)
   - Erste Version: Umfang, geschätzter Aufwand, Werkzeuge
   - Laufende Kosten und **Rechnung für uns**: Wie viele Kunden für 1.000 /
     3.000 / 5.000 € Gewinn im Monat? Betreuungsaufwand pro Kunde?
   - Risiken und Gegenargumente
3. **Aussortierte Ideen** mit je einem Satz, warum.
4. **Nächste Schritte zur Bestätigung (Validierung)**, bevor programmiert wird:
   - 10 Gespräche mit Zielkunden (Gesprächsleitfaden mitliefern: nach
     bisherigem Verhalten fragen, nicht „Würden Sie das kaufen?“)
   - Testseite/Angebot, das schon verkauft wird, bevor es fertig ist
     (Vorverkauf oder schriftliche Absichtserklärung)
   - **Abbruchkriterien** vorher festlegen (z. B. „weniger als 2 von 10
     wollen einen bezahlten Pilot -> Idee verwerfen“)

Ton: nüchtern, konkret, mit Zahlen und Quellen. Vor- und Nachteile nennen,
klare Empfehlung geben, Unsicherheiten benennen. Keine Erfolgsgarantien.

## Danach

Wenn der Nutzer sich für eine Idee entscheidet: Ergebnis der Prüfung in
`PROJEKT-KONTEXT.md` (Abschnitt „Neue Geschäftsideen“) kurz festhalten
(Idee, Datum, Entscheidung, Abbruchkriterien), damit spätere Sessions daran
anknüpfen und nicht dieselben Ideen neu prüfen.
