/* Bannière « Nouvelle version disponible » pour toutes les pages (l'accueil et les vues IA ont la leur : visa-pwa.js).
   Enregistre le service worker si besoin, vérifie les mises à jour au retour sur l'onglet et toutes les 5 minutes,
   puis propose de recharger. Le numéro de version est mémorisé localement, sans donnée personnelle. */
(function () {
  "use strict";
  if (document.getElementById("pwa") || !("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
  var T = {
    fr: ["Nouvelle version disponible", "Rechargez pour profiter des dernières mises à jour.", "Mettre à jour"],
    en: ["New version available", "Reload to get the latest updates.", "Update"],
    es: ["Nueva versión disponible", "Recarga para obtener las últimas actualizaciones.", "Actualizar"],
    pt: ["Nova versão disponível", "Recarregue para obter as últimas atualizações.", "Atualizar"],
    ar: ["إصدار جديد متاح", "أعد التحميل للحصول على آخر التحديثات.", "تحديث"], de: ["Neue Version verfügbar", "Laden Sie die Seite neu, um die neuesten Aktualisierungen zu nutzen.", "Aktualisieren"], zh: ["发现新版本", "重新加载以获取最新更新。", "更新"]
  };
  function lang() { var l = (window.SI && window.SI.lang) || document.documentElement.lang || "fr"; return T[l] ? l : "fr"; }
  var waiting = null, box = null;
  var VERSION_KEY = "vc-site-version";
  function checkSiteVersion() {
    fetch("/version.json?check=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("version unavailable"); return r.json(); })
      .then(function (data) {
        if (!data || !data.version) return;
        var previous = null;
        try { previous = localStorage.getItem(VERSION_KEY); } catch (e) {}
        if (previous && previous !== data.version) {
          try { localStorage.setItem(VERSION_KEY, data.version); } catch (e) {}   /* on retient la nouvelle version : après le rechargement, la bannière ne revient pas en boucle */
          show();
          return;
        }
        try { if (!previous) localStorage.setItem(VERSION_KEY, data.version); } catch (e) {}
      }).catch(function () {});
  }
  function show() {
    if (box) return;
    var link = document.createElement("link"); link.rel = "stylesheet"; link.href = "./update-notice.css"; document.head.appendChild(link);
    var t = T[lang()];
    box = document.createElement("div"); box.className = "un-box"; box.setAttribute("role", "region"); box.setAttribute("aria-live", "polite");
    box.dir = lang() === "ar" ? "rtl" : "ltr";
    var txt = document.createElement("div"); txt.className = "un-t";
    var b = document.createElement("b"); b.textContent = t[0]; var s = document.createElement("span"); s.textContent = t[1];
    txt.appendChild(b); txt.appendChild(s);
    var go = document.createElement("button"); go.type = "button"; go.className = "un-go"; go.textContent = t[2];
    go.addEventListener("click", function () { if (waiting) waiting.postMessage({ type: "SKIP_WAITING" }); else location.reload(); });
    box.appendChild(txt); box.appendChild(go); document.body.appendChild(box);
  }
  function announce(reg) { if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; show(); } }
  window.addEventListener("load", function () {
    checkSiteVersion();
    setInterval(checkSiteVersion, 60 * 1000);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") checkSiteVersion(); });
    navigator.serviceWorker.register("sw.js", { scope: "./" }).then(function (reg) {
      reg.addEventListener("updatefound", function () {
        var w = reg.installing; if (!w) return;
        w.addEventListener("statechange", function () { if (w.state === "installed" && navigator.serviceWorker.controller) { waiting = w; show(); } });
      });
      announce(reg);
      var check = function () { reg.update().then(function () { announce(reg); }).catch(function () {}); };
      check();
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") check(); });
      setInterval(check, 5 * 60e3);
      var reloaded = false, had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", function () { if (reloaded || !had) return; reloaded = true; location.reload(); });
    }).catch(function () {});
  });
})();
