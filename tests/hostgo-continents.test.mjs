// Tests des continents de la recherche Host & Go (hostgo-countries.js) : chaque pays a un continent, aucun doublon, noms dans 7 langues.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const C = createRequire(import.meta.url)("../hostgo-countries.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok   " + name); };

t("chaque pays de la liste a un continent (sauf « other »)", () => {
  const sans = C.CODES.filter((c) => c !== "other" && !C.continentOf(c));
  assert.deepEqual(sans, [], "pays sans continent : " + sans.join(" "));
});
t("aucun pays n'est dans deux continents, et aucun code inconnu", () => {
  const vus = new Map();
  for (const [k, liste] of Object.entries(C.CONT)) for (const c of liste.split(" ")) {
    assert.ok(C.CODES.includes(c), "code inconnu : " + c); assert.ok(!vus.has(c), c + " dans " + vus.get(c) + " et " + k); vus.set(c, k);
  }
});
t("repères : Tunisie en Afrique, Allemagne en Europe, Brésil en Amérique du Sud, Australie en Océanie", () => {
  assert.equal(C.continentOf("tn"), "africa"); assert.equal(C.continentOf("de"), "europe"); assert.equal(C.continentOf("br"), "samerica"); assert.equal(C.continentOf("au"), "oceania"); assert.equal(C.continentOf("us"), "namerica"); assert.equal(C.continentOf("jp"), "asia");
});
t("noms des continents en fr, en, ar, es, pt, de, zh (7 chacun)", () => {
  for (const l of ["fr", "en", "ar", "es", "pt", "de", "zh"]) for (const k of C.CONT_KEYS) assert.ok(C.continentName(k, l), l + " " + k);
  assert.equal(C.CONT_KEYS.length, 7);
});
console.log("\n" + n + " tests des continents réussis");
