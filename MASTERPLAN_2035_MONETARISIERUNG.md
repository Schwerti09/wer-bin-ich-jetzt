# MASTERPLAN 2035 – Design, Produkt und Monetarisierung
**Projekt:** Wer bin ich jetzt?  
**Stand:** 11. Dezember 2026  
**Status:** Produkt- und Umsetzungsplan; noch keine Design- oder Funktionsänderung

---

## 1. Leitidee

„Wer bin ich jetzt?“ wird zum digitalen Zukunfts- und Karriere-Cockpit. Es hilft Menschen, ihre Berufserfahrung sichtbar zu machen, die Veränderung ihrer Aufgaben zu verstehen und konkrete nächste Schritte zu entwickeln.

**Markenversprechen:** Mit Beleg. Ohne Schönreden.

Die Oberfläche darf wie ein Produkt aus dem Jahr 2035 wirken. Die Aussagen müssen aber nachvollziehbar, vorsichtig und überprüfbar bleiben. Wir verkaufen keine Zukunftsprophezeiung und keinen angeblichen persönlichen KI-Eignungsscore.

### Das Produkt soll drei Dinge leisten

1. **Erkennen:** Was kann ich tatsächlich? Welche Aussagen stammen direkt aus meinen Worten?
2. **Einordnen:** Welche Aufgaben verändern sich, welche werden wichtiger und welche sind technisch automatisierbar?
3. **Handeln:** Welche Berufswege kann ich prüfen und welches konkrete Beweisstück kann ich als Nächstes erstellen?

## 2. Ausgangspunkt im Repository

Der aktuelle Stand ist ein schlanker Prototyp mit Vanilla HTML/CSS/JavaScript, Netlify Functions und einer Claude-Auswertung.

Vorhanden sind:
- Drei kurze Fragen zur bisherigen Arbeit, zu Erfolgen und zu gern erledigten Aufgaben.
- Sechs Beispiel-Personas, davon drei mit vorbereiteter Beispielauswertung.
- Eine Übersetzung von persönlichen Formulierungen in Arbeitsmarkt-Sprache.
- Ein Aufgaben-Radar mit vier Bereichen: „Kann KI heute schon übernehmen“, „Verändert sich“, „Wird wichtiger“ und „Bleibt bei dir“.
- Drei mögliche Berufswege mit Nähe-Einschätzung und Suchbegriffen.
- Lücken, konkrete Beweisstücke und ein Wochenplan.
- Fakten mit Primärquellen, Abrufdatum und Evidenzstatus.
- Eine druckbare Können-Karte.
- Eine serverseitige Netlify-Funktion für Live-Auswertungen über Anthropic.

Noch nicht vorhanden bzw. vor einem kommerziellen Start zu erledigen:
- Neues visuelles Designsystem und ein responsives Cockpit.
- Benutzerkonten oder bewusstes Speichern eines Profils.
- Zahlungsabwicklung, Premium-Funktionen und B2B-Verwaltung.
- Rate-Limit und belastbare Kostenkontrolle für die KI-Funktion.
- Vollständige Impressums- und Datenschutzhinweise; das Impressum enthält aktuell Platzhalter.
- Messung von Nutzung und Wirtschaftlichkeit ohne Speicherung der eingegebenen Freitexte.

**Wichtig:** Der erste Designschritt soll kein unnötiger Komplettumbau der Technik werden. Die vorhandene statische Architektur ist schnell, leichtgewichtig und für die erste visuelle Produktstufe ausreichend. Ein Framework-Wechsel wird erst dann geprüft, wenn neue Funktionen ihn wirklich notwendig machen.

## 3. Visuelles Zielbild 2035

### Designrichtung: Premium Future Work

Nicht „Cyberpunk-Spiel“, sondern ein hochwertiges, ruhiges, intelligentes Produkt. Die Gestaltung kombiniert Editorial Design mit einer futuristischen Datenoberfläche.

