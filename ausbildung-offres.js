/* Offres de formation publiques (entreprises vérifiées). Bouton « Candidater avec CheckMyVisa » vers l'espace candidat. Lit le Worker « visa-employers » seulement si EMP_CONFIG.apiEnabled. Aucune donnée personnelle. */
(function () {
  "use strict";
  var CFG = window.EMP_CONFIG || {}, API = CFG.api || "", ON = !!CFG.apiEnabled;
  var T = function (s) { var v = window.SI && window.SI.tr && window.SI.tr(s); if (!v) return s; return (/^\s/.test(s) ? " " : "") + v.replace(/<[^>]*>/g, "") + (/\s$/.test(s) ? " " : ""); };
  var $ = function (id) { return document.getElementById(id); }, occ = [], page = 1, shown = 0;
  var SUPPORT = {housing: "Aide au logement", language: "Cours d'allemand", visa: "Aide au visa", travel: "Voyage pris en charge", mentor: "Tuteur à l'arrivée"};
  var MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function occOf(id) { return occ.filter(function (x) { return x.id === id; })[0] || {title_fr: id, title_de: ""}; }
  function month(s) { var p = String(s).split("-"); return T(MONTHS[+p[1] - 1] || "") + " " + p[0]; }
  function safeUrl(u) { try { var x = new URL(u); return x.protocol === "https:" ? x.href : ""; } catch (e) { return ""; } }

  function card(x) {
    var c = el("article", "pcard"), o = occOf(x.occupation);
    c.appendChild(el("h2", "", o.title_fr));
    if (o.title_de) c.appendChild(el("p", "muted", o.title_de));
    var co = el("p", "co", x.company.name); co.appendChild(el("span", "badge", T("✓ Entreprise vérifiée"))); c.appendChild(co);
    var f = el("ul", "facts");
    ["📍 " + x.city, T("📅 Début : ") + month(x.start), "👥 " + x.places + " " + T(x.places > 1 ? "places" : "place"), T("🇩🇪 Allemand ") + x.german, "💶 " + x.pay[0] + T(" € / mois la 1re année")].forEach(function (t) { f.appendChild(el("li", "", t)); });
    c.appendChild(f);
    if ((x.company.support || []).length) c.appendChild(el("p", "muted", T("Aides : ") + x.company.support.map(function (s) { return T(SUPPORT[s] || ""); }).filter(Boolean).join(", ")));
    var d = el("details"); d.appendChild(el("summary", "", T("Détails de l'offre")));
    d.appendChild(el("p", "txt", x.description));
    if (x.requirements) { d.appendChild(el("h3", "", T("Ce que l'entreprise attend"))); d.appendChild(el("p", "txt", x.requirements)); }
    d.appendChild(el("p", "muted", T("Indemnité mensuelle brute : ") + x.pay.map(function (v, i) { return T("année ") + (i + 1) + " : " + v + " €"; }).join(", ") + (x.tariff ? T(" (convention collective)") : "") + "."));
    if (x.company.about) d.appendChild(el("p", "txt", x.company.about));
    var w = safeUrl(x.company.website); if (w) { var a = el("a", "", T("Site de l'entreprise")); a.href = w; a.target = "_blank"; a.rel = "noopener noreferrer nofollow"; var pw = el("p"); pw.appendChild(a); d.appendChild(pw); }
    c.appendChild(d);
    var bar = el("div", "ebtns"), u = safeUrl(x.applyUrl);
    var b0 = el("a", "btn", T("Candidater avec CheckMyVisa")); b0.href = "./ausbildung-candidat-espace.html?offre=" + encodeURIComponent(x.id); b0.style.cssText = "display:inline-flex;align-items:center;text-decoration:none"; bar.appendChild(b0);
    if (u) { var b1 = el("a", "btn secondary", T("Candidater sur le site de l'entreprise")); b1.href = u; b1.target = "_blank"; b1.rel = "noopener noreferrer nofollow"; b1.style.cssText = "display:inline-flex;align-items:center;text-decoration:none"; bar.appendChild(b1); }
    if (x.applyEmail) { var b2 = el("a", "btn secondary", T("Candidater par e-mail")); b2.href = "mailto:" + encodeURIComponent(x.applyEmail).replace(/%40/g, "@") + "?subject=" + encodeURIComponent(T("Candidature Ausbildung : ") + (o.title_de || o.title_fr)); b2.style.cssText = "display:inline-flex;align-items:center;text-decoration:none"; bar.appendChild(b2); }
    c.appendChild(bar);
    return c;
  }

  function load(reset) {
    if (reset) { page = 1; shown = 0; $("oList").textContent = ""; }
    var q = $("fOcc").value; $("oCount").textContent = T("Chargement…");
    fetch(API + "/offers?page=" + page + (q ? "&occupation=" + encodeURIComponent(q) : "")).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.ok) throw 0;
      d.items.forEach(function (x) { $("oList").appendChild(card(x)); }); shown += d.items.length;
      $("oCount").textContent = d.total ? d.total + " " + T(d.total > 1 ? "offres" : "offre") : T("Aucune offre pour ce métier pour le moment.");
      $("bMore").hidden = shown >= d.total;
    }).catch(function () { $("oCount").textContent = T("Impossible de charger les offres. Vérifiez votre connexion et réessayez."); });
  }

  fetch("./ausbildung/data/occupations.json").then(function (r) { return r.json(); }).then(function (d) {
    occ = d.occupations || [];
    occ.forEach(function (o) { var op = el("option", "", o.title_fr); op.value = o.id; $("fOcc").appendChild(op); });
    var m = /[?&]metier=([a-z_]+)/.exec(location.search); if (m && occ.some(function (o) { return o.id === m[1]; })) $("fOcc").value = m[1];
    if (ON) load(true); else { $("eoff").hidden = false; $("fOcc").disabled = true; }
  }).catch(function () { if (!ON) $("eoff").hidden = false; });
  $("fOcc").addEventListener("change", function () { if (ON) load(true); });
  $("bMore").addEventListener("click", function () { page++; load(false); });
})();
