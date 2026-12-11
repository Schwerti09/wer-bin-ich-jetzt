# CPT.md — Context & Project Transfer
**Projektgedächtnis für alle Chats, Modelle, Agenten und Konten**

Zuletzt aktualisiert: 11. Dezember 2026  
Repository: https://github.com/Schwerti09/wer-bin-ich-jetzt  
Hauptbranch: main

> Dieses Dokument ist die zentrale Übergabe. Vor jeder neuen Aufgabe, jedem neuen Chat und jedem Agenten-/Kontowechsel zusammen mit AGENTS.md, CLAUDE.md, README.md und MASTERPLAN_2035_MONETARISIERUNG.md neu lesen. Nicht aus Erinnerungen oder alten Chat-Zusammenfassungen arbeiten.

---

## 1. Projekt in einem Satz

**„Wer bin ich jetzt?“** übersetzt die Berufserfahrung eines Menschen in nachvollziehbare Arbeitsmarkt-Sprache, macht Veränderungen von Tätigkeiten verständlich und führt zu konkreten nächsten Schritten.

Markenversprechen: **Mit Beleg. Ohne Schönreden.**

Ziel ist ein Premium-Zukunfts- und Karriere-Cockpit mit einer visuellen Anmutung von 2035. Es darf modern und futuristisch wirken, muss aber ruhig, verständlich, zugänglich und inhaltlich ehrlich bleiben.

## 2. Produktprinzipien und rote Linien

- Menschen erhalten Orientierung und Werkzeuge zur Selbstreflexion. Die KI entscheidet nicht über ihren Wert oder ihre Zukunft.
- Jede wichtige Aussage wird als **Beleg**, **Einschätzung** oder **Offen** kenntlich gemacht.
- Belege brauchen eine gültige Fakten-ID und eine nachvollziehbare Quelle; persönliche Belege zeigen das tatsächliche Nutzerzitat.
- Zahlen nur mit geprüfter Faktenquelle.
- Aufgaben analysieren, nicht Menschen bewerten.
- Der Aufgabenbereich heißt „Kann KI heute schon übernehmen“, niemals „fällt weg“.
- Kein persönlicher Eignungs-Score, keine Rankingliste und keine Prozentprognose persönlicher Jobchancen.
- Lücken nicht verschweigen oder mit KI-Vermutungen füllen.
- Keine Vermarktung oder Weitergabe persönlicher Eingaben.
- Keine Nutzertexte in Logs, Browser-Storage oder Analytics.
- API-Keys ausschließlich serverseitig.
- Affiliate-Angebote neutral, passend und sichtbar als Werbung/Partnerangebot kennzeichnen.
- Keine Arbeitgeber-Auswahl- oder Beschäftigtenbewertungsfunktion aus dem Selbstorientierungsprodukt machen.

Verbindliche Details stehen in CLAUDE.md und AGENTS.md. Bei jeder Änderung müssen sie eingehalten werden.

## 3. Aktueller Stand im Repository

### Git und letzte Änderungen

- Hauptbranch: main.
- Der Projektcode wurde zuvor aus dem ZIP-Archiv in seiner ursprünglichen Struktur übernommen.
- Letzter verifizierter HEAD zu Beginn der Phase-A-Prüfung: `00ef09bf84c0b0425848314ee915e63193897133` auf `main`.
- Danach wurden der Phase-A-Prüfbericht angelegt und präzisiert sowie in README verlinkt; die Dokumentationscommits sind `dca3619c55a5b1c380fb23141678d724cfbdab1a`, `9c059b4a04d02a11221a2610d7a04401ed0ceb4d` und `655287e6562b82e6dfebcae3e8046367f1381ddb`.
- Durch diese Phase-A-Aufgabe wurde kein Produktcode geändert; die Website wurde nicht visuell umgebaut.
- Vor jeder neuen Aufgabe den tatsächlichen Branch und HEAD erneut bei GitHub prüfen. Der finale CPT-Update-Commit dieser Übergabe folgt auf `655287e6562b82e6dfebcae3e8046367f1381ddb`.