**Visuelle Bausteine**
- Dunkles Graphit und tiefes Navy als Hauptoberfläche.
- Leuchtendes Türkis/Cyan für Interaktion und Datenverbindungen.
- Warme Akzentfarbe für persönliche Aussagen.
- Grün, Gold und Grau für Evidenzzustände – aber niemals Farbe allein.
- Große, klare Überschriften und kurze, gut lesbare Textblöcke.
- Räumliche Tiefe durch Layer, feine Linien, sanfte Schatten und gezielte Lichtakzente.
- Hochwertige SVG-Grafiken und interaktive Datenvisualisierungen statt beliebiger Stockfotos.
- Lichtmodus zusätzlich zum dunklen Modus; Beamer-Modus bleibt erhalten.

**Animationen**
- Sanftes Erscheinen von Fähigkeiten und Datenverbindungen.
- Übergänge zwischen Eingabe, Analyse und Ergebnis.
- Kleine Reaktionen bei Auswahl, Fortschritt und Quellenöffnung.
- Kein dauerhaftes Blinken, kein übertriebenes Parallax und keine Animation, die Inhalte versteckt.
- Betriebssystem-Einstellung „Bewegung reduzieren“ wird respektiert.

### A. Neue Startseite

Der erste Bildschirm soll das Produkt in wenigen Sekunden verständlich machen.

**Hero-Ansicht**
- Große Aussage: „Deine Erfahrung ist mehr wert, als dein Lebenslauf zeigt.“
- Darunter: „Wir machen sichtbar, was du kannst, was sich verändert und welche Schritte du jetzt prüfen kannst.“
- Zentral eine animierte Skill-Konstellation: Berufserfahrung → Fähigkeiten → Aufgaben → mögliche Wege.
- Primärer Einstieg: „Mein Können sichtbar machen“.
- Zweiter Einstieg: „Beispiel erleben“.
- Sichtbarer Vertrauenssatz: „Keine Eignungsnote. Keine erfundenen Versprechen. Jede Aussage mit nachvollziehbarer Grundlage.“

**Darunter**
1. Drei Schritte: Erzählen – Verstehen – Handeln.
2. Interaktive Demo mit einer Beispiel-Persona.
3. Ein Ausschnitt aus dem Aufgaben-Radar.
4. Eine Beispiel-Können-Karte.
5. Fakten- und Quellenbereich.
6. Transparente Hinweise zu KI, Datenverarbeitung und Grenzen.

### B. Eingabe als geführtes Erlebnis

Das bestehende Drei-Fragen-Prinzip bleibt erhalten. Der Nutzer wird nicht mit einem langen Lebenslauf-Formular abgeschreckt.

- Eine Frage pro Schritt, klare Fortschrittsanzeige.
- Beispiele als Inspiration, nicht als vorgetäuschte echte Kundenfälle.
- Verständliche Datenschutzinformation direkt vor dem Absenden.
- Warnung bei möglichen personenbezogenen Daten.
- Optional später: Berufsfeld, Region oder gewünschte Veränderung – aber erst, wenn der konkrete Nutzen klar ist.
- Keine Pflicht zur Registrierung.

### C. Ergebnis als persönliches Cockpit

Die heutige lange Ergebnisliste wird eine übersichtliche, visuelle Arbeitsfläche.

**1. Dein Können – Skill Constellation**
- Fähigkeiten erscheinen als verbundene Knoten.
- Ein Klick zeigt das Originalzitat und die abgeleitete Arbeitsmarkt-Formulierung.
- Quelle und Evidenzstatus sind direkt erkennbar.
- Nutzer können Fähigkeiten selbst markieren oder aus der Können-Karte entfernen.
- Keine Rangliste und keine Prozentbewertung.

**2. Aufgaben-Radar**
- Die vier bestehenden Bereiche werden als visuelle Bereiche dargestellt.
- Auf Mobilgeräten als aufklappbare Karten oder Tabs.
- Jede Aufgabe zeigt: Originalzitat, Begründung, Evidenzstatus und gegebenenfalls Quelle.
- „Technisch machbar“ darf niemals als „wird ersetzt“ dargestellt werden.

