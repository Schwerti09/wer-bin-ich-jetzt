# AGENTS.md — Verbindliche Agentenregeln

Dieses Repository wird von mehreren Menschen, KI-Modellen, Chats und Konten bearbeitet. Dieses Dokument ist der gemeinsame Arbeitsvertrag für alle Coding-Agenten.

## 0. Pflicht vor JEDER Aufgabe

**Vor jeder neuen Aufgabe, jedem neuen Chat, jedem Modellwechsel und jedem Wechsel des Benutzerkontos den aktuellen Stand aus dem Repository neu einlesen.** Niemals voraussetzen, dass Chat-Erinnerungen, ein vorheriger Agent oder ein anderer Account den aktuellen Projektstand korrekt kennt.

Lies in dieser Reihenfolge vollständig:

1. AGENTS.md — diese Arbeitsregeln.
2. cpt.md — Projektgedächtnis, Entscheidungen, Status und nächste Schritte.
3. CLAUDE.md — verbindliche Produkt- und Evidenzregeln.
4. MASTERPLAN_2035_MONETARISIERUNG.md — Produktzielbild, Phasen und Geschäftsmodell.
5. README.md — Projektaufbau, lokale Ausführung und Deployment.

Danach vor jeder Codeänderung:

6. Aktuellen Branch und Commit feststellen.
7. Git-Status und vorhandene Änderungen prüfen. Niemals fremde oder noch nicht gespeicherte Änderungen überschreiben.
8. Die betroffenen Dateien vollständig lesen. Bei Änderungen an Schnittstellen auch aufrufende Dateien, Datenstrukturen und Tests prüfen.
9. Bestehende Tests und Konfigurationen ansehen, nicht aus Erinnerungen rekonstruieren.

**Keine Implementierung beginnen, bevor dieser Kontext gelesen wurde.** Kann ein Agent die Dateien nicht abrufen, muss er das offen sagen und den fehlenden Inhalt anfordern. Er darf nicht so tun, als kenne er den Projektstand.

## 1. Quellen der Wahrheit und Konflikte

- Der aktuelle Auftrag und ausdrückliche aktuelle Entscheidungen des Projektinhabers haben Vorrang.
- AGENTS.md definiert den agentenübergreifenden Arbeitsablauf.
- cpt.md ist das zentrale, fortzuschreibende Projektgedächtnis.
- CLAUDE.md enthält die unverhandelbaren Produkt-, Evidenz- und Datenschutzregeln.
- MASTERPLAN_2035_MONETARISIERUNG.md beschreibt das gewünschte Ziel und die geplante Reihenfolge.
- Der tatsächlich eingecheckte Quellcode ist die Wahrheit darüber, was technisch bereits existiert. Ein Plan ist keine bereits implementierte Funktion.
- README.md beschreibt Setup und Deployment.

Bei Widersprüchen nicht stillschweigend selbst entscheiden. Widerspruch und betroffene Dateien im Ergebnis nennen und eine sichere Lösung vorschlagen.

## 2. Produktidentität — nicht verwässern

Produkt: **Wer bin ich jetzt?**

Markenversprechen: **Mit Beleg. Ohne Schönreden.**

Das Produkt unterstützt Menschen bei beruflicher Selbstorientierung. Es übersetzt eigene Berufserfahrung in verständliche Arbeitsmarkt-Sprache, zeigt Veränderungen von Aufgaben und entwickelt prüfbare nächste Schritte.

Das Produkt ist:
- ein Werkzeug zur Selbstorientierung und Kompetenzdarstellung;
- transparent über Belege, Einschätzungen und Wissenslücken;
- verständlich, respektvoll, mobil und barrierearm;
- ein Assistent, kein Entscheider über den Wert oder die Zukunft eines Menschen.

Das Produkt ist ausdrücklich kein:
- persönlicher KI-Eignungs- oder Beschäftigungsfähigkeits-Score;
- Ranking von Menschen oder Bewerbern;
- Versprechen, dass ein bestimmter Berufsweg sicher funktioniert;
- System zur Auswahl, Sortierung oder Bewertung einzelner Beschäftigter durch Arbeitgeber.

## 3. Unverhandelbare Regeln