### Was bereits funktioniert bzw. im Code vorhanden ist

- Statische Frontend-Seite mit Vanilla HTML/CSS/JavaScript.
- Drei Texteingaben: bisherige Arbeit, Stolz/Erfolge und gern erledigte Tätigkeiten.
- Sechs Beispiel-Personas in data/demo.json; drei davon haben vorbereitete Beispielergebnisse.
- Kompetenzübersetzung: persönliches Zitat auf der einen Seite, Marktsprache auf der anderen.
- Aufgaben-Radar mit vier Bereichen:
  1. Kann KI heute schon übernehmen
  2. Verändert sich
  3. Wird wichtiger
  4. Bleibt bei dir
- Aufgabenbegründungen und Evidenzkennzeichnungen.
- Drei mögliche Berufswege mit Nähe-Einschätzung, Suchbegriffen und Prüfpunkten.
- Lücken und selbst erstellbare Beweisstücke.
- Wochenplan mit 30-Minuten-, 2-Stunden- und Wochenend-Schritt.
- Faktenbereich mit Quellen und Abrufdatum.
- Können-Karte zum Drucken bzw. als PDF.
- Serverseitige Netlify Function für die Live-Auswertung mit Anthropic/Claude und Validierung.

### Was NOCH NICHT implementiert ist

- Premium Future Work Designsystem / 2035-Visualisierung.
- Neue visuelle Startseite und geführte Mehrschritt-Eingabe.
- Interaktive Skill-Konstellation.
- Hochwertiges responsives Ergebnis-Cockpit.
- Gespeicherte Nutzerprofile oder Konten.
- Beweisstück-Portfolio mit dauerhaftem Fortschritt.
- Bezahlsystem, Premium-Dossier, 30-Tage-Pass.
- B2B-Verwaltung, Gruppenzugänge und Workshop-Ansicht.
- Affiliate-Integration und Partnernetzwerk.
- Ein vollständiges Produkt-Analytics-/Metriksystem.

**Ein Eintrag im Masterplan bedeutet nicht, dass diese Funktion schon im Code existiert.**

## 4. Technische Orientierung

Aktuelle Architektur:
- index.html — Hauptoberfläche.
- assets/styles.css — Gestaltung und responsive Regeln.
- assets/app.js — Frontend-Logik.
- data/facts.json — Faktenbasis.
- data/demo.json — Personas und Demo-Ergebnisse.
- netlify/functions/auswerten.mjs — serverseitige KI-Auswertung.
- netlify.toml — Deployment, Functions und Sicherheitsheader.
- tests/regeln.mjs — Regeltests.
- impressum.html — aktuell noch mit Platzhaltern, vor öffentlichem kommerziellem Einsatz prüfen und vervollständigen.

Setup:
- Kein Frontend-Build-System im aktuellen Projekt.
- Netlify Publish-Verzeichnis: .
- Netlify Functions: netlify/functions.
- Build-Command in Netlify leer lassen.
- Node.js 20 oder neuer für lokale Netlify-Entwicklung.
- Regeltest: `node tests/regeln.mjs`.
- Lokal: `npx netlify dev`.
- Netlify-Variablen für Live-Auswertung: ANTHROPIC_API_KEY und ANTHROPIC_MODEL.
- Secrets niemals in Git eintragen.

Datenschutz-Hinweis:
Die aktuelle Oberfläche schickt die drei Eingabetexte an die serverseitige Auswertungsfunktion; diese ruft Anthropic auf. Vor jeder Aussage zur Speicherung oder Nicht-Speicherung sind aktueller Code, Hosting-Logs, Anbieterbedingungen, Verträge und tatsächliche Verarbeitung zu prüfen. Nicht allein aus dem UI-Text ableiten, dass Daten nirgends gespeichert werden.

## 5. Zielbild 2035 — Designrichtung

**Premium Future Work, nicht Cyberpunk-Spielerei.**

