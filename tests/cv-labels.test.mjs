/* Libellés du CV en fr / de / en : mêmes clés partout, langue choisie indépendante de l'interface */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const L = createRequire(import.meta.url)("../ausbildung-cv-labels.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok  ", name); };

t("fr, de et en ont exactement les mêmes libellés, sans valeur vide", () => {
  const keys = (lang) => { const o = {}; for (const k of ["contact", "languages", "skills", "interests", "about", "education", "experience", "german", "native", "licence", "born", "bornIn", "nationality", "residence", "available", "goal", "none", "footer"]) o[k] = L.t(lang, k); return o; };
  for (const lang of L.LANGS) { for (const [k, v] of Object.entries(keys(lang))) assert.ok(v && v.length > 1, `${lang}.${k}`); for (const s of ["no", "B", "other"]) assert.ok(L.t(lang, "lic", s), `${lang}.lic.${s}`); for (const s of ["todo", "progress", "recognised", "notneeded"]) assert.ok(L.t(lang, "cert", s), `${lang}.cert.${s}`); }
  assert.notEqual(L.t("de", "education"), L.t("fr", "education")); assert.notEqual(L.t("en", "education"), L.t("de", "education"));
});
t("le français reste identique aux textes historiques du CV", () => {
  assert.equal(L.t("fr", "education"), "Formation"); assert.equal(L.t("fr", "born"), "Né(e) le "); assert.equal(L.t("fr", "cert", "recognised"), "Diplôme de fin d'études reconnu en Allemagne");
  assert.equal(L.t("fr", "goal"), "Candidature pour une formation en alternance (Ausbildung) en Allemagne"); assert.equal(L.t("fr", "lic", "B"), "Permis B");
});
t("choix de la langue : celle du candidat, sinon l'interface si prise en charge, sinon l'allemand", () => {
  assert.equal(L.pick("en", "fr"), "en"); assert.equal(L.pick("", "fr"), "fr"); assert.equal(L.pick(undefined, "es"), "de"); assert.equal(L.pick("xx", "ar"), "de"); assert.equal(L.pick("", ""), "de");
});
t("dates, pays et niveaux dans la langue du CV", () => {
  assert.match(L.date("de", "1999-05-17"), /17\.5\.1999|17\.05\.1999/); assert.match(L.date("fr", "1999-05-17"), /17\/05\/1999/); assert.match(L.date("en", "1999-05-17"), /17\/05\/1999/);
  assert.equal(L.date("fr", "pas une date"), "pas une date"); assert.equal(L.region("de", "TN"), "Tunesien"); assert.equal(L.region("en", "TN"), "Tunisia"); assert.equal(L.region("fr", "ZZZZ"), "ZZZZ");
  assert.equal(L.level("de", "none"), "keine Kenntnisse"); assert.equal(L.level("en", "B1"), "B1"); assert.equal(L.level("fr", ""), "");
});
t("clé inconnue : chaîne vide, jamais undefined", () => { assert.equal(L.t("de", "inconnue"), ""); assert.equal(L.t("de", "cert", "x"), ""); assert.equal(L.t("zz", "contact"), "Kontakt"); });
t("ligne de formation : reconnaissance, référence et date dans la langue du CV", () => {
  const x = { t: "Bac", s: "Lycée", p: "2015", recog: "recognised", recogRef: "AB-12", recogDate: "2026-03" };
  assert.equal(L.eduLine("de", x), "2015 · Bac · Lycée — Anerkennung: anerkannt, Az.: AB-12, 2026-03");
  assert.equal(L.eduLine("en", { t: "Bac", recog: "progress" }), "Bac — Recognition: in progress");
  assert.equal(L.eduLine("fr", { t: "Bac", recog: "notneeded" }), "Bac — Reconnaissance : non nécessaire");
  assert.equal(L.eduLine("fr", { t: "Bac", s: "Lycée", p: "2015" }), "2015 · Bac · Lycée", "sans reconnaissance : ligne historique inchangée");
});
console.log(`${n} tests des libellés du CV réussis`);
