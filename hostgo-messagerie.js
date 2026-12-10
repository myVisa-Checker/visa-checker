/* Host & Go : demandes d'accueil et messagerie sécurisée Kova (voyageur <-> hôte).
   Inactif tant que HG_CONFIG.messenger n'est pas vrai (le Worker doit avoir ses réglages Kova).
   La messagerie ne s'ouvre QUE lorsque l'hôte a accepté la demande. Deux usages : page des offres (voyageur) et hostgo-demandes.html (hôte).
   Textes en FR/EN/AR (les autres langues voient l'anglais). Tout texte venant d'un tiers est inséré avec textContent. */
(function () {
  "use strict";
  var CFG = window.HG_CONFIG || {};
  if (!CFG.messenger) return;
  var API = String(CFG.api || "https://hostgo.rabehfly.workers.dev/hg").replace(/\/$/, "");
  var lang = (window.SI && SI.lang) || document.documentElement.lang || "fr"; if (["fr", "en", "ar"].indexOf(lang) < 0) lang = "en";
  var TX = {
    fr: { gp2: {"purposes": ["Choisissez…", "Découverte culturelle et immersion locale", "Apprendre ou pratiquer une langue", "Échange de services contre hébergement", "Bénévolat et projets associatifs", "Agriculture et vie à la ferme", "Projets écologiques et environnementaux", "Vie et partage avec une famille d’accueil", "Expérience dans une auberge ou un hébergement", "Protection et soins aux animaux", "Apprentissage de nouvelles compétences", "Autre"], "durations": ["Pas encore décidé", "Quelques jours", "1 à 2 semaines", "2 semaines à 1 mois", "1 à 3 mois", "Plus de 3 mois"], "languages": ["Arabe", "Français", "Anglais", "Allemand", "Espagnol", "Portugais", "Italien", "Autre"], "levels": ["Débutant", "Intermédiaire", "Avancé", "Courant"], "skills": ["Jardinage", "Agriculture", "Cuisine", "Bricolage et rénovation", "Construction", "Garde d’enfants", "Soins aux animaux", "Ménage et entretien", "Informatique et numérique", "Photographie et vidéo", "Enseignement et langues", "Communication et réseaux sociaux", "Artisanat et savoir-faire", "Autres compétences"], "xpList": ["Non, c’est ma première expérience", "Oui"], "group": "Groupe de {n}", "dates": "Dates", "flex": "dates flexibles", "xp": "Expérience d’échange d’accueil", "skillsT": "Compétences proposées", "needs": "Besoins particuliers"}, gpAttach: "Joindre mon aperçu invité à cette demande (visible uniquement par cet hôte)", gpTitle: "Aperçu invité", gpDeclared: "Informations déclarées par le voyageur", gpFoot: "Aperçu privé : visible uniquement par vous, à la suite de cette demande. Les informations sont déclarées par le voyageur et ne sont pas vérifiées par Host & Go.", gpPurpose: "Objectif", gpLangs: "Langues", gpDuration: "Durée souhaitée", gpDestination: "Destination", gpFacts: "Règles de vie", gpIntro: "Présentation", gpTravelType: "Voyage", gpPurposes: ["", "Découverte culturelle", "Apprendre ou pratiquer une langue", "Échange de services", "Vacances en famille", "Études ou formation", "Autre"], gpLanguages: ["Arabe", "Français", "Anglais", "Allemand", "Italien", "Espagnol", "Autre"], gpDurations: ["Pas encore décidé", "Moins d’une semaine", "1 à 2 semaines", "2 à 4 semaines", "1 à 3 mois", "Plus de 3 mois"], gpFactsList: ["Fume", "Voyage avec un animal", "Travaille à distance", "Voyage avec des enfants"], gpSolo: "Solo", gpCouple: "À deux", mJoin: "Joindre mon profil de compatibilité (sans nom ni e-mail) pour que l’hôte voie notre compatibilité", mHost: "Compatibilité avec votre offre : {n} %", mHostLow: "Peu compatible avec votre offre", ask: "Demander un accueil", name: "Votre prénom", msg: "Votre message à l'hôte (présentez-vous, dates, durée)", send: "Envoyer la demande", sent: "Demande envoyée. Elle reste en attente : la messagerie s'ouvre si l'hôte accepte.", pending: "Demande en attente de la réponse de l'hôte.", accepted: "L'hôte a accepté votre demande.", declined: "L'hôte n'a pas retenu votre demande.", closed: "Cette demande est terminée.", chat: "Écrire à l'hôte (messagerie sécurisée Kova)", chatH: "Écrire au voyageur (messagerie sécurisée Kova)", why: "Messagerie privée ouverte parce que l'hôte a accepté la demande. Elle se ferme si la demande est refusée ou terminée.", err: "Une erreur est survenue. Réessayez.", rate: "Trop de tentatives. Réessayez plus tard.", short: "Écrivez un message d'au moins 20 caractères.", closedMsg: "La messagerie n'est pas ouverte pour cette demande.", unavailable: "La messagerie est momentanément indisponible.",
      hTitle: "Demandes d'accueil reçues", hLead: "Collez le jeton de gestion reçu à la publication de votre offre.", hId: "Identifiant de l'offre", hTok: "Jeton de gestion", hGo: "Voir les demandes", none: "Aucune demande pour le moment.", accept: "Accepter", decline: "Refuser", close: "Clôturer", saved: "Enregistré ✓" },
    en: { gp2: {"purposes": ["Choose…", "Cultural discovery and local immersion", "Learning or practising a language", "Work exchange for accommodation", "Volunteering and community projects", "Farming and farm life", "Ecological and environmental projects", "Living with and sharing time with a host family", "Experience in a hostel or guesthouse", "Animal care and protection", "Learning new skills", "Other"], "durations": ["Not decided yet", "A few days", "1 to 2 weeks", "2 weeks to 1 month", "1 to 3 months", "More than 3 months"], "languages": ["Arabic", "French", "English", "German", "Spanish", "Portuguese", "Italian", "Other"], "levels": ["Beginner", "Intermediate", "Advanced", "Fluent"], "skills": ["Gardening", "Farming", "Cooking", "DIY and renovation", "Construction", "Childcare", "Animal care", "Cleaning and housekeeping", "IT and digital", "Photography and video", "Teaching and languages", "Communication and social media", "Crafts and traditional skills", "Other skills"], "xpList": ["No, this is my first experience", "Yes"], "group": "Group of {n}", "dates": "Dates", "flex": "flexible dates", "xp": "Hosting-exchange experience", "skillsT": "Skills offered", "needs": "Special needs"}, gpAttach: "Attach my Guest Preview to this request (visible only to this host)", gpTitle: "Guest Preview", gpDeclared: "Information declared by the traveller", gpFoot: "Private preview: visible only to you, with this request. The information is declared by the traveller and is not verified by Host & Go.", gpPurpose: "Purpose", gpLangs: "Languages", gpDuration: "Preferred stay", gpDestination: "Destination", gpFacts: "House-rule details", gpIntro: "Introduction", gpTravelType: "Travel type", gpPurposes: ["", "Cultural discovery", "Learning or practising a language", "Work exchange", "Family holiday", "Studies or training", "Other"], gpLanguages: ["Arabic", "French", "English", "German", "Italian", "Spanish", "Other"], gpDurations: ["Not decided yet", "Less than a week", "1 to 2 weeks", "2 to 4 weeks", "1 to 3 months", "More than 3 months"], gpFactsList: ["Smokes", "Travels with a pet", "Works remotely", "Travels with children"], gpSolo: "Solo", gpCouple: "As a pair", mJoin: "Attach my compatibility profile (no name or e-mail) so the host can see how well we match", mHost: "Match with your offer: {n}%", mHostLow: "Low match with your offer", ask: "Request to stay", name: "Your first name", msg: "Your message to the host (introduce yourself, dates, length of stay)", send: "Send request", sent: "Request sent. It stays pending: messaging opens if the host accepts.", pending: "Request waiting for the host's answer.", accepted: "The host accepted your request.", declined: "The host did not accept your request.", closed: "This request has ended.", chat: "Write to the host (secure Kova messenger)", chatH: "Write to the traveller (secure Kova messenger)", why: "Private messaging is open because the host accepted the request. It closes if the request is declined or ended.", err: "Something went wrong. Try again.", rate: "Too many attempts. Try again later.", short: "Write a message of at least 20 characters.", closedMsg: "Messaging is not open for this request.", unavailable: "Messaging is temporarily unavailable.",
      hTitle: "Hosting requests received", hLead: "Paste the management token you received when you published your offer.", hId: "Offer ID", hTok: "Management token", hGo: "Show requests", none: "No requests yet.", accept: "Accept", decline: "Decline", close: "Close", saved: "Saved ✓" },
    ar: { gp2: {"purposes": ["اختر…", "اكتشاف ثقافي واندماج محلي", "تعلّم لغة أو ممارستها", "تبادل خدمات مقابل السكن", "تطوّع ومشاريع جمعوية", "الزراعة والحياة في المزرعة", "مشاريع بيئية وإيكولوجية", "العيش والمشاركة مع أسرة مضيفة", "تجربة في نُزُل أو مكان إقامة", "حماية الحيوانات والعناية بها", "تعلّم مهارات جديدة", "أخرى"], "durations": ["لم أقرّر بعد", "بضعة أيام", "من أسبوع إلى أسبوعين", "من أسبوعين إلى شهر", "من شهر إلى 3 أشهر", "أكثر من 3 أشهر"], "languages": ["العربية", "الفرنسية", "الإنجليزية", "الألمانية", "الإسبانية", "البرتغالية", "الإيطالية", "أخرى"], "levels": ["مبتدئ", "متوسط", "متقدم", "طليق"], "skills": ["البستنة", "الزراعة", "الطبخ", "أعمال يدوية وترميم", "البناء", "رعاية الأطفال", "رعاية الحيوانات", "التنظيف والصيانة", "المعلوماتية والرقمنة", "التصوير والفيديو", "التعليم واللغات", "التواصل ووسائل التواصل الاجتماعي", "الحِرف والمهارات التقليدية", "مهارات أخرى"], "xpList": ["لا، هذه تجربتي الأولى", "نعم"], "group": "مجموعة من {n}", "dates": "التواريخ", "flex": "مواعيد مرنة", "xp": "تجربة تبادل استضافة", "skillsT": "المهارات المعروضة", "needs": "احتياجات خاصة"}, gpAttach: "إرفاق ملف التعريف بالطلب (يراه هذا المضيف فقط)", gpTitle: "ملف الضيف", gpDeclared: "معلومات يصرّح بها المسافر", gpFoot: "معاينة خاصة: لا يراها إلا أنت مع هذا الطلب. المعلومات يصرّح بها المسافر ولا تتحقق منها Host & Go.", gpPurpose: "الهدف", gpLangs: "اللغات", gpDuration: "مدة الإقامة", gpDestination: "الوجهة", gpFacts: "تفاصيل قواعد المنزل", gpIntro: "نبذة", gpTravelType: "نوع السفر", gpPurposes: ["", "اكتشاف ثقافي", "تعلم لغة أو ممارستها", "تبادل خدمات", "عطلة عائلية", "دراسة أو تدريب", "أخرى"], gpLanguages: ["العربية", "الفرنسية", "الإنجليزية", "الألمانية", "الإيطالية", "الإسبانية", "أخرى"], gpDurations: ["لم يحدد بعد", "أقل من أسبوع", "أسبوع إلى أسبوعين", "أسبوعان إلى أربعة", "شهر إلى ثلاثة", "أكثر من ثلاثة أشهر"], gpFactsList: ["مدخن", "يسافر مع حيوان", "يعمل عن بُعد", "يسافر مع أطفال"], gpSolo: "فردي", gpCouple: "شخصان", mJoin: "إرفاق ملف التوافق الخاص بي (دون اسم أو بريد إلكتروني) ليرى المضيف مدى توافقنا", mHost: "التوافق مع عرضك: {n}%", mHostLow: "توافق ضعيف مع عرضك", ask: "طلب استضافة", name: "اسمك الأول", msg: "رسالتك إلى المضيف (عرّف بنفسك، التواريخ، مدة الإقامة)", send: "إرسال الطلب", sent: "تم إرسال الطلب وهو قيد الانتظار: تُفتح المراسلة إذا قبل المضيف.", pending: "الطلب في انتظار رد المضيف.", accepted: "قبل المضيف طلبك.", declined: "لم يقبل المضيف طلبك.", closed: "انتهى هذا الطلب.", chat: "مراسلة المضيف (Kova مراسلة آمنة)", chatH: "مراسلة المسافر (Kova مراسلة آمنة)", why: "المراسلة الخاصة مفتوحة لأن المضيف قبل الطلب. وتُغلق إذا رُفض الطلب أو انتهى.", err: "حدث خطأ. أعد المحاولة.", rate: "محاولات كثيرة. أعد المحاولة لاحقًا.", short: "اكتب رسالة من 20 حرفًا على الأقل.", closedMsg: "المراسلة غير مفتوحة لهذا الطلب.", unavailable: "المراسلة غير متاحة مؤقتًا.",
      hTitle: "طلبات الاستضافة الواردة", hLead: "الصق رمز الإدارة الذي تلقيته عند نشر عرضك.", hId: "معرّف العرض", hTok: "رمز الإدارة", hGo: "عرض الطلبات", none: "لا توجد طلبات حاليًا.", accept: "قبول", decline: "رفض", close: "إغلاق", saved: "تم الحفظ ✓" }
  }[lang];
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function api(path, o) {
    o = o || {};
    return fetch(API + path, { method: o.method || "GET", headers: Object.assign({ "Content-Type": "application/json" }, o.headers || {}), body: o.body ? JSON.stringify(o.body) : undefined })
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (d) { return { status: r.status, data: d }; }); })
      .catch(function () { return { status: 0, data: null }; });
  }
  function errOf(r) { var e = r && r.data && r.data.error; return r && r.status === 429 ? TX.rate : e === "messenger_closed" ? TX.closedMsg : e === "messenger_unavailable" ? TX.unavailable : TX.err; }
  function kovaBtn(label) {
    var b = el("button", "hgh-btn kovabtn"); b.type = "button"; var i = document.createElement("img"); i.src = "images/kova-logo-64.png"; i.alt = ""; i.width = 22; i.height = 22;
    b.appendChild(i); b.appendChild(document.createTextNode(" " + label)); return b;
  }
  function openChat(path, headers, btn, note) {
    var w = window.open("about:blank", "_blank"); btn.disabled = true; note.textContent = "";
    api(path + "?lang=" + encodeURIComponent(lang), { headers: headers }).then(function (r) {
      btn.disabled = false;
      if (r.status === 200 && r.data && r.data.url) { if (w) w.location.href = r.data.url; else location.href = r.data.url; }
      else { if (w) w.close(); note.textContent = errOf(r); }
    });
  }

  /* ----- Voyageur : sur le détail d'une offre ----- */
  function traveller() {
    var anchor = $("d-contact"); if (!anchor || $("d-request")) return;
    var tok = function () { try { return localStorage.getItem("hg_visitor") || ""; } catch (e) { return ""; } };
    function session() {
      var t = tok(); if (/^[0-9a-f]{48}$/.test(t)) return Promise.resolve(t);
      return api("/session", { method: "POST", body: {} }).then(function (r) { if (r.status !== 200 || !r.data || !r.data.token) throw r; try { localStorage.setItem("hg_visitor", r.data.token); } catch (e) { /* ignoré */ } return r.data.token; });
    }
    var key = function () { return "hg_req_" + window.HG_CURRENT_OFFER; };
    var rid = function () { try { return localStorage.getItem(key()) || ""; } catch (e) { return ""; } };
    var btn = el("button", "hgh-btn", TX.ask); btn.type = "button"; btn.id = "d-request"; anchor.parentNode.insertBefore(btn, anchor);
    var box = el("div", "hgo-box"); box.id = "hg-req-box"; box.setAttribute("aria-live", "polite"); box.hidden = true; anchor.parentNode.parentNode.insertBefore(box, anchor.parentNode.nextSibling);
    function show(status, messenger, msg) {
      box.textContent = ""; box.hidden = false;
      box.appendChild(el("p", "", msg || TX[status] || TX.pending));
      if (status === "accepted" && messenger) {
        var note = el("span", "hgo-meta"), b = kovaBtn(TX.chat); b.addEventListener("click", function () { session().then(function (t) { openChat("/requests/" + rid() + "/messenger", { Authorization: "Bearer " + t }, b, note); }); });
        box.appendChild(b); box.appendChild(note); box.appendChild(el("p", "hgo-meta", TX.why));
      }
    }
    function status() {
      if (!rid()) return false;
      session().then(function (t) { return api("/requests/" + rid(), { headers: { Authorization: "Bearer " + t } }); }).then(function (r) {
        if (r.status === 200 && r.data) show(r.data.status, r.data.messenger); else if (r.status === 404) { try { localStorage.removeItem(key()); } catch (e) { /* ignoré */ } form(); } else show("pending", false, TX.err);
      }).catch(function () { show("pending", false, TX.err); });
      return true;
    }
    function form() {
      box.textContent = ""; box.hidden = false;
      var f = el("form"); f.noValidate = true;
      var l1 = el("label", "", TX.name), n = el("input"); n.maxLength = 40; n.autocomplete = "given-name"; l1.appendChild(n);
      var l2 = el("label", "", TX.msg), m = el("textarea"); m.rows = 5; m.maxLength = 1000; l2.appendChild(m);
      var go = el("button", "hgh-btn", TX.send); go.type = "submit"; var er = el("p", "hgh-err"); er.setAttribute("role", "alert");
      var mcode = (function () { try { var o = JSON.parse(localStorage.getItem("hg_match") || "null"); if (o && o.c && Date.now() - o.t < 14 * 864e5 && /^hm[12](\.[pldfcv][-a-z0-9,]*)+$/.test(o.c) && o.c.length <= 80) return o.c; } catch (e) { /* ignoré */ } return ""; })();
      var l3 = null, c3 = null, l4 = null, c4 = null;
      var guest = null;
      try { guest = JSON.parse(localStorage.getItem("hg_guest_profile_v1") || "null"); } catch (e) { guest = null; }
      var validGuest = guest && Number.isInteger(guest.purpose) && Array.isArray(guest.languages) && guest.languages.length && Number.isInteger(guest.duration) && Array.isArray(guest.facts) &&
        ((guest.version === 1 && ["solo", "couple"].includes(guest.travelType)) ||
         (guest.version === 2 && Array.isArray(guest.levels) && guest.levels.length === guest.languages.length && Array.isArray(guest.skills) && Number.isInteger(guest.travellers) && Number.isInteger(guest.experience) && typeof guest.flexible === "boolean"));
      var gp = null;
      if (validGuest) {
        l3 = el("label", "hgo-only"); c3 = document.createElement("input"); c3.type = "checkbox";
        l3.appendChild(c3); l3.appendChild(document.createTextNode(" " + TX.gpAttach));
        gp = guest.version === 2
          ? { version: 2, purpose: guest.purpose, languages: guest.languages, levels: guest.levels, duration: guest.duration, destination: guest.destination || "",
              city: String(guest.city || "").slice(0, 80), travellers: guest.travellers, arrival: String(guest.arrival || ""), departure: String(guest.departure || ""), flexible: guest.flexible,
              skills: guest.skills, facts: guest.facts, needs: String(guest.needs || "").slice(0, 200), experience: guest.experience, introduction: String(guest.introduction || "").slice(0, 400) }
          : { version: 1, purpose: guest.purpose, languages: guest.languages, duration: guest.duration,
              destination: guest.destination || "", facts: guest.facts, travelType: guest.travelType,
              introduction: String(guest.introduction || "").slice(0, 400) };
      }
      if (mcode) { l4 = el("label", "hgo-only"); c4 = document.createElement("input"); c4.type = "checkbox"; l4.appendChild(c4); l4.appendChild(document.createTextNode(" " + TX.mJoin)); }
      f.appendChild(l1); f.appendChild(l2); if (l3) f.appendChild(l3); if (l4) f.appendChild(l4); f.appendChild(go); f.appendChild(er); box.appendChild(f);
      f.addEventListener("submit", function (e) {
        e.preventDefault(); er.textContent = "";
        if (!n.value.trim() || m.value.trim().length < 20) { er.textContent = TX.short; return; }
        go.disabled = true;
        session().then(function (t) { return api("/offers/" + window.HG_CURRENT_OFFER + "/requests", { method: "POST", headers: { Authorization: "Bearer " + t }, body: { name: n.value.trim(), message: m.value.trim(), mc: mcode && c4 && c4.checked ? mcode : undefined, guestProfile: gp && c3 && c3.checked ? gp : undefined } }); }).then(function (r) {
          go.disabled = false;
          if ((r.status === 201 || r.status === 200) && r.data && r.data.id) { try { localStorage.setItem(key(), r.data.id); } catch (x) { /* ignoré */ } show(r.data.status, false, r.data.duplicate ? null : TX.sent); }
          else er.textContent = errOf(r);
        }).catch(function () { go.disabled = false; er.textContent = TX.err; });
      });
    }
    btn.addEventListener("click", function () { if (!status()) form(); });
  }

  /* ----- Hôte : page hostgo-demandes.html ----- */
  function host() {
    var root = $("hg-host"); if (!root) return;
    $("t-title").textContent = TX.hTitle; $("t-lead").textContent = TX.hLead; $("l-id").textContent = TX.hId; $("l-tok").textContent = TX.hTok; $("go").textContent = TX.hGo;
    try { var sm = JSON.parse(sessionStorage.getItem("hg_manage") || "null"); if (sm && sm.id) { $("f-id").value = sm.id; $("f-tok").value = sm.token || ""; } } catch (e) { /* ignoré */ }
    function load() {
      var id = $("f-id").value.trim(), tok = $("f-tok").value.trim(), box = $("items"), er = $("err"); box.textContent = ""; er.textContent = "";
      if (!/^[0-9a-f]{20}$/.test(id) || !/^[0-9a-f]{48}$/.test(tok)) { er.textContent = TX.err; return; }
      var H = { "X-Edit-Token": tok };
      Promise.all([api("/offers/" + id + "/requests", { headers: H }), api("/offers/" + id)]).then(function (rs) {
        var r = rs[0], od = rs[1].status === 200 && rs[1].data ? rs[1].data.offer : null;
        if (r.status !== 200 || !r.data) { er.textContent = r.status === 404 ? TX.err : errOf(r); return; }
        if (!r.data.items.length) { box.appendChild(el("p", "hgo-meta", TX.none)); return; }
        r.data.items.forEach(function (q) {
          var card = el("article", "hgh-card"); card.appendChild(el("h2", "", q.name)); card.appendChild(el("p", "hgo-meta", new Date(q.createdAt).toLocaleDateString(lang === "ar" ? "ar-TN" : lang)));
          card.appendChild(el("p", "", q.message));
          if (q.guestProfile && (q.guestProfile.version === 1 || q.guestProfile.version === 2)) {
            var gp = q.guestProfile, panel = el("section", "hgo-gc");
            panel.setAttribute("aria-label", TX.gpTitle);
            panel.appendChild(el("div", "hgo-gc-cover"));
            var body = el("div", "hgo-gc-body");
            body.appendChild(el("div", "hgo-gc-av", (String(q.name || "?").trim().charAt(0) || "?").toUpperCase()));
            body.appendChild(el("p", "hgo-gc-k", TX.gpTitle));
            var destName = gp.destination ? (window.HGCountries && window.HGCountries.valid(gp.destination) ? window.HGCountries.name(gp.destination, lang) : String(gp.destination).toUpperCase()) : "";
            var v2 = gp.version === 2, P2 = TX.gp2 || {};
            var pax = v2 ? (gp.travellers === 1 ? TX.gpSolo : gp.travellers === 2 ? TX.gpCouple : (P2.group || "").replace("{n}", gp.travellers)) : (gp.travelType === "couple" ? TX.gpCouple : TX.gpSolo);
            body.appendChild(el("p", "hgo-gc-meta", [destName, v2 && gp.city ? gp.city : "", pax].filter(Boolean).join(" · ")));
            body.appendChild(el("p", "hgo-gc-badge", "✦ " + TX.gpDeclared));
            function block(title, node) { var d = el("div", "hgo-gc-block"); d.appendChild(el("h4", "", title)); d.appendChild(node); body.appendChild(d); }
            function tags(list) { var t = el("div", "hgo-gc-tags"); list.forEach(function (x) { t.appendChild(el("span", "hgo-gc-tag", x)); }); return t; }
            if (gp.introduction) block(TX.gpIntro, el("p", "hgo-gc-text", gp.introduction));
            var info = el("dl", "hgo-gc-dl");
            function gpRow(label, value) { if (value == null || value === "") return; info.appendChild(el("dt", "", label)); info.appendChild(el("dd", "", value)); }
            gpRow(TX.gpPurpose, (v2 ? P2.purposes : TX.gpPurposes)[gp.purpose] || "");
            gpRow(TX.gpDuration, (v2 ? P2.durations : TX.gpDurations)[gp.duration] || "");
            if (v2 && (gp.arrival || gp.flexible)) gpRow(P2.dates, [gp.arrival ? gp.arrival + (gp.departure ? " → " + gp.departure : "") : "", gp.flexible ? P2.flex : ""].filter(Boolean).join(" · "));
            if (v2) gpRow(P2.xp, (P2.xpList || [])[gp.experience] || "");
            if (info.childNodes.length) block(TX.gpPurpose + " · " + TX.gpDuration, info);
            var langs = (gp.languages || []).map(function (n, k) { var nm = (v2 ? P2.languages : TX.gpLanguages)[n] || ""; return nm && v2 ? nm + " (" + ((P2.levels || [])[gp.levels[k]] || "") + ")" : nm; }).filter(Boolean);
            if (langs.length) block(TX.gpLangs, tags(langs));
            var skl = v2 ? (gp.skills || []).map(function (n) { return (P2.skills || [])[n] || ""; }).filter(Boolean) : [];
            if (skl.length) block(P2.skillsT, tags(skl));
            if (v2 && gp.needs) block(P2.needs, el("p", "hgo-gc-text", gp.needs));
            var facts = (gp.facts || []).map(function (n) { return TX.gpFactsList[n] || ""; }).filter(Boolean);
            block(TX.gpFacts, facts.length ? tags(facts) : el("p", "hgo-gc-text", "—"));
            body.appendChild(el("p", "hgo-gc-foot", TX.gpFoot));
            panel.appendChild(body);
            card.appendChild(panel);
          }
          if (q.mc && od && window.HGMatch) { var pm = window.HGMatch.parse(q.mc); if (pm) { var sc = window.HGMatch.score(od, pm); card.appendChild(el("p", "hgo-meta", sc.ok ? TX.mHost.replace("{n}", sc.score) : TX.mHostLow)); } } var st = el("p", "hgo-meta", TX[q.status] || ""); card.appendChild(st);
          var bar = el("div", "hgo-actions"), note = el("p", "hgo-meta"); note.setAttribute("aria-live", "polite"); var mw = el("div");
          function setMw() { mw.textContent = ""; if (q.messenger) { var b = kovaBtn(TX.chatH); b.addEventListener("click", function () { openChat("/offers/" + id + "/requests/" + q.id + "/messenger", H, b, note); }); mw.appendChild(b); mw.appendChild(el("p", "hgo-meta", TX.why)); } }
          function act(s, label, ghost) { var b = el("button", "hgh-btn" + (ghost ? " ghost" : ""), label); b.type = "button"; b.addEventListener("click", function () {
            b.disabled = true; api("/offers/" + id + "/requests/" + q.id, { method: "PATCH", headers: H, body: { status: s } }).then(function (x) { b.disabled = false; if (x.status === 200 && x.data) { q.status = x.data.status; q.messenger = x.data.messenger; st.textContent = TX[q.status] || ""; note.textContent = TX.saved; setMw(); } else note.textContent = TX.err; }); }); bar.appendChild(b); }
          if (q.status === "pending") { act("accepted", TX.accept); act("declined", TX.decline, true); } else if (q.status === "accepted") act("closed", TX.close, true);
          card.appendChild(bar); card.appendChild(note); setMw(); card.appendChild(mw); box.appendChild(card);
        });
      });
    }
    $("go").addEventListener("click", load);
  }
  host();
  if ($("d-contact")) {
    traveller();
  }
})();