- Dunkles Graphit und Navy als optionale Hauptoberfläche.
- Türkis/Cyan für Interaktion und Datenverbindungen, warme Akzente für persönliche Aussagen.
- Evidenzfarben immer zusammen mit Symbol und ausgeschriebenem Status.
- Große Typografie, klare Hierarchie, kurze Texte und viel Raum.
- Feine Layer, Lichtakzente und sanfte Übergänge.
- Skill-Konstellation als interaktive Darstellung von Berufserfahrung, Fähigkeiten, Aufgaben und möglichen Wegen.
- Aufgaben-Radar als hochwertige, zugängliche Visualisierung.
- Berufswege als nachvollziehbare Karten statt Rangliste.
- Lücken als umsetzbare Beweisstück-Aufgaben.
- Dossier als hochwertiger PDF-Export.
- Mobile-first, barrierearm, Tastaturbedienung und reduced-motion-Unterstützung.
- Keine schweren 3D-Abhängigkeiten nur für Dekoration. Performance und Lesbarkeit haben Vorrang.
- Lichtmodus und vorhandener Beamer-Modus nicht vergessen.

Vorgeschlagener Hero-Text aus dem Masterplan:
„Deine Erfahrung ist mehr wert, als dein Lebenslauf zeigt.“

## 6. Monetarisierung — Hypothesen, keine bestätigten Preise

Geschäftsmodell in dieser Reihenfolge testen:

1. **Kostenloser Einstieg:** Demo-Personas, eine begrenzte grundlegende Auswertung, Quellen und ein sinnvoller nächster Schritt. Gratisversion bleibt wertvoll.
2. **Premium-Dossier:** einmaliger Kauf für ein hochwertig aufbereitetes PDF, Können-Karte, Lebenslauf-/Profilformulierungen, Berufswege und Aktionsplan. Preis-Hypothesen: 6,90 €, 9,90 € oder 12,90 € — erst testen, nicht als fest beschlossene Preise behandeln.
3. **30-Tage-Neustart-Pass:** erst nach Umsetzung wiederkehrender Funktionen. Preis-Hypothese: 19,90–29,90 €.
4. **B2B-Pilot/Lizenzen:** Bildungsträger, Outplacement, Transfergesellschaften, Beratung, Weiterbildung. Test-Pilot etwa 10–15 Teilnehmer; Preis-Hypothese 490–990 € pro Pilot. Zahlungsbereitschaft und Betreuungsaufwand messen.
5. **Weiterbildungs-Affiliate:** passende Angebote zu erkannten Kompetenzlücken, kostenlose Lernangebote zuerst, klare Werbekennzeichnung, keine provisionsgetriebene Rangfolge.
6. **Menschliche Beratung vermitteln:** nur mit explizitem Opt-in und transparenter Vergütung.

Keine Bannerwerbung, kein Datenverkauf, keine bezahlte Rangliste, keine Angst- oder Jobverlust-Versprechen.

Vor Preisen und Wachstumsaussagen zuerst messen:
- KI-Kosten pro Analyse.
- Zahlungs-/Support-/Erstattungskosten.
- Nettoerlös und Deckungsbeitrag.
- Conversion vom kostenlosen Einstieg zum Kauf.
- B2B-Aufwand und Verlängerungsbereitschaft.

## 7. Umsetzung in verbindlicher Reihenfolge

### Phase A — Fundament und Vertrauensbasis
- Impressum-/Datenschutz-Platzhalter identifizieren und vor Livebetrieb klären.
- Tatsächlichen Datenfluss und Anbieterbedingungen prüfen.
- Rate-Limit, Missbrauchsschutz, Zeitlimits und KI-Kostenkontrolle ergänzen.
- Regeltests und Sicherheitsprüfungen erweitern.
- Basisfunktionen und Mobilansicht prüfen.

### Phase B — Visueller Neustart 2035
- Designsystem und Typografie.
- Neue Startseite/Hero.
- Geführte Eingabe.
- Skill-Konstellation.
- Ergebnis-Cockpit und Aufgaben-Radar.
- Berufswege, Beweisstück-Board, Wochenplan.
- Professioneller PDF-/Dossier-Export.
- Mobile, Accessibility und Performance.

