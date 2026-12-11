# Phase A – technische Bestandsaufnahme und Vertrauens-/Sicherheits-Backlog

**Stand:** 11. Dezember 2026  
**Geprüfter Branch:** `main`  
**Geprüfter HEAD vor diesem Bericht:** `00ef09bf84c0b0425848314ee915e63193897133`  
**Ziel:** Fundament absichern, bevor Phase B (visuelles 2035-Redesign) beginnt.

> Dieser Bericht ist eine technische Bestandsaufnahme und Priorisierung. Er ist keine Rechtsberatung, kein Penetrationstest und keine Bestätigung, dass der Livebetrieb bereits datenschutz- oder sicherheitskonform ist.

---

## 1. Prüfgrundlage und Grenzen

Eingesehen wurden:

- `AGENTS.md`, `cpt.md`, `CLAUDE.md`, `MASTERPLAN_2035_MONETARISIERUNG.md`, `README.md`
- `index.html`, `assets/styles.css`, `assets/app.js`
- `data/facts.json`, `data/demo.json`
- `netlify/functions/auswerten.mjs`, `netlify.toml`
- `impressum.html`, `tests/regeln.mjs`

Der Remote-Branch `main` und sein letzter Commit wurden über GitHub geprüft. Die verfügbaren Branch-Ergebnisse enthielten nur `main`. Ein Git-Status eines lokalen Entwickler-Rechners oder nicht committete Änderungen außerhalb von GitHub konnten nicht eingesehen werden.

Für die Testausführung wurde das ursprüngliche Projektarchiv verwendet. Die Git-Blob-SHAs der neun maßgeblichen Code-, Daten-, Konfigurations- und Testdateien stimmten exakt mit den über GitHub aus `main` gelesenen Dateien überein. Damit wurde der im geprüften Branch gespeicherte Produktstand getestet.

**Nicht geprüft:** Live-Deployment, Netlify-Kontoeinstellungen und Tarif, reale Funktionslogs, aktive Umgebungsvariablen, Anthropic-Vertrags- und Workspace-Einstellungen, tatsächliche Drittlandtransfers, API-Liveaufruf sowie ein Browser-/Smartphone-Test gegen die veröffentlichte Website.

---

## 2. Tatsächlicher Produkt- und Technikstand

### Oberfläche

- Statisches HTML, CSS und Vanilla JavaScript; kein Frontend-Build-System.
- Drei Texteingaben: bisherige Arbeit, Stolz/Erfolge und gern erledigte Tätigkeiten.
- Maximal 600 Zeichen je Feld im Browser.
- Sechs Beispiel-Personas; drei davon mit vorbereiteten Ergebnissen.
- Ergebnisbereiche: Kompetenzübersetzung, vier Radar-Spalten, drei Berufswege, Lücken/Beweisstücke, Wochenplan, Unsicherheiten und druckbare Können-Karte.
- Fakten werden aus `data/facts.json` geladen; Beispiele aus `data/demo.json`.
- Im sichtbaren Anwendungscode wurde kein localStorage-, Cookie-, Analytics- oder Profil-Speichermechanismus gefunden. Live-Ergebnisse liegen im Laufzeitzustand der geöffneten Seite und werden nicht bewusst dauerhaft im Browser gespeichert.

### Server und KI

- Netlify Function: `POST /api/auswerten`.
- Einziger im Funktionscode aufgerufener externer KI-Endpunkt: Anthropic Messages API unter `api.anthropic.com`.
- Schlüssel und Modell kommen aus `ANTHROPIC_API_KEY` und `ANTHROPIC_MODEL`.
- Bis zu drei Eingabetexte werden an die Funktion gesendet und von dort an Anthropic weitergegeben.
- Der Code begrenzt die einzelnen Felder nach dem JSON-Parsing auf 600 Zeichen.
- Je Anthropic-Aufruf: maximal 2.500 Ausgabetokens und ein 25-Sekunden-Timeout.
- Bei ungültigem Ergebnis wird ein zweiter Korrekturaufruf versucht. Eine Anfrage kann daher bis zu zwei KI-Aufrufe auslösen.
- Die Antwort setzt `Cache-Control: no-store`.
- Es gibt im Funktionscode keine erkennbare Rate-Begrenzung, Missbrauchssperre, Tages-/Monatsobergrenze oder Kostenüberwachung.

