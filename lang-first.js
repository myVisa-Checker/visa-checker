/* Première visite : choix de la langue avant tout. Affiché une seule fois (tant qu'aucune langue n'est enregistrée),
   sans ?lang= dans l'adresse. Le choix est enregistré comme celui du sélecteur du site (vc_lang) puis la page est rechargée. */
(function () {
  "use strict";
  var w = window, d = document, KEY = "vc_lang", APPKEY = "dossier-schengen-v2";
  var L = [["fr", "Français", "Continuer en français"], ["en", "English", "Continue in English"], ["es", "Español", "Continuar en español"], ["pt", "Português", "Continuar em português"], ["de", "Deutsch", "Weiter auf Deutsch"], ["ar", "العربية", "المتابعة بالعربية"], ["zh", "中文", "使用中文继续"]];
  function get(k) { try { return w.localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { w.localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  if (/[?&]lang=/.test(location.search || "") || /^\/(en|es|pt|de|ar|zh)(\/|$)/.test(location.pathname || "") || get(KEY)) return;
  try { var raw = get(APPKEY), o = raw ? JSON.parse(raw) : null; if (o && o.d && o.d.lang) return; } catch (e) { /* ignore */ }
  var nav = String((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
  function choose(l) {
    set(KEY, l);
    try { var raw2 = get(APPKEY), o2 = raw2 ? JSON.parse(raw2) : null; if (o2 && o2.d) { o2.d.lang = /^(pt|de|zh)$/.test(l) ? "en" : l; set(APPKEY, JSON.stringify(o2)); } } catch (e) { /* ignore */ }
    if (/^\/(?:index\.html)?$/.test(location.pathname || "")) { location.replace(l === "fr" ? "/" : "/" + l + "/"); return; }
    location.reload();
  }
  function build() {
    var ov = d.createElement("div"); ov.className = "lf-ov";
    var box = d.createElement("div"); box.className = "lf-box"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "lf-t");
    var h = d.createElement("h2"); h.id = "lf-t"; h.textContent = "Langue · Language · Idioma · Sprache · اللغة · 语言";
    var p = d.createElement("p"); p.textContent = "Choisissez votre langue — Choose your language — Elija su idioma — Escolha o seu idioma — Wählen Sie Ihre Sprache — اختر لغتك — 请选择语言";
    box.appendChild(h); box.appendChild(p);
    var first = null;
    L.forEach(function (x) {
      var b = d.createElement("button"); b.type = "button"; b.className = "lf-btn" + (x[0] === nav ? " lf-sug" : "");
      b.setAttribute("lang", x[0]); if (x[0] === "ar") b.setAttribute("dir", "rtl");
      var s = d.createElement("strong"); s.textContent = x[1]; var m = d.createElement("span"); m.textContent = x[2];
      b.appendChild(s); b.appendChild(m);
      b.addEventListener("click", function () { choose(x[0]); });
      box.appendChild(b); if (!first || x[0] === nav) first = b;
    });
    ov.appendChild(box); d.body.appendChild(ov);
    d.documentElement.classList.add("lf-open");
    if (first) first.focus();
    ov.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        var bs = ov.querySelectorAll("button"), a = bs[0], z = bs[bs.length - 1];
        if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", build); else build();
})();
