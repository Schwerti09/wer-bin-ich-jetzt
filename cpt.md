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
- Letzter bekannter Commit vor diesem Agenten-Gedächtnis-Auftrag: `2b07c2556de7db9959458053548971a1b3f7f8dd` — „Add 2035 design and monetization masterplan“.
- Darin wurde MASTERPLAN_2035_MONETARISIERUNG.md ergänzt.
- Die Website selbst wurde durch diesen Masterplan-Commit nicht visuell umgebaut.
- Bei jeder neuen Aufgabe den tatsächlichen Branch und HEAD erneut bei GitHub prüfen. Dieser Stand kann sich ändern.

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

**Empfohlener nächster Schritt:** Phase A als technische Bestandsaufnahme und Sicherheits-/Vertrauens-Backlog konkretisieren, ohne bereits das Design oder die Website umzubauen.

Dazu:
1. Aktuellen Code und Tests frisch prüfen.
2. Platzhalter im Impressum/Datenschutz und tatsächlichen Datenfluss dokumentieren.
3. Rate-Limit und Kostenkontrolle der Netlify-Funktion planen.
4. Bestehende Funktionalität als Regression-Checkliste festhalten.
5. Danach Phase B in klar getrennte Design-/Frontend-Aufgaben zerlegen.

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
- README.md — Setup, Tests und Deployment.