### Hosting und Sicherheitsheader

- Netlify veröffentlicht das Repository-Verzeichnis `.`; Functions liegen unter `netlify/functions`.
- `netlify.toml` setzt `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` und `X-Frame-Options`.
- Eine Content-Security-Policy steht als Meta-Element nur in `index.html`; sie ist nicht als globale Netlify-Header-Regel definiert und fehlt auf `impressum.html`.
- Die aktuelle CSP enthält kein explizites `object-src 'none'`.
- Die lokale Runtime-Angabe lautet Node 20 oder neuer. In dieser Prüfung wurde Node 22.16.0 verwendet; die untere Grenze Node 20 wurde nicht getestet.

---

## 3. Befunde nach Priorität

### P0 – vor einem öffentlichen oder kommerziellen Livebetrieb

#### A1. Impressum enthält weiterhin Platzhalter

`impressum.html` enthält ausdrücklich einen Platzhalter sowie nicht ausgefüllte Angaben zu Name, Anschrift und Kontakt. Auch die Hinweise zur Auftragsverarbeitung und Aufbewahrung sind offen.

**Folge:** Die Seite ist in diesem Zustand nicht als fertig ausgearbeiteter öffentlicher Geschäftsauftritt anzusehen. Die Angaben müssen vom Betreiber bereitgestellt und fachlich geprüft werden; sie dürfen nicht vom Agenten erfunden werden.

#### A2. Datenschutzaussage „Wir speichern sie nicht“ ist zu pauschal

Die Aussage erscheint sowohl auf der Startseite als auch im Impressum. Technisch speichert die Anwendung den Freitext nicht absichtlich in localStorage oder einer eigenen Datenbank und schreibt ihn im vorliegenden Funktionscode nicht in die Konsole. Das ist aber nicht gleichbedeutend mit „nirgendwo gespeichert“:

- Die Texte werden an Anthropic übermittelt. Anthropic nennt für die standardmäßige API-Verarbeitung eine automatische Löschung von Inputs und Outputs innerhalb von 30 Tagen. Es bestehen Ausnahmen und abweichende Vereinbarungen; ob für dieses Projekt eine solche Vereinbarung gilt, ist nicht geprüft.
- Netlify stellt Function-Logs bereit. Diese enthalten mindestens den Start einer Funktionsausführung und vom Code ausgegebene Console-Meldungen. Die Dokumentation nennt mindestens 24 Stunden und – abhängig vom Tarif – bis zu sieben Tage Anzeige-/Aufbewahrungshistorie. Der konkrete Netlify-Tarif dieses Projekts ist unbekannt.
- Der aktuelle Funktionscode gibt keinen Nutzertext direkt aus. Er protokolliert bei einem Fehler nur eine gekürzte Fehlermeldung. Das ist besser als das Loggen von Eingaben, ersetzt aber keine Prüfung der gesamten Hosting- und Provider-Verarbeitung.

**Erforderliche Korrektur:** Die Website muss unterscheiden zwischen „Wir speichern deine Eingaben nicht in einem eigenen Nutzerkonto oder dauerhaft im Browser“ und der Verarbeitung durch Hosting- und KI-Anbieter. Anbieter, Zwecke, Rechtsgrundlage, Speicherfristen, Auftragsverarbeitung und mögliche Drittlandtransfers müssen anhand der tatsächlich abgeschlossenen Konten und Verträge beschrieben werden. Bis dahin die pauschalen Aussagen „ohne Speicherung“ und „wir speichern sie nicht“ entfernen.

### P1 – vor breiter Freigabe der Live-Auswertung

#### A3. Kein Rate-Limit und keine Kostenobergrenze

Der Endpunkt ist öffentlich aufrufbar und benötigt keine Nutzeranmeldung. Im Code ist keine Begrenzung nach IP, Zeitfenster, gleichzeitigen Anfragen oder Tagesbudget vorhanden. Eine ungültige KI-Antwort kann einen zweiten Aufruf auslösen; beide Aufrufe können jeweils bis zu 2.500 Ausgabetokens und 25 Sekunden beanspruchen.

