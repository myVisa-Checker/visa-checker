/* SafeLanding — pages de compte : accueil, inscription, connexion, validation de l'e-mail, espace.
   Une seule feuille de script pour toutes les pages (<body data-page="…">). Aucune donnée de compte n'est gardée
   dans le navigateur : la session est un cookie HttpOnly posé par le Worker « safelanding-auth ». */
(function () {
  "use strict";
  var w = window, d = document, C = w.SL_CONFIG || {}, D = w.SL_I18N || {}, API = C.api || "/api/sl";
  var LANGS = ["fr", "en", "es", "pt", "de", "ar", "zh"], NAMES = { fr: "Français", en: "English", es: "Español", pt: "Português", de: "Deutsch", ar: "العربية", zh: "中文" };
  var PAGE = d.body.getAttribute("data-page") || "";

  /* ---------- langue (partagée avec tout le site : clé vc_lang) ---------- */
  function ls(k, v) { try { if (v === undefined) return w.localStorage.getItem(k); w.localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } return null; }
  function pickLang() {
    var m = /[?&]lang=(fr|en|es|pt|de|ar|zh)\b/.exec(location.search || "");
    if (m) { ls("vc_lang", m[1]); return m[1]; }
    var s = ls("vc_lang"); if (s && LANGS.indexOf(s) >= 0) return s;
    var n = String((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "fr";
  }
  function remember(l) {
    ls("vc_lang", l);
    try { var raw = ls("dossier-schengen-v2"), o = raw ? JSON.parse(raw) : null; if (o && o.d) { o.d.lang = /^(pt|zh|de)$/.test(l) ? "en" : l; ls("dossier-schengen-v2", JSON.stringify(o)); } } catch (e) { /* ignore */ }
  }
  var lang = pickLang();
  function t(k, vars) {
    var s = (D[lang] && D[lang][k]) || (D.fr && D.fr[k]) || k;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (_, v) { return vars[v] != null ? vars[v] : ""; });
    return s;
  }
  function $(id) { return d.getElementById(id); }
  function show(el, on) { if (el) el.hidden = !on; }

  function renderTerms(el) {
    var parts = t("terms").split(/\[|\]/), hrefs = ["../conditions.html", "../confidentialite.html"], k = 0;
    el.textContent = "";
    parts.forEach(function (p, i) {
      if (i % 2 === 1) { var a = d.createElement("a"); a.href = hrefs[k++] || "#"; a.target = "_blank"; a.rel = "noopener"; a.textContent = p; el.appendChild(a); }
      else if (p) el.appendChild(d.createTextNode(p));
    });
  }
  function apply() {
    var h = d.documentElement; h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
    Array.prototype.forEach.call(d.querySelectorAll("[data-i]"), function (el) { el.textContent = t(el.getAttribute("data-i")); });
    Array.prototype.forEach.call(d.querySelectorAll("[data-i-terms]"), renderTerms);
    Array.prototype.forEach.call(d.querySelectorAll(".sl-pw-toggle"), function (b) { b.textContent = t(b.getAttribute("aria-pressed") === "true" ? "hide" : "show"); });
    var tk = d.body.getAttribute("data-title"); if (tk) d.title = t(tk) + " – SafeLanding";
    var sel = $("sl-lang"); if (sel) sel.value = lang;
  }
  function buildLangSelect() {
    var sel = $("sl-lang"); if (!sel) return;
    LANGS.forEach(function (l) { var o = d.createElement("option"); o.value = l; o.textContent = NAMES[l]; o.lang = l; sel.appendChild(o); });
    sel.addEventListener("change", function () { lang = sel.value; remember(lang); apply(); refreshDynamic(); renderGoogle(); });
  }
  var dynamic = []; // textes calculés (avec valeurs) à recalculer quand la langue change
  function setText(el, key, vars) { if (!el) return; el.textContent = t(key, vars); dynamic = dynamic.filter(function (x) { return x[0] !== el; }); dynamic.push([el, key, vars]); }
  function refreshDynamic() { dynamic.forEach(function (x) { x[0].textContent = t(x[1], x[2]); }); }
  function message(el, key, kind, vars) {
    if (!el) return;
    if (!key) { el.hidden = true; el.textContent = ""; dynamic = dynamic.filter(function (x) { return x[0] !== el; }); return; }
    el.className = "sl-msg sl-msg-" + (kind || "err"); setText(el, key, vars); el.hidden = false;
  }
  function errKey(code) { var k = "e_" + code; return D.fr && D.fr[k] ? k : "e_server"; }

  /* ---------- appels au Worker ---------- */
  function api(path, body) {
    var opt = { method: body === undefined ? "GET" : "POST", credentials: "same-origin", cache: "no-store", headers: {} };
    if (body !== undefined) { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); }
    return fetch(API + path, opt).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: "server" }; }).then(function (j) { j.status = r.status; return j; });
    }, function () { return { ok: false, error: "network", status: 0 }; });
  }
  function busy(btn, on) { if (!btn) return; btn.disabled = on; btn.setAttribute("aria-busy", on ? "true" : "false"); }

  /* ---------- afficher / masquer le mot de passe ---------- */
  Array.prototype.forEach.call(d.querySelectorAll(".sl-pw-toggle"), function (b) {
    b.addEventListener("click", function () {
      var inp = $(b.getAttribute("aria-controls")), on = inp.type === "password";
      inp.type = on ? "text" : "password"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = t(on ? "hide" : "show");
    });
  });

  /* ---------- Turnstile (seulement si une clé est configurée) ---------- */
  var tsToken = "", tsWidget = null;
  function initTurnstile() {
    var box = d.querySelector(".sl-turnstile"); if (!box || !C.turnstileSiteKey) return;
    w.slTurnstileReady = function () {
      tsWidget = w.turnstile.render(box, { sitekey: C.turnstileSiteKey, language: lang, callback: function (tok) { tsToken = tok; }, "expired-callback": function () { tsToken = ""; } });
    };
    var s = d.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=slTurnstileReady"; s.async = true; d.head.appendChild(s);
  }
  function resetTurnstile() { if (tsWidget !== null && w.turnstile) { w.turnstile.reset(tsWidget); tsToken = ""; } }

  /* ---------- Google Identity Services (seulement si un identifiant client est configuré) ---------- */
  var gsiLoaded = false, gsiInit = false;
  function gsiLocale() { return lang === "zh" ? "zh_CN" : lang; }
  function onGoogle(resp) {
    var msg = $("sl-msg");
    message(msg, "loading", "info");
    api("/google", { credential: resp && resp.credential, lang: lang }).then(function (j) {
      if (j.ok) { location.replace("espace.html"); return; }
      message(msg, errKey(j.error));
    });
  }
  function renderGoogle() {
    var boxes = d.querySelectorAll(".sl-google-btn");
    if (!gsiLoaded || !boxes.length) return;
    if (!gsiInit) { w.google.accounts.id.initialize({ client_id: C.googleClientId, callback: onGoogle, ux_mode: "popup", context: PAGE === "inscription" ? "signup" : "signin" }); gsiInit = true; }
    Array.prototype.forEach.call(boxes, function (box) {
      box.textContent = "";
      w.google.accounts.id.renderButton(box, { type: "standard", theme: "outline", size: "large", shape: "pill", text: PAGE === "inscription" ? "signup_with" : "continue_with", locale: gsiLocale(), width: Math.max(200, Math.min(box.clientWidth || 320, 400)) });
    });
  }
  function initGoogle() {
    var zones = d.querySelectorAll(".sl-google");
    if (!C.googleClientId) { Array.prototype.forEach.call(zones, function (z) { z.hidden = true; }); return; }
    if (!zones.length) return;
    var s = d.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
    s.onload = function () { gsiLoaded = !!(w.google && w.google.accounts && w.google.accounts.id); renderGoogle(); };
    d.head.appendChild(s);
  }

  /* ---------- compte à rebours du bouton « Renvoyer l'e-mail » ---------- */
  function cooldown(btn, secs) {
    var left = secs; btn.disabled = true; setText(btn, "resend_wait", { s: left });
    var id = setInterval(function () {
      left--; if (left > 0) { setText(btn, "resend_wait", { s: left }); return; }
      clearInterval(id); btn.disabled = false; setText(btn, "resend");
    }, 1000);
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  /* ---------- pages ---------- */
  var pages = {
    accueil: function () {
      api("/me").then(function (j) { if (j.ok) location.replace("espace.html"); });
    },

    inscription: function () {
      var form = $("sl-form"), msg = $("sl-msg"), btn = $("sl-submit"), sent = $("sl-sent"), main = $("sl-main"), email = "";
      api("/me").then(function (j) { if (j.ok) location.replace("espace.html"); });
      form.addEventListener("submit", function (e) {
        e.preventDefault(); message(msg, null);
        email = $("sl-email").value.trim();
        var pw = $("sl-password").value;
        if (!validEmail(email)) { message(msg, "e_invalid_email"); $("sl-email").focus(); return; }
        if (pw.length < 8) { message(msg, "e_weak_password"); $("sl-password").focus(); return; }
        if (!$("sl-terms").checked) { message(msg, "e_terms"); $("sl-terms").focus(); return; }
        busy(btn, true);
        api("/register", { email: email, password: pw, name: $("sl-name").value.trim(), lang: lang, terms: true, turnstile: tsToken || undefined }).then(function (j) {
          busy(btn, false); resetTurnstile();
          if (!j.ok) { message(msg, errKey(j.error)); return; }
          $("sl-password").value = "";
          setText($("sl-sent-p"), "sent_p", { email: email });
          show(main, false); show(sent, true); $("sl-sent-t").focus();
          cooldown($("sl-resend"), 60);
        });
      });
      $("sl-resend").addEventListener("click", function () {
        var b = this, note = $("sl-sent-msg");
        busy(b, true);
        api("/resend", { email: email, lang: lang }).then(function (j) {
          busy(b, false);
          if (j.ok) { message(note, "resent", "ok"); cooldown(b, 60); } else message(note, errKey(j.error));
        });
      });
      $("sl-change").addEventListener("click", function () { show(sent, false); show(main, true); message($("sl-sent-msg"), null); $("sl-email").focus(); });
    },

    connexion: function () {
      var form = $("sl-form"), msg = $("sl-msg"), btn = $("sl-submit"), resend = $("sl-resend");
      if (/[?&]activated=1\b/.test(location.search)) message(msg, "activated", "ok");
      api("/me").then(function (j) { if (j.ok) location.replace("espace.html"); });
      form.addEventListener("submit", function (e) {
        e.preventDefault(); message(msg, null); show(resend, false);
        var email = $("sl-email").value.trim(), pw = $("sl-password").value;
        if (!validEmail(email)) { message(msg, "e_invalid_email"); $("sl-email").focus(); return; }
        if (!pw) { message(msg, "e_bad_credentials"); $("sl-password").focus(); return; }
        busy(btn, true);
        api("/login", { email: email, password: pw, turnstile: tsToken || undefined }).then(function (j) {
          busy(btn, false); resetTurnstile();
          if (j.ok) { location.replace("espace.html"); return; }
          if (j.error === "unverified") { message(msg, "unverified", "info"); show(resend, true); setText(resend, "resend"); resend.disabled = false; return; }
          message(msg, errKey(j.error));
        });
      });
      resend.addEventListener("click", function () {
        var email = $("sl-email").value.trim(); busy(resend, true);
        api("/resend", { email: email, lang: lang }).then(function (j) {
          busy(resend, false);
          if (j.ok) { message(msg, "resent", "ok"); cooldown(resend, 60); } else message(msg, errKey(j.error));
        });
      });
    },

    verification: function () {
      var m = /[#&]t=([A-Za-z0-9_-]{20,100})/.exec(location.hash || ""), token = m ? m[1] : "";
      /* Le jeton ne reste pas dans l'adresse (historique, captures d'écran). */
      if (location.hash) try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
      var states = ["sl-v-wait", "sl-v-ok", "sl-v-bad", "sl-v-exp"];
      function state(id) { states.forEach(function (s) { show($(s), s === id); }); var h = $(id) && $(id).querySelector("h1"); if (h) h.focus(); }
      function run() {
        if (!token) { state("sl-v-bad"); return; }
        state("sl-v-wait"); message($("sl-v-msg"), null); show($("sl-retry"), false);
        api("/verify", { token: token }).then(function (j) {
          if (j.ok) { state("sl-v-ok"); return; }
          if (j.error === "expired_token") { state("sl-v-exp"); return; }
          if (j.error === "invalid_token") { state("sl-v-bad"); return; }
          state("sl-v-bad"); message($("sl-v-msg"), errKey(j.error)); show($("sl-retry"), true);
        });
      }
      $("sl-retry").addEventListener("click", run);
      $("sl-exp-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var email = $("sl-email").value.trim(), note = $("sl-exp-msg"), b = $("sl-exp-submit");
        if (!validEmail(email)) { message(note, "e_invalid_email"); return; }
        busy(b, true);
        api("/resend", { email: email, lang: lang }).then(function (j) {
          busy(b, false);
          if (j.ok) { message(note, "exp_sent", "ok"); cooldown(b, 60); } else message(note, errKey(j.error));
        });
      });
      run();
    },

    espace: function () {
      api("/me").then(function (j) {
        if (!j.ok) {
          if (j.status === 401) { location.replace("connexion.html"); return; }
          message($("sl-msg"), errKey(j.error)); show($("sl-wait"), false); return;
        }
        var u = j.user || {};
        if (u.name) setText($("sl-hello"), "hello", { name: u.name }); else setText($("sl-hello"), "hello_anon");
        $("sl-acc-email").textContent = u.email || "";
        setText($("sl-acc-method"), u.password && u.google ? "m_both" : u.google ? "m_google" : "m_pw");
        try { $("sl-acc-since").textContent = new Date((u.createdAt || 0) * 1000).toLocaleDateString(lang === "zh" ? "zh-CN" : lang, { year: "numeric", month: "long", day: "numeric" }); } catch (e) { $("sl-acc-since").textContent = ""; }
        show($("sl-wait"), false); show($("sl-account"), true);
      });
      $("sl-logout").addEventListener("click", function () {
        var b = this; busy(b, true);
        api("/logout", {}).then(function () { location.replace("index.html"); });
      });
    }
  };

  buildLangSelect();
  apply();
  initGoogle();
  initTurnstile();
  if (pages[PAGE]) pages[PAGE]();
})();