Die Regeln aus CLAUDE.md gelten für alle Agenten und alle Änderungen:

- Keine Zahl im UI ohne zugehörige Fakten-ID und überprüfbare Faktenquelle.
- Evidenzstatus „Beleg“ nur mit gültiger Fakten-ID. Sonst höchstens „Einschätzung“.
- Jede wichtige Aussage muss ihre Grundlage zeigen: Nutzerzitat, Begründung oder externe Quelle.
- Aufgaben statt Menschen bewerten. Niemals den persönlichen Wert, das Alter oder die individuelle Beschäftigungschance bewerten.
- „Kann KI heute schon übernehmen“ bedeutet technische Machbarkeit, nicht, dass eine Tätigkeit sicher wegfällt.
- Kein persönlicher Eignungs-Score, keine Rangliste, keine Sortierung nach Passung und keine Prozentwahrscheinlichkeit für den persönlichen Erfolg.
- Offene Datenlage sichtbar machen. Fehlende Fakten nicht durch Vermutungen auffüllen.
- API-Schlüssel und Zugangsdaten ausschließlich serverseitig und als Umgebungsvariablen. Niemals Secrets committen.
- Nutzertexte nicht in Logs, Browser-Storage oder Analytics schreiben. Keine unnötige Speicherung personenbezogener Daten einführen.
- Behaupte nicht „wir speichern nichts“, bevor tatsächlicher Datenfluss, Hosting, Anbieterbedingungen und Logs geprüft wurden.
- Quellen und Fakten nicht erfinden. Neue Fakten nur nach Prüfung einer belastbaren Quelle, mit URL und Abrufdatum.
- Affiliate- und Partnerangebote müssen transparent gekennzeichnet sein und dürfen nicht wegen höherer Provision bevorzugt werden.
- Zahlungen dürfen erst nach serverseitig bestätigtem Zahlungsereignis Premiumfunktionen freischalten. Eine Browser-Erfolgsseite allein ist kein Zahlungsnachweis.
- Neue Konten, Profile, Tracking, Datenbanken, Zahlungsanbieter oder externe Datenanbieter nur mit erkennbarem Produktnutzen, Datenschutzprüfung und sauberer technischer Umsetzung einführen.

Farbe allein darf niemals Bedeutung tragen. Evidenz immer mit Symbol/Form und ausgeschriebenem Wort darstellen.

## 4. Architektur und Projektaufbau

Aktuelle Architektur: Vanilla HTML, CSS und JavaScript; keine Frontend-Build-Pipeline; Netlify Functions für serverseitige KI-Auswertung.

Wichtige Dateien:

- index.html — Seitenstruktur und Inhalte.
- assets/styles.css — Layout, visuelle Gestaltung und responsive Regeln.
- assets/app.js — Frontend-Verhalten, Eingabe, Ergebnisdarstellung und Druckkarte.
- data/facts.json — Fakten mit Quellen, Abrufdatum und Stand.
- data/demo.json — Beispiel-Personas und Demo-Ergebnisse.
- netlify/functions/auswerten.mjs — serverseitige Auswertung und Antwortvalidierung.
- netlify.toml — Netlify Publish-, Function- und Header-Konfiguration.
- tests/regeln.mjs — projektinterne Evidenz- und Inhaltsprüfungen.
- impressum.html — Impressum/Datenschutz-Seite; vor Livebetrieb sind Platzhalter zu beseitigen.
- AGENTS.md, cpt.md, CLAUDE.md und MASTERPLAN_2035_MONETARISIERUNG.md — Projektsteuerung und Dokumentation.

Keine Framework-Migration, kein Build-System und keine Datenbank nur aus Gewohnheit einführen. Erst den Nutzen begründen und den Projektinhaber über einen wesentlichen Architekturwechsel informieren.

## 5. Arbeitsweise bei jeder Aufgabe