**3. Drei mögliche Wege**
- Drei klar unterschiedliche Karten: naher Weg, angrenzender Weg, möglicher Neustart.
- Jede Karte zeigt, warum sie vorgeschlagen wird, was noch fehlt und welche Anforderungen Arbeitgeber tatsächlich nennen.
- Nähe ist eine Orientierung, kein mathematischer Eignungswert.
- Suchbegriffe führen weiterhin zu realen Stellen-Suchmöglichkeiten.
- Später können verifizierte Stellenanzeigen ergänzt werden, aber nur über rechtlich und technisch belastbare Datenquellen.

**4. Lücke → Beweisstück**
- Jede Lücke wird als kleine Aufgabe mit Ergebnis dargestellt.
- Beispiele: Mini-Projekt, Arbeitsprobe, Ablaufbeschreibung, Präsentation oder dokumentierte Übung.
- Nutzer können Aufgaben selbst abhaken.
- Die Oberfläche zeigt Fortschritt bei erledigten Schritten, niemals einen persönlichen Arbeitsmarkt- oder Eignungsscore.

**5. Dein nächster Schritt**
- Wochenplan als interaktive Aufgabenliste.
- Jede Aktion hat einen klaren Zweck und ein sichtbares Ergebnis.
- Später Erinnerungen nur mit ausdrücklicher Einwilligung.

**6. Dein Dossier**
- Können-Karte als professionelles PDF.
- Zusammenfassung der Fähigkeiten und Originalbelege.
- Drei Berufswege samt offenen Anforderungen.
- Beweisstücke und nächste Schritte.
- Export und Teilen nur durch bewusste Nutzeraktion.

## 4. Produkt- und Technikplan

### Grundsatz

Zuerst die vorhandene Seite visuell und strukturell verbessern. Kein Framework-Wechsel nur aus modischen Gründen. HTML, CSS, JavaScript und Netlify reichen für die erste Cockpit-Version.

### Technische Arbeitspakete

1. **Designsystem:** CSS-Variablen, Farben, Typografie, Raster, Abstände, Buttons, Karten, Badges, Dialoge und Fokuszustände zentral definieren.
2. **Komponentenstruktur:** Startseite, Eingabe, Ergebnisbereiche und Dossier logisch aufteilen. Die bestehende Geschäftslogik und Faktenstruktur nicht unnötig neu schreiben.
3. **Visualisierungen:** Skill-Konstellation, Aufgaben-Radar und Fortschrittsdarstellung mit zugänglichen SVG-/HTML-Elementen umsetzen.
4. **Responsivität:** Smartphone zuerst, dann Tablet und Desktop. Keine horizontalen Scrollflächen für zentrale Inhalte.
5. **Barrierefreiheit:** Tastaturbedienung, sichtbarer Fokus, Kontraste, Screenreader-Namen, reduzierte Bewegung und verständliche Statusmeldungen.
6. **Performance:** Keine schwere 3D-Engine für reine Dekoration. Bilder und Animationen müssen die Ladezeit nicht spürbar verschlechtern.
7. **Qualitätssicherung:** Regeltests, mobile Tests, Browser-Tests und Prüfung aller Ergebniszustände.

### Sicherheit und Betrieb – vor kostenpflichtigem Livebetrieb

- Rate-Limit und Missbrauchsschutz auf der Serverfunktion ergänzen.
- API-Ausgaben streng validieren; keine Nutzertexte in Logs.
- Tokenverbrauch und Kosten pro Analyse erfassen, aber keine Freitexte oder identifizierenden Profile speichern.
- Ausgaben, Zeitlimits und Monatsbudgets begrenzen.
- Fehlerzustände und Anbieter-Ausfälle verständlich anzeigen.
- Anthropic-Verarbeitung, Auftragsverarbeitung, Unterauftragsverarbeiter, Speicherfristen und mögliche Drittlandtransfers fachlich prüfen und in der Datenschutzerklärung korrekt beschreiben.
- Impressum und Datenschutz vollständig statt mit Platzhaltern veröffentlichen.
- Zahlungsfreigabe ausschließlich serverseitig nach bestätigtem Zahlungsereignis. Ein Rücksprung auf eine Erfolgsseite allein darf keinen Premiumzugang freischalten.