**Risiko:** Wiederholte oder automatisierte Aufrufe können unkontrollierte API-Kosten, lange Antwortzeiten und eine Nichtverfügbarkeit verursachen.

**Backlog:** Rate-Limit am Netlify-Edge bzw. über eine belastbare serverseitige Begrenzung, maximal zulässige Anfragen je Zeitfenster, begrenzte gleichzeitige Ausführungen, Monats-/Tagesbudget-Warnung, maximale Gesamtlaufzeit und eine nachvollziehbare Kostenmessung je Analyse. Eine eventuell für Rate-Limits verwendete IP-Verarbeitung braucht eine minimale Speicherung, kurze TTL und transparente Datenschutzbeschreibung. Die passende Schwelle erst nach Berechnung der realen Modellkosten festlegen.

#### A4. Zitatprüfung akzeptiert erfundene Zitat-Enden

In `clean()` prüft `inText()` derzeit nur, ob die ersten 25 Zeichen eines Zitats im Nutzertest vorkommen. Danach wird das ganze Zitat bis zu 100 Zeichen akzeptiert.

**Reproduziert:** Eine Nutzereingabe mit „Ich habe Kunden beraten und Angebote erstellt.“ ließ das Zitat „Ich habe Kunden beraten und die Abteilung eigenständig geführt“ passieren, obwohl der zweite Teil nicht in der Eingabe vorkam.

**Folge:** Die zentrale Produktzusage „Mit Beleg“ kann verletzt werden.

**Backlog:** Das vollständige Zitat nach einer klar definierten Normalisierung (z. B. Groß-/Kleinschreibung und Whitespace) im tatsächlichen Eingabetext suchen. Bei fehlender exakter Übereinstimmung Zitat auf `null` setzen und Evidenz höchstens als Einschätzung zulassen. Einen Regressionstest mit einem passenden Anfang und erfundenem Ende hinzufügen.

#### A5. Berufsprognose wird teilweise als Aufgaben-Automatisierungsbeleg verwendet

Beispiel in `data/demo.json`: Bei der Kassierer-Persona steht „Kassieren und Bezahlvorgang“ unter „Kann KI heute schon übernehmen“ und trägt `evidenz: beleg` mit `wef-decline-abs`.

Der WEF-Bericht 2027 prognostiziert einen Rückgang von Beschäftigung in bestimmten Berufsrollen; für Kassierer nennt er erwartete Beschäftigungsverluste. Das belegt eine Arbeitgebererwartung zur Entwicklung der Berufsrolle, nicht automatisch, dass genau die beschriebene Einzelaufgabe heute vollständig durch KI übernommen werden kann. Die Gründe für erwartete Verluste sind breiter und umfassen verschiedene Technologie- und Umfeldtrends.

Ähnlich muss bei „Pflege als wachsendes Feld“ sauber zwischen der berichteten Entwicklung der Berufsrolle „Nurses“ und pauschalen Aussagen über alle Pflege- und Betreuungsaufgaben unterschieden werden.

**Backlog:** Fakten nach Aussageart und Geltungsbereich klassifizieren: Aufgaben-Automatisierbarkeit, erwartete Beschäftigungsentwicklung einer Berufsrolle, Kompetenztrend, deutsche Stellenanzeigen oder globale Arbeitgeberbefragung. Ein Fakt darf nur dann Evidenz für eine Aussage sein, wenn er genau diese Aussage stützt. Wo der Beleg nur eine Berufsprognose trägt, muss er als solche und nicht als Beleg für die technische Automatisierbarkeit einer konkreten Aufgabe erscheinen.

#### A6. Eingabegrenze greift erst nach dem Parsen

Der Server verarbeitet zunächst `req.json()` und kürzt erst anschließend die drei Felder. Für die rohe Anfragegröße gibt es keine vorgelagerte Byte-Grenze. Außerdem erfolgt die PII-Erkennung nur im Browser und nutzt wenige reguläre Ausdrücke (E-Mail, Telefon, IBAN, bestimmte Adressmuster). Das erkennt nicht alle personenbezogenen oder sensiblen Inhalte und kann umgangen werden.

