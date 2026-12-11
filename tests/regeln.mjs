// Regel-Checks ohne Abhängigkeiten: node tests/regeln.mjs
import { readFileSync } from "node:fs";
import { clean } from "../netlify/functions/auswerten.mjs";
const facts = JSON.parse(readFileSync("data/facts.json", "utf8"));
const demo = JSON.parse(readFileSync("data/demo.json", "utf8"));
const ids = new Set(facts.facts.map((f) => f.id));
let fail = 0; const bad = (m) => { fail++; console.error("✗ " + m); };

// P0: jeder Fakt mit url + abgerufen
facts.facts.forEach((f) => { if (!f.url || !f.abgerufen) bad(`Fakt ${f.id} ohne url/abgerufen`); });
if (!facts.meta?.stand) bad("facts.meta.stand fehlt (R6)");

const NUM = /\d+([.,]\d+)?\s?(%|Prozent|Mio)/i;
for (const p of demo.personas) {
  const r = p.ergebnis; if (!r) continue;
  const src = Object.values(p.eingabe).join(" ").toLowerCase();
  const all = Object.values(r.aufgaben).flat();
  all.forEach((a) => {
    if (a.evidenz === "beleg" && !ids.has(a.fakt_id)) bad(`${p.id}: beleg ohne gültige fakt_id (R2): ${a.text}`);
    if (a.zitat && !src.includes(a.zitat.toLowerCase())) bad(`${p.id}: Zitat nicht im Text: „${a.zitat}“`);
    if (NUM.test(a.text + a.begruendung)) bad(`${p.id}: Zahl ohne Faktenbox (R1): ${a.text}`);
  });
  r.koennen.forEach((k) => { if (k.zitat && !src.includes(k.zitat.toLowerCase())) bad(`${p.id}: Können-Zitat nicht im Text: „${k.zitat}“`); });
  if (r.wege.length !== 3) bad(`${p.id}: nicht genau 3 Wege`);
  if (!r.wege.some((w) => w.naehe === "sprung")) bad(`${p.id}: kein Sprung-Weg`);
  if (JSON.stringify(r).includes("fällt weg")) bad(`${p.id}: verbotene Formulierung (R7)`);
}
const html = readFileSync("index.html", "utf8") + readFileSync("assets/app.js", "utf8");
const legal = readFileSync("impressum.html", "utf8");
if (/fällt (eher )?weg/i.test(html)) bad("UI enthält „fällt weg“ (R7)");
if (!/Anthropic \\(Claude\\)/.test(html)) bad("Datenschutztext nennt Provider nicht (R3)");
if (!/Anthropic Messages API \\(Claude\\)/.test(legal)) bad("Impressum nennt den KI-Anbieter nicht");
if (/Wir speichern sie nicht|schreiben sie nicht in Logs/.test(legal)) bad("Impressum enthält weiterhin eine pauschale Nicht-Speicherzusage");
if (!/Netlify Function/.test(legal) || !/Speicher- und Löschfristen/.test(legal)) bad("Datenschutzentwurf erklärt Provider-Verarbeitung unvollständig");
const fn = readFileSync("netlify/functions/auswerten.mjs", "utf8");
const hosts = [...fn.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map((m) => m[1]);
if (hosts.some((h) => h !== "api.anthropic.com")) bad("Function ruft anderen Provider auf (R3): " + hosts);
if (/console\.(log|error)\([^)]*\b(t|quelle|user|b|raw)\b/.test(fn)) bad("Function loggt evtl. Nutzertext (R5)");

// Regression: Zitat-Enden dürfen nicht erfunden werden, nur weil der Anfang passt.
const quelleTest = "Ich habe Kunden beraten und Angebote erstellt.";
const basis = {
  status: "ok",
  koennen: [
    { label: "Beratung", zitat: "Ich habe Kunden beraten", marktsprache: "Kundenberatung" },
    { label: "Angebote", zitat: "Angebote erstellt", marktsprache: "Angebotserstellung" },
    { label: "Kommunikation", zitat: "Ich habe Kunden beraten", marktsprache: "Kommunikation" }
  ],
  aufgaben: {
    kann_ki_heute_uebernehmen: [{ text: "Standardtexte vorbereiten", zitat: "Ich habe Kunden beraten und die Abteilung geleitet", evidenz: "beleg", begruendung: "Automatisierungshypothese.", fakt_id: "wef-decline-abs" }],
    veraendert_sich: [],
    wird_wichtiger: [],
    bleibt_bei_dir: []
  },
  wege: [
    { titel: "Weg nah", warum_passt: "Beratungserfahrung.", naehe: "nah", suchbegriffe: ["Kundenberatung"], arbeitgeber_pruefen: ["Erfahrung", "Kommunikation"] },
    { titel: "Weg mittel", warum_passt: "Angebotserfahrung.", naehe: "mittel", suchbegriffe: ["Vertrieb"], arbeitgeber_pruefen: ["Angebote", "Kundenkontakt"] },
    { titel: "Weg sprung", warum_passt: "Neues Feld.", naehe: "sprung", suchbegriffe: ["Service"], arbeitgeber_pruefen: ["Lernen", "Praxis"] }
  ],
  luecken: [{ thema: "CRM", warum_wichtig: "Wird oft verlangt.", beweisstueck: "Eine Test-Pipeline erstellen.", kurssuche: "CRM Grundlagen" }],
  diese_woche: { min30: "Anzeigen lesen.", h2: "Anforderungen notieren.", wochenende: "Beispiel erstellen." },
  unsicherheit: "Offen."
};
try {
  const result = clean(basis, quelleTest);
  if (result.koennen[0].zitat !== "Ich habe Kunden beraten") bad("Zitatprüfung: gültiges Originalzitat wurde verworfen");
  if (result.aufgaben.kann_ki_heute_uebernehmen[0].zitat !== null) bad("Zitatprüfung: erfundenes Zitat-Ende wurde akzeptiert");
  if (result.aufgaben.kann_ki_heute_uebernehmen[0].evidenz !== "einschaetzung") bad("Berufsprognose wurde als Aufgaben-Automatisierungsbeleg akzeptiert");
} catch (e) { bad("Server-Validator-Regressionstest fehlgeschlagen: " + e.message); }

if (!/rateLimit:\s*\{\s*windowLimit:\s*5/.test(fn)) bad("Netlify-Rate-Limit fehlt");
if (!/MAX_BODY_BYTES\s*=\s*8192/.test(fn) || !/readLimitedBody/.test(fn)) bad("Serverseitige Request-Byte-Grenze fehlt");
if (!/normalizeQuote/.test(fn) || /slice\(0,\s*25\)/.test(fn)) bad("Strikte vollständige Zitatprüfung fehlt");
if (!/const parse = \(value\) => JSON\.parse\(value\.trim\(\)\)/.test(fn)) bad("KI-Antwort wird nicht als reines JSON geparst");

console.log(fail ? `${fail} Fehler` : "✓ Alle Regel-Checks grün");
process.exit(fail ? 1 : 0);