### Spätere Ausbaustufe

Wenn Nutzer ein Profil dauerhaft speichern möchten, geschieht das nur nach ausdrücklicher Wahl. Dann braucht es ein bewusstes Datenmodell mit Export, Löschung und klaren Aufbewahrungsregeln. Für B2B kommt eine getrennte Organisationsverwaltung hinzu. Die erste Version braucht weder Nutzerkonto noch Datenbank.

## 5. Monetarisierung – ohne die Marke zu beschädigen

Die stärkste Positionierung ist nicht „noch ein KI-Karriereberater“. Sie ist ein unabhängiges, nachvollziehbares Werkzeug, das Menschen ihre Fähigkeiten verständlich macht und sie in konkrete Handlung bringt.

Daraus ergibt sich ein gestuftes Geschäftsmodell.

### Stufe 1: Kostenloser Einstieg

Kostenlos bleiben:
- Beispiel-Personas.
- Eine grundlegende persönliche Auswertung mit klar begrenztem, missbrauchsgeschütztem Kontingent.
- Die wichtigsten Ergebnisse und ihre Begründungen.
- Quellen und Faktenlage.
- Mindestens ein sinnvoller nächster Schritt.

Warum? Die Nutzer sollen zuerst erleben, dass das Produkt wirklich hilft. Das schafft Vertrauen und eine realistische Grundlage für spätere Käufe.

### Stufe 2: Einmaliger Premium-Bericht für Privatpersonen

**Arbeitstitel: Zukunfts-Dossier**

Preis-Hypothese zum Testen: **6,90 € / 9,90 € / 12,90 €** als alternative Einmalpreise. Das sind Testwerte, keine behaupteten Marktpreise.

Zusätzlicher Nutzen:
- Hochwertig gestaltetes PDF-Dossier.
- Professionelle Können-Karte.
- Formulierungen für Lebenslauf und berufliches Profil.
- Drei mögliche Wege mit Anforderungen und offenen Fragen.
- Persönlicher Beweisstück- und Aktionsplan.
- Exportierbare Inhalte, die der Nutzer selbst weiterverwenden kann.

Die kostenlose Basis darf nicht künstlich unbrauchbar gemacht werden. Bezahlt wird für Zeitersparnis, bessere Aufbereitung und zusätzliche Arbeitswerkzeuge.

### Stufe 3: 30-Tage-Neustart-Pass

Erst einführen, wenn die Funktionen wirklich vorhanden sind.

Preis-Hypothese: **19,90 € bis 29,90 € für 30 Tage** statt sofort ein dauerhaftes Abonnement zu erzwingen.

Möglicher Umfang:
- Mehrere Analysen und Vergleiche.
- Stellenanzeigen selbst einfügen und Anforderungen mit dem eigenen Können abgleichen.
- Beweisstück-Portfolio und Fortschrittsübersicht.
- Bewerbungsbausteine und Gesprächsvorbereitung.
- Export eines vollständigen Bewerbungs- und Kompetenzdossiers.

Ein Abo lohnt sich erst, wenn Nutzer einen wiederkehrenden Nutzen haben. Eine einmalige berufliche Neuorientierung rechtfertigt nicht automatisch monatliche Zahlungen.

### Stufe 4: B2B-Lizenzen – das größere Geschäftsmodell

Das kann langfristig wichtiger werden als Einzelverkäufe.

**Geeignete Zielgruppen**
- Outplacement- und Transfergesellschaften.
- Bildungsträger und Weiterbildungseinrichtungen.
- Berufliche Beratungs- und Coachinganbieter.
- Volkshochschulen und berufliche Akademien.
- Unternehmen für freiwillige interne berufliche Entwicklung und Weiterbildung.