**Backlog:**
- Rohkörper vor dem JSON-Parsing auf eine kleine maximale Byte-Größe begrenzen.
- Serverseitig Typ, Pflichtfelder, Feldlänge und Gesamtlänge validieren.
- Unpassenden Content-Type ablehnen.
- Browser-PII-Warnung als Hilfestellung, niemals als vollständige Schutzgarantie bezeichnen.
- Nutzereingaben als nicht vertrauenswürdige Daten behandeln. Die derzeitigen Textmarker `<nutzertext>` und `</nutzertext>` dürfen nicht als sichere Grenze gelten, weil Nutzende dieselben Zeichen selbst eingeben können. Eingabe strukturiert und eindeutig als Daten übergeben.

#### A7. KI-Ausgabe wird nur teilweise gegen das Schema geprüft

`clean()` begrenzt viele Feldlängen und prüft einige Mindestbedingungen. Es validiert aber nicht jedes Feld, jede erforderliche Kategorie und jede inhaltliche Pflicht. Leere Titel, leere Begründungen oder unvollständige Einträge können teilweise bis ins UI gelangen.

**Backlog:** Schema serverseitig vollständig validieren: Objektform, erlaubte Status- und Evidenzwerte, Pflichtfelder, Längen, Anzahl der Elemente, genau drei Wege, zulässige Suchbegriffe, gültige Fakten-IDs und konsistente Zitate. Ungültige Antworten sicher und ohne Nutzertext im Log abfangen.

#### A8. Formulierung der Können-Karte kann geplante Beweisstücke wie bereits erbrachte Belege wirken lassen

Die Druckkarte schreibt aktuell „Belegt durch die genannten Beweisstücke, sobald sie erstellt sind.“ Die Beweisstücke sind in diesem Produktstadium jedoch Vorschläge bzw. geplante Aufgaben. Das kann den tatsächlichen Nachweisstatus missverständlich darstellen.

**Backlog:** Die Kennzeichnung strikt bei der Regel aus `CLAUDE.md` halten: „Selbst erklärt. Nicht von einer Prüfstelle bestätigt.“ Ein geplantes Beweisstück muss sichtbar als geplant erscheinen und darf nicht als bereits erbracht ausgegeben werden.

#### A9. Produktversprechen zu Zitaten und Herkunft ist zu weit gefasst

Die Startseite und die Meta-Beschreibung versprechen, jede Aussage stamme aus einem Satz der Nutzerin oder des Nutzers bzw. werde mit einem Zitat daraus gezeigt. Im tatsächlichen Ergebnis gibt es jedoch ausdrücklich Aussagen ohne direktes Zitat, allgemeine Einordnungen und externe Fakten. Diese können sinnvoll sein, müssen aber als Schlussfolgerung oder externe Quelle gekennzeichnet sein.

**Backlog:** Produkttexte so formulieren, dass sie die tatsächliche Herkunft korrekt beschreiben: direkte Nutzerzitate, Schlussfolgerungen aus den Eingaben und externe Faktenquellen getrennt ausweisen. Keine pauschale Zusage „jede Aussage kommt aus deinem Satz“.

### P2 – Qualitäts- und Härtungsarbeiten

#### A10. Sicherheitsheader vereinheitlichen

Die CSP liegt derzeit nur in `index.html`. Eine globale Header-Regel in `netlify.toml` sollte für alle HTML-Seiten geprüft werden. Dabei unter anderem `object-src 'none'`, `base-uri 'none'`, `frame-ancestors` (als HTTP-Header) und die tatsächlich benötigten Script-/Style-Quellen berücksichtigen. Vorher inline-Style-Verhalten testen, da das Frontend `style.animationDelay` setzt.

#### A11. Regressionstests decken nur einen Teil der Produktregeln ab

Die vorhandenen Regeltests sind nützlich und aktuell grün. Sie prüfen aber nicht die vollständige Ausgabevalidierung, die tatsächliche Zitatgrenze, Body-Größe, Rate-Limits, PII-Grenzen, Fehlerverhalten und die fachliche Zuordnung von Fakten zu Aussagen.

**Backlog:** Unit-Tests für die Serverfunktion plus Browser-/Mobiltests ergänzen. Mindestens folgende Fälle abdecken: Demo mit vorbereiteten Ergebnissen; Persona ohne Ergebnis; zu kurze Eingabe; PII-Warnung; ungültiger Content-Type; übergroßer Request; Prompt-Injection-Versuch; fehlendes API-Secret; Provider-Fehler/Timeout; ungültige KI-Antwort; falsches Zitat; leere Ergebnisfelder; Druckansicht; Tastaturbedienung; Smartphone ohne horizontales Scrollen; reduzierte Bewegung.

