// Regel-Checks ohne Abhängigkeiten: node tests/regeln.mjs
import { readFileSync } from "node:fs";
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
if (/fällt (eher )?weg/i.test(html)) bad("UI enthält „fällt weg“ (R7)");
if (!/Claude \(Anthropic\)/.test(html)) bad("Datenschutztext nennt Provider nicht (R3)");
const fn = readFileSync("netlify/functions/auswerten.mjs", "utf8");
const hosts = [...fn.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map((m) => m[1]);
if (hosts.some((h) => h !== "api.anthropic.com")) bad("Function ruft anderen Provider auf (R3): " + hosts);
if (/console\.(log|error)\([^)]*\b(t|quelle|user|b|raw)\b/.test(fn)) bad("Function loggt evtl. Nutzertext (R5)");

console.log(fail ? `${fail} Fehler` : "✓ Alle Regel-Checks grün");
process.exit(fail ? 1 : 0);
