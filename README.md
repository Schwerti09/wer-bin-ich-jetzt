# Wer bin ich jetzt?

**Mit Beleg. Ohne Schönreden.** Übersetzt Berufserfahrung in die Sprache des Arbeitsmarkts. Jede Aussage zeigt, aus welchem Satz der Person sie stammt, und trägt eine Evidenzstufe (● Beleg · ◆ Einschätzung · ○ Offen).

## Agenten-Start — vor jeder Aufgabe verpflichtend

Jeder neue Chat, Agent, Modell- oder Account-Wechsel liest zuerst vollständig:

1. AGENTS.md
2. cpt.md
3. CLAUDE.md
4. MASTERPLAN_2035_MONETARISIERUNG.md
5. README.md

Danach den aktuellen Branch, Commit, vorhandene Änderungen, betroffene Quellcode-Dateien und Tests prüfen. Am Ende jeder Aufgabe cpt.md mit dem neuen Stand und der Übergabe aktualisieren. Details stehen in AGENTS.md.

## Was drin ist

| Teil | Datei |
|---|---|
| Oberfläche (vanilla HTML/CSS/JS, kein Build) | index.html, assets/ |
| Geprüfte Fakten mit Quelle + Abrufdatum | data/facts.json |
| 6 Personas, 3 davon mit vorab erstellter Beispielauswertung | data/demo.json |
| Live-Auswertung (Claude) mit Validator | netlify/functions/auswerten.mjs → /api/auswerten |
| Regel-Checks | node tests/regeln.mjs |
| Projektzielbild 2035 und Monetarisierung | MASTERPLAN_2035_MONETARISIERUNG.md |
| Phase-A-Bestandsaufnahme und Sicherheits-Backlog | PHASE_A_AUDIT.md |
| Agentenregeln und Projektgedächtnis | AGENTS.md, cpt.md |

Die Beispiele laufen ohne Server und ohne API-Key. Eigene Eingaben brauchen die Live-Auswertung.

## Deployment-Regel

Änderungen werden auf einem Arbeits-Branch gesammelt. Keine Zwischen-Deployments oder unnötigen Deploy-Previews. Erst nach vollständiger Umsetzung, Prüfung und Freigabe wird das gesamte Paket gemeinsam nach `main` übernommen und einmal produktiv deployed.

## Deploy auf Netlify

1. Netlify → Add new site → Import from GitHub → dieses Repo wählen. Build-Command leer lassen, Publish directory .
2. Site configuration → Environment variables:
   - ANTHROPIC_API_KEY = dein Key
   - ANTHROPIC_MODEL = aktueller Claude-Modellname aus der Anthropic-Doku
3. Deploy. Ohne die Variablen zeigt die Seite einen freundlichen Hinweis, die Beispiele funktionieren trotzdem.

Lokal: npx netlify dev (Node 20 oder neuer).

## Vor Livegang

- impressum.html vollständig ausfüllen (aktuell Platzhalter).
- Datenfluss, Auftragsverarbeitung und Aufbewahrung bei Anthropic prüfen und korrekt beschreiben.
- Rate-Limit und Kostenkontrolle ergänzen.
- Jobsuche-Link-Format arbeitsagentur.de/jobsuche/suche?was= einmal manuell testen.

Regeln für alle Änderungen: siehe AGENTS.md und CLAUDE.md.
