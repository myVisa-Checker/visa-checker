/* Host & Go : liste des pays (codes ISO 3166-1 alpha-2, territoires habités) et noms affichés en FR / EN / ES / PT / AR par le navigateur (Intl.DisplayNames).
   Les pays les plus demandés sont regroupés en tête de liste ; un champ de recherche filtre la liste. « other » (ancienne valeur « Autre ») reste lisible pour les offres déjà enregistrées. */
(function (root) {
  "use strict";
  var CODES = ("ad ae af ag ai al am ao ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bw by bz ca cc cd cf cg ch ci ck cl cm cn co cr cu cv cw cx cy cz " +
    "de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gt gu gw gy hk hn hr ht hu id ie il im in iq ir is it je jm jo jp " +
    "ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz " +
    "om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tg th tj tk tl tm tn to tr tt tv tw tz " +
    "ua ug us uy uz va vc ve vg vi vn vu wf ws ye yt za zm zw").split(" ");
  var TOP = ["tn", "ma", "dz", "fr", "de", "it", "es", "pt", "be", "nl", "ie"];
  /* Noms de secours si le navigateur ne connaît pas Intl.DisplayNames (très anciens navigateurs) */
  var FALLBACK = {
    fr: ["Tunisie", "Maroc", "Algérie", "France", "Allemagne", "Italie", "Espagne", "Portugal", "Belgique", "Pays-Bas", "Irlande"],
    en: ["Tunisia", "Morocco", "Algeria", "France", "Germany", "Italy", "Spain", "Portugal", "Belgium", "Netherlands", "Ireland"],
    ar: ["تونس", "المغرب", "الجزائر", "فرنسا", "ألمانيا", "إيطاليا", "إسبانيا", "البرتغال", "بلجيكا", "هولندا", "إيرلندا"],
    es: ["Túnez", "Marruecos", "Argelia", "Francia", "Alemania", "Italia", "España", "Portugal", "Bélgica", "Países Bajos", "Irlanda"],
    pt: ["Tunísia", "Marrocos", "Argélia", "França", "Alemanha", "Itália", "Espanha", "Portugal", "Bélgica", "Países Baixos", "Irlanda"], de: ["Tunesien", "Marokko", "Algerien", "Frankreich", "Deutschland", "Italien", "Spanien", "Portugal", "Belgien", "Niederlande", "Irland"], zh: ["突尼斯", "摩洛哥", "阿尔及利亚", "法国", "德国", "意大利", "西班牙", "葡萄牙", "比利时", "荷兰", "爱尔兰"]
  };
  var OTHER = { fr: "Autre pays", en: "Other country", ar: "بلد آخر", es: "Otro país", pt: "Outro país", de: "Anderes Land", zh: "其他国家" };
  var LBL = {
    fr: { top: "Les plus demandés", all: "Tous les pays", search: "Rechercher un pays…", searchL: "Rechercher un pays" },
    en: { top: "Most requested", all: "All countries", search: "Search for a country…", searchL: "Search for a country" },
    ar: { top: "الأكثر طلباً", all: "كل البلدان", search: "ابحث عن بلد…", searchL: "ابحث عن بلد" },
    es: { top: "Los más solicitados", all: "Todos los países", search: "Buscar un país…", searchL: "Buscar un país" },
    pt: { top: "Os mais procurados", all: "Todos os países", search: "Procurar um país…", searchL: "Procurar um país" }, de: { top: "Am häufigsten gesucht", all: "Alle Länder", search: "Land suchen…", searchL: "Land suchen" }, zh: { top: "最常申请", all: "所有国家", search: "搜索国家…", searchL: "搜索国家" }
  };
  var cache = {};
  function valid(c) { return CODES.indexOf(String(c || "").toLowerCase()) >= 0; }
  function name(code, lang) {
    code = String(code || "").toLowerCase(); lang = LBL[lang] ? lang : "fr";
    if (code === "other") return OTHER[lang];
    if (!valid(code)) return "";
    var k = lang + ":" + code; if (cache[k]) return cache[k];
    var n = "";
    try { if (typeof Intl === "object" && Intl.DisplayNames) n = new Intl.DisplayNames([lang], { type: "region" }).of(code.toUpperCase()) || ""; } catch (e) { n = ""; }
    if (!n || n.toUpperCase() === code.toUpperCase()) { var i = TOP.indexOf(code); n = i >= 0 ? FALLBACK[lang][i] : code.toUpperCase(); }
    return (cache[k] = n);
  }
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  /* « t » garde les pays dont le nom commence par t, dans n'importe quelle langue du site (Tunisie, Tunisia, Túnez, تونس…) ; un mot du nom suffit (« unis » ne convient pas, « états » oui). */
  var LANGS5 = ["fr", "en", "es", "pt", "ar", "de", "zh"];
  function starts(code, q) {
    return LANGS5.some(function (l) {
      return fold(name(code, l)).split(/[\s\-'’()]+/).some(function (w) { return w.indexOf(q) === 0; });
    });
  }
  function sorted(lang) {
    var coll; try { coll = new Intl.Collator(lang).compare; } catch (e) { coll = function (a, b) { return a < b ? -1 : a > b ? 1 : 0; }; }
    return CODES.map(function (c) { return [c, name(c, lang)]; }).sort(function (a, b) { return coll(a[1], b[1]); });
  }
  /* Remplit un <select> : option vide (placeholder), groupe « les plus demandés », puis tous les pays de A à Z (ou seulement ceux qui contiennent `q`). */
  function fill(sel, lang, opt) {
    opt = opt || {}; var keep = sel.value, q = fold(opt.q || ""), doc = sel.ownerDocument, L = LBL[lang] || LBL.fr;
    while (sel.firstChild) sel.removeChild(sel.firstChild);
    if (opt.placeholder !== undefined) { var p = doc.createElement("option"); p.value = ""; p.textContent = opt.placeholder; sel.appendChild(p); }
    function o(c, n) { var x = doc.createElement("option"); x.value = c; x.textContent = n; return x; }
    var all = sorted(lang).filter(function (r) { return !q || r[0] === q || starts(r[0], q); });
    if (q) { var cur = function (r) { return fold(r[1]).indexOf(q) === 0 ? 0 : 1; }; all = all.map(function (r, i) { return [r, i]; }).sort(function (a, b) { return cur(a[0]) - cur(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; }); }
    if (!q) { var g = doc.createElement("optgroup"); g.label = L.top; TOP.forEach(function (c) { g.appendChild(o(c, name(c, lang))); }); sel.appendChild(g); }
    var g2 = doc.createElement("optgroup"); g2.label = L.all; all.forEach(function (r) { g2.appendChild(o(r[0], r[1])); }); sel.appendChild(g2);
    if (opt.legacy && keep === "other") sel.appendChild(o("other", OTHER[lang] || OTHER.fr));
    if (keep && [].some.call(sel.options, function (x) { return x.value === keep; })) sel.value = keep;
    return all.length;
  }
  /* Ajoute un champ de recherche avant le <select> ; taper « bré » ne garde que Brésil et le sélectionne s'il est seul. */
  function searchable(sel, lang, opt) {
    opt = opt || {}; var doc = sel.ownerDocument, L = LBL[lang] || LBL.fr, inp = doc.createElement("input");
    inp.type = "search"; inp.className = "hg-csearch"; inp.placeholder = L.search; inp.setAttribute("aria-label", L.searchL); inp.autocomplete = "off"; inp.id = sel.id + "-q";
    sel.parentNode.insertBefore(inp, sel);
    fill(sel, lang, opt);
    inp.addEventListener("input", function () {
      var before = sel.value, n = fill(sel, lang, { placeholder: opt.placeholder, q: inp.value, legacy: opt.legacy });
      if (n === 1 && inp.value.trim()) { sel.value = sel.options[sel.options.length - 1].value; }
      sel.size = inp.value.trim() && n > 1 && !sel.value ? Math.min(n + 1, 6) : 0;  /* liste ouverte sous le champ tant qu'on cherche */
      if (sel.value !== before) sel.dispatchEvent(new Event("change", { bubbles: true }));
    });
    sel.addEventListener("change", function () { if (sel.value) sel.size = 0; });
    return inp;
  }
  /* Continents : un pays = un continent (regroupement usuel ; Turquie, Caucase et Chypre : voir la liste). « world » = pas de filtre. */
  var CONT = {"europe": "ad al at ax ba be bg by ch cy cz de dk ee es fi fo fr gb gg gi gr hr hu ie im is it je li lt lu lv mc md me mk mt nl no pl pt ro rs ru se si sj sk sm ua va", "asia": "ae af am az bd bh bn bt cn cx ge hk id il in iq ir jo jp kg kh kp kr kw kz la lb lk mm mn mo mv my np om ph pk ps qa sa sg sy th tj tl tm tr tw uz vn ye", "africa": "ao bf bi bj bw cd cf cg ci cm cv dj dz eg eh er et ga gh gm gn gq gw ke km lr ls ly ma mg ml mr mu mw mz na ne ng re rw sc sd sh sl sn so ss st sz td tg tn tz ug yt za zm zw", "namerica": "ag ai aw bb bl bm bq bs bz ca cr cu cw dm do gd gl gp gt hn ht jm kn ky lc mf mq ms mx ni pa pm pr sv sx tc tt us vc vg vi", "samerica": "ar bo br cl co ec fk gf gy pe py sr uy ve", "oceania": "as au cc ck fj fm gu ki mh mp nc nf nr nu nz pf pg pn pw sb tk to tv vu wf ws"};
  var CONT_KEYS = ["europe", "asia", "africa", "namerica", "samerica", "oceania", "world"];
  var CONT_NAMES = {"fr": ["Europe", "Asie", "Afrique", "Amérique du Nord", "Amérique du Sud", "Océanie", "Monde entier"], "en": ["Europe", "Asia", "Africa", "N. America", "S. America", "Oceania", "Worldwide"], "ar": ["أوروبا", "آسيا", "أفريقيا", "أمريكا الشمالية", "أمريكا الجنوبية", "أوقيانوسيا", "العالم"], "es": ["Europa", "Asia", "África", "Norteamérica", "Sudamérica", "Oceanía", "Todo el mundo"], "pt": ["Europa", "Ásia", "África", "América do Norte", "América do Sul", "Oceânia", "Mundo inteiro"], "de": ["Europa", "Asien", "Afrika", "Nordamerika", "Südamerika", "Ozeanien", "Weltweit"], "zh": ["欧洲", "亚洲", "非洲", "北美洲", "南美洲", "大洋洲", "全球"]};
  var CONT_OF = {}; Object.keys(CONT).forEach(function (k) { CONT[k].split(" ").forEach(function (c) { CONT_OF[c] = k; }); });
  function continentOf(code) { return CONT_OF[code] || ""; }
  function continentName(key, lang) { var i = CONT_KEYS.indexOf(key); return i < 0 ? "" : (CONT_NAMES[lang] || CONT_NAMES.fr)[i]; }
  var api = { CODES: CODES, TOP: TOP, valid: valid, name: name, fill: fill, searchable: searchable, CONT: CONT, CONT_KEYS: CONT_KEYS, continentOf: continentOf, continentName: continentName };
  if (typeof module === "object" && module.exports) module.exports = api; else root.HGCountries = api;
})(this);
