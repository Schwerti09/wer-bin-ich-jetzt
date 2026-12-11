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

Jede Änderung: `node tests/regeln.mjs` muss grün sein.
Neue Fakten nur mit Primärquelle, url und abgerufen-Datum.