**Was B2B erhält**
- Zugang für eine Gruppe oder einen Kurs.
- Gemeinsame Workshop- und Moderationsansicht.
- Exportierbare persönliche Dossiers.
- Gruppenfortschritt nur in aggregierter Form.
- Verwaltung von Kursen, Kontingenten und Nutzungsrechten.
- Optional eigenes Branding.

**Pilot-Angebot als Test:** ein bezahlter Kleingruppen-Pilot mit etwa 10–15 Teilnehmern und einem festen Gesamtpreis. Ein erster Preisrahmen von **490–990 €** kann im Marktgespräch getestet werden. Er ist eine Hypothese und muss mit tatsächlichem Betreuungsaufwand, KI-Kosten und Zahlungsbereitschaft abgeglichen werden.

**Wichtig:** Kein Arbeitgeber soll einzelne Beschäftigte anhand eines KI-Scores bewerten oder auswählen können. Das Produkt bleibt ein Werkzeug für die Selbstorientierung und für menschlich begleitete Entwicklung.

### Stufe 5: Weiterbildungspartner und Affiliate

Die vorhandenen Lücken und Beweisstücke bieten eine natürliche Verbindung zu Weiterbildung.

Beispiel:
- Das Ergebnis zeigt eine Lücke bei Excel.
- Das Produkt zeigt zunächst kostenlose Lernmöglichkeiten.
- Danach können passende kostenpflichtige Kurse angeboten werden.
- Ein Partnerlink wird nur dann genutzt, wenn der Kurs wirklich zur genannten Lücke passt.

Udemy betreibt ein Affiliate-Programm über Impact. Laut den veröffentlichten Teilnahmebedingungen werden unter anderem eine bereits aktive Website und mindestens 500 eindeutige Besucher pro Monat in den vergangenen drei Monaten erwartet. Die Annahme wird geprüft; Provisionen sind nicht garantiert. Andere Bildungsanbieter können später einzeln geprüft werden.

**Regeln für Affiliate**
- Werbung und Partnerlinks sichtbar kennzeichnen.
- Nie einen Kurs höher platzieren, nur weil die Provision besser ist.
- Kostenlose Angebote zuerst zeigen, wenn sie den Bedarf decken.
- Keine Provision auf staatliche oder kostenlose Beratungsangebote erfinden.
- Keine persönliche Empfehlung als unabhängig darstellen, wenn Geld dafür fließt.

### Stufe 6: Vermittlung menschlicher Beratung

Später kann der Nutzer freiwillig einen passenden Coach, Bewerbungsberater oder Bildungspartner kontaktieren.

Mögliche Einnahmen:
- Qualifizierte Kontaktanfrage mit ausdrücklicher Zustimmung.
- Fest vereinbarte Vermittlungsgebühr.
- Partnerschaft mit Beratungsstellen oder Bildungsträgern.

Keine Weitergabe von Freitexten oder persönlichen Ergebnissen ohne ausdrückliche, informierte Zustimmung.

### Was wir ausdrücklich nicht machen

- Keine Werbebanner zwischen den Ergebnissen.
- Keine bezahlte Rangliste von Berufswegen.
- Keine Weitergabe oder Vermarktung persönlicher Nutzerprofile.
- Keine Arbeitgeberbewertung von Einzelpersonen.
- Kein kostenpflichtiger „Sicherheits-Score“ für die berufliche Zukunft.
- Keine künstliche Verknappung oder Angstwerbung.

## 6. Reihenfolge der Umsetzung

### Phase A – Grundlage absichern
- Platzhalter in Impressum und Datenschutz entfernen.
- KI-Datenfluss, Aufbewahrung und Anbieterbeziehung prüfen.
- Rate-Limit und KI-Kostenkontrolle ergänzen.
- Bestehende Regeltests erweitern und grün halten.
- Bestehende Funktionen und Inhalte vollständig inventarisieren.

