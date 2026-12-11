# Regeln „Wer bin ich jetzt?“ (gelten für Menschen und KI-Agenten)

R1  Keine Zahl im UI ohne fact_id aus data/facts.json.
R2  Evidenz „beleg“ nur mit gültiger fact_id, sonst automatisch „einschaetzung“ (Client + Server).
R3  Der Datenschutztext nennt exakt die Provider, die der Code aufruft (aktuell nur Anthropic).
R4  Arbeitgeber-Spiegel (geplant): kein Score, keine Rangliste, keine Sortierung nach Passung.
R5  API-Keys nur serverseitig. Nutzertexte nie in Logs, Storage oder Analytics.
R6  Stand-Datum kommt aus facts.meta.stand, nie hartcodiert.
R7  Aufgaben-Spalte heißt „Kann KI heute schon übernehmen“, nie „fällt weg“.
R9  Können-Karte trägt immer die Kennzeichnung „Selbst erklärt … Nicht von einer Prüfstelle bestätigt.“
R12 Farbe trägt nie allein Bedeutung (Evidenz = Farbe + Form + Wort).
R13 Berufsprognosen und Aufgaben-Automatisierung strikt trennen: Fakten über erwartete Beschäftigungsentwicklung eines Berufs belegen nicht, dass eine konkrete Einzelaufgabe heute technisch automatisierbar ist. Nur Fakten verwenden, deren Aussageart und Geltungsbereich die konkrete Aussage tatsächlich stützen.

Jede Änderung: node tests/regeln.mjs muss grün sein.
Neue Fakten nur mit Primärquelle, url und abgerufen-Datum.

## VERBINDLICHER START FÜR JEDEN NEUEN CHAT / AGENTEN

Vor jeder neuen Aufgabe, jedem neuen Chat und jedem Wechsel von Modell oder Account den aktuellen Projektstand frisch aus dem Repository lesen. Chat-Erinnerungen ersetzen diese Dateien nicht.

Verbindliche Lesereihenfolge:
1. AGENTS.md
2. cpt.md
3. CLAUDE.md (diese Datei)
4. MASTERPLAN_2035_MONETARISIERUNG.md
5. README.md

Erst danach den aktuellen Branch, letzten Commit, Git-Änderungen sowie alle für die Aufgabe betroffenen Quell- und Testdateien prüfen. Kein Agent darf direkt mit einer Änderung starten, bevor der Kontext geladen wurde. Ist eine Datei nicht erreichbar, muss der Agent dies offen melden.

Am Ende jeder Aufgabe cpt.md aktualisieren: erledigte Arbeit, geänderte Dateien, Tests mit echtem Ergebnis, Commit/Branch, offene Punkte und den nächsten konkreten Schritt. Die Übergabe muss einen neuen Agenten ohne Zugriff auf den vorherigen Chat arbeitsfähig machen.

Die jeweils aktuelle Implementierung im Repository ist maßgeblich. Ein Eintrag im Masterplan ist keine implementierte Funktion. Bei Widersprüchen nicht stillschweigend entscheiden, sondern den Projektinhaber informieren.