### Phase C — Erste bezahlte Funktion
- Premium-Dossier als erstes Bezahlprodukt.
- Checkout und serverseitige Berechtigungsprüfung.
- Preise mit kleinen Tests untersuchen.
- KI-Kosten im Verhältnis zum Erlös erfassen.

### Phase D — B2B-Pilot
- Beratungs-/Bildungsträger-Demo.
- Kleine bezahlte Gruppe.
- Rollen, Datenschutz und aggregierte Gruppenübersicht.
- Lizenzpreis anhand des tatsächlichen Aufwands kalkulieren.

### Phase E — Partnernetzwerk und Wachstum
- Gute Weiterbildungspartner kuratieren.
- Affiliate transparent integrieren.
- Optionale Vermittlung menschlicher Beratung.
- Verifizierte Stellenangebote erst nach Prüfung der Datenquelle und Nutzungsrechte.

## 8. Nächste konkrete Aufgabe

**Empfohlener nächster Schritt:** Das erste Phase-A-Härtungspaket umsetzen: Datenschutzaussagen korrigieren, Zitatprüfung samt Regressionstest reparieren und den öffentlichen KI-Endpunkt mit Request-Größe, Rate-Limit sowie Kosten- und Laufzeitgrenzen absichern. Das Impressum kann erst vollständig werden, wenn der Betreiber die korrekten Anbieter- und Kontaktdaten liefert.

Der Auftraggeber kann die Reihenfolge jederzeit ändern. Bei einer ausdrücklichen neuen Anweisung wird die gewünschte Priorität angepasst.

## 9. Übergabeprotokoll — bei jeder abgeschlossenen Aufgabe aktualisieren

Jeder Agent ergänzt diesen Abschnitt am Ende seiner Arbeit, ohne die vorherige Historie zu löschen:

### Letzter Abschluss
- Datum: 11.12.2026
- Erledigt: Masterplan für Design, Produkt und Monetarisierung erstellt und in MASTERPLAN_2035_MONETARISIERUNG.md abgelegt.
- Erledigt: AGENTS.md, cpt.md und .github/copilot-instructions.md angelegt; CLAUDE.md und README.md auf die verbindliche Lesereihenfolge umgestellt.
- Der Gedächtnis-Einbau wurde im Commit 94acab7776b947b1df43edea794323fffebc8ede auf main gespeichert und anschließend im Branch-Baum verifiziert.
- Geänderte Produktdateien: keine Website-Codeänderung; nur Agentenregeln, Projektgedächtnis und Einstiegshinweise.
- Tests: In diesem Dokumentationsschritt nicht erneut ausgeführt, da keine Produktlogik geändert wurde.
- Nächster Schritt: Phase A — technische Bestandsaufnahme und Sicherheits-/Vertrauens-Backlog konkretisieren.


