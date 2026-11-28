/* Ausbildung : les 7 pays (données communes aux pages « choix du pays » et « fiche pays »).
   Règle produit : aucune valeur inventée ; un pays dont les informations ne sont pas encore vérifiées sur des sources officielles l'indique. */
(function (w) {
  "use strict";
  var FLAGS = {"de": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"7\" fill=\"#000\"/><rect y=\"7\" width=\"30\" height=\"6.5\" fill=\"#d00\"/><rect y=\"13.5\" width=\"30\" height=\"6.5\" fill=\"#fc0\"/></svg>", "ch": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#d52b1e\"/><path d=\"M13 4h4v5h5v4h-5v5h-4v-5H8V9h5z\" fill=\"#fff\" transform=\"translate(0 -1) scale(1 1.1) translate(0 .5)\"/></svg>", "at": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#ed2939\"/><rect y=\"6.7\" width=\"30\" height=\"6.6\" fill=\"#fff\"/></svg>", "dk": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#c8102e\"/><rect x=\"9\" width=\"3.5\" height=\"20\" fill=\"#fff\"/><rect y=\"8.25\" width=\"30\" height=\"3.5\" fill=\"#fff\"/></svg>", "nl": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"7\" fill=\"#ae1c28\"/><rect y=\"6.7\" width=\"30\" height=\"6.7\" fill=\"#fff\"/><rect y=\"13.3\" width=\"30\" height=\"6.7\" fill=\"#21468b\"/></svg>", "fi": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect x=\"8\" width=\"4.5\" height=\"20\" fill=\"#003580\"/><rect y=\"7.75\" width=\"30\" height=\"4.5\" fill=\"#003580\"/></svg>", "sg": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"10\" fill=\"#ef3340\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#fff\"/><circle cx=\"7\" cy=\"5\" r=\"3\" fill=\"#fff\"/><circle cx=\"8.2\" cy=\"5\" r=\"3\" fill=\"#ef3340\"/></svg>"};
  w.AusPays = [
    {id: "de", name: "Allemagne", system: "Ausbildung", ready: true},
    {id: "ch", name: "Suisse", system: "Formation professionnelle initiale"},
    {id: "at", name: "Autriche", system: "Lehre"},
    {id: "dk", name: "Danemark", system: "Erhvervsuddannelse"},
    {id: "nl", name: "Pays-Bas", system: "MBO"},
    {id: "fi", name: "Finlande", system: "Ammatillinen koulutus"},
    {id: "sg", name: "Singapour", system: "Technical and Vocational Education"}
  ].map(function (p) { p.flag = FLAGS[p.id]; return p; });
})(window);