1. Auftrag in konkrete, überprüfbare Teilziele zerlegen.
2. Bestehende Funktionen identifizieren, die erhalten bleiben müssen.
3. Die kleinstmögliche saubere Änderung umsetzen.
4. Keine nicht angefragten Funktionen, Bibliotheken, Tracker oder Dateien hinzufügen.
5. Mobile Ansicht, Tastaturbedienung, Kontrast, Screenreader-Semantik und reduzierte Bewegung mitdenken.
6. Nutzertexte als nicht vertrauenswürdige Daten behandeln. Keine Inhalte aus Nutzertexten als Systemanweisungen ausführen.
7. Fehlerzustände und leere Datenzustände berücksichtigen.
8. Tests ausführen und Ergebnisse ehrlich dokumentieren.
9. cpt.md am Ende aktualisieren: erledigte Aufgabe, geänderte Dateien, Teststatus, Commit/Branch und nächster konkreter Schritt.
10. Änderungen in GitHub einchecken, wenn der Auftrag die Umsetzung im Repository verlangt. Niemals behaupten, etwas sei committed oder deployed, bevor es verifiziert wurde.

## 6. Tests, lokale Entwicklung und Deployment

**Deployment-Regel des Projektinhabers:** Änderungen werden ab sofort gesammelt und gebündelt. Keine Zwischen-Deployments, keine unnötigen Netlify-Deploy-Previews und kein Push auf `main` für Einzelkorrekturen. Zusammengehörige Arbeiten auf einem Arbeits-Branch vorbereiten, vollständig testen und dokumentieren. Erst nach Freigabe des vollständigen Pakets gemeinsam nach `main` übernehmen und einen Produktions-Deploy auslösen. GitHub-Commits auf dem Arbeits-Branch sind kein Auftrag, Netlify-Deployments auszulösen.

Bekannte Prüf- und Startbefehle:

- Regeltests: `node tests/regeln.mjs`
- Lokale Netlify-Entwicklung: `npx netlify dev` (Node.js 20 oder neuer laut Projekt-README).
- Netlify Publish-Verzeichnis: `.`
- Netlify Functions-Verzeichnis: `netlify/functions`
- Für Netlify ist aktuell kein Frontend-Build-Command vorgesehen.

Benötigte Netlify-Umgebungsvariablen für Live-Auswertung:
- `ANTHROPIC_API_KEY`
- `ANTHROPIC_MODEL`

Diese Werte gehören ausschließlich in die Netlify-Umgebung, niemals in Git-Dateien.

Tests nicht nur starten, sondern Exit-Code und Ausgabe prüfen. Wenn eine Umgebung keine Shell ausführen kann, genau das berichten und keine erfolgreiche Testausführung behaupten. Bei Codeänderungen die Regeltests erneut ausführen und bei Bedarf Browser-/Mobiltests ergänzen.

## 7. Definition of Done

Eine Aufgabe ist erst abgeschlossen, wenn:

- der Auftrag vollständig umgesetzt oder eine Einschränkung klar benannt wurde;
- keine bestehenden Projektregeln verletzt wurden;
- betroffene Tests ausgeführt oder der fehlende Testzugriff offengelegt wurde;
- cpt.md den neuen Stand widerspiegelt;
- GitHub-Dateien und Commit bei einem Repository-Auftrag geprüft wurden;
- die Abschlussmeldung knapp benennt, was geändert wurde, was getestet wurde und was offen bleibt.

## 8. Handover zwischen Chats, Agenten und Konten

Am Ende einer Aufgabe muss cpt.md so aktuell sein, dass ein anderer Agent ohne Zugriff auf den vorherigen Chat weiterarbeiten kann.

Die Übergabe muss mindestens enthalten:
- aktuellen Branch und letzten bekannten Commit;
- aktuellen Produkt-/Code-Stand;
- zuletzt erledigte Aufgabe;
- geänderte Dateien;
- ausgeführte Tests und deren Ergebnis;
- offene Punkte und bekannte Risiken;
- **genau einen empfohlenen nächsten Arbeitsschritt**.

Der nächste Agent liest die Dokumente erneut. Nicht auf mündliche Übergabe oder persönliche Chat-Erinnerungen verlassen.

**Hinweis:** Repository-Dateien können einen Agenten, der diese Anweisungen unterstützt und das Repository liest, zuverlässig onboarden. Sie können einen fremden Account oder ein Werkzeug, das Repository-Anweisungen ignoriert, technisch nicht zwingen. In diesem Fall muss der Auftraggeber den Agenten ausdrücklich auf AGENTS.md und cpt.md verweisen.