### Phase-A-Abschluss — 11.12.2026
- Auftrag: Phase A aus dem Masterplan als technische Bestandsaufnahme und Sicherheits-/Vertrauens-Backlog konkretisieren.
- Erledigt: `PHASE_A_AUDIT.md` erstellt und mit Prioritäten P0/P1/P2 ergänzt; in `README.md` verlinkt.
- Branch: `main`. Ausgangs-HEAD dieser Prüfung: `00ef09bf84c0b0425848314ee915e63193897133`; Dokumentationscommits vor diesem CPT-Update: `dca3619c55a5b1c380fb23141678d724cfbdab1a`, `9c059b4a04d02a11221a2610d7a04401ed0ceb4d`, `655287e6562b82e6dfebcae3e8046367f1381ddb`.
- Geänderte Dateien in dieser Phase: `PHASE_A_AUDIT.md`, `README.md`, dieses `cpt.md`. Keine Produktdatei geändert.
- Tests mit Node.js v22.16.0: `node tests/regeln.mjs` grün; `node --check assets/app.js` grün; `node --check netlify/functions/auswerten.mjs` grün; beide JSON-Dateien parsebar.
- Zusatzprüfung: Der Zitatvalidator akzeptiert reproduzierbar einen erfundenen Zitat-Endteil, wenn nur die ersten 25 Zeichen passen. Dieser Fehler ist im Prüfbericht dokumentiert.
- Wichtige offene Punkte: pauschale „Wir speichern sie nicht“-Aussage passt nicht zur dokumentierten Provider-Verarbeitung; Impressumsplatzhalter; kein Rate-Limit/Kostenlimit; Request-Byte-Grenze fehlt; Aufgaben-Automatisierung und Berufsprognose sind in einzelnen Demo-Fakten nicht sauber getrennt; KI-Ausgabevalidierung ausbauen.
- Nicht geprüft: Live-Deployment, Netlify-Tarif/Logs/Settings, Anthropic-Vertrag/Workspace, reale API-Anfrage, mobile Browserprüfung und lokaler Arbeitsbaum des Projektinhabers.
- Nächster konkreter Schritt: erstes Phase-A-Härtungspaket umsetzen (Datenschutzaussagen, strikte Zitatprüfung mit Regressionstest, Request-Größe, Rate-Limit sowie Kosten-/Laufzeitgrenzen). Impressumsangaben erst nach Bereitstellung echter Betreiberinformationen ergänzen.

### Vorlage für die nächste Übergabe
- Datum:
- Agent/Modell (optional):
- Auftrag:
- Erledigt:
- Dateien geändert:
- Tests/Befehle + Ergebnis:
- Commit/Branch:
- Offene Punkte/Risiken:
- Nächster konkreter Schritt:

---

## 10. Projektdateien zum Einstieg

- AGENTS.md — verpflichtender Arbeitsablauf für alle Agenten.
- cpt.md — dieses Projektgedächtnis und die Übergabe.
- CLAUDE.md — Projektregeln und Evidenzregeln.
- MASTERPLAN_2035_MONETARISIERUNG.md — vollständiges Zielbild und Geschäftsmodell.
- PHASE_A_AUDIT.md — technische Bestandsaufnahme, verifizierte Prüfergebnisse und priorisierter Sicherheits-/Vertrauens-Backlog.
- README.md — Setup, Tests und Deployment.


### Härtungspaket Phase A — Arbeitsstand 11.12.2026
- Auftrag: Erstes Sicherheits- und Vertrauenspaket vorbereiten. Aktuelle Deployment-Vorgabe des Projektinhabers: Änderungen nur gebündelt ausliefern, keine Zwischen-Deployments und keine unnötigen Netlify-Previews.
- Arbeits-Branch: `hardening/phase-a-bundle`, von `main` abgeleitet. Ausgangsstand: `ce3baaeb2d557f09b0b5a2464ff587731bec5137`.
- Vorbereitet/angepasst: `netlify/functions/auswerten.mjs` (strikte Zitatprüfung, Aufgaben-/Fakten-Klassifikation, Request-Byte- und Feldgrenzen, Content-Type-Prüfung, Netlify-Rate-Limit, ein KI-Aufruf statt möglichem Retry, niedrigere Token-/Zeitgrenzen, striktere Schema-Prüfung); `index.html` und `impressum.html` (Datenschutzaussagen und Evidenzversprechen präzisiert); `data/demo.json` (Berufsprognose nicht mehr als Beleg für Aufgabenautomatisierung); `tests/regeln.mjs` (Regressionstest); `AGENTS.md` und `README.md` (gebündelte Deployment-Regel); `PHASE_A_AUDIT.md` (Umsetzungsstatus).
- Tests: Die vollständige Regeltest-Datei wurde im V8-Prüfumfeld mit den aus GitHub gelesenen Quell-/JSON-Dateien ausgeführt; Ausgabe: `✓ Alle Regel-Checks grün`. Frontend- und Function-Syntax wurden zusätzlich geparst, `data/facts.json` und `data/demo.json` erfolgreich als JSON gelesen. Der exakte lokale Node-Befehl und Netlify-Runtime-/Browser-Tests stehen noch aus.
- Wichtige Einschränkung: Netlify-Code-Rate-Limit ist als fünf Requests pro IP/Domain und 60 Sekunden konfiguriert; konkrete Aktivierung und Verhalten müssen nach Deploy im Netlify-Konto geprüft werden. Keine harte monatliche Ausgabensperre implementiert.
- Datenschutz: Der Text beschreibt jetzt die Übermittlung an Netlify und Anthropic sowie die ungeprüften Anbieterfristen. Vollständige Datenschutzerklärung und Impressum bleiben offen, weil Betreiber-/Vertragsangaben fehlen.
- Noch nicht erledigt: Vollständige Prüfung aller KI-Ausgabefelder, Laufzeit- und Browser-/Mobiltests, Netlify-Liveprüfung, finale Datenschutzprüfung.
- Deployment: Nichts auf `main` übernommen. Kein Produktions-Deploy ausgelöst.
- Nächster konkreter Schritt: Den gesamten Branch mit dem lokalen Node.js-Projektsetup prüfen (`node tests/regeln.mjs`, `node --check` für Frontend und Function); danach Netlify-Rate-Limit und Body-Handling im Testkontext verifizieren. Erst dann das Paket zur gemeinsamen Übernahme vorbereiten.


