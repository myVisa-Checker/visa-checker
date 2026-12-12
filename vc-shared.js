/* CheckMyVisa – socle UI partagé (JavaScript vanilla, sans dépendance)
   - thème clair/sombre, langues FR/EN/ES/PT/AR (RTL automatique)
   - en-tête + barre de navigation mobile commune aux 3 vues
   - petits utilitaires (el, badge, toast, tailles de fichiers)
   Seules les préférences de thème et de langue sont stockées localement. */
(function (w, d) {
  'use strict';

  /* Les vues utilisent exclusivement le CSS local vc.css. */

  var LS = {
    get: function (k) { try { return w.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { w.localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  var LANGS = {
    fr: { dir: 'ltr', label: 'Français' },
    en: { dir: 'ltr', label: 'English' },
    es: { dir: 'ltr', label: 'Español' },
    pt: { dir: 'ltr', label: 'Português' },
    ar: { dir: 'rtl', label: 'العربية' },
    de: { dir: 'ltr', label: 'Deutsch' }, zh: { dir: 'ltr', label: '中文' }
  };
  /* soon() : langues annoncées mais pas encore traduites (aucune actuellement). */
  var CHOICES = [['fr', 'Français'], ['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['de', 'Deutsch'], ['ar', 'العربية'], ['zh', '中文']];
  function soon() { return false; }

  var BASE = {
    fr: {
      hub: 'Retour au hub', nav_dossier: 'Aïcha', nav_recours: 'Recours', nav_entretien: 'Consulat Saden', nav_joury: 'Joury',
      theme_toggle: 'Changer de thème', lang_label: 'Langue', preview: 'Aperçu',
      privacy: 'Les fichiers sont envoyés au service IA uniquement lorsque vous lancez explicitement l’analyse.',
      disclaimer: 'Outil d’aide indicatif : il ne remplace ni le consulat ni un conseil juridique. Vérifiez toujours les exigences officielles.'
    },
    en: {
      hub: 'Back to hub', nav_dossier: 'Aïcha', nav_recours: 'Appeal', nav_entretien: 'Consulat Saden', nav_joury: 'Joury',
      theme_toggle: 'Toggle theme', lang_label: 'Language', preview: 'Preview',
      privacy: 'Files are sent to the AI service only when you explicitly start the analysis.',
      disclaimer: 'Indicative help tool: it does not replace the consulate or legal advice. Always check the official requirements.'
    },
    es: {
      hub: 'Volver al inicio', nav_dossier: 'Aïcha', nav_recours: 'Recurso', nav_entretien: 'Consulat Saden', nav_joury: 'Joury',
      theme_toggle: 'Cambiar de tema', lang_label: 'Idioma', preview: 'Vista previa',
      privacy: 'Los archivos solo se envían al servicio de IA cuando usted inicia el análisis de forma explícita.',
      disclaimer: 'Herramienta de ayuda orientativa: no sustituye al consulado ni al asesoramiento jurídico. Compruebe siempre los requisitos oficiales.'
    },
    pt: {
      hub: 'Voltar ao início', nav_dossier: 'Aïcha', nav_recours: 'Recurso', nav_entretien: 'Consulat Saden', nav_joury: 'Joury',
      theme_toggle: 'Alterar o tema', lang_label: 'Idioma', preview: 'Pré-visualização',
      privacy: 'Os ficheiros só são enviados para o serviço de IA quando inicia explicitamente a análise.',
      disclaimer: 'Ferramenta de apoio meramente indicativa: não substitui o consulado nem o aconselhamento jurídico. Consulte sempre os requisitos oficiais.'
    },
    de: {
      hub: 'Zurück zur Startseite', nav_dossier: 'Aïcha', nav_recours: 'Widerspruch', nav_entretien: 'Consulat Saden', nav_joury: 'Joury',
      theme_toggle: 'Design wechseln', lang_label: 'Sprache', preview: 'Vorschau',
      privacy: 'Dateien werden erst dann an den KI-Dienst gesendet, wenn Sie die Analyse ausdrücklich starten.',
      disclaimer: 'Unverbindliche Orientierungshilfe: Sie ersetzt weder das Konsulat noch eine Rechtsberatung. Prüfen Sie immer die offiziellen Anforderungen.'
    }, zh: {
      hub: "返回功能中心", nav_dossier: 'Aïcha', nav_recours: "申诉", nav_entretien: 'Consulat Saden', nav_joury: 'Joury',
      theme_toggle: "切换主题", lang_label: "语言", preview: "预览",
      privacy: "只有在你明确启动分析时，文件才会发送至 AI 服务。",
      disclaimer: "辅助参考工具：不能取代领事馆或法律建议。请务必核实官方要求。"
    },
    ar: {
      hub: 'العودة إلى الرئيسية', nav_dossier: 'عائشة', nav_recours: 'الطعن', nav_entretien: 'القنصل سادن', nav_joury: 'جوري',
      theme_toggle: 'تبديل المظهر', lang_label: 'اللغة', preview: 'معاينة',
      privacy: 'لا تُرسل الملفات إلى خدمة الذكاء الاصطناعي إلا عند بدء التحليل صراحةً.',
      disclaimer: 'أداة مساعدة إرشادية: لا تغني عن القنصلية ولا عن الاستشارة القانونية. تحقق دائماً من الشروط الرسمية.'
    }
  };

  var VC = w.VC = { lang: 'fr', pref: '', page: {}, active: '', api: { base: 'https://visa-chat.rabehfly.workers.dev' } };

  /* ---------- Langue & thème (appliqués avant le premier affichage) ---------- */
  function detectLang() {
    var s = LS.get('vc_lang');
    if (soon(s)) { VC.pref = s; return 'en'; }
    if (s && LANGS[s]) return s;
    try {
      var raw = LS.get('dossier-schengen-v2'), o = raw ? JSON.parse(raw) : null;
      if (o && o.d && LANGS[o.d.lang]) return o.d.lang;
    } catch (e) { /* ignore */ }
    var n = String(navigator.language || 'fr').slice(0, 2).toLowerCase();
    if (soon(n)) { VC.pref = n; return 'en'; }
    return LANGS[n] ? n : 'fr';
  }
  function applyLangAttrs() {
    d.documentElement.lang = VC.lang;
    d.documentElement.dir = LANGS[VC.lang].dir;
  }
  function detectTheme() {
    var s = LS.get('vc_theme');
    if (s === 'dark' || s === 'light') return s;
    return (w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  function applyTheme() {
    d.documentElement.classList.toggle('dark', VC.theme === 'dark');
    d.documentElement.setAttribute('data-theme', VC.theme);
    var m = d.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', VC.theme === 'dark' ? '#0a1330' : '#f4f7fc');
  }
  VC.lang = detectLang();
  VC.theme = detectTheme();
  applyLangAttrs();
  applyTheme();

  /* ---------- Traductions ---------- */
  VC.t = function (key, vars) {
    var p = VC.page[VC.lang], s = (p && p[key]) || (BASE[VC.lang] && BASE[VC.lang][key]) ||
      (VC.page.fr && VC.page.fr[key]) || BASE.fr[key] || key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  };

  VC.apply = function (root) {
    root = root || d;
    var i, n;
    n = root.querySelectorAll('[data-i18n]');
    for (i = 0; i < n.length; i++) n[i].textContent = VC.t(n[i].getAttribute('data-i18n'));
    n = root.querySelectorAll('[data-i18n-ph]');
    for (i = 0; i < n.length; i++) n[i].setAttribute('placeholder', VC.t(n[i].getAttribute('data-i18n-ph')));
    n = root.querySelectorAll('[data-i18n-title]');
    for (i = 0; i < n.length; i++) {
      var v = VC.t(n[i].getAttribute('data-i18n-title'));
      n[i].setAttribute('title', v); n[i].setAttribute('aria-label', v);
    }
    /* Contenu pas encore traduit : il reste du français, donc lu et aligné de gauche à droite
       (sinon un paragraphe français serait collé à droite dans une page arabe). Retirer data-fr-only une fois la page traduite. */
    n = root.querySelectorAll('[data-fr-only]');
    for (i = 0; i < n.length; i++) { n[i].setAttribute('lang', 'fr'); n[i].setAttribute('dir', 'ltr'); }
    VC.txApply(d.body);
    var pageTitle = VC.t('doc_title');
    if (pageTitle !== 'doc_title') d.title = pageTitle;
  };

  /* ---------- Dictionnaires FR → EN/AR/ES/PT pour le contenu statique et les messages des scripts ----------
     Le français est la langue source : le texte français d'un bloc sert de clé.
     VC.add({ "texte français": ["English", "العربية"] }) enregistre EN/AR ; VC.addEs et VC.addPt enregistrent ES/PT.
     VC.tx("texte français", {var: valeur}) renvoie le texte dans la langue courante ({var} est remplacé).
     Un texte sans traduction reste en français. */
  var DICT = {}, SKIPTX = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, TEMPLATE: 1, TEXTAREA: 1 }, TXATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  function norm(s) { return String(s == null ? '' : s).replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim(); }
  function lookup(key) {
    if (VC.lang === 'fr') return null;
    var k = norm(key), e = DICT[k];
    if (VC.lang === 'es') return ES[k] || (e && e[0]) || null;
    if (VC.lang === 'pt') return PT[k] || (e && e[0]) || null;
    if (VC.lang === 'de') return DE[k] || (e && e[0]) || null;
    if (VC.lang === 'zh') return ZH[k] || (e && e[0]) || null;
    return e && e[VC.lang === 'en' ? 0 : 1] ? e[VC.lang === 'en' ? 0 : 1] : null;
  }
  /* Espagnol : VC.addEs({ "texte français": "texto en español" }) (fichiers i18n/es/view-*.js) ; repli sur l'anglais, puis le français. */
  var ES = {}, PT = {}, DE = {}, ZH = {};
  VC.addEs = function (o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ES[norm(k)] = o[k]; };
  VC.addPt = function (o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) PT[norm(k)] = o[k]; };
  VC.addDe = function (o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) DE[norm(k)] = o[k]; };
  VC.addZh = function (o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ZH[norm(k)] = o[k]; };
  VC.add = function (o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) DICT[norm(k)] = o[k]; };
  VC.tx = function (fr, vars) {
    var s = lookup(fr); if (s == null) s = fr;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  };
  function stripTags(s) { return String(s).replace(/<[^>]*>/g, ''); }
  function txAttrs(el) {
    var i, a, st, cur, v;
    for (i = 0; i < TXATTRS.length; i++) {
      a = TXATTRS[i];
      if (!el.hasAttribute(a)) continue;
      st = el.__vcA && el.__vcA[a]; cur = el.getAttribute(a);
      if (st && cur !== st.shown) { el.__vcA[a] = st = null; }
      v = lookup(st ? st.fr : cur);
      if (v != null) {
        v = stripTags(v);
        if (!st) { el.__vcA = el.__vcA || {}; el.__vcA[a] = { fr: cur, shown: v }; }
        else st.shown = v;
        el.setAttribute(a, v);
      } else if (st) { el.setAttribute(a, st.fr); el.__vcA[a] = null; }
    }
  }
  function txText(node) {
    var st = node.__vcTx, cur = node.nodeValue, m, key, v;
    if (st && cur !== st.shown) { node.__vcTx = st = null; }
    if (st) { key = st.key; m = [null, st.lead, '', st.trail]; }
    else { m = /^(\s*)([\s\S]*?)(\s*)$/.exec(cur); key = norm(m[2]); }
    if (!key) return;
    v = lookup(key);
    if (v != null) {
      v = m[1] + stripTags(v) + m[3];
      if (!st) node.__vcTx = { key: key, fr: cur, lead: m[1], trail: m[3], shown: v }; else st.shown = v;
      node.nodeValue = v;
    } else if (st) { node.nodeValue = st.fr; node.__vcTx = null; }
  }
  /* Un enfant sans texte (point de statut, icône, spinner) serait perdu si on remplaçait tout le bloc : on traduit alors morceau par morceau. */
  function hasDecor(el) {
    var i, c;
    /* Jamais de remplacement en bloc d'un élément qui contient un élément identifié ou interactif (bouton, champ, id) :
       il serait recréé sans son id ni ses écouteurs. On descend alors jusqu'au texte. */
    if (el.querySelector('[id],button,input,select,textarea')) return true;
    for (i = 0; i < el.children.length; i++) {
      c = el.children[i];
      if (c.nodeName !== 'BR' && c.nodeName !== 'WBR' && !norm(c.textContent)) return true;
    }
    return false;
  }
  /* Descend depuis la racine : la traduction du bloc le plus haut qui correspond à une clé l'emporte ; sinon on descend
     jusqu'aux morceaux de texte. Le français d'origine est conservé pour pouvoir revenir en arrière. */
  function txWalk(el) {
    if (el.nodeName === 'TEXTAREA' && !el.hasAttribute('data-no-i18n')) { txAttrs(el); return; } /* le contenu saisi ne se traduit pas, mais le placeholder oui */
    if (SKIPTX[el.nodeName.toUpperCase()] || el.hasAttribute('data-no-i18n') || el.id === 'vc-header' || el.id === 'vc-bottomnav' || el.id === 'pwa') return;
    var st = el.__vcTx, key, v, i, c;
    if (st && el.innerHTML !== st.shown) { el.__vcTx = st = null; }
    if (st) {
      v = lookup(st.key);
      if (v == null) { el.innerHTML = st.fr; el.__vcTx = null; }
      else if (v !== st.cur) { el.innerHTML = v; st.shown = el.innerHTML; st.cur = v; }
      return;
    }
    txAttrs(el);
    key = norm(el.textContent);
    if (key && !hasDecor(el) && (v = lookup(key)) != null) {
      var fr = el.innerHTML;
      el.innerHTML = v;
      el.__vcTx = { key: key, fr: fr, shown: el.innerHTML, cur: v };
      return;
    }
    var kids = Array.prototype.slice.call(el.childNodes);
    for (i = 0; i < kids.length; i++) {
      c = kids[i];
      if (c.nodeType === 1) txWalk(c); else if (c.nodeType === 3) txText(c);
    }
  }
  VC.txApply = function (root) {
    root = root || d.body;
    if (!root) return;
    txWalk(root);
    var h = d.head;
    if (h) {
      var t = d.querySelector('title');
      if (t) {
        if (!t.__vcFr) t.__vcFr = t.textContent;
        var tv = lookup(t.__vcFr); t.textContent = tv != null ? stripTags(tv) : t.__vcFr;
      }
      var m = d.querySelector('meta[name="description"]');
      if (m) {
        if (!m.__vcFr) m.__vcFr = m.getAttribute('content');
        var mv = lookup(m.__vcFr); m.setAttribute('content', mv != null ? stripTags(mv) : m.__vcFr);
      }
    }
  };

  /* ---------- Utilitaires DOM ---------- */
  VC.el = function (tag, cls, text) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  VC.badge = function (kind, text) { return VC.el('span', 'vc-badge vc-badge-' + kind, text); };
  VC.fmtSize = function (b) {
    var u = VC.lang === 'en' || VC.lang === 'es' ? ['B', 'KB', 'MB'] : VC.lang === 'ar' ? ['بايت', 'ك.ب', 'م.ب'] : VC.lang === 'pt' || VC.lang === 'de' || VC.lang === 'zh' ? ['B', 'KB', 'MB'] : ['o', 'Ko', 'Mo'];
    if (b < 1024) return b + ' ' + u[0];
    if (b < 1048576) return Math.round(b / 1024) + ' ' + u[1];
    return (b / 1048576).toFixed(1).replace('.', VC.lang === 'fr' || VC.lang === 'es' || VC.lang === 'pt' || VC.lang === 'de' ? ',' : '.') + ' ' + u[2];
  };
  VC.toast = function (msg) {
    var t = VC.el('div', 'vc-toast', msg);
    t.setAttribute('role', 'status');
    d.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  };
  VC.copy = function (text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (ok, ko) {
      var ta = d.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      d.body.appendChild(ta); ta.select();
      try { d.execCommand('copy') ? ok() : ko(); } catch (e) { ko(e); }
      d.body.removeChild(ta);
    });
  };

  /* ---------- API Worker : aucun cache, validation stricte et états de chargement ---------- */
  var API_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
  var API_FILE_MAX = 5 * 1024 * 1024;
  var API_FILE_COUNT_MAX = 10;
  var API_TOTAL_MAX = 14 * 1024 * 1024;

  VC.api.validateFiles = function (list) {
    var files = Array.prototype.slice.call(list || []);
    if (files.length > API_FILE_COUNT_MAX) throw new Error('too-many-files');
    var total = 0;
    files.forEach(function (f) {
      if (!API_TYPES.includes(String(f.type || '').toLowerCase())) throw new Error('invalid-file-type');
      if (!f.size || f.size > API_FILE_MAX) throw new Error('file-size');
      total += f.size;
    });
    if (total > API_TOTAL_MAX) throw new Error('total-files-size');
    return files;
  };

  VC.api.post = function (path, body, fileList) {
    if (!VC.api.base) return Promise.reject(new Error('no-backend'));
    var files;
    try { files = VC.api.validateFiles(fileList || []); } catch (e) { return Promise.reject(e); }
    /* ES, PT, DE, ZH : « replyLang » donne la langue voulue ; « lang » reste « en » pour qu’un service qui ne la connaît pas réponde en anglais et non en français. */
    if (body && (/^(es|pt|de|zh)$/.test(body.lang) || /^(es|pt|de|zh)$/.test(body.language))) {
      body = Object.assign({}, body);
      body.replyLang = /^(es|pt|de|zh)$/.test(body.lang) ? body.lang : body.language;
      if (body.lang) body.lang = 'en';
      if (body.language) body.language = 'en';
    }
    var options = { method: 'POST', cache: 'no-store', credentials: 'omit', redirect: 'error' };
    if (files.length) {
      var form = new FormData();
      form.append('payload', JSON.stringify(body || {}));
      files.forEach(function (f) { form.append('files', f, f.name); });
      options.body = form;
    } else {
      options.headers = { 'Content-Type': 'application/json' };
      options.body = JSON.stringify(body || {});
    }
    return (window.CMV_TS?window.CMV_TS.fetch:function(u,o){return fetch(u,o)})(VC.api.base.replace(/\/$/, '') + path, options).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        if (!r.ok) {
          var err = new Error(data.error || ('http-' + r.status));
          err.status = r.status;
          throw err;
        }
        return data;
      });
    }).catch(function (error) {
      if (error && (error.name === 'TypeError' || !navigator.onLine)) {
        var offline = new Error('offline');
        offline.status = 503;
        throw offline;
      }
      throw error;
    });
  };

  VC.api.withBusy = function (button, task) {
    if (!button || button.disabled) return Promise.resolve(null);
    var label = button.innerHTML;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    var spinner = d.createElement('span');
    spinner.className = 'vc-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    button.insertBefore(spinner, button.firstChild);
    return Promise.resolve().then(task).finally(function () {
      button.disabled = false;
      button.removeAttribute('aria-busy');
      if (spinner.parentNode) spinner.parentNode.removeChild(spinner);
      button.innerHTML = label;
    });
  };

  VC.api.analyzeDossier = function (data, files) { return VC.api.post('/api/analyze-dossier', data, files); };
  VC.api.generateAppeal = function (data, files) { return VC.api.post('/api/generate-appeal', data, files); };
  VC.api.interviewFeedback = function (data) { return VC.api.post('/api/interview-feedback', data); };

  VC.api.errorMessage = function (error) {
    var map = {
      'too-many-files': 'Maximum 10 fichiers.',
      'file-size': 'Chaque fichier doit peser au maximum 5 Mo.',
      'invalid-file-type': 'Format refusé : utilisez PDF, JPG, PNG ou WebP.',
      'total-files-size': 'Le total des fichiers doit rester inférieur à 14 Mo.',
      'too_many_files': 'Maximum 10 fichiers.',
      'file_too_large': 'Un fichier dépasse 5 Mo.',
      'total_files_too_large': 'Le total des fichiers dépasse la limite technique de 14 Mo.',
      'invalid_file_type': 'Le type ou le contenu réel d’un fichier est invalide.',
      'code': 'Code d’accès invalide.',
      'limit': 'Le quota de cette session est atteint.',
      'rate': 'Trop de requêtes. Réessayez dans quelques minutes.',
      'ai_unavailable': 'Le service IA est momentanément indisponible.',
      'ai_timeout': 'Le service IA met trop de temps à répondre.',
      'no-backend': 'Le service IA n’est pas configuré.',
      'offline': 'Service IA hors ligne (503). Vérifiez votre connexion puis réessayez.'
    };
    return VC.tx(map[error && error.message] || 'Une erreur est survenue. Vérifiez votre connexion et réessayez.');
  };

  /* ---------- Coquille commune : en-tête + barre mobile ---------- */
  var NAV = [
    ['joury', 'view-joury.html', 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1m0-12.8l-2.1 2.1m-8.6 8.6l-2.1 2.1M12 8a4 4 0 100 8 4 4 0 000-8z'],
    ['dossier', 'view-dossier.html', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4'],
    ['entretien', 'view-entretien.html', 'M12 14a3 3 0 003-3V6a3 3 0 00-6 0v5a3 3 0 003 3zM6 11a6 6 0 0012 0M12 17v4']
  ];
  function icon(path, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
  }
  VC.icon = icon;

  function renderShell() {
    var head = d.getElementById('vc-header'), bot = d.getElementById('vc-bottomnav');
    if (head) {
      var tabs = '', i, it, opts = '';
      for (i = 0; i < NAV.length; i++) {
        it = NAV[i];
        tabs += '<a class="vc-tab' + (VC.active === it[0] ? ' is-active' : '') + '" href="' + it[1] + '"' +
          (VC.active === it[0] ? ' aria-current="page"' : '') + '>' + icon(it[2], 18) +
          '<span>' + (it[0] === 'recours' ? '' : '<i class="vc-ia">' + (VC.lang === 'de' ? 'KI' : VC.lang === 'zh' ? 'AI' : 'IA') + '</i> ') + VC.t('nav_' + it[0]) + '</span></a>';
      }
      var cur = VC.pref || VC.lang;
      CHOICES.forEach(function (c) { opts += '<option value="' + c[0] + '"' + (c[0] === cur ? ' selected' : '') + '>🌐 ' + c[1] + '</option>'; });
      var moon = 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z';
      var sun = 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6L4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 17a5 5 0 100-10 5 5 0 000 10z';
      head.innerHTML =
        '<header class="sticky top-0 z-30" style="background:var(--bg);background:color-mix(in srgb,var(--bg) 88%,transparent);' +
        'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line)">' +
        '<div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">' +
        '<a href="index.html" class="flex items-center gap-2 font-bold" style="color:var(--ink);text-decoration:none" title="' + VC.t('hub') + '">' +
        '<span style="display:grid;place-items:center;width:2rem;height:2rem;border-radius:.6rem;background:var(--royal);color:#fff">' +
        icon('M5 12.5l4.5 4.5L19 7.5', 18) + '</span><span>CheckMyVisa</span></a>' +
        '<nav class="hidden md:flex ms-4 gap-1" aria-label="Navigation">' + tabs + '</nav>' +
        '<div class="ms-auto flex items-center gap-2">' +
        '<select id="vc-lang" class="vc-input" style="width:auto;min-height:2.25rem;padding:.2rem .5rem;font-size:14px" aria-label="' + VC.t('lang_label') + '">' + opts + '</select>' +
        '<button type="button" id="vc-theme" class="vc-btn vc-btn-icon" style="min-height:2.25rem;min-width:2.25rem;padding:.3rem" aria-label="' + VC.t('theme_toggle') + '" title="' + VC.t('theme_toggle') + '">' +
        icon(VC.theme === 'dark' ? sun : moon, 18) + '</button>' +
        '</div></div></header>';
      d.getElementById('vc-lang').addEventListener('change', function (e) { VC.setLang(e.target.value); });
      d.getElementById('vc-theme').addEventListener('click', VC.toggleTheme);
    }
    if (bot) {
      var b = '';
      for (var j = 0; j < NAV.length; j++) {
        b += '<a href="' + NAV[j][1] + '"' + (VC.active === NAV[j][0] ? ' class="is-active" aria-current="page"' : '') + '>' +
          icon(NAV[j][2], 22) + '<span><i class="vc-ia">' + (VC.lang === 'de' ? 'KI' : VC.lang === 'zh' ? 'AI' : 'IA') + '</i> ' + VC.t('nav_' + NAV[j][0]) + '</span></a>';
      }
      bot.innerHTML = '<nav class="vc-bottom" aria-label="Navigation">' + b + '</nav>';
    }
  }

  VC.setLang = function (l) {
    if (!LANGS[l] && !soon(l)) return;
    VC.pref = soon(l) ? l : ''; LS.set('vc_lang', l);
    l = soon(l) ? 'en' : l; VC.lang = l;
    try {
      var raw = LS.get('dossier-schengen-v2'), o = raw ? JSON.parse(raw) : null;
      if (o && o.d) { o.d.lang = l; LS.set('dossier-schengen-v2', JSON.stringify(o)); }
    } catch (e) { /* ignore */ }
    applyLangAttrs(); renderShell(); VC.apply(d);
    d.dispatchEvent(new CustomEvent('vc:lang'));
  };
  VC.toggleTheme = function () {
    VC.theme = VC.theme === 'dark' ? 'light' : 'dark';
    LS.set('vc_theme', VC.theme); applyTheme(); renderShell();
    d.dispatchEvent(new CustomEvent('vc:theme'));
  };

  /* Appel unique, en fin de <body> de chaque vue */
  VC.init = function (pageDict, active) {
    VC.page = pageDict || {}; VC.active = active || '';
    renderShell(); VC.apply(d);
    if ('serviceWorker' in navigator && d.querySelector('link[rel="manifest"]')) { /* le sw.js du hub gère le cache */ }
  };
})(window, document);
