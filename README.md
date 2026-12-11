# Wer bin ich jetzt?

**Mit Beleg. Ohne Schönreden.** Übersetzt Berufserfahrung in die Sprache des Arbeitsmarkts. Jede Aussage zeigt, aus welchem Satz der Person sie stammt, und trägt eine Evidenzstufe (● Beleg · ◆ Einschätzung · ○ Offen).

## Was drin ist
| Teil | Datei |
|---|---|
| Oberfläche (vanilla HTML/CSS/JS, kein Build) | `index.html`, `assets/` |
| Geprüfte Fakten mit Quelle + Abrufdatum | `data/facts.json` |
| 6 Personas, 3 davon mit vorab erstellter Beispielauswertung | `data/demo.json` |
| Live-Auswertung (Claude) mit Validator | `netlify/functions/auswerten.mjs` → `/api/auswerten` |
| Regel-Checks R1–R7 | `node tests/regeln.mjs` |

Die Beispiele laufen ohne Server und ohne API-Key. Eigene Eingaben brauchen die Live-Auswertung.

## Deploy auf Netlify
1. Netlify → **Add new site** → **Import from GitHub** → dieses Repo wählen. Build-Command leer lassen, Publish directory `.`.
2. **Site configuration → Environment variables**:
   - `ANTHROPIC_API_KEY` = dein Key
   - `ANTHROPIC_MODEL` = aktueller Claude-Modellname aus der Anthropic-Doku
3. Deploy. Ohne die Variablen zeigt die Seite einen freundlichen Hinweis, die Beispiele funktionieren trotzdem.

Lokal: `npx netlify dev` (Node ≥ 20).

## Vor Livegang
- `impressum.html` ausfüllen (Platzhalter).
- Auftragsverarbeitung/Aufbewahrung bei Anthropic prüfen und verlinken.
- Rate-Limit ergänzen (z. B. Netlify Edge oder Upstash).
- Jobsuche-Link-Format `arbeitsagentur.de/jobsuche/suche?was=` einmal manuell testen.

Regeln für alle Änderungen: siehe `CLAUDE.md`.
