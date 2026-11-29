/* Ausbildung : les 8 pays (données communes aux pages « choix du pays » et « fiche pays »).
   Règle produit : aucune valeur inventée ; un pays dont les informations ne sont pas encore vérifiées sur des sources officielles l'indique. */
(function (w) {
  "use strict";
  var FLAGS = {"de": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"7\" fill=\"#000\"/><rect y=\"7\" width=\"30\" height=\"6.5\" fill=\"#d00\"/><rect y=\"13.5\" width=\"30\" height=\"6.5\" fill=\"#fc0\"/></svg>", "dk": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#c8102e\"/><rect x=\"9\" width=\"3.5\" height=\"20\" fill=\"#fff\"/><rect y=\"8.25\" width=\"30\" height=\"3.5\" fill=\"#fff\"/></svg>", "fi": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect x=\"8\" width=\"4.5\" height=\"20\" fill=\"#003580\"/><rect y=\"7.75\" width=\"30\" height=\"4.5\" fill=\"#003580\"/></svg>", "sg": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"10\" fill=\"#ef3340\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#fff\"/><circle cx=\"7\" cy=\"5\" r=\"3\" fill=\"#fff\"/><circle cx=\"8.2\" cy=\"5\" r=\"3\" fill=\"#ef3340\"/></svg>", "es": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#aa151b\"/><rect y=\"5\" width=\"30\" height=\"10\" fill=\"#f1bf00\"/></svg>", "ie": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"10\" height=\"20\" fill=\"#169b62\"/><rect x=\"10\" width=\"10\" height=\"20\" fill=\"#fff\"/><rect x=\"20\" width=\"10\" height=\"20\" fill=\"#ff883e\"/></svg>", "jp": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><circle cx=\"15\" cy=\"10\" r=\"6\" fill=\"#bc002d\"/></svg>", "kr": "<svg viewBox=\"0 0 30 20\" aria-hidden=\"true\"><rect width=\"30\" height=\"20\" fill=\"#fff\"/><path d=\"M9 10a6 6 0 0 1 12 0z\" fill=\"#cd2e3a\"/><path d=\"M21 10a6 6 0 0 1-12 0z\" fill=\"#0047a0\"/><circle cx=\"12\" cy=\"10\" r=\"3\" fill=\"#cd2e3a\"/><circle cx=\"18\" cy=\"10\" r=\"3\" fill=\"#0047a0\"/><path d=\"M12 10a3 3 0 0 1 6 0z\" fill=\"#cd2e3a\"/><g fill=\"#000\"><path d=\"M3 3l3.2-1.9.8 1.2L3.8 4.2zM24 18l3.2-1.9.8 1.2-3.2 1.9zM24 2.2l1-.1 3 4.3-1 .6zM3 15.7l1-.5 3 4.2-1 .6z\"/></g></svg>"};
  w.AusPays = [
    {id: "de", name: "Allemagne", system: "Ausbildung", ready: true},
    {id: "es", name: "Espagne", system: "Formación Profesional (FP)"},
    {id: "ie", name: "Irlande", system: "Apprenticeship"},
    {id: "dk", name: "Danemark", system: "Erhvervsuddannelse"},
    {id: "fi", name: "Finlande", system: "Ammatillinen koulutus"},
    {id: "sg", name: "Singapour", system: "Technical and Vocational Education"},
    {id: "jp", name: "Japon", system: "Senmon gakkō"},
    {id: "kr", name: "Corée du Sud", system: "Work-Learning Dual System"}
  ].map(function (p) { p.flag = FLAGS[p.id]; return p; });
})(window);
