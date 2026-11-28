/* Données et fiches : toute information porte une source officielle datée, sinon « Non confirmé ». */
"use strict";
const assert = require("assert"), path = require("path");
const cat = require("../data/occupations.json");
const I18N = require("../i18n.js"), F = require("../fiche.js");
const DATE = /^\d{4}-\d{2}-\d{2}$/, LANGS = ["fr", "en", "ar"];

for (const [id, s] of Object.entries(cat.sources)) {
  assert.ok(/^https:\/\//.test(s.url), "source https : " + id);
  assert.ok(DATE.test(s.checked) && s.title, "source datée et titrée : " + id);
}
const trilingual = (o, where) => { for (const l of LANGS) assert.ok(typeof o[l] === "string" && o[l].trim(), where + " manque " + l); };
for (const [k, g] of Object.entries(cat.general)) { trilingual(g.text, "general." + k); assert.ok(cat.sources[g.source], "general." + k + " : source inconnue"); }

for (const o of cat.occupations) {
  const f = o.fiche; assert.ok(f, o.id + " : fiche absente");
  assert.ok(cat.sources[f.source], o.id + " : source principale inconnue");
  trilingual(f.summary, o.id + ".summary");
  if (f.tasks) { const n = f.tasks.fr.length; assert.ok(n > 0); for (const l of LANGS) assert.equal(f.tasks[l].length, n, o.id + " : tâches " + l); }
  if (f.pay) for (const p of f.pay) {
    assert.ok(cat.sources[p.source], o.id + " : source de rémunération inconnue");
    assert.ok(p.years.every((v, i) => Number.isInteger(v) && v >= 500 && v <= 2500 && (!i || v >= p.years[i - 1])), o.id + " : rémunérations incohérentes");
  }
  assert.equal(o.language_guidance.level, null, o.id + " : niveau d'allemand non sourcé");
  for (const l of LANGS) {
    const html = F.render({o, data: cat, I: I18N.make(l), chosen: new Set()});
    assert.ok(!/undefined|\[object|NaN/.test(html), o.id + "/" + l + " : valeur non rendue");
    assert.ok(html.includes('class="nc"'), o.id + "/" + l + " : « Non confirmé » attendu");
    assert.ok(html.includes(cat.sources[f.source].url.replace(/&/g, "&amp;")), o.id + "/" + l + " : lien source absent");
    if (!f.pay) assert.ok(!/\d ?\d{3}&nbsp;€/.test(html), o.id + " : montant sans source");
  }
}
assert.equal(I18N.dict.ar["nc"], "غير مؤكد");

// P2 données : traçabilité des rémunérations, alignement des mentions, sans section entreprises.
{
  const fs = require("node:fs"), path = require("node:path");
  for (const o of cat.occupations) if (o.fiche.pay) for (const p of o.fiche.pay) assert.ok(p.row && p.source === "bibb_pay_2025", o.id + " : ligne source BIBB obligatoire pour la rémunération");
  const v = cat.occupations.find((o) => o.id === "verkaeufer");
  for (const l of ["fr", "en", "ar"]) assert.doesNotMatch(v.fiche.summary[l], /poursuiv|continue|continu|الاستمرار|متابعة/i, "Verkäufer : aucune nuance non sourcée (" + l + ")");
  assert.equal(cat.catalogue_status, "verified_for_publication", "statut du catalogue aligné sur la vérification des sources");
  const I18Nf = require("../i18n.js");
  for (const l of ["fr", "en", "ar"]) assert.doesNotMatch(I18Nf.make(l).t("legal"), /données de travail|working data|بيانات عمل/, "mention « données de travail » obsolète (" + l + ")");
  assert.doesNotMatch(fs.readFileSync(path.join(__dirname, "../index.html"), "utf8"), /données de travail/, "index.html aligné");
}
for (const o of cat.occupations) assert.doesNotMatch(F.render({o, data: cat, I: I18N.make("fr"), chosen: new Set()}), /Entreprises à consulter|class="co"/, o.id + " : section entreprises supprimée");
for (const o of cat.occupations) assert.match(F.render({o, data: cat, I: I18N.make("fr"), chosen: new Set()}), /Le fonctionnement de la formation en Allemagne/, o.id + " : section fonctionnement présente");
for (const l of LANGS) {
  const h = F.render({o: cat.occupations[0], data: cat, I: I18N.make(l), chosen: new Set()});
  assert.doesNotMatch(h, /Tunisie|Tunisia|تونس/, l + " : fiche sans mention d'un pays de départ précis");
  for (const u of ["../view-dossier.html", "../view-entretien.html", "../view-joury.html", "../?accueil=1", cat.sources.aufenthv_41.url, cat.sources.aa_missions.url]) assert.ok(h.includes(u), l + " : lien attendu " + u);
}
console.log("Ausbildung données et fiches : toutes les vérifications sont passées.");
