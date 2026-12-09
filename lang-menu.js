/* CheckMyVisa : menu des langues « 🌐 FR ▾ » commun à tout le site (application, pages de contenu, Host & Go, Ausbildung).
   CMVLang.build(langueActuelle, quandChoisie) renvoie un <div class="cmv-lang"> : un bouton et une liste déroulante (clavier : flèches, Entrée, Échap).
   Langues : FR, EN, ES, PT, AR (l'arabe s'écrit de droite à gauche). Les textes pas encore traduits en ES / PT s'affichent en anglais. */
(function (w) {
  "use strict";
  var LIST = [["fr", "FR", "Français"], ["en", "EN", "English"], ["es", "ES", "Español"], ["pt", "PT", "Português"], ["de", "DE", "Deutsch"], ["ar", "AR", "العربية"], ["zh", "ZH", "中文"]];
  var CODES = LIST.map(function (x) { return x[0]; });
  var uid = 0;
  function build(cur, onPick, doc) {
    doc = doc || w.document;
    var id = "cmvl" + (++uid), box = doc.createElement("div"), btn = doc.createElement("button"), ul = doc.createElement("ul");
    var me = LIST.filter(function (x) { return x[0] === cur; })[0] || LIST[0];
    box.className = "cmv-lang";
    btn.type = "button"; btn.className = "cmv-lbtn"; btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", id);
    btn.setAttribute("aria-label", "Langue / Language / Idioma / اللغة : " + me[2]);
    btn.innerHTML = '<span class="cmv-globe" aria-hidden="true">🌐</span><span class="cmv-code">' + me[2] + '</span><span class="cmv-caret" aria-hidden="true">▾</span>';
    ul.id = id; ul.className = "cmv-lmenu"; ul.setAttribute("role", "listbox"); ul.setAttribute("aria-label", "Langue / Language"); ul.hidden = true;
    LIST.forEach(function (x) {
      var li = doc.createElement("li");
      li.setAttribute("role", "option"); li.setAttribute("data-l", x[0]); li.setAttribute("lang", x[0]); li.tabIndex = -1;
      if (x[0] === "ar") li.setAttribute("dir", "rtl");
      li.setAttribute("aria-selected", String(x[0] === me[0]));
      li.innerHTML = '<span class="cmv-lc">' + x[1] + '</span><span class="cmv-ln">' + x[2] + '</span>';
      ul.appendChild(li);
    });
    box.appendChild(btn); box.appendChild(ul);
    function items() { return [].slice.call(ul.children); }
    function open(focusSel) {
      ul.hidden = false; btn.setAttribute("aria-expanded", "true"); box.classList.add("open");
      var it = items(), i = Math.max(0, CODES.indexOf(me[0]));
      if (focusSel !== false) it[i].focus();
      doc.addEventListener("click", outside, true);
    }
    function close(back) {
      ul.hidden = true; btn.setAttribute("aria-expanded", "false"); box.classList.remove("open");
      doc.removeEventListener("click", outside, true);
      if (back) btn.focus();
    }
    function outside(e) { if (!box.contains(e.target)) close(false); }
    function choose(l) { close(true); if (l && l !== me[0] && onPick) onPick(l); }
    btn.addEventListener("click", function () { if (ul.hidden) open(); else close(true); });
    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); } });
    ul.addEventListener("click", function (e) { var li = e.target.closest ? e.target.closest("li") : null; if (li) choose(li.getAttribute("data-l")); });
    ul.addEventListener("keydown", function (e) {
      var it = items(), i = it.indexOf(doc.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); it[(i + 1) % it.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
      else if (e.key === "Home") { e.preventDefault(); it[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); it[it.length - 1].focus(); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (i >= 0) choose(it[i].getAttribute("data-l")); }
      else if (e.key === "Escape" || e.key === "Tab") { if (e.key === "Escape") e.preventDefault(); close(e.key === "Escape"); }
    });
    return box;
  }
  /* Langue choisie : ?lang=, sinon celle enregistrée, sinon celle du navigateur, sinon le français. */
  /* Adresse propre à chaque langue (accueil) : /en/, /es/, /pt/, /de/, /ar/, /zh/ ; le français reste à la racine. */
  function pathLang() { var m = /^\/(en|es|pt|de|ar|zh)(?:\/|$)/.exec(w.location.pathname || ""); return m ? m[1] : ""; }
  function pick() {
    var pl = pathLang();
    if (pl) { try { w.localStorage.setItem("vc_lang", pl); } catch (e) { /* ignore */ } return pl; }
    var m = /[?&]lang=(fr|en|es|pt|de|ar|zh)\b/.exec(w.location.search || "");
    if (m) return m[1];
    var s = null; try { s = w.localStorage.getItem("vc_lang"); } catch (e) { /* ignore */ }
    var home = /^\/(?:index\.html)?$/.test(w.location.pathname || "");
    /* Accueil : la racine reste le français ; une langue déjà choisie mène à son adresse (/en/…), sans langue enregistrée on n'utilise pas celle du navigateur (la page de choix s'affiche). */
    if (home && s && s !== "fr" && CODES.indexOf(s) >= 0) { w.location.replace("/" + s + "/"); return s; }
    if (home && !m) return "fr";
    if (s && CODES.indexOf(s) >= 0) return s;
    var n = String((w.navigator.languages && w.navigator.languages[0]) || w.navigator.language || "").slice(0, 2).toLowerCase();
    return CODES.indexOf(n) >= 0 ? n : "fr";
  }
  function remember(l) {
    try {
      w.localStorage.setItem("vc_lang", l);
      var raw = w.localStorage.getItem("dossier-schengen-v2"), o = raw ? JSON.parse(raw) : null;
      if (o && o.d) { o.d.lang = (/^(pt|zh|de)$/.test(l)) ? "en" : l; w.localStorage.setItem("dossier-schengen-v2", JSON.stringify(o)); }
    } catch (e) { /* ignore */ }
  }
  /* Recharge la page dans la langue choisie (retire ?lang= de l'adresse). */
  function reload(l) {
    remember(l);
    if (pathLang() || /^\/(?:index\.html)?$/.test(w.location.pathname || "")) { w.location.replace(l === "fr" ? "/" : "/" + l + "/"); return; }
    var u = w.location.search.replace(/([?&])lang=(fr|en|es|pt|de|ar|zh)&?/, "$1").replace(/[?&]$/, "");
    w.location.replace(w.location.pathname + u + w.location.hash);
  }
  function onHome() { return !!pathLang() || /^\/(?:index\.html)?$/.test(w.location.pathname || ""); }
  w.CMVLang = { home: onHome, LIST: LIST, CODES: CODES, build: build, pick: pick, remember: remember, reload: reload };
})(window);