### Härtungspaket Phase A — Review-Fortschreibung 11.12.2026
- Arbeits-Branch: `hardening/phase-a-bundle`; Ausgangsstand `ce3baaeb2d557f09b0b5a2464ff587731bec5137` auf `main`.
- Aktueller Branch-Stand nach den Review-Korrekturen: `3c6a40bb06ee49baad2038ab824ab3b6406b09b2`. `main` wurde nicht verändert; es wurde kein Produktions-Deploy ausgelöst.
- Umgesetzt/überarbeitet: vollständige normalisierte Zitatprüfung (max. 12 Wörter); strengere Schema- und Pflichtfeldprüfung; reines JSON-Parsing; maximal ein Anthropic-Aufruf pro Analyse; 1.800 Output-Tokens und 20-Sekunden-Timeout; 8-KiB-Request-Grenze, JSON-Content-Type und 600-Zeichen-Grenze je Eingabefeld; Netlify-Rate-Limit 5 Requests pro IP/Domain und 60 Sekunden; getrennte Evidenz für Skill-Trends und Aufgaben-Automatisierung.
- Datenschutz: Startseite und Impressum/Datenschutzentwurf erklären die Übermittlung an Netlify und Anthropic. Die pauschale Behauptung, dass nichts gespeichert oder protokolliert werde, wurde aus dem Entwurf entfernt. Das Impressum bleibt unvollständig; Betreiberangaben und echte Vertrags-/Provider-Einstellungen fehlen weiterhin.
- Demo-Daten: Kassierer-Berufsprognose nicht mehr als Beleg für die technische Automatisierbarkeit der Kassenaufgabe; globale Pflege-Berufsprognose nicht mehr als pauschaler Beleg für einzelne Pflegetätigkeiten.
- Dokumentation: `CLAUDE.md` um R13 zur Trennung von Berufsprognosen und Aufgaben-Automatisierung ergänzt; README, AGENTS und Phase-A-Audit enthalten die gebündelte Deployment-Regel bzw. den Umsetzungsstatus.
- Tests: Regressionen für erfundene Zitat-Enden, Aufgaben-/Fakten-Klassifikation, Datenschutztext, Request-Größe, Netlify-Rate-Limit und reines JSON ergänzt. Die Statusausgabe steht nun nach den Regressionstests. Ein GitHub-Actions-Workflow für Syntax-, JSON- und Regeltests wurde angelegt. **Bis zu dieser Übergabe wurde jedoch kein Workflow-Lauf zurückgegeben und kein lokaler Node-Testlauf auf dem vollständigen Branch verifiziert.** Deshalb keine Aussage „Tests grün“.
- Netlify-Hinweis: Code-basierte Function-Rate-Limits werden laut offizieller Netlify-Dokumentation in der exportierten `config` der Function definiert und beim Deploy validiert. Die Aktivierung muss im späteren Deploy-Log geprüft werden. Fünf Requests je IP/Domain/Minute sind keine absolute globale Monatskostenobergrenze; Anbieterbudget und Warnlimits bleiben offen.
- Offen: vollständiger Testlauf auf dem Branch; Netlify-Deploy-Log/Rate-Limit-Aktivierung; Anthropic-Budget- und Vertragsprüfung; rechtlich vollständige Datenschutzseite und echte Impressumsdaten; manuelle Browser-/Mobilprüfung.
- **Nächster konkreter Schritt:** den vollständigen Branch mit Node.js 22 prüfen (`node tests/regeln.mjs`, beide `node --check`-Aufrufe und JSON-Parsing), Fehler korrigieren und erst danach das Paket zur gemeinsamen Übernahme nach `main` vorlegen.


