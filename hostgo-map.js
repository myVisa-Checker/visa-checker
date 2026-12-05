/* Host & Go : carte de localisation de l'adresse (étape « Adresse » de l'inscription hôte).
   - Fond de carte OpenStreetMap (tuiles tile.openstreetmap.org, attribution obligatoire) ; recherche d'adresse Nominatim.
   - Aucune bibliothèque externe : petite carte « glisser pour placer », l'épingle reste au centre.
   - La recherche ne part que sur clic du bouton (jamais pendant la saisie), une requête à la fois, au plus une par 1,5 s
     (règles d'usage de Nominatim). La position n'est jamais affichée publiquement : elle part avec la demande pour l'équipe.
   API : HGMap.create({ root, lang, query: () => ({ addr, zip, country, cc }), onChange: (geo|null) => {} }) -> { set(geo), get(), clear() } */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api; else root.HGMap = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var TILE = "https://tile.openstreetmap.org/", SEARCH = "https://nominatim.openstreetmap.org/search", MINZ = 3, MAXZ = 19, GAP = 1500;
  var TX = {
    fr: { find: "📍 Localiser sur la carte", me: "Utiliser ma position", searching: "Recherche de l’adresse…", found: "Adresse trouvée. Si l’épingle n’est pas exactement sur votre porte, faites glisser la carte.",
      approx: "Adresse exacte introuvable : la carte montre la zone la plus proche. Faites glisser la carte pour placer l’épingle sur votre porte.", none: "Adresse introuvable. Vérifiez la rue et le code postal, ou faites glisser la carte pour placer l’épingle vous-même.",
      net: "La carte n’a pas pu être chargée (connexion). Vous pouvez continuer sans elle.", short: "Saisissez d’abord la rue et le numéro.", geoNo: "Position non disponible : autorisez la localisation ou utilisez la recherche par adresse.",
      geoOk: "Position trouvée. Ajustez l’épingle si besoin.", moved: "Épingle placée. Merci !", zin: "Zoomer", zout: "Dézoomer", remove: "Retirer l’épingle", map: "Carte : faites glisser pour placer l’épingle sur l’entrée de votre logement",
      privacy: "La position n’est vue que par notre équipe, pour vérifier votre demande. Elle n’est jamais affichée en ligne." },
    en: { find: "📍 Find on the map", me: "Use my location", searching: "Looking up the address…", found: "Address found. If the pin isn’t exactly on your door, drag the map.",
      approx: "Exact address not found: the map shows the nearest area. Drag the map to put the pin on your door.", none: "Address not found. Check the street and postal code, or drag the map to place the pin yourself.",
      net: "The map could not be loaded (connection). You can continue without it.", short: "Please enter the street and number first.", geoNo: "Location unavailable: allow location access or use the address search.",
      geoOk: "Location found. Adjust the pin if needed.", moved: "Pin placed. Thank you!", zin: "Zoom in", zout: "Zoom out", remove: "Remove the pin", map: "Map: drag to place the pin on the entrance of your home",
      privacy: "Only our team sees this location, to check your request. It is never shown online." },
    es: { find: "📍 Localizar en el mapa", me: "Usar mi ubicación", searching: "Buscando la dirección…", found: "Dirección encontrada. Si el marcador no está exactamente en su puerta, arrastre el mapa.",
      approx: "No se ha encontrado la dirección exacta: el mapa muestra la zona más cercana. Arrastre el mapa para colocar el marcador en su puerta.", none: "Dirección no encontrada. Compruebe la calle y el código postal, o arrastre el mapa para colocar usted mismo el marcador.",
      net: "No se ha podido cargar el mapa (conexión). Puede continuar sin él.", short: "Introduzca primero la calle y el número.", geoNo: "Ubicación no disponible: permita el acceso a la ubicación o utilice la búsqueda por dirección.",
      geoOk: "Ubicación encontrada. Ajuste el marcador si es necesario.", moved: "Marcador colocado. ¡Gracias!", zin: "Acercar", zout: "Alejar", remove: "Quitar el marcador", map: "Mapa: arrastre para colocar el marcador en la entrada de su casa",
      privacy: "Solo nuestro equipo ve esta ubicación, para comprobar su solicitud. No se muestra nunca en línea." },
    pt: { find: "📍 Localizar no mapa", me: "Usar a minha localização", searching: "A procurar a morada…", found: "Morada encontrada. Se o marcador não estiver exatamente na sua porta, arraste o mapa.",
      approx: "Não foi possível encontrar a morada exata: o mapa mostra a zona mais próxima. Arraste o mapa para colocar o marcador na sua porta.", none: "Morada não encontrada. Verifique a rua e o código postal, ou arraste o mapa para colocar o marcador você mesmo/a.",
      net: "Não foi possível carregar o mapa (ligação). Pode continuar sem ele.", short: "Introduza primeiro a rua e o número.", geoNo: "Localização indisponível: autorize o acesso à localização ou utilize a pesquisa por morada.",
      geoOk: "Localização encontrada. Ajuste o marcador, se necessário.", moved: "Marcador colocado. Obrigado!", zin: "Aproximar", zout: "Afastar", remove: "Remover o marcador", map: "Mapa: arraste para colocar o marcador na entrada da sua casa",
      privacy: "Apenas a nossa equipa vê esta localização, para verificar o seu pedido. Nunca é mostrada online." },
    de: { find: "📍 Auf der Karte suchen", me: "Meinen Standort verwenden", searching: "Adresse wird gesucht…", found: "Adresse gefunden. Wenn der Marker nicht genau auf Ihrer Haustür liegt, verschieben Sie die Karte.",
      approx: "Die genaue Adresse wurde nicht gefunden: Die Karte zeigt den nächstgelegenen Bereich. Verschieben Sie die Karte, um den Marker auf Ihre Haustür zu setzen.", none: "Adresse nicht gefunden. Prüfen Sie Straße und Postleitzahl oder verschieben Sie die Karte, um den Marker selbst zu setzen.",
      net: "Die Karte konnte nicht geladen werden (Verbindung). Sie können ohne sie fortfahren.", short: "Geben Sie zuerst Straße und Hausnummer ein.", geoNo: "Standort nicht verfügbar: Erlauben Sie den Zugriff auf den Standort oder nutzen Sie die Adresssuche.",
      geoOk: "Standort gefunden. Passen Sie den Marker bei Bedarf an.", moved: "Marker gesetzt. Danke!", zin: "Vergrößern", zout: "Verkleinern", remove: "Marker entfernen", map: "Karte: Verschieben, um den Marker am Eingang Ihrer Unterkunft zu setzen",
      privacy: "Nur unser Team sieht diesen Standort, um Ihre Anfrage zu prüfen. Er wird nie online angezeigt." }, zh: { find: "📍 在地图上查找", me: "使用我的位置", searching: "正在查找地址…", found: "已找到地址。如果标记没有准确落在你家门口，请拖动地图进行调整。",
      approx: "未找到精确地址：地图显示的是最近的区域。请拖动地图，将标记放在你家门口。", none: "未找到地址。请检查街道和邮政编码，或拖动地图手动放置标记。",
      net: "地图无法加载（连接问题）。你可以不使用地图，继续操作。", short: "请先输入街道和门牌号码。", geoNo: "无法获取位置：请允许访问位置信息，或使用地址搜索。",
      geoOk: "已找到位置。如有需要，请调整标记。", moved: "标记已放置。谢谢！", zin: "放大", zout: "缩小", remove: "移除标记", map: "地图：拖动以将标记放在你家入口处",
      privacy: "只有我们的团队可以查看此位置，以便审核你的申请。该位置绝不会在网上显示。" },
    ar: { find: "📍 حدّد الموقع على الخريطة", me: "استخدم موقعي", searching: "جارٍ البحث عن العنوان…", found: "تم العثور على العنوان. إذا لم يكن الدبوس على بابك تماماً، اسحب الخريطة.",
      approx: "لم نجد العنوان بدقة: تعرض الخريطة أقرب منطقة. اسحب الخريطة لوضع الدبوس على بابك.", none: "لم يتم العثور على العنوان. تحقّق من الشارع والرمز البريدي، أو اسحب الخريطة لوضع الدبوس بنفسك.",
      net: "تعذّر تحميل الخريطة (مشكلة اتصال). يمكنك المتابعة بدونها.", short: "أدخل الشارع والرقم أولاً.", geoNo: "الموقع غير متاح: اسمح بتحديد الموقع أو استخدم البحث بالعنوان.",
      geoOk: "تم تحديد موقعك. عدّل الدبوس إن لزم.", moved: "تم وضع الدبوس. شكراً!", zin: "تكبير", zout: "تصغير", remove: "إزالة الدبوس", map: "الخريطة: اسحبها لوضع الدبوس على مدخل مسكنك",
      privacy: "لا يرى هذا الموقع إلا فريقنا للتحقق من طلبك، ولا يُعرض على الإنترنت أبداً." }
  };
  /* Centre approximatif des pays proposés (repli si l'adresse est introuvable). */
  var CENTER = { tn: [34.0, 9.5, 6], ma: [31.8, -7.1, 5], dz: [35.5, 3.0, 5], fr: [46.6, 2.4, 5], de: [51.1, 10.4, 5], it: [42.8, 12.6, 5], es: [40.3, -3.7, 5], pt: [39.6, -8.0, 6], be: [50.6, 4.6, 7], nl: [52.2, 5.3, 7], ie: [53.3, -7.9, 6] };

  /* Projection Web Mercator : degrés <-> pixels du monde au zoom z (tuiles de 256 px). */
  function px(lat, lon, z) {
    var s = 256 * Math.pow(2, z), r = Math.min(Math.max(lat, -85.0511), 85.0511) * Math.PI / 180;
    return [(lon + 180) / 360 * s, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * s];
  }
  function ll(x, y, z) {
    var s = 256 * Math.pow(2, z), n = Math.PI - 2 * Math.PI * y / s;
    return [180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))), x / s * 360 - 180];
  }
  function round(v) { return Math.round(v * 1e6) / 1e6; }
  function wrap(lon) { return ((lon + 540) % 360) - 180; }
  /* Requêtes de recherche, de la plus précise à la plus large. */
  function queries(q) {
    var a = (q.addr || "").trim(), z = (q.zip || "").trim(), c = (q.country || "").trim(), out = [];
    if (a) out.push([a, z, c].filter(Boolean).join(", "));
    if (z) out.push([z, c].filter(Boolean).join(", "));
    return out;
  }
  function parseGeo(s) {
    var m = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/.exec(String(s || "").trim()); if (!m) return null;
    var lat = +m[1], lon = +m[2]; return Math.abs(lat) <= 85 && Math.abs(lon) <= 180 ? { lat: lat, lon: lon } : null;
  }

  function create(o) {
    var d = document, rootEl = o.root, lang = TX[o.lang] ? o.lang : "fr", T = TX[lang];
    var state = { lat: 0, lon: 0, z: 17, on: false }, geo = null, tiles = {}, busy = false, last = 0, raf = 0;
    function el(tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
    var bar = el("div", "hgm-bar"), find = el("button", "hgh-btn hgm-find", T.find), me = el("button", "hgh-btn ghost hgm-me", T.me);
    find.type = me.type = "button"; bar.appendChild(find); if (navigator.geolocation) bar.appendChild(me);
    var msg = el("p", "hgm-msg"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    var wrapEl = el("div", "hgm-wrap"); wrapEl.hidden = true;
    var map = el("div", "hgm-map"); map.tabIndex = 0; map.setAttribute("role", "application"); map.setAttribute("aria-label", T.map); map.dir = "ltr";
    var layer = el("div", "hgm-layer"), pin = el("span", "hgm-pin"); pin.setAttribute("aria-hidden", "true");
    pin.innerHTML = '<svg viewBox="0 0 32 44" width="32" height="44"><path d="M16 1C8 1 2 7 2 15c0 10 14 27 14 27s14-17 14-27C30 7 24 1 16 1z" fill="#e11d48" stroke="#fff" stroke-width="2.5"/><circle cx="16" cy="15" r="5.5" fill="#fff"/></svg>';
    var zoom = el("div", "hgm-zoom"), zin = el("button", "", "+"), zout = el("button", "", "−");
    zin.type = zout.type = "button"; zin.setAttribute("aria-label", T.zin); zout.setAttribute("aria-label", T.zout); zoom.appendChild(zin); zoom.appendChild(zout);
    var attr = el("div", "hgm-attr"); attr.innerHTML = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>';
    map.appendChild(layer); map.appendChild(pin); map.appendChild(zoom); map.appendChild(attr);
    var foot = el("div", "hgm-foot"), priv = el("small", "hgm-priv", T.privacy), rm = el("button", "hgm-rm", T.remove); rm.type = "button";
    foot.appendChild(priv); foot.appendChild(rm);
    wrapEl.appendChild(map); wrapEl.appendChild(foot);
    rootEl.appendChild(bar); rootEl.appendChild(msg); rootEl.appendChild(wrapEl);

    function say(t) { msg.textContent = t || ""; }
    function draw() {
      raf = 0; if (!state.on) return;
      var w = map.clientWidth, h = map.clientHeight, z = state.z, c = px(state.lat, state.lon, z), n = Math.pow(2, z);
      var x0 = c[0] - w / 2, y0 = c[1] - h / 2, keep = {};
      for (var tx = Math.floor(x0 / 256); tx <= Math.floor((x0 + w) / 256); tx++) {
        for (var ty = Math.floor(y0 / 256); ty <= Math.floor((y0 + h) / 256); ty++) {
          if (ty < 0 || ty >= n) continue;
          var wx = ((tx % n) + n) % n, k = z + "/" + wx + "/" + ty + "@" + tx, img = tiles[k];
          if (!img) { img = d.createElement("img"); img.alt = ""; img.draggable = false; img.decoding = "async"; img.src = TILE + z + "/" + wx + "/" + ty + ".png"; layer.appendChild(img); tiles[k] = img; }
          img.style.transform = "translate(" + Math.round(tx * 256 - x0) + "px," + Math.round(ty * 256 - y0) + "px)"; keep[k] = 1;
        }
      }
      Object.keys(tiles).forEach(function (k) { if (!keep[k]) { layer.removeChild(tiles[k]); delete tiles[k]; } });
    }
    function redraw() { if (!raf) raf = (window.requestAnimationFrame || function (f) { return setTimeout(f, 16); })(draw); }
    function emit() { geo = state.on ? { lat: round(state.lat), lon: round(wrap(state.lon)) } : null; if (o.onChange) o.onChange(geo); }
    function show(lat, lon, z) { state.lat = lat; state.lon = lon; state.z = Math.max(MINZ, Math.min(MAXZ, z)); var first = wrapEl.hidden; state.on = true; wrapEl.hidden = false; redraw(); emit(); if (first && o.reveal !== false && wrapEl.scrollIntoView) { try { wrapEl.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) { /* ignoré */ } } }

    /* Glisser (souris, doigt, stylet) : la carte bouge sous l'épingle fixe. */
    var drag = null;
    map.addEventListener("pointerdown", function (e) {
      if (e.target.closest && e.target.closest("button,a")) return;
      drag = { x: e.clientX, y: e.clientY, c: px(state.lat, state.lon, state.z), moved: false };
      try { map.setPointerCapture(e.pointerId); } catch (x) { /* ignoré */ }
      map.classList.add("is-drag");
    });
    map.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 2) drag.moved = true;
      var p = ll(drag.c[0] - dx, drag.c[1] - dy, state.z); state.lat = p[0]; state.lon = p[1]; redraw();
    });
    function end() { if (!drag) return; var m = drag.moved; drag = null; map.classList.remove("is-drag"); if (m) { emit(); say(T.moved); } }
    map.addEventListener("pointerup", end); map.addEventListener("pointercancel", end);
    map.addEventListener("dblclick", function (e) { e.preventDefault(); setZoom(state.z + 1); });
    map.addEventListener("keydown", function (e) {
      var k = e.key, step = 60, dx = k === "ArrowLeft" ? -step : k === "ArrowRight" ? step : 0, dy = k === "ArrowUp" ? -step : k === "ArrowDown" ? step : 0;
      if (k === "+" || k === "=") { e.preventDefault(); return setZoom(state.z + 1); }
      if (k === "-") { e.preventDefault(); return setZoom(state.z - 1); }
      if (!dx && !dy) return; e.preventDefault();
      var c = px(state.lat, state.lon, state.z), p = ll(c[0] + dx, c[1] + dy, state.z); state.lat = p[0]; state.lon = p[1]; redraw(); emit();
    });
    function setZoom(z) { z = Math.max(MINZ, Math.min(MAXZ, z)); if (z === state.z) return; state.z = z; redraw(); }
    zin.addEventListener("click", function () { setZoom(state.z + 1); });
    zout.addEventListener("click", function () { setZoom(state.z - 1); });
    window.addEventListener("resize", redraw);
    rm.addEventListener("click", function () { state.on = false; wrapEl.hidden = true; Object.keys(tiles).forEach(function (k) { layer.removeChild(tiles[k]); }); tiles = {}; say(""); emit(); });

    function search(q) {
      var u = SEARCH + "?format=jsonv2&limit=1&accept-language=" + lang + (q.cc ? "&countrycodes=" + q.cc : "") + "&q=" + encodeURIComponent(q.text);
      return fetch(u, { headers: { Accept: "application/json" }, referrerPolicy: "strict-origin-when-cross-origin" })
        .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .then(function (a) { return Array.isArray(a) && a[0] && isFinite(+a[0].lat) && isFinite(+a[0].lon) ? { lat: +a[0].lat, lon: +a[0].lon } : null; });
    }
    find.addEventListener("click", function () {
      var q = o.query(), list = queries(q);
      if ((q.addr || "").trim().length < 5) { say(T.short); return; }
      var wait = last + GAP - Date.now(); if (busy || wait > 0) return;
      busy = true; last = Date.now(); find.disabled = true; say(T.searching);
      var i = 0;
      (function next() {
        search({ text: list[i], cc: q.cc }).then(function (r) {
          if (r) { show(r.lat, r.lon, i === 0 ? 18 : 14); say(i === 0 ? T.found : T.approx); return done(); }
          if (++i < list.length) return setTimeout(next, GAP);
          var c = CENTER[q.cc]; if (c) show(c[0], c[1], c[2]); say(T.none); done();
        }).catch(function () { say(T.net); done(); });
      })();
      function done() { busy = false; last = Date.now(); find.disabled = false; }
    });
    me.addEventListener("click", function () {
      me.disabled = true; say(T.searching);
      navigator.geolocation.getCurrentPosition(function (p) { me.disabled = false; show(p.coords.latitude, p.coords.longitude, 18); say(T.geoOk); },
        function () { me.disabled = false; say(T.geoNo); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    });

    return {
      set: function (g) { var v = typeof g === "string" ? parseGeo(g) : g; if (v && isFinite(v.lat) && isFinite(v.lon)) show(v.lat, v.lon, 17); },
      get: function () { return geo; },
      clear: function () { rm.click(); }
    };
  }
  return { create: create, px: px, ll: ll, queries: queries, parseGeo: parseGeo, CENTER: CENTER, TX: TX };
});
