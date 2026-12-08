/* Host & Go : HostMatch v1 — score de compatibilité voyageur ↔ offre d'hôte (0 à 100), sans réseau ni stockage.
   Le voyageur est décrit par le « code matching » de son inscription (hm1.p…), l'offre par les champs du Worker (country, cats, langs, stay, amen, trav).
   Règles : la destination et une langue commune sont obligatoires ; durée, animal et enfants peuvent bloquer ; le reste ajoute ou retire des points.
   Aucune donnée d'origine, de nationalité ou de religion n'entre dans le calcul. */
(function (root) {
  "use strict";
  var CODES = ["tn", "ma", "dz", "fr", "de", "it", "es", "pt", "be", "nl", "ie"];
  /* langues du voyageur (Arabe … Espagnol, Autre) -> indices des langues de l'hôte (Arabe … Russe, Autre) */
  var LANG_TO_HOST = [0, 1, 2, 3, 4, 5, 9];
  /* durée souhaitée -> nombre maximal de semaines (null = pas décidé) ; durée minimale de l'hôte -> semaines */
  var DUR_MAX_WEEKS = [null, 1, 2, 4, 13, 99], HOST_MIN_WEEKS = [0, 0, 1, 2, 3, 4];
  /* objectif -> catégories d'offres qui y répondent */
  var PURPOSE_CATS = [[], ["exchange", "family"], ["exchange", "family"], ["farm", "garden", "guesthouse", "pets"], ["family", "guesthouse"], ["exchange", "family"], []];

  /* Barème (total maximal 100). Valeurs identiques à la v1 ; à ajuster ici, à un seul endroit, quand de vraies offres permettront de les calibrer. */
  var W = { dest: 25, destAny: 10, langGood: 25, langOk: 12, dur: 15, durAny: 8, type: 20, typeAny: 8, base: 15, smoker: 10, remoteLim: 10, remoteUnk: 5 };
  function ints(s) { return s ? s.split(",").filter(Boolean).map(Number).filter(function (n) { return n >= 0 && n < 100; }) : []; }
  /* "hm1.p3.l0,1.d3.f2.c-de" -> profil ; null si absent ou illisible */
  function parse(text) {
    var m = /hm1((?:\.[pldfc][-a-z0-9,]*)+)/.exec(String(text || ""));
    if (!m) return null;
    var p = { purpose: 0, langs: [], dur: 0, facts: [], dest: "" };
    m[1].split(".").forEach(function (part) {
      var k = part.charAt(0), v = part.slice(1);
      if (k === "p") p.purpose = Math.max(0, Math.min(6, +v || 0));
      else if (k === "l") p.langs = ints(v).filter(function (n) { return n <= 6; });
      else if (k === "d") p.dur = Math.max(0, Math.min(5, +v || 0));
      else if (k === "f") p.facts = ints(v).filter(function (n) { return n <= 3; });
      else if (k === "c") { var cc = v.replace(/^-/, ""); p.dest = /^[a-z]{2}$/.test(cc) ? cc : ""; }
    });
    return p.langs.length ? p : null;
  }
  function code(p) {
    return "hm1.p" + (p.purpose || 0) + ".l" + (p.langs || []).join(",") + ".d" + (p.dur || 0) + ".f" + (p.facts || []).join(",") + ".c-" + (p.dest || "");
  }
  function has(list, n) { return (list || []).indexOf(n) >= 0; }

  /* -> { score, ok, plus: [], minus: [], block: [] } ; textes en français (outil de l'équipe) */
  function score(offer, p) {
    var r = { score: 0, ok: true, plus: [], minus: [], block: [], plusC: [], minusC: [], blockC: [] }, s = 0;
    function block(c, t) { r.ok = false; r.block.push(t); r.blockC.push(c); }
    function plus(c, t) { r.plus.push(t); r.plusC.push(c); }
    function minus(c, t) { r.minus.push(t); r.minusC.push(c); }
    if (p.dest) { if (offer.country === p.dest) { s += W.dest; plus("dest", "Destination souhaitée"); } else block("country", "Autre pays que celui souhaité"); }
    else s += W.destAny;
    var best = -1;
    (offer.langs || []).forEach(function (row) { if (p.langs.some(function (l) { return LANG_TO_HOST[l] === row[0]; })) best = Math.max(best, +row[1] || 0); });
    if (best < 0) block("noLang", "Aucune langue commune");
    else if (best >= 2) { s += W.langGood; plus("langGood", "Langue commune (niveau courant ou plus)"); }
    else { s += W.langOk; plus("langOk", "Langue commune (niveau débutant ou intermédiaire)"); }
    var max = DUR_MAX_WEEKS[p.dur], min = HOST_MIN_WEEKS[+offer.stay || 0] || 0;
    if (max === null) s += W.durAny;
    else if (max < min) block("shortStay", "Séjour plus court que le minimum de l'hôte");
    else { s += W.dur; plus("dur", "Durée compatible"); }
    var want = PURPOSE_CATS[p.purpose] || [];
    if (want.length && (offer.cats || []).some(function (c) { return want.indexOf(c) >= 0; })) { s += W.type; plus("type", "Type d'accueil adapté à l'objectif"); }
    else if (want.length) { minus("typeLow", "Type d'accueil peu lié à l'objectif"); }
    else s += W.typeAny;
    s += W.base;
    if (has(p.facts, 0) && !has(offer.amen, 2)) { s -= W.smoker; minus("smoker", "Fumeur : l'hôte n'a pas indiqué accepter les fumeurs"); }
    if (has(p.facts, 1)) { if (has(offer.trav, 3)) plus("pets", "Animaux acceptés"); else block("noPets", "Animal : non accepté par l'hôte"); }
    if (has(p.facts, 3)) { if (has(offer.trav, 1)) plus("family", "Familles bienvenues"); else block("noKids", "Enfants : familles non indiquées par l'hôte"); }
    if (has(p.facts, 2)) {
      if (has(offer.amen, 3)) { s -= W.remoteLim; minus("remoteLim", "Télétravail : internet limité"); }
      else if (has(offer.amen, 0) || has(offer.trav, 0)) { plus("remote", "Télétravail possible (internet)"); }
      else { s -= W.remoteUnk; minus("remoteUnk", "Télétravail : internet non précisé"); }
    }
    r.score = r.ok ? Math.max(0, Math.min(100, s)) : 0;
    return r;
  }
  /* classe les offres : compatibles d'abord, meilleur score en tête */
  function rank(offers, p) {
    return (offers || []).map(function (o) { return { offer: o, m: score(o, p) }; })
      .sort(function (a, b) { return (b.m.ok - a.m.ok) || (b.m.score - a.m.score); });
  }
  var api = { parse: parse, code: code, score: score, rank: rank, CODES: CODES, W: W };
  if (typeof module === "object" && module.exports) module.exports = api; else root.HGMatch = api;
})(this);