#### A12. Laufzeit-Untergrenze verifizieren

Die Dokumentation nennt Node 20 oder neuer. Die Prüfung lief mit Node 22.16.0. Die unterstützte Mindestversion muss mit der verwendeten JSON-Import-Syntax und der tatsächlichen Netlify-Runtime abgeglichen und anschließend explizit dokumentiert oder in der Runtime-Konfiguration festgelegt werden.

---

## 4. Quellenprüfung des Faktenbestands

Die geprüften Quellenangaben in `data/facts.json` sind nicht pauschal veraltet. Der WEF-Bericht *Future of Jobs Report 2027* wurde am 3. Dezember 2026 veröffentlicht; zentrale Zahlen im Faktenbestand stimmen mit den veröffentlichten Kapiteln überein:

- 217 Mio. erwartete neue und 128 Mio. verdrängte Stellen bis 2032, Nettozuwachs 89 Mio.
- Generative und agentische KI: erwartete 19 Mio. neu entstehende und 18 Mio. verdrängte Stellen.
- KI-Kompetenz und KI-/Automatisierungs-/Datenanwendung stehen auf Rang 1 und 2 der Kernkompetenzen 2027.
- 96 % der untersuchten Übergangspfade von schrumpfenden zu wachsenden Berufsrollen erfordern Weiterbildung in mindestens einer Fähigkeit.
- Die größten absoluten Rückgänge umfassen Kassierer (ca. 11 Mio.) sowie Material-/Lagerbuchhaltung und Verwaltungsassistenz (jeweils ca. 5 Mio.).

Diese Zahlen sind **globale Arbeitgebererwartungen und Modellierungen**, keine sichere Vorhersage für eine Einzelperson und keine automatische Aussage über den deutschen Arbeitsmarkt. Die vorhandene Hinweiszeile bei `wef-family-6of10` zur Übertragbarkeit der US-O*NET-Daten sollte erhalten bleiben.

Die PwC-Angabe zu 1,3 % KI-bezogenen Stellenanzeigen bzw. rund 125.000 Anzeigen in Deutschland für 2025 ist auf der PwC-Seite zum AI Jobs Barometer 2026 bestätigt.

Der IAB-Job-Futuromat erklärt ausdrücklich, dass Automatisierbarkeit keine Prognose des Verschwindens eines Berufs ist. Die FAQ nennt als Bezugspunkt den Technologiestand 2022. Diese zeitliche Einordnung sollte bei einer späteren Darstellung sichtbar bleiben.

**Quellen und Abrufstand 11.12.2026:**

- WEF, *Future of Jobs Report 2027*: https://www.weforum.org/publications/the-future-of-jobs-report-2027
- WEF, Jobs Outlook: https://www.weforum.org/publications/the-future-of-jobs-report-2027/2-jobs-outlook
- WEF, Skills Outlook: https://www.weforum.org/publications/the-future-of-jobs-report-2027/3-skills-outlook
- WEF, Job Transitions Outlook: https://www.weforum.org/publications/the-future-of-jobs-report-2027/4-job-transitions-outlook
- PwC, AI Jobs Barometer 2026: https://www.pwc.de/de/workforce-transformation/ai-jobs-barometer.html
- IAB, Job-Futuromat FAQ: https://job-futuromat.iab.de/faq.html
- Anthropic, API and data retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- Anthropic, Standard retention for organization data: https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- Netlify, Function logs: https://docs.netlify.com/build/functions/logs/
- Netlify, Data Processing Agreement: https://www.netlify.com/pdf/netlify-dpa.pdf

---

## 5. Ausgeführte Prüfungen

Ausgeführt mit Node.js v22.16.0 auf einer lokalen Kopie, deren relevante Git-Blob-SHAs mit den aus dem aktuellen GitHub-Branch gelesenen Dateien übereinstimmten:

