/* Radar de compatibilité entreprise : candidat ↔ offre. Exécution : node tests/emp-match.test.mjs */
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const M = createRequire(import.meta.url)("../ausbildung-entreprise-match.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok  " + name); };
const full = { german: "B1", availability: "2027-08", certStatus: "recognised", birthDate: "1995-01-01", birthPlace: "Tunis", langs: [{ l: "Français", v: "C1" }], edu: [{}], exp: [{}], skills: "Excel" };
const offer = { german: "B1", start: "2027-09" };
t("profil complet et compatible : 100 %, très compatible, aucun écart", () => { const r = M.match(full, offer); assert.equal(r.score, 100); assert.equal(r.verdict, "high"); assert.equal(r.gaps, 0); assert.equal(r.confidence, "high"); });
t("allemand : un niveau en dessous = écart, deux = nettement inférieur", () => {
  assert.equal(M.match({ ...full, german: "A2" }, offer).items[0].code, "german_1");
  assert.equal(M.match({ ...full, german: "A1" }, offer).items[0].code, "german_2");
  assert.equal(M.match({ ...full, german: "none" }, offer).items[0].code, "german_2");
  assert.equal(M.match({ ...full, german: "C2" }, offer).items[0].code, "german_ok");
});
t("disponibilité : avant ou le mois du début ok, ≤ 3 mois après = retard, au-delà = loin, absente = inconnue", () => {
  const a = (v) => M.match({ ...full, availability: v }, offer).items[1].code;
  assert.equal(a("2027-09"), "avail_ok"); assert.equal(a("2027-12"), "avail_late"); assert.equal(a("2028-01"), "avail_far"); assert.equal(a(""), "avail_unk");
});
t("diplôme : reconnu, en cours, à demander, inconnu", () => {
  const c = (v) => M.match({ ...full, certStatus: v }, offer).items[2].code;
  assert.equal(c("recognised"), "cert_ok"); assert.equal(c("progress"), "cert_progress"); assert.equal(c("todo"), "cert_todo"); assert.equal(c(""), "cert_unk");
});
t("profil vide : données insuffisantes, jamais de score inventé", () => { const r = M.match({}, {}); assert.equal(r.verdict, "unknown"); assert.ok(r.score === null || r.confidence === "low"); });
t("le score est borné 0..100 et les poids totalisent 100", () => {
  assert.equal(Object.values(M.WEIGHTS).reduce((a, b) => a + b, 0), 100);
  for (const g of ["none", "A1", "A2", "B1", "C2"]) for (const av of ["", "2027-01", "2028-06"]) { const r = M.match({ ...full, german: g, availability: av }, offer); assert.ok(r.score >= 0 && r.score <= 100); }
});
t("les données personnelles ne sont jamais lues (téléphone, adresse, photo)", () => { const a = M.match(full, offer), b = M.match({ ...full, phone: "+49 1", address: "x", photo: "data:" }, offer); assert.deepEqual(a, b); });
console.log(n + " tests du radar de compatibilité réussis");
