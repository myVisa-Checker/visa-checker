// Tests HostMatch v1 (hostgo-match.js) : lecture du code, règles bloquantes, score, classement.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const M = createRequire(import.meta.url)("../hostgo-match.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok   " + name); };
const base = { country: "de", cats: ["family", "exchange"], langs: [[1, 3], [3, 2]], stay: 2, amen: [0], trav: [0, 1] };

t("code : aller-retour et lecture dans un message complet", () => {
  const p = { purpose: 1, langs: [1, 2], dur: 3, facts: [2], dest: "de" };
  assert.equal(M.code(p), "hm2.p1.l1,2.d3.f2.c-de");
  assert.deepEqual(M.parse("Présentation : —\nCode matching : " + M.code(p) + "\n"), p);
  assert.deepEqual(M.parse("hm2.p0.l0.d0.f.c-"), { purpose: 0, langs: [0], dur: 0, facts: [], dest: "" });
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
  assert.ok(M.score(base, { ...p, purpose: 9 }).score < M.score(base, p).score);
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
import fs from "node:fs";
t("barème nommé : le maximum fait 100 et le profil idéal l atteint", () => { const W = M.W; assert.equal(W.dest + W.langGood + W.dur + W.type + W.base, 100); assert.ok(W.destAny < W.dest && W.langOk < W.langGood && W.durAny < W.dur && W.typeAny < W.type); });
t("codes de raisons : un code par texte, tous traduits dans la page des offres (7 langues)", () => {
  const r = M.score(base, { purpose: 1, langs: [1], dur: 3, facts: [0, 2], dest: "de" }), b = M.score(base, { purpose: 1, langs: [1], dur: 3, facts: [1], dest: "fr" });
  assert.equal(r.plusC.length, r.plus.length); assert.equal(r.minusC.length, r.minus.length); assert.equal(b.blockC.length, b.block.length);
  const src = fs.readFileSync(new URL("../hostgo-offres.js", import.meta.url), "utf8"), all = new Set([...r.plusC, ...r.minusC, ...b.blockC, "langOk", "remote", "remoteLim", "remoteUnk", "typeLow", "pets", "family", "noPets", "noKids", "noLang", "shortStay", "type", "dur"]);
  const blocks = src.match(/mr: \{[^}]*\}/g); assert.equal(blocks.length, 7);
  blocks.forEach((bl) => all.forEach((c) => assert.ok(new RegExp("\"" + c + "\":").test(bl), "raison sans traduction : " + c)));
});

t("niveaux de langue : code hm2 avec v, relu à l'identique ; v ignoré s'il ne correspond pas aux langues", () => {
  const p = { purpose: 5, langs: [1, 2], levels: [3, 0], dur: 2, facts: [], dest: "fr" };
  assert.equal(M.code(p), "hm2.p5.l1,2.v3,0.d2.f.c-fr");
  assert.deepEqual(M.parse(M.code(p)), { ...p });
  assert.equal(M.parse("hm2.p1.l1,2.v3.d2").levels, undefined);
});
t("niveaux de langue : le plus faible des deux niveaux décide", () => {
  const o = { ...base, langs: [[1, 3]] }, p = { purpose: 1, langs: [1], dur: 3, facts: [], dest: "de" };
  assert.equal(M.score(o, { ...p, levels: [3] }).score, 100);
  assert.ok(M.score(o, { ...p, levels: [0] }).score < 100, "voyageur débutant : moins de points");
  assert.equal(M.score(o, { ...p, levels: [0] }).ok, true, "jamais bloquant");
});
t("langues : portugais -> portugais de l'hôte, italien -> italien", () => {
  const p = { purpose: 1, langs: [5], dur: 3, facts: [], dest: "de" };
  assert.equal(M.score({ ...base, langs: [[6, 2]] }, p).ok, true);
  assert.equal(M.score({ ...base, langs: [[4, 2]] }, p).ok, false);
  assert.equal(M.score({ ...base, langs: [[4, 2]] }, { ...p, langs: [6] }).ok, true);
});
t("anciens codes hm1 : indices convertis (Italien 4 -> 6, Espagnol 5 -> 4, famille 4 -> 7)", () => {
  assert.deepEqual(M.parse("hm1.p4.l4,5.d3.f.c-de"), { purpose: 7, langs: [6, 4], dur: 3, facts: [], dest: "de" });
});
t("nouveaux objectifs : ferme -> offres ferme/jardin ; animaux -> offres animaux ; auberge -> maison d'hôtes", () => {
  const pr = (purpose) => ({ purpose, langs: [1], dur: 3, facts: [], dest: "de" });
  assert.equal(M.score({ ...base, cats: ["farm"] }, pr(5)).plus.includes("Type d'accueil adapté à l'objectif"), true);
  assert.equal(M.score({ ...base, cats: ["family"] }, pr(9)).plus.includes("Type d'accueil adapté à l'objectif"), false);
  assert.equal(M.score({ ...base, cats: ["guesthouse"] }, pr(8)).plus.includes("Type d'accueil adapté à l'objectif"), true);
});
console.log(n + " tests HostMatch réussis.");