**Ergebnis:** Ein belastbarer Prototyp, der für einen echten öffentlichen Test vorbereitet ist.

### Phase B – Visuelle Neugestaltung
- Designsystem und Typografie aufbauen.
- Neue Startseite gestalten.
- Geführte Eingabe umsetzen.
- Ergebnis-Cockpit aufbauen.
- Skill-Konstellation und Aufgaben-Radar visualisieren.
- Dossier und Druckansicht hochwertig gestalten.
- Mobil- und Barrierefreiheit prüfen.

**Ergebnis:** Eine sichtbar neue, professionelle Produktoberfläche – ohne die bestehende Produktidee zu verlieren.

### Phase C – Erste Einnahmen
- Kostenlose Basis und Premium-Dossier einführen.
- Zahlungsanbieter und serverseitige Freischaltung integrieren.
- Testpreise und Abbruchstellen messen.
- KI-Kosten pro Analyse gegen Nettoerlös stellen.
- Erste echte Nutzer mit einer kleinen Preisprobe testen.

**Ergebnis:** Nachweis, ob Einzelpersonen tatsächlich für die zusätzliche Aufbereitung und Arbeitswerkzeuge bezahlen.

### Phase D – B2B-Pilot
- Eine Demo-Version für Bildungsträger und Outplacement erstellen.
- Ein Pilotangebot mit kleiner Gruppe verkaufen.
- Feedback von Teilnehmern und Beratern getrennt erfassen.
- Datenschutz und Rollenrechte für B2B sauber trennen.
- Nach dem Pilot die Lizenzpreise anhand des Aufwands kalkulieren.

**Ergebnis:** Erste belastbare Geschäftskunden-Erfahrungen.

### Phase E – Partnernetzwerk und Wachstum
- Weiterbildungspartner nach Qualität auswählen.
- Affiliate-Angebote transparent integrieren.
- Coach- und Beratungsnetzwerk nur mit Opt-in aufbauen.
- Verifizierte Stellenquellen prüfen und gegebenenfalls rechtssicher integrieren.
- Themen- und Ratgeberseiten auf Basis realer Daten und echter Nutzerfragen aufbauen.

**Ergebnis:** Mehr als eine einzelne KI-Auswertung: ein vertrauenswürdiges Ökosystem für berufliche Neuorientierung.

## 7. Kennzahlen, die wir wirklich brauchen

Nicht nur Besucherzahlen zählen. Entscheidend ist, ob das Produkt Menschen hilft und wirtschaftlich funktioniert.

**Produkt**
- Wie viele starten die Eingabe?
- Wie viele schließen sie ab?
- Wie oft öffnen sie Quellen und Begründungen?
- Welche Berufswege werden weiter geprüft?
- Wie viele Beweisstücke werden erstellt oder abgehakt?
- Wie viele kehren freiwillig zurück?

**Wirtschaftlichkeit**
- KI-Kosten pro erfolgreicher Auswertung.
- Kosten für Zahlung, Support und Rückerstattungen.
- Nettoerlös pro zahlendem Nutzer.
- Deckungsbeitrag pro Dossier und pro 30-Tage-Pass.
- Anteil der kostenlosen Nutzer, die ein Zusatzprodukt kaufen.
- Kosten für die Gewinnung eines zahlenden Nutzers.

**B2B**
- Anzahl aktiver Teilnehmender je Pilot.
- Zeitaufwand der betreuenden Fachkraft.
- Verlängerungs- und Wiederkaufsbereitschaft.
- Kosten pro Teilnehmer und Deckungsbeitrag je Gruppe.

Erst nach echten Messwerten werden Umsatzprognosen seriös. Keine fiktiven Millionenprognosen aus bloßen Besucherzahlen ableiten.

## 8. Recht und Vertrauen

