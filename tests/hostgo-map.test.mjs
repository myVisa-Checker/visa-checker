// Tests du module de carte Host & Go (hostgo-map.js) : projection, requêtes de recherche, lecture d'une position, traductions.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const M = createRequire(import.meta.url)("../hostgo-map.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok   " + name); };

t("projection : aller-retour degrés -> pixels -> degrés sans dérive", () => {
  for (const [lat, lon] of [[36.8065, 10.1815], [48.8566, 2.3522], [-33.86, 151.2], [0, 0]]) for (const z of [3, 12, 19]) {
    const p = M.px(lat, lon, z), b = M.ll(p[0], p[1], z); assert.ok(Math.abs(b[0] - lat) < 1e-9 && Math.abs(b[1] - lon) < 1e-9, lat + "," + lon + "@" + z);
  }
});
t("projection : tuile de Tunis au zoom 12 (référence OpenStreetMap)", () => { const p = M.px(36.8065, 10.1815, 12); assert.deepEqual([Math.floor(p[0] / 256), Math.floor(p[1] / 256)], [2163, 1597]); });
t("recherche : adresse complète d'abord, puis code postal seul, pays ajouté ; rien sans adresse ni code", () => {
  assert.deepEqual(M.queries({ addr: " 12 rue des Oliviers ", zip: "9000", country: "Tunisie" }), ["12 rue des Oliviers, 9000, Tunisie", "9000, Tunisie"]);
  assert.deepEqual(M.queries({ addr: "12 rue des Oliviers", zip: "", country: "" }), ["12 rue des Oliviers"]);
  assert.deepEqual(M.queries({ addr: "", zip: "", country: "Tunisie" }), []);
});
t("position enregistrée : format « lat,lon » validé, valeurs hors limites refusées", () => {
  assert.deepEqual(M.parseGeo("36.806285,10.182036"), { lat: 36.806285, lon: 10.182036 });
  for (const s of ["", "abc", "95,10", "36,200", "36.8;10.1", "<b>,1"]) assert.equal(M.parseGeo(s), null, s);
});
t("pays de repli : un centre pour chaque pays du formulaire (sauf « Autre »)", () => { assert.deepEqual(Object.keys(M.CENTER).sort(), ["be", "de", "dz", "es", "fr", "ie", "it", "ma", "nl", "pt", "tn"]); });
t("traductions : mêmes clés en FR, EN et AR, aucune vide", () => {
  const k = Object.keys(M.TX.fr).sort(); for (const l of ["en", "ar"]) assert.deepEqual(Object.keys(M.TX[l]).sort(), k, l);
  for (const l of ["fr", "en", "ar"]) for (const v of Object.values(M.TX[l])) assert.ok(v.trim().length > 1);
});
console.log("\n" + n + " tests de la carte Host & Go réussis");