### Letzte Test- und Dokumentationskorrektur — 11.12.2026
- Regressionstest-Anpassungen: Provider-Bezeichnungen und Datenschutztext-Prüfungen an den tatsächlichen Formulierungen in Startseite und Entwurf angepasst. Die Prüfung kontrolliert nun auch, dass die KI-Antwort strikt als JSON geparst wird.
- Testausgabe wird erst nach sämtlichen Regressionprüfungen ausgegeben; der Prozess-Exit steht am Dateiende.
- GitHub Actions Workflow `.github/workflows/quality.yml` ergänzt und in README dokumentiert. Er prüft Node-Syntax, beide JSON-Dateien und `node tests/regeln.mjs`.
- Branch-HEAD vor dieser CPT-Aktualisierung: `bc0a61900cf11305dd1577f69cfb99090bb63e5a`. Die Abfrage der Workflow-Läufe lieferte für die neuen Branch-Commits noch keinen Lauf. Es wurde deshalb kein Test als bestanden gemeldet.
- Kein lokaler vollständiger Testlauf: Die GitHub-Repository-Kopie ließ sich in der verfügbaren Shell wegen nicht auflösbarer GitHub-Netzwerkadresse nicht klonen. Der Branch wurde über GitHub-Dateizugriffe geprüft.
- Nächster konkreter Schritt bleibt: vollständigen Node-22-Testlauf ausführen und erst bei erfolgreichem Ergebnis das gebündelte Paket zur Freigabe vorlegen.


### Validierung im isolierten JavaScript-Lauf — 11.12.2026
- Die aktuellen Branch-Dateien wurden erneut direkt von GitHub gelesen. JavaScript-Syntax von `assets/app.js`, `netlify/functions/auswerten.mjs` und `tests/regeln.mjs` wurde in einer isolierten V8-Ausführungsumgebung geprüft: alle drei erfolgreich geparst.
- `data/facts.json` und `data/demo.json` wurden erfolgreich geparst; alle sechs Personas und alle vorhandenen Demo-Zitate wurden geprüft, keine Zitatabweichung gefunden.
- Die vollständige Logik aus `tests/regeln.mjs` wurde mit den exakt abgerufenen Branch-Dateien, der echten `clean()`-Funktion und einem kontrollierten Dateizugriff ausgeführt: **0 Fehler, Exit-Code 0, „Alle Regel-Checks grün“.**
- Einschränkung: Das ist ein isolierter V8-Lauf mit simuliertem Dateizugriff, kein vollständiger Aufruf von `node tests/regeln.mjs` in einer lokalen Node-/Netlify-CLI-Umgebung. Der GitHub-Actions-Workflow hat für den Branch weiterhin keinen Lauf zurückgegeben. Netlify-Liveverhalten bleibt ungeprüft.
- Branch-HEAD vor dieser Aktualisierung: `47a49be567981a4db201432c71f23ab225b77ad1`. `main` bleibt auf `ce3baaeb2d557f09b0b5a2464ff587731bec5137`; kein Produktions-Deploy ausgelöst.
- Nächster konkreter Schritt: Node-22-Testlauf im tatsächlichen Repository-Arbeitsverzeichnis verifizieren; danach Paket zur Freigabe und einmaligen Übernahme nach `main` vorlegen.