- Das Impressum muss vor einem kommerziellen Betrieb vollständig sein. § 5 DDG regelt die Anbieterinformationen für geschäftsmäßige digitale Dienste.
- Kommerzielle Kommunikation muss als solche erkennbar sein. Das ist unter anderem in § 6 DDG und § 5a UWG geregelt.
- Ein zahlungspflichtiger Online-Bestellvorgang braucht eine klare, eindeutige Bestellhandlung. § 312j BGB ist bei der Gestaltung des Checkouts zu berücksichtigen.
- Die Verarbeitung von Nutzereingaben über einen KI-Anbieter muss mit den tatsächlichen Rollen, Verträgen, Unterauftragsverarbeitern und Speicherregeln übereinstimmen. Artikel 28 DSGVO enthält Anforderungen an Auftragsverarbeitung, soweit sie in dieser Konstellation greift.
- Die KI-Verordnung nennt unter anderem KI-Systeme für die Auswahl und Bewertung von Bewerbern sowie bestimmte Entscheidungen im Beschäftigungsverhältnis als Hochrisiko-Bereiche. Die EU-Kommission nennt für diese Hochrisiko-Regeln aktuell den 2. Dezember 2027 als Anwendungsbeginn. Die Einstufung hängt vom vorgesehenen Verwendungszweck ab. Deshalb bleibt unser Produkt konsequent auf Selbstorientierung und menschlich begleitete Entwicklung ausgerichtet; eine Arbeitgeber-Auswahlfunktion wäre ein eigenes, rechtlich zu prüfendes Vorhaben.

Das ist eine Produkt- und Umsetzungsleitlinie, keine Rechtsberatung.

## 9. Erfolgskriterien für die Version 2035

Die neue Version ist erst dann wirklich besser, wenn:

1. Ein Erstnutzer innerhalb weniger Sekunden versteht, was das Produkt leistet.
2. Die Eingabe einfach bleibt und nicht zu einem langen Formular anwächst.
3. Das Ergebnis wie ein hochwertiges persönliches Cockpit wirkt und nicht wie ein langer KI-Chat.
4. Jede wichtige Aussage auf die Grundlage zurückgeführt werden kann.
5. Auf dem Smartphone alle Kernfunktionen genauso gut nutzbar sind.
6. Die kostenlose Version echten Nutzen liefert.
7. Premium-Angebote einen klaren Zusatznutzen haben.
8. B2B-Kunden das Produkt einsetzen können, ohne dass persönliche Profile zu Bewertungsinstrumenten werden.
9. Die KI-Kosten pro Analyse bekannt und kontrollierbar sind.
10. Die Regeln aus CLAUDE.md – einschließlich Belegpflicht, Transparenz, keinem Score und der Kennzeichnung der Können-Karte – weiterhin eingehalten werden.

---

## Quellen und externe Grundlagen

- EU-Kommission: [Navigieren im KI-Gesetz – Anwendungszeitplan](https://digital-strategy.ec.europa.eu/de/faqs/navigating-ai-act)
- EU-KI-Verordnung, insbesondere Anhang III: [Verordnung (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689)
- DDG § 5: [Allgemeine Informationspflichten](https://www.gesetze-im-internet.de/ddg/__5.html)
- DDG § 6: [Kommerzielle Kommunikation](https://www.gesetze-im-internet.de/ddg/__6.html)
- UWG § 5a: [Irreführung durch Unterlassen](https://www.gesetze-im-internet.de/uwg_2004/__5a.html)
- BGB § 312j: [Zahlungspflichtige Online-Bestellung](https://www.gesetze-im-internet.de/bgb/__312j.html)
- DSGVO Artikel 28: [Auftragsverarbeiter](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Udemy: [Affiliate-Programm](https://www.udemy.com/affiliate/) und [Teilnahmebedingungen](https://partnersuccess.udemy.com/s/article/360049411833?language=en_US)
- Anthropic: [Aktuelle API-Preisgestaltung und Kostenkontrolle](https://platform.claude.com/docs/en/about-claude/pricing)
- Bundesagentur für Arbeit: [Nutzungsbedingungen der Jobsuche](https://www.arbeitsagentur.de/nutzungsbedingungen-jobboerse)

