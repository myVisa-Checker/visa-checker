/* Thème clair / sombre des pages Ausbildung : suit le réglage du téléphone ; un bouton en bas de page permet de choisir. Le choix reste sur l'appareil. */
(function () {
  var KEY = "cmv-theme", KEY2 = "vc_theme", root = document.documentElement, mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function saved() { try { var v = localStorage.getItem(KEY) || localStorage.getItem(KEY2); return v === "dark" || v === "light" ? v : ""; } catch (e) { return ""; } }
  function current() { return saved() || (mq && mq.matches ? "dark" : "light"); }
  function apply(t) { root.setAttribute("data-theme", t); root.classList.toggle("dark", t === "dark"); var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#061330" : "#1d4ed8"); }
  apply(current());
  if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (!saved()) { apply(current()); label(); } });
  /* Impression et PDF du CV : toujours en clair. */
  window.addEventListener("beforeprint", function () { root.setAttribute("data-theme", "light"); root.classList.remove("dark"); });
  window.addEventListener("afterprint", function () { apply(current()); label(); });
  var L = {
    fr: ["Mode sombre", "Mode clair"], en: ["Dark mode", "Light mode"], de: ["Dunkler Modus", "Heller Modus"], es: ["Modo oscuro", "Modo claro"],
    pt: ["Modo escuro", "Modo claro"], ar: ["الوضع الداكن", "الوضع الفاتح"], zh: ["深色模式", "浅色模式"]
  };
  var btn;
  function txt() { var l = (root.lang || "fr").slice(0, 2), p = L[l] || L.fr; return root.getAttribute("data-theme") === "dark" ? p[1] : p[0]; }
  function label() { if (btn) { btn.textContent = (root.getAttribute("data-theme") === "dark" ? "☀ " : "🌙 ") + txt(); btn.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark")); } }
  function mount() {
    var f = document.querySelector("footer.site .inner") || document.querySelector("footer.site") || document.body;
    btn = document.createElement("button"); btn.type = "button"; btn.className = "cmv-theme-btn";
    btn.addEventListener("click", function () { var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark"; try { localStorage.setItem(KEY, t); localStorage.setItem(KEY2, t); } catch (e) { } apply(t); label(); });
    f.appendChild(btn); label();
    new MutationObserver(label).observe(root, {attributes: true, attributeFilter: ["lang"]});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
