/* Offres qui correspondent au profil du candidat (espace candidat). Déterministe, explicable, sans réseau.
   Réutilise le radar de l'espace entreprise (allemand, disponibilité, reconnaissance du diplôme, profil rempli : poids inchangés)
   et ajoute une dimension « métier » : métier principal 100, métier secondaire 60, autre métier 0. Indicatif : ni chance d'embauche ni éligibilité au visa. */
(function (root, factory) {
  var api = factory(typeof require === "function" && typeof module === "object" ? require("./ausbildung-entreprise-match.js") : root.EmpMatch);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.CandMatch = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (EM) {
  "use strict";
  var W_OCC = 30;
  /* Métier principal : celui choisi, sinon le premier métier coché (comme le tableau de bord) */
  function mainOf(c) { var o = (c && c.occupations) || []; return o.indexOf(c && c.mainOccupation) >= 0 ? c.mainOccupation : o[0] || ""; }
  function occItem(c, offer) {
    var occ = (c && c.occupations) || [], m = mainOf(c);
    if (!occ.length) return { k: "occ", s: null, v: "unk", code: "occ_unk" };
    if (offer.occupation === m) return { k: "occ", s: 100, v: "ok", code: "occ_main" };
    if (occ.indexOf(offer.occupation) >= 0) return { k: "occ", s: 60, v: "ok", code: "occ_second" };
    return { k: "occ", s: 0, v: "gap", code: "occ_other" };
  }
  function score(c, offer) {
    var m = EM.match(c || {}, offer || {}), o = occItem(c, offer || {}), items = [o].concat(m.items), sum = 0, act = 0, gaps = 0;
    items.forEach(function (i) { var w = i.k === "occ" ? W_OCC : EM.WEIGHTS[i.k]; if (i.s !== null) { sum += i.s * w; act += w; } if (i.v === "gap") gaps++; });
    return { score: act ? Math.round(sum / act) : null, items: items, gaps: gaps, occ: o.code };
  }
  /* offers : offres publiques ; exclude : identifiants d'offres déjà candidatées. -> les meilleures d'abord, 10 au plus */
  function rank(c, offers, exclude) {
    var skip = {}; (exclude || []).forEach(function (id) { skip[id] = 1; });
    return (offers || []).filter(function (o) { return o && o.id && !skip[o.id]; }).map(function (o) { var r = score(c, o); return { offer: o, score: r.score, items: r.items, gaps: r.gaps, occ: r.occ }; })
      .sort(function (a, b) { return (b.score === null ? -1 : b.score) - (a.score === null ? -1 : a.score) || (a.offer.start < b.offer.start ? -1 : a.offer.start > b.offer.start ? 1 : 0) || (a.offer.id < b.offer.id ? -1 : 1); })
      .slice(0, 10);
  }
  return Object.freeze({ rank: rank, score: score, mainOf: mainOf, W_OCC: W_OCC });
});
