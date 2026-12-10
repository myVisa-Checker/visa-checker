/* Bouton « haut de page » commun : ajouté sur toutes les pages qui n'en ont pas déjà un (l'accueil a le sien, #totop). Apparaît après 400 px de défilement. */
(function () {
  "use strict";
  var d = document;
  function run() {
    if (d.getElementById("totop") || d.getElementById("vc-totop")) return;
    var L = {fr: "Haut de page", en: "Back to top", es: "Volver arriba", pt: "Voltar ao topo", de: "Nach oben", ar: "أعلى الصفحة", zh: "回到顶部"};
    var lang = (d.documentElement.lang || "fr").slice(0, 2).toLowerCase();
    var t = L[lang] || L.fr;
    var st = d.createElement("style");
    st.textContent = "#vc-totop{position:fixed;inset-inline-start:16px;bottom:calc(20px + env(safe-area-inset-bottom,0px));width:48px;height:48px;border-radius:50%;border:1px solid #12337a;background:#0b1f4b;color:#fff;box-shadow:0 10px 20px -10px rgba(11,31,75,.7);z-index:50;cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .2s,transform .2s,visibility .2s;padding:0}" +
      "#vc-totop.on{opacity:1;visibility:visible;transform:none}#vc-totop:hover{background:#1d4ed8}#vc-totop:focus-visible{outline:3px solid #ffc928;outline-offset:2px}#vc-totop svg{width:22px;height:22px}";
    d.head.appendChild(st);
    var b = d.createElement("button");
    b.type = "button"; b.id = "vc-totop"; b.setAttribute("aria-label", t); b.title = t;
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
    d.body.appendChild(b);
    function chk() { b.classList.toggle("on", (window.pageYOffset || d.documentElement.scrollTop) > 400); }
    window.addEventListener("scroll", chk, {passive: true}); chk();
    b.addEventListener("click", function () {
      var r = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
      window.scrollTo({top: 0, behavior: r ? "auto" : "smooth"});
    });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", run); else run();
})();
