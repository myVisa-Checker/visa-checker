/* Rapport de fraîcheur des sources du catalogue Ausbildung (Allemagne). Usage : node tests/freshness.mjs
   Une source dont la date « review_by » est dépassée s'affiche « à revérifier » sur la fiche ; ce rapport dit lesquelles. */
import { readFileSync } from "node:fs";
const d = JSON.parse(readFileSync(new URL("../ausbildung/data/occupations.json", import.meta.url), "utf8"));
const today = new Date().toISOString().slice(0, 10);
const rows = Object.entries(d.sources).map(([id, s]) => ({ id, checked: s.checked, review_by: s.review_by, stale: s.review_by < today })).sort((a, b) => a.review_by.localeCompare(b.review_by));
for (const r of rows) console.log((r.stale ? "À REVÉRIFIER " : "ok           ") + r.id.padEnd(28) + " vérifiée " + r.checked + " · à revoir avant le " + r.review_by);
console.log(`${rows.filter((r) => r.stale).length} source(s) à revérifier sur ${rows.length}.`);
