/* Bouton « ← Retour » commun : ajouté en haut de <main> sur les pages qui n'en ont pas déjà.
   Revient à la page précédente du site ; sinon (arrivée directe) mène à l'accueil. Libellé FR / EN / AR selon la langue de la page. */
(function () {
  "use strict";
  var d = document;
  function run() {
    var main = d.querySelector("main");
    if (!main || d.querySelector(".back, .vc-back-auto, #pickBack, [data-no-back]")) return;
    var home = "/?accueil=1";
    var L = {fr: "← Retour", en: "← Back", es: "← Volver", pt: "← Voltar", zh: "← 返回", ar: "رجوع →", de: "← Zurück"};
    var p = d.createElement("p"); p.className = "vc-back-auto";
    p.style.cssText = "margin:10px 0 6px;font-size:15px;max-width:1040px;padding-inline:16px;box-sizing:border-box";
    var a = d.createElement("a"); a.href = home;
    a.style.cssText = "display:inline-flex;align-items:center;min-height:44px;padding:0 4px;background:none;color:var(--orange,#1d4ed8);font-weight:600;text-decoration:underline;text-underline-offset:3px";
    function label() { var l = (d.documentElement.lang || "fr").slice(0, 2); a.textContent = L[l] || L.fr; p.dir = l === "ar" ? "rtl" : "ltr"; }
    label();
    a.addEventListener("click", function (e) {
      var sameSite = false;
      try { sameSite = !!d.referrer && new URL(d.referrer).origin === location.origin && d.referrer !== location.href; } catch (x) {}
      if (sameSite && history.length > 1) { e.preventDefault(); history.back(); }
    });
    p.appendChild(a); main.insertBefore(p, main.firstChild);
    try { new MutationObserver(label).observe(d.documentElement, {attributes: true, attributeFilter: ["lang"]}); } catch (x) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", run); else run();
})();
