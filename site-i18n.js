/* Traduction des pages de contenu (À propos, Guide, FAQ, Contact, Conditions, Confidentialité, 404).
   Langue : ?lang=, sinon celle choisie dans le site (enregistrée dans le navigateur), sinon celle du navigateur.
   Le français est la langue source : le texte français d'un bloc sert de clé. Les dictionnaires sont dans /i18n/*.js
   et s'enregistrent avec SI.add({ "texte français": ["English", "العربية", "Español", "Português"] }).
   Un texte sans traduction reste en français ; en espagnol ou en portugais, un texte pas encore traduit s'affiche en anglais. */
(function () {
  "use strict";
  var LANGS = ["fr", "en", "es", "pt", "de", "ar", "zh"], OFFER = ["fr", "en", "es", "ar"], APPKEY = "dossier-schengen-v2";
  var d = document, w = window;

  function ls(k, v) {
    try { if (v === undefined) return w.localStorage.getItem(k); w.localStorage.setItem(k, v); } catch (e) { /* ignore */ }
    return null;
  }
  function pick() {
    var pm = /^\/(en|es|pt|de|ar|zh)(?:\/|$)/.exec(location.pathname || "");
    if (pm) { ls("vc_lang", pm[1]); return pm[1]; }
    var m = /[?&]lang=(fr|en|es|pt|de|ar|zh)\b/.exec(location.search || "");
    if (m) return m[1];
    if (w.CMVLang && w.CMVLang.isRootPage && w.CMVLang.isRootPage()) return "fr";
    var s = ls("vc_lang");
    if (s && LANGS.indexOf(s) >= 0) return s;
    try {
      var raw = ls(APPKEY), o = raw ? JSON.parse(raw) : null;
      if (o && o.d && LANGS.indexOf(o.d.lang) >= 0) return o.d.lang;
    } catch (e) { /* ignore */ }
    var n = String((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "fr";
  }
  /* Mémorise la langue pour toutes les pages (application, pages de contenu, espaces IA). */
  function remember(l) {
    ls("vc_lang", l);
    try {
      var raw = ls(APPKEY), o = raw ? JSON.parse(raw) : null;
      if (o && o.d) { o.d.lang = (/^(pt|zh|de)$/.test(l)) ? "en" : l; ls(APPKEY, JSON.stringify(o)); }
    } catch (e) { /* ignore */ }
  }

  /* Dictionnaires : [anglais, arabe] ; espagnol, portugais, chinois via SI.addLang (le français est la clé). */
  var lang = pick(), IDX = lang === "en" ? 0 : lang === "ar" ? 1 : -1, DICT = {}, DX = { en: {}, ar: {}, es: {}, pt: {}, de: {}, zh: {} }, EXT = lang === "es" || lang === "pt" || lang === "de" || lang === "zh";
  function norm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function add(o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) DICT[norm(k)] = o[k]; }
  /* Langues ajoutées (espagnol, portugais) : SI.addLang("es", { "texte français": "texto" }). Un texte sans traduction s'affiche en anglais, puis en français. */
  function addLang(l, o) { if (!DX[l]) return; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) DX[l][norm(k)] = o[k]; }
  function tr(key) {
    var nk = norm(key);
    if (EXT) { var x = DX[lang][nk]; if (x) return x; var en = DICT[nk]; return en && en[0] ? en[0] : null; }
    if (IDX < 0) return null;
    var dx = DX[lang] && DX[lang][nk]; if (dx) return dx;
    var e = DICT[nk];
    return e && e[IDX] ? e[IDX] : null;
  }

  var BLOCKSEL = "p,div,ul,ol,li,table,tr,td,th,h1,h2,h3,h4,h5,h6,section,nav,footer,header,form,details,summary,select,textarea,option,button,label,fieldset,blockquote,main,article,input,svg,img,dl,dt,dd,figure,pre";
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, TEMPLATE: 1 };
  /* Blocs de texte : un élément sans bloc à l'intérieur. Un élément qui n'est qu'un seul lien/mot en gras est traité à l'intérieur. */
  function collect(root, out) {
    out = out || [];
    var kids = root.children, i;
    for (i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (SKIP[el.nodeName.toUpperCase()] || (el.hasAttribute("data-no-i18n") && !(EXT && el.hasAttribute("data-i18n-ext")))) continue;
      if (el.querySelector(BLOCKSEL)) { collect(el, out); continue; }
      var t = norm(el.textContent);
      if (!t) continue;
      if (onlyLinks(el)) { collect(el, out); continue; }
      var one = el.children.length === 1 ? el.children[0] : null;
      if (one && norm(one.textContent) === t && !one.querySelector(BLOCKSEL)) { out.push({ el: one, key: t }); continue; }
      out.push({ el: el, key: t });
    }
    return out;
  }
  /* Plusieurs liens séparés par des espaces (pied de page) : chaque lien est un bloc. */
  function onlyLinks(el) {
    if (el.children.length < 2) return false;
    var rest = el.textContent, i;
    for (i = 0; i < el.children.length; i++) {
      if (el.children[i].nodeName !== "A") return false;
      rest = rest.replace(el.children[i].textContent, "");
    }
    return !rest.trim();
  }
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  function apply(root) {
    root = root || d.body;
    if (IDX >= 0 || EXT) {
      collect(root).forEach(function (b) {
        var v = tr(b.key);
        if (v != null) b.el.innerHTML = v;
      });
      Array.prototype.forEach.call(root.querySelectorAll("*"), function (el) {
        ATTRS.forEach(function (a) {
          if (!el.hasAttribute(a)) return;
          var v = tr(el.getAttribute(a));
          if (v != null) el.setAttribute(a, v.replace(/<[^>]*>/g, ""));
        });
      });
      var t = tr(d.title); if (t) d.title = t.replace(/<[^>]*>/g, "");
      var m = d.querySelector('meta[name="description"]');
      if (m) { var md = tr(m.getAttribute("content")); if (md) m.setAttribute("content", md.replace(/<[^>]*>/g, "")); }
      var og = d.querySelectorAll('meta[property="og:title"],meta[property="og:description"]');
      Array.prototype.forEach.call(og, function (x) { var v = tr(x.getAttribute("content")); if (v) x.setAttribute("content", v.replace(/<[^>]*>/g, "")); });
    }
  }
  /* Espagnol / portugais, pages dont le texte est aussi produit par JavaScript : traduction des nœuds de texte et des attributs
     dont le texte français est exactement une clé du dictionnaire (un texte absent du dictionnaire reste inchangé). */
  function textPass(root) {
    var walker = d.createTreeWalker(root, 4, null), nodes = [], n;
    while ((n = walker.nextNode())) {
      var p = n.parentNode;
      if (!p || SKIP[p.nodeName.toUpperCase()] || (p.closest && p.closest("[data-no-i18n]:not([data-i18n-ext])"))) continue;
      if (/\S/.test(n.nodeValue)) nodes.push(n);
    }
    nodes.forEach(function (t) {
      var v = DX[lang][norm(t.nodeValue)];
      if (v) t.nodeValue = t.nodeValue.replace(/\S[\s\S]*\S|\S/, v.replace(/<[^>]*>/g, ""));
    });
    var els = root.nodeType === 1 ? [root].concat([].slice.call(root.querySelectorAll("*"))) : [];
    els.forEach(function (el) {
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute || !el.hasAttribute(a)) return;
        var v = DX[lang][norm(el.getAttribute(a))];
        if (v) el.setAttribute(a, v.replace(/<[^>]*>/g, ""));
      });
    });
  }
  function watch() {
    if (!w.MutationObserver) return;
    var main = d.querySelector("[data-i18n-ext]"); if (!main) return;
    var busy = false;
    new MutationObserver(function (list) {
      if (busy) return; busy = true;
      list.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (nd) { if (nd.nodeType === 1) textPass(nd); else if (nd.nodeType === 3 && nd.parentNode) textPass(nd.parentNode); }); });
      busy = false;
    }).observe(main, { childList: true, subtree: true });
  }
  function setAttrs() {
    var h = d.documentElement;
    h.setAttribute("lang", lang);
    h.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }
  /* Menu des langues « 🌐 FR ▾ » en haut de la page (lang-menu.js). Changer de langue recharge la page dans la nouvelle langue. */
  function switcher() {
    var host = d.querySelector("main");
    if (!host || host.hasAttribute("data-no-switcher") || host.querySelector(".sn-lang") || !w.CMVLang) return;  /* data-no-switcher : page sans sélecteur (première page Ausbildung) */
    var box = d.createElement("div");
    box.className = "sn-lang";
    box.appendChild(w.CMVLang.build(lang, function (l) { remember(l); w.CMVLang.reload(l); }));
    host.insertBefore(box, host.firstChild);
  }
  /* Bannière de tête des pages de contenu, aux couleurs de la section (guides : bleu ; Ausbildung : bleu nuit et orange ; autres : bleu foncé).
     Regroupe le fil d'Ariane / « Retour », le titre et le chapeau existants (aucun texte ajouté ni modifié, hormis une étiquette de section).
     Pages qui ont déjà leur propre bandeau : rien n'est fait. Sans JavaScript, la page reste comme avant. */
  function hero() {
    var main = d.querySelector("main"); if (!main || main.hasAttribute("data-no-hero") || d.querySelector(".pg-hero,.hg-hero,.ahero,.pickhero")) return;
    var h1 = null; for (var c = main.firstElementChild; c; c = c.nextElementSibling) if (c.tagName === "H1") { h1 = c; break; }
    if (!h1) return;
    var path = location.pathname, file = path.split("/").pop() || "", sec = /ausbildung/.test(path) ? "aus" : /^guide-/.test(file) ? "guide" : "site";
    var nodes = [h1], p = h1.previousElementSibling;
    while (p && (p.classList.contains("crumbs") || p.classList.contains("back"))) { nodes.unshift(p); p = p.previousElementSibling; }
    for (var n = h1.nextElementSibling, k = 0; n && k < 2 && n.tagName === "P" && /(^|\s)(lead|csub|meta)(\s|$)/.test(n.className); n = n.nextElementSibling, k++) nodes.push(n);
    var box = d.createElement("header"), inner = d.createElement("div");
    box.className = "pg-hero"; box.setAttribute("data-sec", sec); inner.className = "pg-in";
    var tag = { guide: { fr: "Guide visa", en: "Visa guide", es: "Guía de visado", pt: "Guia de visto", de: "Visum-Leitfaden", zh: "签证指南", ar: "دليل التأشيرة" }, aus: { fr: "Ausbildung" } }[sec];
    main.insertBefore(box, nodes[0]); box.appendChild(inner);
    if (tag) { var t = d.createElement("span"); t.className = "pg-tag"; t.setAttribute("aria-hidden", "true"); t.textContent = tag[lang] || tag.fr; inner.appendChild(t); }
    nodes.forEach(function (x) { inner.appendChild(x); });
    /* Pleine largeur exacte (sans débordement dû à la barre de défilement) : le texte reste aligné sur la colonne de la page. */
    function fit() {
      box.style.marginLeft = box.style.marginRight = box.style.paddingLeft = box.style.paddingRight = "";
      var r = box.getBoundingClientRect(), vw = d.documentElement.clientWidth, l = Math.max(0, r.left), rr = Math.max(0, vw - r.right);
      box.style.marginLeft = -l + "px"; box.style.marginRight = -rr + "px";
      box.style.paddingLeft = Math.max(16, l) + "px"; box.style.paddingRight = Math.max(16, rr) + "px";
    }
    fit(); w.addEventListener("resize", fit);
  }
  /* Espagnol / portugais : charge /i18n/<langue>/<page>.js pour chaque dictionnaire de la page, puis applique. */
  function loadExt(cb) {
    var src = [], n, ea = lang === "en" || lang === "ar";
    if (!ea) Array.prototype.forEach.call(d.querySelectorAll('script[src*="i18n/"]'), function (x) {
      var raw = x.getAttribute("src") || "", m = /^(.*?)i18n\/([\w-]+)\.js/.exec(raw); if (m) src.push({ name: m[2], base: m[1] || "./" });
    });
    var ext = d.querySelector("[data-i18n-ext]"); if (ext && ext.getAttribute("data-i18n-ext")) src.push({ name: ext.getAttribute("data-i18n-ext"), base: "./" });
    n = src.length; if (!n) { cb(); return; }
    src.forEach(function (it) {
      var sc = d.createElement("script"); sc.src = it.base + "i18n/" + lang + "/" + it.name + ".js";
      sc.onload = sc.onerror = function () { if (--n === 0) cb(); };
      d.head.appendChild(sc);
    });
  }
  /* Anglais / arabe : seules les pages qui déclarent data-i18n-ext (texte aussi produit par JavaScript) chargent /i18n/<langue>/<page>.js. */
  function init() { var EA = !EXT && IDX >= 0 && !!d.querySelector("[data-i18n-ext]"); var go = function () { apply(d.body); if (EXT || EA) { var mx = d.querySelector("[data-i18n-ext]"); if (mx) { textPass(mx); watch(); } } switcher(); hero(); }; if (EXT || EA) loadExt(go); else go(); }

  setAttrs();
  w.SI = { lang: lang, add: add, addLang: addLang, offer: OFFER, collect: collect, apply: apply, tr: tr, norm: norm, remember: remember };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