| Prüfung | Ergebnis |
|---|---|
| `node tests/regeln.mjs` | ✓ Alle Regel-Checks grün |
| `node --check assets/app.js` | ✓ Syntax gültig |
| `node --check netlify/functions/auswerten.mjs` | ✓ Syntax gültig |
| JSON-Parsing von `data/facts.json` und `data/demo.json` | ✓ gültig |
| Zusätzlicher Zitat-Grenzfall | ✗ Fehler reproduziert: nicht vorhandener Zitat-Endteil wird akzeptiert |

**Nicht ausgeführt:** Live-KI-Anfrage, Netlify-Deploy-/Logprüfung, echte Mobil-/Browserprüfung, Penetrationstest, Tarif-/DPA-Kontoprüfung. Ein grüner Regeltest ist daher keine Sicherheits- oder Datenschutzfreigabe.

---

## 6. Übergabe und nächster Schritt

**Ergebnis dieser Aufgabe:** Bestandsaufnahme und priorisierter Sicherheits-/Vertrauens-Backlog. Es wurden keine Produktdateien und keine Website-Funktionen geändert.

**Ein nächster konkreter Schritt:** Das erste Phase-A-Härtungspaket umsetzen: Datenschutzaussagen korrigieren, Zitatprüfung samt Regressionstest reparieren und den öffentlichen KI-Endpunkt mit Request-Größe, Rate-Limit und Kosten-/Laufzeitgrenzen absichern. Das Impressum kann erst vollständig werden, wenn der Betreiber die korrekten Anbieter- und Kontaktdaten liefert.


## 7. Umsetzungsstand des ersten Härtungspakets

**Arbeits-Branch:** `hardening/phase-a-bundle`  
**Status:** Implementierung auf dem Arbeits-Branch vorbereitet; nicht in `main` übernommen und nicht deployed.

Bereits vorbereitet:
- Pauschale Aussagen wie „Wir speichern sie nicht“ aus Startseite und Datenschutz-Kurztext entfernt. Der Datenfluss zu Netlify und Anthropic sowie die noch nicht verifizierten Anbieter-Aufbewahrungsbedingungen werden ausdrücklich benannt.
- Einleitung präzisiert: direkte Nutzerzitate, Einschätzungen und externe Fakten werden nicht mehr pauschal als direkte Zitate dargestellt.
- Vollständige Zitatprüfung im Server-Validator vorgesehen: normalisierte vollständige Zeichenfolge statt Prüfung nur der ersten 25 Zeichen; maximal 12 Wörter.
- Berufsprognosen werden nicht mehr als Beleg für die technische Automatisierbarkeit einer einzelnen Aufgabe akzeptiert. Für „Wird wichtiger“ ist die Fakten-ID auf passende Kompetenztrend-Fakten eingeschränkt.
- Serverseitige JSON-Content-Type-Prüfung, 8-KB-Rohkörpergrenze, 600-Zeichen-Grenze je Feld und Gesamtlängenprüfung ergänzt.
- Netlify-Function-Rate-Limit vorgesehen: fünf Anfragen pro IP und Domain je 60 Sekunden. Das ist eine erste Schutzschwelle, keine vollständige Monatsbudget- oder Kostenobergrenze.
- Einen möglichen zweiten KI-Korrekturaufruf entfernt; damit löst eine einzelne Anfrage höchstens einen Anthropic-Aufruf aus. Ausgabetoken und Timeout wurden reduziert.
- Regressionstest für erfundene Zitat-Enden und falsche Aufgaben-Evidenz ergänzt.
- Die gebündelte Deployment-Regel in AGENTS.md und README.md festgehalten.

Noch offen:
- Das Impressum bleibt unvollständig, bis die echten Betreiberangaben vorliegen.
- Netlify-Kontoeinstellungen, Tarif, Funktion-Rate-Limit-Unterstützung im konkreten Site-Kontext, Logs und Provider-Verträge sind nicht zugänglich/verifiziert.
- Es gibt noch keine harte monatliche Anthropic-Ausgabensperre. Diese muss im Anthropic-/Netlify-Konto oder über ein geeignetes Budget-/Monitoring-Verfahren eingerichtet werden.
- Die Regeltest-Datei wurde im V8-Prüfumfeld mit den aus GitHub gelesenen Dateien ausgeführt; Ergebnis: alle Regel-Checks grün. Zusätzlich wurden Frontend-/Function-Syntax und beide JSON-Dateien geprüft. Der exakte lokale Befehl `node tests/regeln.mjs` sowie Browser-/Mobiltests stehen noch aus.
- Vor Merge muss der komplette Branch lokal mit Node.js geprüft werden; bei Fehlern wird nicht deployed. Rate-Limit und Request-Streaming müssen anschließend in der Netlify-Runtime verifiziert werden.


