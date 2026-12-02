// Tests HostMatch v1 (hostgo-match.js) : lecture du code, règles bloquantes, score, classement.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const M = createRequire(import.meta.url)("../hostgo-match.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok   " + name); };
const base = { country: "de", cats: ["family", "exchange"], langs: [[1, 3], [3, 2]], stay: 2, amen: [0], trav: [0, 1] };

t("code : aller-retour et lecture dans un message complet", () => {
  const p = { purpose: 1, langs: [1, 2], dur: 3, facts: [2], dest: "de" };
  assert.equal(M.code(p), "hm1.p1.l1,2.d3.f2.c-de");
  assert.deepEqual(M.parse("Présentation : —\nCode matching : " + M.code(p) + "\n"), p);
  assert.deepEqual(M.parse("hm1.p0.l0.d0.f.c-"), { purpose: 0, langs: [0], dur: 0, facts: [], dest: "" });
});
t("code : absent, sans langue ou pays inconnu", () => {
  assert.equal(M.parse("bonjour"), null); assert.equal(M.parse("hm1.p1.l.d2"), null);
  assert.equal(M.parse("hm1.p1.l1.c-x1").dest, ""); assert.equal(M.parse("hm1.p1.l1.c-br").dest, "br");
});
t("profil idéal : 100, compatible", () => { const r = M.score(base, { purpose: 1, langs: [1], dur: 3, facts: [], dest: "de" }); assert.equal(r.ok, true); assert.equal(r.score, 100); });
t("bloquants : pays, langue, durée trop courte, animal, enfants", () => {
  const p = { purpose: 1, langs: [1], dur: 3, facts: [], dest: "de" };
  assert.equal(M.score(base, { ...p, dest: "fr" }).ok, false);
  assert.equal(M.score(base, { ...p, langs: [5] }).ok, false);
  assert.equal(M.score({ ...base, stay: 5 }, { ...p, dur: 2 }).ok, false);
  assert.equal(M.score(base, { ...p, facts: [1] }).ok, false);
  assert.equal(M.score(base, { ...p, facts: [3] }).ok, true);
  assert.equal(M.score({ ...base, trav: [] }, { ...p, facts: [3] }).ok, false);
  assert.equal(M.score(base, { ...p, dest: "fr" }).score, 0);
});
t("points : niveau de langue, objectif, fumeur, internet limité", () => {
  const p = { purpose: 1, langs: [3], dur: 3, facts: [], dest: "de" };
  assert.ok(M.score({ ...base, langs: [[3, 0]] }, p).score < M.score(base, p).score);
  assert.ok(M.score(base, { ...p, purpose: 3 }).score < M.score(base, p).score);
  assert.ok(M.score(base, { ...p, facts: [0] }).score < M.score(base, p).score);
  assert.ok(M.score({ ...base, amen: [3] }, { ...p, facts: [2] }).score < M.score(base, { ...p, facts: [2] }).score);
  const r = M.score(base, { ...p, dest: "" }); assert.ok(r.ok && r.score > 0 && r.score < 100);
});
t("classement : compatibles d'abord, meilleur score en tête", () => {
  const p = { purpose: 3, langs: [1], dur: 4, facts: [], dest: "" };
  const r = M.rank([{ ...base, country: "fr", langs: [[5, 3]] }, { ...base, cats: ["farm"] }, base], p);
  assert.deepEqual(r.map((x) => [x.m.ok, x.offer.cats[0]]), [[true, "farm"], [true, "family"], [false, "family"]]);
});
t("aucun critère d'origine : la ville ou le pays d'origine du voyageur n'existent pas dans le code", () => { assert.equal(/origin|nationalit|relig/i.test(M.code({ purpose: 1, langs: [1], dur: 1, facts: [], dest: "" })), false); });
console.log(n + " tests HostMatch réussis.");
