/* Radar de compatibilité (espace entreprise) : compare le profil déclaré d'un candidat à UNE offre. Déterministe, explicable, sans réseau.
   Il ne mesure ni une probabilité d'embauche ni une éligibilité au visa : c'est une aide à la lecture des candidatures. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.EmpMatch = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var LVL = ["none", "A1", "A2", "B1", "B2", "C1", "C2"];
  var W = { german: 40, avail: 20, cert: 25, filled: 15 };
  function monthIdx(s) { var m = /^(\d{4})-(\d{2})/.exec(String(s || "")); return m ? +m[1] * 12 + (+m[2] - 1) : null; }
  function german(c, o) {
    var have = LVL.indexOf(c.german), need = LVL.indexOf(o.german);
    if (have < 0 || need < 0) return { k: "german", s: null, v: "unk", code: "german_unk" };
    var d = have - need;
    if (d >= 0) return { k: "german", s: 100, v: "ok", code: "german_ok" };
    if (d === -1) return { k: "german", s: 40, v: "gap", code: "german_1" };
    return { k: "german", s: 0, v: "gap", code: "german_2" };
  }
  function avail(c, o) {
    var a = monthIdx(c.availability), s = monthIdx(o.start);
    if (a === null || s === null) return { k: "avail", s: null, v: "unk", code: "avail_unk" };
    if (a <= s) return { k: "avail", s: 100, v: "ok", code: "avail_ok" };
    if (a - s <= 3) return { k: "avail", s: 50, v: "gap", code: "avail_late" };
    return { k: "avail", s: 0, v: "gap", code: "avail_far" };
  }
  function cert(c) {
    var t = { recognised: [100, "ok", "cert_ok"], progress: [50, "unk", "cert_progress"], todo: [0, "gap", "cert_todo"] }[c.certStatus];
    return t ? { k: "cert", s: t[0], v: t[1], code: t[2] } : { k: "cert", s: null, v: "unk", code: "cert_unk" };
  }
  function filled(c) {
    var n = 0;
    if (c.birthDate && c.birthPlace) n++;
    if ((c.langs || []).length) n++;
    if ((c.edu || []).length) n++;
    if ((c.exp || []).length) n++;
    if (c.skills) n++;
    return { k: "filled", s: Math.round((n / 5) * 100), v: n >= 4 ? "ok" : n >= 2 ? "unk" : "gap", code: "filled", n: n };
  }
  /* c : candidat tel que vu par l'entreprise ; o : offre {german, start}. */
  function match(c, o) {
    var items = [german(c || {}, o || {}), avail(c || {}, o || {}), cert(c || {}), filled(c || {})], sum = 0, act = 0, gaps = 0;
    items.forEach(function (i) { if (i.s !== null) { sum += i.s * W[i.k]; act += W[i.k]; } if (i.v === "gap") gaps++; });
    var total = Object.keys(W).reduce(function (a, k) { return a + W[k]; }, 0);
    var score = act ? Math.round(sum / act) : null, share = act / total;
    var verdict = score === null || share < 0.5 ? "unknown" : score >= 80 && !gaps ? "high" : score >= 60 ? "good" : score >= 40 ? "discuss" : "low";
    return { score: score, verdict: verdict, confidence: share >= 0.85 ? "high" : share >= 0.55 ? "medium" : "low", items: items, gaps: gaps };
  }
  return Object.freeze({ match: match, WEIGHTS: W, LEVELS: LVL });
});
