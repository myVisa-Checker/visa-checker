/* Correspondance candidat / offres : dimension métier + radar entreprise inchangé */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const rq = createRequire(import.meta.url), CM = rq("../ausbildung-candidat-match.js"), EM = rq("../ausbildung-entreprise-match.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok  ", name); };
const cand = { german: "B1", availability: "2027-01", certStatus: "recognised", langs: [{}], edu: [{}], exp: [{}], skills: "x", birthDate: "2000-01-01", birthPlace: "Tunis", occupations: ["a", "b"], mainOccupation: "a" };
const offer = (id, occupation, extra = {}) => ({ id, occupation, german: "B1", start: "2027-09", ...extra });
t("métier principal 100 > secondaire 60 > autre 0, à profil égal", () => {
  const r = CM.rank(cand, [offer("o3", "z"), offer("o2", "b"), offer("o1", "a")]);
  assert.deepEqual(r.map((x) => x.offer.id), ["o1", "o2", "o3"]); assert.equal(r[0].occ, "occ_main"); assert.equal(r[1].occ, "occ_second"); assert.equal(r[2].occ, "occ_other");
  assert.ok(r[0].score > r[1].score && r[1].score > r[2].score);
});
t("le radar entreprise est réutilisé tel quel (même résultat sans la dimension métier)", () => {
  const e = EM.match(cand, offer("x", "a")), r = CM.score({ ...cand, occupations: [], mainOccupation: "" }, offer("x", "a"));
  assert.equal(r.score, e.score, "sans métier déclaré : dimension ignorée, score identique au radar");
  assert.deepEqual(EM.WEIGHTS, { german: 40, avail: 20, cert: 25, filled: 15 });
});
t("principal par défaut = premier métier coché ; principal absent des métiers ignoré", () => {
  assert.equal(CM.mainOf({ occupations: ["b", "c"], mainOccupation: "" }), "b"); assert.equal(CM.mainOf({ occupations: ["b"], mainOccupation: "z" }), "b"); assert.equal(CM.mainOf({}), "");
});
t("allemand insuffisant et début trop proche pèsent sur le classement", () => {
  const r = CM.rank({ ...cand, german: "A1" }, [offer("g", "a", { german: "B2" }), offer("h", "b", { german: "A1" })]);
  assert.equal(r[0].offer.id, "h", "un métier secondaire compatible passe devant un principal à 2 niveaux d'écart");
});
t("offres déjà candidatées exclues ; 10 au plus ; entrées invalides ignorées ; ordre stable", () => {
  const many = Array.from({ length: 15 }, (_, i) => offer("id" + String(i).padStart(2, "0"), "a"));
  const r = CM.rank(cand, [null, {}, ...many], ["id00"]); assert.equal(r.length, 10); assert.ok(!r.some((x) => x.offer.id === "id00")); assert.equal(r[0].offer.id, "id01");
  assert.deepEqual(CM.rank(cand, many).map((x) => x.offer.id), CM.rank(cand, [...many].reverse()).map((x) => x.offer.id));
});
t("profil vide : aucun plantage, score défini ou nul", () => { const r = CM.rank({}, [offer("p", "a")]); assert.equal(r.length, 1); assert.ok(r[0].score === null || typeof r[0].score === "number"); });
console.log(`${n} tests de correspondance candidat / offres réussis`);
