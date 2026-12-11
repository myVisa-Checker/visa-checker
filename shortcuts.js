/* Barre de raccourcis (Host & Go, First90, Safe Landing, Formation professionnelle), sous le menu de chaque page. */
(function () {
  "use strict";
  var d = document, me = d.currentScript, base = me.src.replace(/shortcuts\.js.*$/, "");
  var T = {
    fr: ["Nos services", "Formation professionnelle"], en: ["Our services", "Vocational training"],
    es: ["Nuestros servicios", "Formación profesional"], pt: ["Os nossos serviços", "Formação profissional"],
    de: ["Unsere Angebote", "Berufsausbildung"], zh: ["我们的服务", "职业培训"], ar: ["خدماتنا", "التكوين المهني"]
  };
  function lang() {
    var q = /[?&]lang=([a-z]{2})/.exec(location.search), l = q && q[1];
    if (!l) try { l = localStorage.getItem("vc_lang"); } catch (e) { /* stockage indisponible */ }
    l = String(l || d.documentElement.lang || "fr").slice(0, 2);
    return T[l] ? l : "en";
  }
  var nav = d.createElement("nav"); nav.className = "sc-bar";
  var items = [["🏡", "Host & Go", "hostgo.html"], ["🧭", "First90", "?accueil=1#first90-teaser"],
    ["🛬", "Safe Landing", "?accueil=1#safelanding-teaser"], ["🎓", "", "ausbildung-allemagne.html"]];
  var shown;
  function paint() {
    var l = lang(); if (l === shown) return; shown = l;
    nav.setAttribute("aria-label", T[l][0]); nav.setAttribute("lang", l); nav.dir = l === "ar" ? "rtl" : "ltr";
    nav.textContent = "";
    items.forEach(function (x) {
      var a = d.createElement("a"), i = d.createElement("span"), s = d.createElement("span");
      a.className = "sc-chip"; a.href = base + x[2]; i.setAttribute("aria-hidden", "true"); i.textContent = x[0];
      s.textContent = x[1] || T[l][1]; a.appendChild(i); a.appendChild(s);
      if (x[1] === "First90" || x[1] === "Safe Landing") a.addEventListener("click", function (e) {
        var t = d.getElementById(x[1] === "First90" ? "first90-teaser" : "safelanding-teaser");
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "center" }); }
      });
      nav.appendChild(a);
    });
  }
  function place() {
    var h = d.querySelector("nav.sitenav") || d.querySelector("body > header:not(.hero), .vc-top, .vc-header, .jy-top, .hg-top, .topbar, body > * > header");
    var hero = d.querySelector("body > a.back-home + header.hero");
    if (me.hasAttribute("data-top")) { d.body.insertBefore(nav, d.body.firstChild); nav.className += " sc-fixed"; }
    else if (hero) d.body.insertBefore(nav, hero);
    else if (h) h.parentNode.insertBefore(nav, h.nextSibling);
    else d.body.insertBefore(nav, d.body.firstChild);
  }
  /* Arrivée depuis une autre page avec #first90-teaser : la vitrine est créée après le chargement. */
  function follow() {
    if (location.hash !== "#first90-teaser" && location.hash !== "#safelanding-teaser") return;
    var n = 0, k = setInterval(function () {
      var t = d.getElementById(location.hash.slice(1));
      if (t || ++n > 30) { clearInterval(k); if (t) t.scrollIntoView({ block: "center" }); }
    }, 150);
  }
  var css = d.createElement("link"); css.rel = "stylesheet"; css.href = base + "shortcuts.css"; d.head.appendChild(css);
  function start() {
    paint(); place(); follow();
    new MutationObserver(paint).observe(d.documentElement, { attributes: true, attributeFilter: ["lang"] });
    d.addEventListener("click", function () { setTimeout(paint, 100); });
    d.addEventListener("change", function () { setTimeout(paint, 100); });
  }
  if (d.readyState === "complete") start(); else window.addEventListener("load", start);
})();
