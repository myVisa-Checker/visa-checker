/* Host & Go : parcours voyageur / worker (FR/EN/AR) — formules, création de compte (liste d'attente), étapes à venir.
   Pas de mot de passe ni de paiement pour l'instant : la demande part par e-mail (route /contact du Worker). Script externe (CSP). */
(function () {
  "use strict";
  var lang = (window.SI && SI.lang) || document.documentElement.lang || "fr";
  if (["fr", "en", "ar"].indexOf(lang) < 0) lang = "fr";
  var ENDPOINT = "https://visa-chat.rabehfly.workers.dev/contact", TO = "hostandgo@checkmyvisa.org", SUBJECT = "Partenariat / Autre demande";
  var PRICES = { solo: 100, couple: 180 }; /* dinars par an : exemples, à confirmer */
  var SHOW_PRICES = false; /* Lancement gratuit : aucun prix ni paiement affiché. Passer à true pour les réafficher. */
  var T = {
    fr: {
      visaH:"Avant de commencer : votre visa", visaP:"Dans beaucoup de pays, rendre des services contre un logement ou des repas, même sans salaire, est considéré comme un travail. Avec un visa touriste ou sans permis de travail, cela peut être interdit et entraîner une expulsion ou une interdiction de retour.", visaChk:"Je m’engage à vérifier, avant chaque échange, que mon visa ou mon titre de séjour m’autorise à le faire dans le pays d’accueil. Je reste seul(e) responsable du respect de ces règles.", visaLink:"Vérifier si j’ai besoin d’un visa →", eVisa:"Cochez l’engagement sur le visa pour continuer.",
      backHome: "Retour à Host & Go", back: "← Retour", join: "Rejoindre →", send: "Envoyer ma demande", fPriv: "Confidentialité", fTerms: "Conditions",
      eb_pl: "VOYAGEUR / WORKER", h_pl: "Choisissez votre formule", lead_pl: "Rejoignez la communauté Host & Go pour échanger avec des hôtes du monde entier.", solo: "Solo", couple: "Couple / amis",
      soloName: "Voyageur solo", coupleName: "Couple / amis", soloFor: "Si vous voyagez seul(e).", coupleFor: "Si vous voyagez à deux.", perYear: "DT par an", featH: "Prévu à l’ouverture (pas encore disponible)",
      feats: ["Prendre contact avec des hôtes et des projets d’accueil", "Échanger avec les hôtes et les voyageurs", "Profils d’hôtes relus par notre équipe avant publication", "Pratiquer une nouvelle langue avec les autres membres", "Assistance par e-mail"],
      payLater: "Host & Go est gratuit à son lancement.",
      eb_ac: "CRÉER VOTRE COMPTE", h_ac: "Créez votre compte voyageur", lead_ac: "Les comptes ne sont pas encore ouverts : votre place est réservée sur la liste d’attente.", chosen: "Formule choisie : {p} — {n} DT par an (indicatif)", chosenFree: "Profil choisi : {p}",
      firstName: "Votre prénom", email: "Votre adresse e-mail", country: "Votre pays", city: "Votre ville",
      termsPre: "J’ai lu et j’accepte les", termsLink: "conditions générales", termsMid: "et la", privLink: "politique de confidentialité",
      noAccount: "Aucun mot de passe n’est demandé pour l’instant. Nous vous écrivons dès l’ouverture.",
      oneRole: "Un compte Hôte et un compte Voyageur sont distincts : utilisez une adresse e-mail différente pour chaque rôle.",
      eFields: "Merci de renseigner votre prénom, une adresse e-mail valide, votre pays et votre ville.", eTerms: "Vous devez accepter les conditions et la politique de confidentialité.",
      roleNotice: "Cet e-mail est déjà enregistré ici comme compte Hôte. Un compte Hôte ne peut pas servir de compte Voyageur : utilisez une autre adresse e-mail pour ce rôle. Votre demande a tout de même été envoyée.",
      doneH: "Merci !", doneOk: "Votre demande est enregistrée. Nous vous écrivons dès l’ouverture.", doneFb: "L’envoi direct n’est pas disponible : votre messagerie s’ouvre avec le message prêt, mais rien n’est envoyé tant que vous ne cliquez pas sur « Envoyer ». Sans messagerie, écrivez-nous à ",
      dashH: "Ce qui vous attend", dashLead: "Aperçu du futur espace membre : rien n’est encore actif. Voici les 5 étapes prévues pour devenir membre vérifié.", dashDone: "1 / 5 étapes", soon: "Bientôt",
      dash: [["Créer votre compte", "Votre demande est envoyée à notre équipe par e-mail."], ["Choisir votre profil", "Indiquez si vous voyagez seul(e) ou à deux, pour contacter les hôtes."], ["Compléter votre profil", "Présentez-vous : votre histoire, vos photos, vos compétences et vos projets de voyage."], ["Vérifier votre e-mail", "Confirmez votre adresse pour recevoir les messages et les alertes de sécurité."], ["Faire vérifier votre profil", "Notre équipe examine chaque profil pour garder la communauté sûre et fiable."]],
      progress: "Étape {n} sur {t}"
    },
    en: {
      visaH:"Before you start: your visa", visaP:"In many countries, helping out in exchange for accommodation or meals, even without pay, counts as work. On a tourist visa or without a work permit, it may be forbidden and lead to removal or a ban on returning.", visaChk:"I undertake to check, before each exchange, that my visa or residence permit allows it in the host country. I remain solely responsible for following these rules.", visaLink:"Check whether I need a visa →", eVisa:"Please tick the visa commitment to continue.",
      backHome: "Back to Host & Go", back: "← Back", join: "Join →", send: "Send my request", fPriv: "Privacy", fTerms: "Terms",
      eb_pl: "TRAVELLER / WORKER", h_pl: "Choose your plan", lead_pl: "Join the Host & Go community and connect with hosts around the world.", solo: "Solo", couple: "Couple / friends",
      soloName: "Solo traveller", coupleName: "Couple / friends", soloFor: "If you travel on your own.", coupleFor: "If you travel as a pair.", perYear: "TND per year", featH: "Planned for launch (not available yet)",
      feats: ["Get in touch with hosts and hosting projects", "Exchange with hosts and travellers", "Host profiles reviewed by our team before listing", "Practise a new language with other members", "Support by e-mail"],
      payLater: "Host & Go is free at launch.",
      eb_ac: "CREATE YOUR ACCOUNT", h_ac: "Create your traveller account", lead_ac: "Accounts are not open yet: your place is reserved on the waiting list.", chosenFree: "Chosen profile: {p}", chosen: "Chosen plan: {p} — {n} TND per year (indicative)",
      firstName: "Your first name", email: "Your e-mail address", country: "Your country", city: "Your city",
      termsPre: "I have read and accept the", termsLink: "terms and conditions", termsMid: "and the", privLink: "privacy policy",
      noAccount: "No password is requested for now. We will write to you as soon as it opens.",
      oneRole: "A Host account and a Traveller account are separate: use a different e-mail address for each role.",
      eFields: "Please enter your first name, a valid e-mail address, your country and your city.", eTerms: "You must accept the terms and the privacy policy.",
      roleNotice: "This e-mail is already registered here as a Host account. A Host account cannot be used as a Traveller account: please use another e-mail address for this role. Your request has still been sent.",
      doneH: "Thank you!", doneOk: "Your request is in. We will write to you when it opens.", doneFb: "Direct sending is not available: your e-mail app opens with the message ready, but nothing is sent until you press “Send”. Without an e-mail app, write to us at ",
      dashH: "What is next", dashLead: "Preview of the future member area: nothing is active yet. Here are the 5 planned steps to become a verified member.", dashDone: "1 / 5 steps", soon: "Soon",
      dash: [["Create your account", "Your request is sent to our team by e-mail."], ["Choose your profile", "Say whether you travel alone or as a pair, to contact hosts."], ["Complete your profile", "Introduce yourself: your story, photos, skills and travel plans."], ["Verify your e-mail", "Confirm your address to receive messages and security alerts."], ["Get your profile verified", "Our team reviews every profile to keep the community safe and trustworthy."]],
      progress: "Step {n} of {t}"
    },
    ar: {
      visaH:"قبل أن تبدأ: تأشيرتك", visaP:"في كثير من البلدان، يُعتبر تقديم خدمات مقابل السكن أو الطعام عملاً، حتى دون أجر. وبتأشيرة سياحية أو دون تصريح عمل، قد يكون ذلك ممنوعاً ويؤدي إلى الترحيل أو المنع من العودة.", visaChk:"أتعهد بالتحقق قبل كل تبادل من أن تأشيرتي أو تصريح إقامتي يسمح لي بذلك في بلد الاستقبال. وأتحمّل وحدي مسؤولية احترام هذه القواعد.", visaLink:"تحقق هل أحتاج إلى تأشيرة ←", eVisa:"ضع علامة على التعهد الخاص بالتأشيرة للمتابعة.",
      backHome: "العودة إلى Host & Go", back: "رجوع →", join: "← انضم", send: "أرسل طلبي", fPriv: "الخصوصية", fTerms: "الشروط",
      eb_pl: "مسافر / عامل", h_pl: "اختر نوع سفرك", lead_pl: "انضم إلى مجتمع Host & Go وتواصل مع مضيفين حول العالم.", solo: "فردي", couple: "زوجان / أصدقاء",
      soloName: "مسافر فردي", coupleName: "زوجان / أصدقاء", soloFor: "إن كنت تسافر وحدك.", coupleFor: "إن كنتما تسافران معاً.", perYear: "دينار في السنة", featH: "مخطط له عند الافتتاح (غير متاح بعد)",
      feats: ["التواصل مع المضيفين ومشاريع الاستضافة", "التبادل مع المضيفين والمسافرين", "ملفات المضيفين يراجعها فريقنا قبل النشر", "التدرّب على لغة جديدة مع الأعضاء الآخرين", "المساندة عبر البريد الإلكتروني"],
      payLater: "Host & Go مجاني عند الإطلاق.",
      eb_ac: "أنشئ حسابك", h_ac: "أنشئ حساب المسافر", lead_ac: "الحسابات لم تُفتح بعد: مكانك محجوز في قائمة الانتظار.", chosenFree: "الملف المختار: {p}", chosen: "الاشتراك المختار: {p} — {n} دينار في السنة (تقريبي)",
      firstName: "اسمك الأول", email: "بريدك الإلكتروني", country: "بلدك", city: "مدينتك",
      termsPre: "قرأت وأوافق على", termsLink: "الشروط العامة", termsMid: "و", privLink: "سياسة الخصوصية",
      noAccount: "لا نطلب كلمة مرور في الوقت الحالي. سنكتب إليك فور الافتتاح.",
      oneRole: "حساب المضيف وحساب المسافر منفصلان: استخدم بريداً إلكترونياً مختلفاً لكل دور.",
      eFields: "يرجى إدخال اسمك الأول وبريد صالح وبلدك ومدينتك.", eTerms: "يجب قبول الشروط وسياسة الخصوصية.",
      roleNotice: "هذا البريد مسجّل هنا كحساب مضيف. لا يمكن استخدام حساب المضيف كحساب مسافر: استخدم بريداً آخر لهذا الدور. وقد أُرسل طلبك مع ذلك.",
      doneH: "شكراً!", doneOk: "تم تسجيل طلبك. سنكتب إليك عند الافتتاح.", doneFb: "الإرسال المباشر غير متاح: سيُفتح تطبيق البريد والرسالة جاهزة، لكن لن يُرسل شيء حتى تضغط «إرسال». إن لم يتوفر تطبيق بريد فاكتب إلينا على ",
      dashH: "ما ينتظرك", dashLead: "معاينة لمساحة الأعضاء المستقبلية: لا شيء مفعّل بعد. هذه هي الخطوات الخمس المخططة لتصبح عضواً موثّقاً.", dashDone: "1 / 5 خطوات", soon: "قريباً",
      dash: [["أنشئ حسابك", "تم إرسال طلبك إلى فريقنا بالبريد."], ["اختر ملفك", "حدّد هل تسافر وحدك أو برفقة شخص، للتواصل مع المضيفين."], ["أكمل ملفك الشخصي", "قدّم نفسك: قصتك وصورك ومهاراتك وخطط سفرك."], ["تحقق من بريدك", "أكّد عنوانك لتتلقى الرسائل وتنبيهات الأمان."], ["وثّق ملفك", "يراجع فريقنا كل ملف للحفاظ على مجتمع آمن وموثوق."]],
      progress: "الخطوة {n} من {t}"
    }
  }[lang];
  function $(id) { return document.getElementById(id); }
  var IDS = ["pl", "ac"], cur = 0, plan = "solo", done = $("done");
  if (!done) return;
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = "Host & Go — " + ({ fr: "Voyageur / Worker", en: "Traveller / Worker", ar: "مسافر / عامل" }[lang]);
  document.querySelectorAll("[data-i]").forEach(function (el) { var k = el.getAttribute("data-i"); if (T[k] != null) el.textContent = T[k]; });
  var EBL = { pl: T.eb_pl, ac: T.eb_ac };
  IDS.forEach(function (id) { var e = $(id).querySelector(".hgh-eyebrow"); e.textContent = T.progress.replace("{n}", IDS.indexOf(id) + 1).replace("{t}", IDS.length).toUpperCase() + " · " + EBL[id]; });

  var bar = $("hgh-progress"); IDS.forEach(function () { bar.appendChild(document.createElement("span")); });
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(n, focus) {
    cur = n; IDS.forEach(function (id, i) { $(id).hidden = i !== n; }); done.hidden = n !== IDS.length;
    [].slice.call(bar.children).forEach(function (b, i) { b.className = i <= Math.min(n, IDS.length - 1) ? "on" : ""; });
    bar.setAttribute("aria-valuemax", IDS.length); bar.setAttribute("aria-valuenow", Math.min(n, IDS.length - 1) + 1);
    bar.setAttribute("aria-label", T.progress.replace("{n}", Math.min(n, IDS.length - 1) + 1).replace("{t}", IDS.length)); bar.hidden = n === IDS.length;
    if (focus === false) return;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    var h = n === IDS.length ? done : $("h-" + IDS[n]); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  show(0, false);

  var feat = $("feat"); T.feats.forEach(function (f) { var li = document.createElement("li"); li.textContent = f; feat.appendChild(li); });
  function drawPlan() {
    var solo = plan === "solo";
    $("plan-name").textContent = solo ? T.soloName : T.coupleName; $("plan-price").textContent = PRICES[plan]; $("plan-for").textContent = solo ? T.soloFor : T.coupleFor;
    [].slice.call(document.querySelectorAll(".hgv-opt")).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-plan") === plan ? "true" : "false"); });
    $("chosen").textContent = (SHOW_PRICES ? T.chosen : T.chosenFree).replace("{p}", solo ? T.soloName : T.coupleName).replace("{n}", PRICES[plan]);
    $("plan-price").parentNode.hidden = !SHOW_PRICES;
  }
  [].slice.call(document.querySelectorAll(".hgv-opt")).forEach(function (b) { b.addEventListener("click", function () { plan = b.getAttribute("data-plan"); drawPlan(); }); });
  drawPlan();
  /* Engagement visa : première chose à cocher en entrant dans l'espace voyageur / worker (bloque la suite tant qu'il n'est pas coché). */
  var visaAt = "";
  $("visaOk").addEventListener("change", function () { visaAt = this.checked ? new Date().toISOString() : ""; if (this.checked) $("error1").textContent = ""; });
  document.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () {
    if (b.getAttribute("data-go") === "prev") { if (cur > 0) show(cur - 1); return; }
    if (cur === 0 && !$("visaOk").checked) { $("error1").textContent = T.eVisa; $("visaOk").focus(); return; }
    if (cur < IDS.length - 1) show(cur + 1);
  }); });

  /* Étapes à venir (aperçu du tableau de bord) */
  var dash = $("dash");
  T.dash.forEach(function (d, i) {
    var li = document.createElement("li"); li.className = i === 0 ? "ok" : i === 4 ? "lock" : "";
    li.innerHTML = '<span class="n" aria-hidden="true"></span><div><b></b><span class="d"></span></div>';
    li.querySelector(".n").textContent = i === 0 ? "✓" : String(i + 1); li.querySelector("b").textContent = (i + 1) + ". " + d[0]; li.querySelector(".d").textContent = d[1];
    if (i > 0) { var s = document.createElement("span"); s.className = "soon"; s.textContent = T.soon; li.querySelector("b").appendChild(s); }
    dash.appendChild(li);
  });
  $("dash-bar").setAttribute("aria-label", T.dashDone); $("dash-bar").firstChild.textContent = T.dashDone; $("dash-bar").firstChild.style.width = "20%";

  /* Un même e-mail ne sert pas aux deux rôles (contrôle léger sur cet appareil ; le vrai contrôle viendra avec les comptes) */
  var HG = window.HGDraft || null;
  function roleOf(mail) { try { return HG ? HG.getRole(localStorage, mail) : null; } catch (e) { return null; } }
  function saveRole(mail, role) { try { if (HG) HG.setRole(localStorage, mail, role); } catch (e) { /* stockage indisponible */ } }

  function err(msg, el) { $("error2").textContent = msg; if (el) el.focus(); return false; }
  function fallback(msg, name, mail) {
    $("doneMsg").textContent = T.doneFb + TO + "."; show(IDS.length);
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("[Host & Go] Inscription voyageur") + "&body=" + encodeURIComponent(msg + "\n\n--\n" + name + "\n" + mail);
  }
  var regMail = "";
  var AM = { fr: { wait: "Vérification…", role: "Cette adresse e-mail est déjà utilisée comme compte Hôte. Utilisez une autre adresse pour le rôle Voyageur.", rate: "Trop de demandes. Patientez un peu.", net: "Connexion impossible. Réessayez.", srv: "Service momentanément indisponible. Réessayez plus tard." },
    en: { wait: "Checking…", role: "This e-mail address is already used as a Host account. Please use another address for the Traveller role.", rate: "Too many requests. Please wait a little.", net: "Connection failed. Please try again.", srv: "Service temporarily unavailable. Please try again later." },
    ar: { wait: "جارٍ التحقق…", role: "هذا البريد مستخدم كحساب مضيف. استخدم بريداً آخر لدور المسافر.", rate: "طلبات كثيرة. انتظر قليلاً.", net: "تعذّر الاتصال. أعد المحاولة.", srv: "الخدمة غير متاحة مؤقتاً. حاول لاحقاً." } }[lang] || {};
  $("finish").addEventListener("click", function () {
    var name = $("firstName").value.trim(), mail = $("email").value.trim(), country = $("country").value.trim(), city = $("city").value.trim();
    if (!name || !country || !city || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return err(T.eFields, !name ? $("firstName") : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) ? $("email") : !country ? $("country") : $("city"));
    if (!$("terms").checked) return err(T.eTerms, $("terms"));
    if (!$("visaOk").checked) { show(0); $("error1").textContent = T.eVisa; $("visaOk").focus(); return false; }
    $("error2").textContent = ""; $("roleNotice").textContent = "";
    var CFG = window.HG_CONFIG || {};
    if (CFG.apiEnabled && regMail !== mail.toLowerCase()) {      /* le serveur décide : un e-mail hôte ne peut pas devenir voyageur */
      var b0 = $("finish"); b0.disabled = true; $("error2").textContent = AM.wait;
      var ctl0 = typeof AbortController === "function" ? new AbortController() : null, t0 = ctl0 ? setTimeout(function () { ctl0.abort(); }, 15000) : null;
      fetch(String(CFG.api).replace(/\/$/, "") + "/travellers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: mail, consent: true, hp: $("hp").value || "" }), signal: ctl0 ? ctl0.signal : undefined, credentials: "omit" })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, e: j.error }; }); }).catch(function () { return { s: 0 }; })
        .then(function (x) {
          if (t0) clearTimeout(t0); b0.disabled = false;
          if (x.s === 200) { regMail = mail.toLowerCase(); $("error2").textContent = ""; $("finish").click(); }
          else $("error2").textContent = x.s === 409 ? AM.role : x.s === 429 ? AM.rate : x.s === 0 ? AM.net : AM.srv;
        });
      return;
    }
    var other = roleOf(mail) === "host"; if (other) $("roleNotice").textContent = T.roleNotice;
    var msg = ["[Host & Go — inscription voyageur / worker]", "Formule : " + (plan === "solo" ? "Solo" : "Couple / amis") + (SHOW_PRICES ? " (" + PRICES[plan] + " DT par an, indicatif)" : ""), "Engagement visa (vérifier que le visa ou le titre de séjour autorise chaque échange) : accepté le " + (visaAt || new Date().toISOString()), "Pays : " + country, "Ville : " + city, "Langue de la page : " + lang, other ? "Remarque : e-mail déjà utilisé comme hôte sur cet appareil" : ""].filter(Boolean).join("\n");
    var btn = $("finish"); btn.disabled = true;
    var ctl = typeof AbortController === "function" ? new AbortController() : null, timer = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    (window.CMV_TS ? window.CMV_TS.fetch : function (u, o) { return fetch(u, o); })(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, email: mail, subject: SUBJECT, message: msg, consent: true, hp: $("hp").value || "" }), signal: ctl ? ctl.signal : undefined, credentials: "omit" })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
      .catch(function () { return false; })
      .then(function (sent) {
        if (timer) clearTimeout(timer); btn.disabled = false;
        if (sent) { if (!other) saveRole(mail, "traveler"); $("doneMsg").textContent = T.doneOk; if (window.hgClearDraft) window.hgClearDraft(); show(IDS.length); } else fallback(msg, name, mail);
      });
  });

  /* Brouillon le temps de l'onglet (changement de langue = rechargement) : champs simples seulement, effacé à l'envoi */
  (function () {
    var KEY = "hg_draft_traveler", SEL = "input[id]:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea[id], select[id]";
    function nodes() { return [].slice.call(document.querySelectorAll(SEL)); }
    function load() { try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
    function save() { try { var o = {}; nodes().forEach(function (n) { if (n.value) o[n.id] = n.value; }); sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
    var d = load();
    nodes().forEach(function (n) {
      if (d[n.id] == null) return;
      if (n.tagName === "SELECT" && ![].some.call(n.options, function (o) { return o.value === d[n.id]; })) return;
      n.value = d[n.id];
    });
    document.addEventListener("input", save); document.addEventListener("change", save);
    window.hgClearDraft = function () { try { sessionStorage.removeItem(KEY); } catch (e) {} };
  })();
})();