### GitHub-Workflow auf Wunsch des Projektinhabers deaktiviert — 11.12.2026
- Anlass: Der GitHub-Actions-Workflow funktionierte nicht zuverlässig und löste wiederholt E-Mail-Benachrichtigungen aus.
- Datei: `.github/workflows/quality.yml` auf `hardening/phase-a-bundle`.
- Änderung: Automatische Trigger `push` und `pull_request` entfernt. Übrig bleibt ausschließlich `workflow_dispatch`; der Workflow startet damit nur noch bei einem manuellen Start in GitHub Actions.
- Die Prüfschritte bleiben in der Datei erhalten, werden aber nicht mehr automatisch ausgeführt.
- README angepasst: kennzeichnet die Prüfungen jetzt ausdrücklich als manuell startbar und ohne automatischen Push-/PR-Start.
- Verifiziert: Workflow-Datei nach dem Commit erneut von GitHub gelesen; Inhalt zeigt nur noch `workflow_dispatch`.
- Commit der Workflow-Änderung: `3465cdffec956262fdf12d79ae77bfc76e3f0b5b`. README-Dokumentationscommit: `3821ca9ffd2f4b69f323ab6ed0d6030bd8a6c779`.
- Kein Merge nach `main`, kein Netlify-Deploy ausgelöst.
- Nächster konkreter Schritt: Vollständigen Branch mit Node.js 22 lokal testen. Dafür wird ein ZIP des Branches benötigt oder eine lokale Projektkopie, auf der die Node-Befehle ausgeführt werden können. Danach verbleibende Phase-A-Punkte abarbeiten und erst nach Freigabe gemeinsam übernehmen.

### Lokaler Node-22-Testlauf mit bereitgestelltem Branch-ZIP — 11.12.2026
- Auftrag: Den vollständigen ZIP-Arbeitsstand lokal mit der tatsächlichen Node-Laufzeit testen.
- Quelle: Vom Projektinhaber bereitgestelltes Archiv `wer-bin-ich-jetzt-hardening-phase-a-bundle.zip`; entpackte Projektstruktur vollständig vorhanden.
- Laufzeit: Node.js v22.16.0.
- Ergebnis: `node tests/regeln.mjs` — Exit-Code 0, Ausgabe `✓ Alle Regel-Checks grün`.
- Ergebnis: `node --check assets/app.js`, `node --check netlify/functions/auswerten.mjs`, `node --check tests/regeln.mjs` — alle erfolgreich.
- Ergebnis: `data/facts.json` und `data/demo.json` — beide erfolgreich als JSON geparst.
- Damit ist der zuvor noch offene tatsächliche lokale Node-Testlauf für den bereitgestellten ZIP-Stand erledigt. Die frühere V8-Prüfung war nur eine Zwischenprüfung und wird durch diesen lokalen Lauf ergänzt.
- Nicht geprüft: Live-KI-Anfrage, Netlify-Deploy und Aktivierung des Rate-Limits im Deploy-Log, Netlify-/Anthropic-Kontoeinstellungen und Budgets, Browser-/Mobiltests, Penetrationstest sowie rechtliche Vollständigkeit von Impressum/Datenschutz.
- Workflow: `.github/workflows/quality.yml` bleibt ausschließlich manuell startbar (`workflow_dispatch`); keine automatischen Push-/PR-Trigger.
- Deployment: kein Merge nach `main`, kein Netlify-Deploy ausgelöst.
- Nächster Schritt: verbleibende Laufzeit-, Datenschutz- und Browserprüfungen im gebündelten Abschlussreview behandeln; erst danach das Paket zur Freigabe vorlegen.
