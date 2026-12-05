/* CheckMyVisa — Réservation de vol temporaire (PNR en attente).
   Affichée dans le parcours « Billet d'avion » (étape de choix du serveur) : une carte ouvre une fenêtre
   avec le formulaire, la liste des vols réservables sans paiement, puis le récapitulatif imprimable.
   FLIGHT_URL vide = module désactivé. FLIGHT_LIVE false = visible seulement avec ?fh=test dans l'adresse.
   Aucune donnée personnelle n'est gardée dans le navigateur. */
(function () {
  var SHOW_PAY = false; /* Lancement gratuit : aucun prix ni paiement affiché. Passer à true après la période d'essai. */
  "use strict";
  var FLIGHT_URL = "https://visa-flight.rabehfly.workers.dev";
  /* Mode propriétaire : tant que FLIGHT_LIVE est false, le parcours n'apparaît que dans le navigateur où ?fh=test a été ouvert (le public ne le voit pas).
     Passer FLIGHT_LIVE à true pour l'ouvrir à tout le monde. */
  var FLIGHT_LIVE = false;

  var T = {
    fr: {
      untilT: "Valable jusqu'au", leftT: "Temps restant", stHold: "En attente — billet non émis", stExpired: "Expirée — annulée automatiquement par la compagnie", stIssued: "Payée — billet émis par la compagnie", refresh: "Actualiser le statut",
      expiredNote: "La date limite est dépassée : la compagnie annule automatiquement une réservation non émise. Elle n'est plus valable pour un dossier de visa.", noDeadline: "La compagnie n'a pas communiqué de date limite. Vérifiez-la auprès d'elle avec le code PNR.",
      cardT: "Réservation vérifiable (code PNR)", cardS: "Réservation réelle, avec un code PNR que vous pouvez vérifier auprès de la compagnie. Billet non émis.", cardB: "Obtenir mon code PNR",
      title: "Réservation de vol temporaire", close: "Fermer", pax: "Passager (comme sur le passeport)", given: "Prénom(s)", family: "Nom", gender: "Genre", m: "Masculin", f: "Féminin", born: "Date de naissance", mail: "E-mail", phone: "Téléphone (avec indicatif, ex. +21620123456)",
      trip: "Voyage", from: "Aéroport de départ (code, ex. TUN)", to: "Aéroport d'arrivée (code, ex. CDG)", d1: "Date d'aller", d2: "Date de retour (facultatif)", rdv: "Date du rendez-vous consulaire (facultatif)",
      search: "Chercher des vols", searching: "Recherche en cours…", booking: "Réservation en cours…", found: function (n) { return n + " vol(s) réservable(s)"; }, expires: "Valable jusqu'au", book: "Réserver ce vol (attente)",
      none: "Aucun vol réservable sur ces dates. Essayez d'autres dates ou un aéroport proche.", fill: "Merci de remplir tous les champs obligatoires.", net: "Connexion impossible. Réessayez dans un instant.",
      badge: "Réservation temporaire — billet non émis", pnr: "Référence de réservation (PNR)", passenger: "Passager", price: "Prix si vous confirmez", print: "Télécharger en PDF / Imprimer", again: "Nouvelle recherche",
      warn: function (d) { return "Attention : cette réservation expire avant votre rendez-vous consulaire (" + d + "). Refaites-la plus près de la date."; },
      legal: "Il s'agit d'une réservation temporaire (mode attente), non émise et à validité limitée, destinée aux démarches de visa. Elle s'annule automatiquement à la date limite fixée par la compagnie si elle n'est pas payée. Nous vous conseillons de la commander à l'approche de votre rendez-vous consulaire. Ce document n'est pas un billet d'avion. Vérifiez auprès du consulat qu'une réservation en attente est acceptée pour votre dossier.",
      doc: "Réservation temporaire, annulée automatiquement à l'échéance. Ce document n'est pas un billet."
    },
    en: {
      untilT: "Valid until", leftT: "Time left", stHold: "On hold — ticket not issued", stExpired: "Expired — automatically cancelled by the airline", stIssued: "Paid — ticket issued by the airline", refresh: "Refresh status",
      expiredNote: "The deadline has passed: the airline automatically cancels a reservation that has not been ticketed. It is no longer valid for a visa file.", noDeadline: "The airline has not given a deadline. Check it with them using the PNR code.",
      cardT: "Verifiable booking (PNR code)", cardS: "A real temporary booking, with a PNR code you can check with the airline. Ticket not issued.", cardB: "Get my PNR code",
      title: "Temporary flight reservation", close: "Close", pax: "Passenger (as on the passport)", given: "Given name(s)", family: "Family name", gender: "Gender", m: "Male", f: "Female", born: "Date of birth", mail: "Email", phone: "Phone (with country code, e.g. +21620123456)",
      trip: "Trip", from: "Departure airport (code, e.g. TUN)", to: "Arrival airport (code, e.g. CDG)", d1: "Departure date", d2: "Return date (optional)", rdv: "Consular appointment date (optional)",
      search: "Search flights", searching: "Searching…", booking: "Booking…", found: function (n) { return n + " flight(s) bookable"; }, expires: "Valid until", book: "Hold this flight",
      none: "No flight can be held on these dates. Try other dates or a nearby airport.", fill: "Please fill in all required fields.", net: "Connection failed. Please try again in a moment.",
      badge: "Temporary reservation — ticket not issued", pnr: "Booking reference (PNR)", passenger: "Passenger", price: "Price if you confirm", print: "Download as PDF / Print", again: "New search",
      warn: function (d) { return "Warning: this reservation expires before your consular appointment (" + d + "). Book it again closer to the date."; },
      legal: "This is a temporary reservation (on hold), not ticketed and valid for a limited time, intended for visa applications. It is cancelled automatically at the airline's deadline if it is not paid. We advise ordering it close to your consular appointment. This document is not a flight ticket. Check with the consulate that an on-hold reservation is accepted for your application.",
      doc: "Temporary reservation, automatically cancelled at the deadline. This document is not a ticket."
    },
    es: {
      untilT: "Válida hasta", leftT: "Tiempo restante", stHold: "En espera — billete no emitido", stExpired: "Caducada — cancelada automáticamente por la aerolínea", stIssued: "Pagada — billete emitido por la aerolínea", refresh: "Actualizar el estado",
      expiredNote: "El plazo ha vencido: la aerolínea cancela automáticamente una reserva que no se ha emitido. Ya no es válida para un expediente de visado.", noDeadline: "La aerolínea no ha indicado ningún plazo. Compruébelo con ella mediante el código PNR.",
      cardT: "Reserva verificable (código PNR)", cardS: "Una reserva real, con un código PNR que puede comprobar con la aerolínea. Billete no emitido.", cardB: "Obtener mi código PNR",
      title: "Reserva de vuelo temporal", close: "Cerrar", pax: "Pasajero (como en el pasaporte)", given: "Nombre(s)", family: "Apellido", gender: "Sexo", m: "Masculino", f: "Femenino", born: "Fecha de nacimiento", mail: "Correo electrónico", phone: "Teléfono (con prefijo del país, p. ej. +21620123456)",
      trip: "Viaje", from: "Aeropuerto de salida (código, p. ej. TUN)", to: "Aeropuerto de llegada (código, p. ej. CDG)", d1: "Fecha de ida", d2: "Fecha de regreso (opcional)", rdv: "Fecha de la cita consular (opcional)",
      search: "Buscar vuelos", searching: "Buscando…", booking: "Reservando…", found: function (n) { return n + " vuelo(s) reservable(s)"; }, expires: "Válida hasta", book: "Reservar este vuelo (en espera)",
      none: "No hay ningún vuelo reservable en estas fechas. Pruebe con otras fechas o con un aeropuerto cercano.", fill: "Rellene todos los campos obligatorios.", net: "No se ha podido conectar. Inténtelo de nuevo en un momento.",
      badge: "Reserva temporal — billete no emitido", pnr: "Referencia de la reserva (PNR)", passenger: "Pasajero", price: "Precio si la confirma", print: "Descargar en PDF / Imprimir", again: "Nueva búsqueda",
      warn: function (d) { return "Atención: esta reserva caduca antes de su cita consular (" + d + "). Vuelva a hacerla más cerca de la fecha."; },
      legal: "Se trata de una reserva temporal (en espera), no emitida y de validez limitada, destinada a los trámites de visado. Se cancela automáticamente en la fecha límite fijada por la aerolínea si no se paga. Le aconsejamos pedirla cerca de su cita consular. Este documento no es un billete de avión. Compruebe con el consulado que se acepta una reserva en espera para su expediente.",
      doc: "Reserva temporal, cancelada automáticamente al vencer el plazo. Este documento no es un billete."
    },
    ar: {
      untilT: "صالح حتى", leftT: "الوقت المتبقي", stHold: "معلّق — التذكرة غير مُصدرة", stExpired: "منتهي — ألغته شركة الطيران تلقائيًا", stIssued: "مدفوع — أصدرت الشركة التذكرة", refresh: "تحديث الحالة",
      expiredNote: "انتهت المهلة: تلغي شركة الطيران تلقائيًا الحجز غير المُصدر. لم يعد صالحًا لملف التأشيرة.", noDeadline: "لم تحدد شركة الطيران مهلة. تحقق منها لديها باستخدام رمز PNR.",
      cardT: "حجز قابل للتحقق (رمز PNR)", cardS: "حجز حقيقي مؤقت، مع رمز PNR يمكنك التحقق منه لدى شركة الطيران. التذكرة غير مُصدرة.", cardB: "احصل على رمز PNR",
      title: "حجز طيران مؤقت", close: "إغلاق", pax: "المسافر (كما في جواز السفر)", given: "الاسم الشخصي", family: "اللقب", gender: "الجنس", m: "ذكر", f: "أنثى", born: "تاريخ الميلاد", mail: "البريد الإلكتروني", phone: "الهاتف (مع رمز الدولة، مثل +21620123456)",
      trip: "الرحلة", from: "مطار المغادرة (الرمز، مثل TUN)", to: "مطار الوصول (الرمز، مثل CDG)", d1: "تاريخ الذهاب", d2: "تاريخ العودة (اختياري)", rdv: "تاريخ موعد القنصلية (اختياري)",
      search: "ابحث عن رحلات", searching: "جارٍ البحث…", booking: "جارٍ الحجز…", found: function (n) { return n + " رحلة قابلة للحجز"; }, expires: "صالح حتى", book: "احجز هذه الرحلة (معلّق)",
      none: "لا توجد رحلة قابلة للحجز في هذه التواريخ. جرّب تواريخ أخرى أو مطارًا قريبًا.", fill: "يرجى ملء جميع الحقول الإلزامية.", net: "تعذّر الاتصال. أعد المحاولة بعد قليل.",
      badge: "حجز مؤقت — التذكرة غير مُصدرة", pnr: "مرجع الحجز (PNR)", passenger: "المسافر", price: "السعر عند التأكيد", print: "تنزيل PDF / طباعة", again: "بحث جديد",
      warn: function (d) { return "تنبيه: ينتهي هذا الحجز قبل موعد القنصلية (" + d + "). أعد الحجز قرب الموعد."; },
      legal: "هذا حجز مؤقت (معلّق)، غير مُصدر وصالح لمدة محدودة، مخصص لإجراءات التأشيرة. يُلغى تلقائيًا في الموعد الذي تحدده الشركة إذا لم يُؤكَّد. ننصحك بطلبه قرب موعد القنصلية. هذه الوثيقة ليست تذكرة طيران. تحقق لدى القنصلية من قبول الحجز المعلّق ضمن ملفك.",
      doc: "حجز مؤقت، يُلغى تلقائيًا عند انتهاء المهلة. هذه الوثيقة ليست تذكرة."
    }, de: {
      untilT: "Gültig bis zum", leftT: "Verbleibende Zeit", stHold: "Ausstehend — Ticket nicht ausgestellt", stExpired: "Abgelaufen — automatisch von der Fluggesellschaft storniert", stIssued: "Bezahlt — Ticket von der Fluggesellschaft ausgestellt", refresh: "Status aktualisieren",
      expiredNote: "Die Frist ist abgelaufen: Die Fluggesellschaft storniert eine nicht ausgestellte Reservierung automatisch. Sie ist für einen Visumantrag nicht mehr gültig.", noDeadline: "Die Fluggesellschaft hat keine Frist mitgeteilt. Überprüfen Sie diese direkt bei der Fluggesellschaft anhand des PNR-Codes.",
      cardT: "Überprüfbare Reservierung (PNR-Code)", cardS: "Echte Reservierung mit einem PNR-Code, den Sie bei der Fluggesellschaft überprüfen können. Ticket nicht ausgestellt.", cardB: "Meinen PNR-Code erhalten",
      title: "Vorläufige Flugreservierung", close: "Schließen", pax: "Passagier (wie im Reisepass angegeben)", given: "Vorname(n)", family: "Nachname", gender: "Geschlecht", m: "Männlich", f: "Weiblich", born: "Geburtsdatum", mail: "E-Mail", phone: "Telefon (mit Ländervorwahl, z. B. +21620123456)",
      trip: "Reise", from: "Abflughafen (Code, z. B. TUN)", to: "Zielflughafen (Code, z. B. CDG)", d1: "Hinflugdatum", d2: "Rückflugdatum (optional)", rdv: "Datum des Konsulatstermins (optional)",
      search: "Flüge suchen", searching: "Suche läuft…", booking: "Buchung läuft…", found: function (n) { return n + " reservierbare(r) Flug/Flüge"; }, expires: "Gültig bis zum", book: "Diesen Flug reservieren (Wartestatus)",
      none: "Für diese Daten ist kein Flug reservierbar. Versuchen Sie es mit anderen Daten oder einem nahegelegenen Flughafen.", fill: "Bitte füllen Sie alle Pflichtfelder aus.", net: "Verbindung nicht möglich. Bitte versuchen Sie es gleich noch einmal.",
      badge: "Vorläufige Reservierung — Ticket nicht ausgestellt", pnr: "Buchungsreferenz (PNR)", passenger: "Passagier", price: "Preis bei Bestätigung", print: "Als PDF herunterladen / Drucken", again: "Neue Suche",
      warn: function (d) { return "Achtung: Diese Reservierung läuft vor Ihrem Konsulatstermin ab (" + d + "). Nehmen Sie die Reservierung näher am Termin erneut vor."; },
      legal: "Es handelt sich um eine vorläufige Reservierung (Wartestatus), bei der kein Ticket ausgestellt wurde und die nur begrenzt gültig ist. Sie ist für Visumformalitäten vorgesehen und wird zum von der Fluggesellschaft festgelegten Stichtag automatisch storniert, wenn sie nicht bezahlt wird. Wir empfehlen Ihnen, diese Reservierung erst kurz vor Ihrem Konsulatstermin vorzunehmen. Dieses Dokument ist kein Flugticket. Prüfen Sie beim Konsulat, ob eine Reservierung im Wartestatus für Ihren Antrag akzeptiert wird.",
      doc: "Vorläufige Reservierung, die bei Ablauf automatisch storniert wird. Dieses Dokument ist kein Flugticket."
    }, zh: {
      untilT: "有效期至", leftT: "剩余时间", stHold: "暂时保留 — 尚未出票", stExpired: "已过期 — 航空公司已自动取消", stIssued: "已付款 — 航空公司已出票", refresh: "刷新状态",
      expiredNote: "截止时间已过：航空公司会自动取消尚未出票的预订。该预订已不能用于签证申请材料。", noDeadline: "航空公司尚未提供截止时间。请使用 PNR 预订编号向航空公司查询。",
      cardT: "可核实的预订（PNR 预订编号）", cardS: "真实的临时预订，附有可向航空公司核实的 PNR 预订编号。尚未出票。", cardB: "获取我的 PNR 预订编号",
      title: "临时机票预订", close: "关闭", pax: "乘客（与护照一致）", given: "名字", family: "姓氏", gender: "性别", m: "男", f: "女", born: "出生日期", mail: "电子邮箱", phone: "电话（含国家区号，例如 +21620123456）",
      trip: "行程", from: "出发机场（代码，例如 TUN）", to: "抵达机场（代码，例如 CDG）", d1: "出发日期", d2: "返程日期（可选）", rdv: "领事预约日期（可选）",
      search: "搜索航班", searching: "正在搜索……", booking: "正在预订……", found: function (n) { return n + " 个可预订航班"; }, expires: "有效期至", book: "保留此航班",
      none: "这些日期没有可保留的航班。请尝试其他日期或附近的机场。", fill: "请填写所有必填字段。", net: "连接失败。请稍后重试。",
      badge: "临时预订 — 尚未出票", pnr: "预订编号（PNR）", passenger: "乘客", price: "确认预订时的价格", print: "下载为 PDF / 打印", again: "重新搜索",
      warn: function (d) { return "警告：此预订将在您的领事预约日期之前到期（" + d + "）。请在临近预约日期时重新预订。"; },
      legal: "这是一项临时保留预订，尚未出票，有效期有限，专供签证申请使用。如果未在航空公司规定的截止时间前付款，预订将自动取消。建议您在领事预约日期临近时再下单。本文件不是机票。请向领事馆确认，您的申请是否接受尚未出票的保留预订。",
      doc: "临时预订，将在截止时间自动取消。本文件不是机票。"
    }
  };

  var dlg = null, pax = null, appt = "", cur = null, tick = null;

  function lang() { var l = document.documentElement.lang; return T[l] ? l : "fr"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(iso) { if (!iso) return "—"; try { return new Date(iso).toLocaleString(lang() === "ar" ? "ar-TN" : lang() === "en" ? "en-GB" : lang() === "es" ? "es-ES" : lang() === "de" ? "de-DE" : lang() === "zh" ? "zh-CN" : "fr-FR", { dateStyle: "medium", timeStyle: "short" }); } catch (e) { return esc(iso); } }
  function owner() {
    var q = location.search;
    try {
      if (/[?&]fh=test(&|$)/.test(q)) localStorage.setItem("vc-owner-flight", "1");
      else if (/[?&]fh=off(&|$)/.test(q)) localStorage.removeItem("vc-owner-flight");
      return localStorage.getItem("vc-owner-flight") === "1";
    } catch (e) { return /[?&]fh=test(&|$)/.test(q); }
  }
  function enabled() { return /^https:\/\//.test(FLIGHT_URL) && (FLIGHT_LIVE || owner()); }

  function card(L) {
    var t = T[L] || T.fr;
    return '<div class="ag-card fh-card"><div class="ag-body"><b>' + t.cardT + '</b><span class="ag-meta">' + t.cardS + '</span></div><button type="button" class="pay wide" data-fh-open="1">' + t.cardB + '</button></div>';
  }

  function post(path, payload) {
    var ts = path === "/flight/book" && window.CMV_TS ? window.CMV_TS.token() : Promise.resolve("");
    return ts.then(function (tk) { if (tk) payload.turnstile = tk; return fetch(FLIGHT_URL + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok || d.ok === false) throw new Error(d.error || ""); return d; }); });
  }

  function segs(slices) {
    return (slices || []).map(function (s) {
      return '<div class="fh-sl"><b dir="ltr">' + esc(s.origin) + " → " + esc(s.destination) + "</b>" + (s.segments || []).map(function (g) {
        return '<div class="fh-sg" dir="ltr">' + esc(g.flight_number) + " · " + esc(g.carrier) + " · " + esc(g.from) + " " + fmt(g.departing_at) + " → " + esc(g.to) + " " + fmt(g.arriving_at) + "</div>";
      }).join("") + "</div>";
    }).join("");
  }

  function field(id, label, type, extra) {
    return '<label class="fh-f" for="fh-' + id + '">' + label + '<input class="sel" id="fh-' + id + '" name="' + id + '" type="' + type + '" ' + (extra || "") + "></label>";
  }

  function formHtml(t) {
    return '<form id="fh-form" novalidate><h3>' + t.pax + '</h3><div class="fh-grid">' +
      field("given_name", t.given, "text", 'autocomplete="given-name" style="text-transform:uppercase" required') +
      field("family_name", t.family, "text", 'autocomplete="family-name" style="text-transform:uppercase" required') +
      '<label class="fh-f" for="fh-gender">' + t.gender + '<select class="sel" id="fh-gender" name="gender" required><option value="">—</option><option value="m">' + t.m + '</option><option value="f">' + t.f + "</option></select></label>" +
      field("born_on", t.born, "date", "required") +
      field("email", t.mail, "email", 'autocomplete="email" dir="ltr" required') +
      field("phone_number", t.phone, "tel", 'autocomplete="tel" dir="ltr" placeholder="+216" required') +
      '</div><h3>' + t.trip + '</h3><div class="fh-grid">' +
      field("origin", t.from, "text", 'maxlength="3" dir="ltr" style="text-transform:uppercase" required') +
      field("destination", t.to, "text", 'maxlength="3" dir="ltr" style="text-transform:uppercase" required') +
      field("departure_date", t.d1, "date", "required") + field("return_date", t.d2, "date") + field("appointment_date", t.rdv, "date") +
      '</div><p class="fe fh-err" id="fh-err" role="alert" hidden></p><button type="submit" class="pay wide" id="fh-go">' + t.search + '</button></form>' +
      '<div id="fh-offers"></div><p class="fh-legal">' + t.legal + "</p>";
  }

  function build() {
    if (dlg) dlg.remove();
    clearInterval(tick);
    var t = T[lang()];
    dlg = document.createElement("dialog");
    dlg.className = "fh-dlg";
    dlg.setAttribute("aria-labelledby", "fh-title");
    dlg.innerHTML = '<div class="fh-head"><h2 id="fh-title">' + t.title + '</h2><button type="button" class="fh-x" data-fh-close="1" aria-label="' + t.close + '">×</button></div><div class="fh-body" id="fh-body">' + formHtml(t) + "</div>";
    document.body.appendChild(dlg);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    document.documentElement.classList.add("modal-open");
    dlg.addEventListener("close", function () { document.documentElement.classList.remove("modal-open"); pax = null; cur = null; clearInterval(tick); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  function showErr(m) { var e = dlg.querySelector("#fh-err"); e.textContent = m || ""; e.hidden = !m; }

  function onSearch(e) {
    e.preventDefault();
    var t = T[lang()], f = Object.fromEntries(new FormData(e.target)), btn = dlg.querySelector("#fh-go");
    showErr("");
    var need = ["given_name", "family_name", "gender", "born_on", "email", "phone_number", "origin", "destination", "departure_date"];
    for (var i = 0; i < need.length; i++) if (!String(f[need[i]] || "").trim()) return showErr(t.fill);
    pax = { given_name: f.given_name, family_name: f.family_name, gender: f.gender, born_on: f.born_on, email: f.email, phone_number: f.phone_number };
    appt = f.appointment_date || "";
    btn.disabled = true; btn.textContent = t.searching;
    post("/flight/search", { origin: f.origin, destination: f.destination, departure_date: f.departure_date, return_date: f.return_date || null })
      .then(function (r) {
        var box = dlg.querySelector("#fh-offers");
        if (!r.offers.length) { box.innerHTML = ""; return showErr(t.none); }
        box.innerHTML = '<h3>' + t.found(r.hold_count) + "</h3>" + r.offers.map(function (o) {
          return '<div class="fh-offer"><div class="fh-row"><b>' + esc(o.owner) + '</b><span>' + t.expires + " " + fmt(o.payment_required_by) + "</span></div>" + segs(o.slices) +
            '<button type="button" class="pay wide" data-fh-book="' + esc(o.id) + '">' + t.book + "</button></div>";
        }).join("");
        box.scrollIntoView({ behavior: "smooth", block: "start" });
      })
      .catch(function (err) { showErr(err && err.message && err.message !== "Failed to fetch" ? err.message : t.net); })
      .then(function () { btn.disabled = false; btn.textContent = t.search; });
  }

  function onBook(btn) {
    var t = T[lang()]; showErr(""); btn.disabled = true; btn.textContent = t.booking;
    post("/flight/book", { offer_id: btn.getAttribute("data-fh-book"), passenger: pax })
      .then(showReceipt)
      .catch(function (err) { btn.disabled = false; btn.textContent = t.book; showErr(err && err.message && err.message !== "Failed to fetch" ? err.message : t.net); });
  }

  function left(ms) {
    var m = Math.max(0, Math.floor(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), u = { fr: ["j", "h", "min"], en: ["d", "h", "min"], es: ["d", "h", "min"], ar: ["ي", "س", "د"], de: ["T", "Std.", "Min."], zh: ["天", "小时", "分钟"] }[lang()];
    return (d ? d + " " + u[0] + " " : "") + (d || h ? h + " " + u[1] + " " : "") + (m % 60) + " " + u[2];
  }

  /* Statut affiché : « payée » si la compagnie l'a confirmé, « expirée » dès que l'échéance est passée, sinon « en attente ». */
  function paint() {
    var box = dlg && dlg.querySelector("#fh-exp"); if (!box || !cur) return;
    var t = T[lang()], exp = cur.payment_required_by ? new Date(cur.payment_required_by).getTime() : null;
    var st = cur.status === "issued" ? "issued" : (exp && Date.now() >= exp) ? "expired" : "hold";
    box.setAttribute("data-state", st);
    box.querySelector("#fh-state").textContent = st === "issued" ? t.stIssued : st === "expired" ? t.stExpired : t.stHold;
    var lf = box.querySelector("#fh-left");
    lf.textContent = st === "hold" && exp ? t.leftT + " : " + left(exp - Date.now()) : "";
    lf.hidden = !(st === "hold" && exp);
    box.querySelector("#fh-note").textContent = st === "expired" ? t.expiredNote : (!exp && st === "hold" ? t.noDeadline : "");
    if (st === "expired") clearInterval(tick);
  }

  function showReceipt(o) {
    var t = T[lang()], late = appt && o.payment_required_by && new Date(o.payment_required_by) < new Date(appt + "T23:59:59");
    cur = { pnr: o.pnr, status: o.status || "hold", payment_required_by: o.payment_required_by };
    dlg.querySelector("#fh-body").innerHTML = '<section class="fh-receipt" id="fh-receipt"><p class="fh-badge">' + t.badge + '</p><p class="fh-k">' + t.pnr + '</p><p class="fh-pnr" dir="ltr">' + esc(o.pnr) + "</p>" +
      '<div class="fh-exp" id="fh-exp" data-state="hold" aria-live="polite"><p class="fh-k">' + t.untilT + '</p><p class="fh-until">' + fmt(o.payment_required_by) + '</p><p class="fh-left" id="fh-left"></p><p class="fh-state" id="fh-state"></p><p class="fh-note" id="fh-note"></p></div>' +
      '<dl class="fh-dl"><dt>' + t.passenger + "</dt><dd dir=\"ltr\">" + esc(o.passenger.family_name) + " / " + esc(o.passenger.given_name) + "</dd>" + (SHOW_PAY ? "<dt>" + t.price + '</dt><dd dir="ltr">' + esc(o.total_amount) + " " + esc(o.total_currency) + "</dd>" : "") + "</dl>" + segs(o.slices) +
      (late ? '<p class="fh-warn fh-noprint">' + t.warn(esc(appt)) + "</p>" : "") + '<p class="fh-doc">' + t.doc + '</p></section>' +
      '<button type="button" class="pay wide fh-noprint" data-fh-print="1">' + t.print + '</button><button type="button" class="chip fh-noprint" data-fh-refresh="1">' + t.refresh + '</button> <button type="button" class="chip fh-noprint" data-fh-again="1">' + t.again + "</button>";
    paint(); clearInterval(tick); tick = setInterval(paint, 30000);
  }

  function refresh(btn) {
    if (!cur) return; btn.disabled = true;
    post("/flight/status", { pnr: cur.pnr })
      .then(function (r) { cur.status = r.status; cur.payment_required_by = r.payment_required_by || cur.payment_required_by; })
      .catch(function () { /* repli : l'horloge du navigateur décide */ })
      .then(function () { btn.disabled = false; paint(); });
  }

  document.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-fh-open]"))) { build(); return; }
    if (!dlg) return;
    if (e.target.closest("[data-fh-close]")) { dlg.close(); return; }
    if ((el = e.target.closest("[data-fh-book]"))) { onBook(el); return; }
    if ((el = e.target.closest("[data-fh-refresh]"))) { refresh(el); return; }
    if (e.target.closest("[data-fh-print]")) { document.documentElement.classList.add("fh-printing"); window.print(); setTimeout(function () { document.documentElement.classList.remove("fh-printing"); }, 500); return; }
    if (e.target.closest("[data-fh-again]")) { build(); }
  });
  document.addEventListener("submit", function (e) { if (e.target && e.target.id === "fh-form") onSearch(e); });

  window.VCFlightHold = { enabled: enabled, owner: owner, card: card, url: FLIGHT_URL };
})();