---

## 7. Umsetzungsstand Härtungspaket — 11.12.2026

Die folgenden Änderungen wurden auf dem Arbeits-Branch `hardening/phase-a-bundle` vorbereitet. Sie sind **nicht** auf `main` übernommen und nicht produktiv deployed.

- Zitatprüfung: vollständiges Zitat statt nur der ersten 25 Zeichen; Zitate mit mehr als 12 Wörtern werden verworfen.
- KI-Ausgabe: strengere Pflichtfeld-, Mengen- und Längenprüfungen; Korrektur-Retry entfernt, damit eine Analyse höchstens einen Anthropic-Aufruf auslöst.
- Eingaben: JSON-Content-Type, rohe Request-Byte-Grenze von 8 KiB, maximal 600 Zeichen pro Feld und Gesamtlänge begrenzt.
- Rate-Limit: Netlify Function Config mit 5 Anfragen je IP/Domain innerhalb von 60 Sekunden. Laut Netlify-Dokumentation wird die Regel beim Deploy validiert; Aktivierung muss im Deploy-Log geprüft werden. Die Regel begrenzt einzelne IPs, ist aber keine absolute globale Monatskostenobergrenze.
- Evidenz: Fakten zur Berufsprognose werden nicht als Beleg für die technische Automatisierbarkeit einer einzelnen Aufgabe verwendet. Demo-Beispiele entsprechend angepasst.
- Datenschutz: Startseite benennt die Übermittlung an Netlify und Anthropic und behauptet keine anbieterübergreifende Nicht-Speicherung. Das Impressum/Datenschutz-Dokument bleibt bis zur Ergänzung echter Betreiber- und Vertragsangaben ein unvollständiger Entwurf.
- Tests: Ein Regressionstest für erfundene Zitat-Enden wurde ergänzt. Die Ergebniszeile wurde ans Ende des Testskripts verschoben, damit der Status erst nach allen Regressionprüfungen ausgegeben wird. Der Exit-Code bleibt ebenfalls am Ende.

**Noch nicht nachgewiesen:** Node-Testlauf auf dem vollständigen Branch, Live-Deploy, Netlify-Deploy-Log, Anthropic-Budget-/Warnlimits, Vertrags-/Aufbewahrungseinstellungen und rechtliche Freigabe. Bis diese Punkte geprüft sind, ist das Paket keine Live-Freigabe.

---

## 7. Nachprüfung des bereitgestellten ZIP-Arbeitsstands — 11.12.2026

Der Projektinhaber hat den Arbeitsstand als ZIP bereitgestellt. Der entpackte Projektstand wurde lokal mit Node.js v22.16.0 geprüft.

| Prüfung | Ergebnis |
|---|---|
| `node tests/regeln.mjs` | ✓ Exit-Code 0 — alle Regel-Checks grün |
| `node --check assets/app.js` | ✓ |
| `node --check netlify/functions/auswerten.mjs` | ✓ |
| `node --check tests/regeln.mjs` | ✓ |
| JSON-Parsing von `data/facts.json` und `data/demo.json` | ✓ |

Damit ist der lokale Node-Testlauf für den bereitgestellten ZIP-Stand erfolgreich abgeschlossen. Diese Prüfung ersetzt keine Live- oder Rechtsfreigabe.

**Weiterhin offen:** Live-KI-Anfrage; Netlify-Deploy und Bestätigung des Rate-Limits im Deploy-Log; Prüfung der tatsächlichen Netlify-/Anthropic-Kontoeinstellungen, Verträge und Budgets; Browser-/Mobil- und Accessibility-Tests; Penetrationstest; vollständige Betreiberangaben und rechtliche Prüfung von Impressum/Datenschutz.

Der GitHub-Actions-Workflow ist auf dem Arbeits-Branch nur manuell über `workflow_dispatch` startbar. Es wurde kein Merge nach `main` und kein Netlify-Deploy ausgelöst.
