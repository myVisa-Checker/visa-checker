/* Espace entreprise Ausbildung : inscription, clé d'accès, tableau de bord. Appelle le Worker « visa-employers » seulement si EMP_CONFIG.apiEnabled. */
(function () {
  "use strict";
  var CFG = window.EMP_CONFIG || {}, API = CFG.api || "", ON = !!CFG.apiEnabled;
  var T = function (s) { var v = window.SI && window.SI.tr && window.SI.tr(s); if (!v) return s; return (/^\s/.test(s) ? " " : "") + v.replace(/<[^>]*>/g, "") + (/\s$/.test(s) ? " " : ""); };
  var LG = (window.SI && window.SI.lang) || "fr", OT = function (o) { return (LG === "es" && o.title_es) || (LG === "pt" && o.title_pt) || (LG === "de" && o.title_de) || (LG === "zh" && o.title_zh) || (LG === "en" && o.title_en) || (LG === "ar" && o.title_ar) || o.title_fr; };
  var $ = function (id) { return document.getElementById(id); };
  var LS = "emp_key", key = "", editing = false, occ = [];
  var LEGAL = {gmbh: "GmbH", ug: "UG (haftungsbeschränkt)", ag: "AG", ek: "e.K.", gbr: "GbR", kg: "KG", ohg: "OHG", gmbh_co_kg: "GmbH & Co. KG", eg: "eG", public: "Organisme public", other: "Autre"};
  var CHAMBER = {ihk: "IHK", hwk: "HWK", medical: "Chambre des médecins ou des dentistes", none: "Aucune", other: "Autre"};
  var SUPPORT = {housing: "Aide au logement", language: "Cours d'allemand", visa: "Aide aux démarches de visa", travel: "Prise en charge du voyage", mentor: "Tuteur dédié à l'arrivée"};
  var STATUS = {
    pending: ["⏳ En cours de vérification", "Nous vérifions votre entreprise. Vous pourrez publier vos offres dès qu'elle sera vérifiée."],
    approved: ["✅ Entreprise vérifiée", "Votre entreprise est vérifiée."],
    rejected: ["❌ Vérification refusée", "Nous n'avons pas pu vérifier votre entreprise."],
    suspended: ["⛔ Compte suspendu", "Votre compte est suspendu. Écrivez-nous depuis la page Contact."]
  };
  /* Rémunération minimale mensuelle (§ 17 BBiG), identique au Worker (vérifié par les tests). */
  var MIN_PAY = {2026: [724, 854, 977, 1014], 2027: [764, 902, 1031, 1070]}, NO_MIN_PAY = ["pflegefachkraft"];
  var OFIELD = {occupation: "le métier", start: "la date de début (pas dans le passé)", places: "le nombre de places (1 à 50)", german: "le niveau d'allemand", city: "le lieu", pay: "l'indemnité de chaque année", pay_order: "l'indemnité : elle ne peut pas baisser d'une année à l'autre", description: "la description (30 caractères minimum)", applyUrl: "le lien pour candidater (https://…)", applyEmail: "l'e-mail pour candidater", apply: "le lien ou l'e-mail pour candidater"};
  var OSTATUS = {published: "🟢 En ligne", closed: "⚪ Fermée", hidden: "⛔ Masquée par l'équipe"};
  var FIELD = {password: "le mot de passe (8 caractères minimum)", name: "le nom de l'entreprise", legal: "la forme juridique", register: "le numéro au registre (ex. HRB 12345)", chamber: "la chambre compétente", street: "la rue", zip: "le code postal (5 chiffres)", city: "la ville", website: "le site internet (https://…)", occupations: "au moins un métier", firstName: "le prénom", lastName: "le nom", email: "l'e-mail", consent: "l'acceptation des conditions"};
  var ERR = {bad_transition: "Cette étape n'est pas possible : suivez l'ordre (entretien, contrat, visa, arrivée) ou indiquez « Non retenue ».", messenger_closed: "La messagerie n'est pas ouverte pour cette candidature.", messenger_unavailable: "La messagerie est momentanément indisponible. Réessayez plus tard.", login: "E-mail ou mot de passe incorrect.", email_taken: "Un compte existe déjà avec cet e-mail. Connectez-vous.", rate: "Trop d'essais. Réessayez dans un moment.", key: "Clé d'accès inconnue. Vérifiez-la, sans espace.", too_big: "Texte trop long.", origin: "Requête refusée.", not_configured: "Service indisponible pour le moment.", network: "Connexion impossible. Vérifiez votre connexion internet et réessayez."};

  function store(get, val) { try { if (get) return localStorage.getItem(LS) || ""; if (val) localStorage.setItem(LS, val); else localStorage.removeItem(LS); } catch (e) { /* stockage indisponible */ } return ""; }
  function show(id) { ["pNew", "pKey", "pOld", "pKeyShow", "pDash", "pOffers", "pApps"].forEach(function (x) { $(x).hidden = x !== id && !((x === "pOffers" || x === "pApps") && id === "pDash"); }); document.querySelector(".etabs").hidden = true; document.body.classList.toggle("authpg", ["pNew", "pKey", "pOld"].indexOf(id) >= 0 && !editing); }
  function tab(which) { $("tabNew").setAttribute("aria-selected", String(which === "new")); $("tabKey").setAttribute("aria-selected", String(which !== "new")); show(which === "new" ? "pNew" : which === "old" ? "pOld" : "pKey"); }
  function err(el, msg) { $(el).textContent = msg || ""; $(el).hidden = !msg; if (msg) $(el).scrollIntoView({block: "center", behavior: "smooth"}); }
  function api(method, path, body) {
    var h = {"Content-Type": "application/json"}; if (key) h.Authorization = "Bearer " + key;
    return fetch(API + path, {method: method, headers: h, body: body ? JSON.stringify(body) : undefined})
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { d.httpStatus = r.status; return d; }); })
      .catch(function () { return {ok: false, error: "network"}; });
  }
  function msgOf(d) { if (d.error === "invalid" || d.error === "consent") return T("Vérifiez ") + T(FIELD[d.field || d.error] || "le formulaire") + "."; return T(ERR[d.error] || "Une erreur est survenue. Réessayez."); }
  function sid() { var a = new Uint8Array(8); crypto.getRandomValues(a); return "emp-" + Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }

  /* Métiers : lus dans le catalogue officiel du module */
  function renderOcc(selected) {
    var box = $("occList"); box.textContent = "";
    occ.forEach(function (o) {
      var l = document.createElement("label"); l.className = "ck";
      var i = document.createElement("input"); i.type = "checkbox"; i.name = "occupations"; i.value = o.id; i.checked = !!(selected && selected.indexOf(o.id) >= 0);
      l.appendChild(i); l.appendChild(document.createTextNode(" " + OT(o) + " "));
      var s = document.createElement("small"); if (OT(o) !== o.title_de) { s.textContent = "(" + o.title_de + ")"; l.appendChild(s); } box.appendChild(l);
    });
  }
  fetch("./ausbildung/data/occupations.json").then(function (r) { return r.json(); }).then(function (d) { occ = d.occupations || []; renderOcc([]); })
    .catch(function () { $("occList").textContent = "Impossible de charger la liste des métiers. Rechargez la page."; });

  function read(f) {
    var o = {}; ["name", "legal", "register", "court", "chamber", "street", "zip", "city", "website", "sector", "about", "firstName", "lastName", "role", "email"].forEach(function (k) { o[k] = (f.elements[k].value || "").trim(); });
    if (o.website && !/^https?:\/\//i.test(o.website)) o.website = "https://" + o.website;
    o.occupations = [].slice.call(f.querySelectorAll('input[name="occupations"]:checked')).map(function (x) { return x.value; });
    o.support = [].slice.call(f.querySelectorAll('input[name="support"]:checked')).map(function (x) { return x.value; });
    return o;
  }
  function pwOk(p) { return typeof p === "string" && p.length >= 8 && p.length <= 128; }
  function check(o, f) {
    var req = editing ? ["name", "legal", "chamber", "street", "zip", "city", "website", "firstName", "lastName", "email"] : ["name", "firstName", "lastName", "email"];
    for (var i = 0; i < req.length; i++) if (!o[req[i]]) return req[i];
    if (editing && !/^\d{5}$/.test(o.zip)) return "zip";
    if (o.register && !/^(HRA|HRB|GNR|PR|VR)\s?\d{1,7}(\s?[A-Z]{1,3})?$/i.test(o.register)) return "register";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o.email)) return "email";
    if (editing && !o.occupations.length) return "occupations";
    if (!editing && !pwOk(f.elements.password.value)) return "password";
    if (!editing && !f.elements.consent.checked) return "consent";
    return "";
  }

  $("fNew").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target, o = read(f), bad = check(o, f);
    if (bad) { err("errNew", T("Vérifiez ") + T(FIELD[bad]) + "."); var el = f.elements[bad]; if (el && el.focus) el.focus(); return; }
    if (!ON) { err("errNew", "Les inscriptions ouvrent bientôt. Écrivez-nous depuis la page Contact."); return; }
    err("errNew", ""); $("bNew").disabled = true;
    var p;
    if (editing) p = api("PATCH", "/me", o);
    else { if (!f.dataset.sid) f.dataset.sid = sid(); o.sid = f.dataset.sid; o.consent = true; o.password = f.elements.password.value; p = api("POST", "/companies", o); }
    p.then(function (d) {
      $("bNew").disabled = false;
      if (!d.ok) { err("errNew", msgOf(d)); return; }
      if (editing) { editing = false; f.classList.add("signup"); dash(d.company, d.recheck); return; }
      key = d.accessKey; store(false, key); f.elements.password.value = ""; open();
    });
  });

  $("bCopy").addEventListener("click", function () {
    var done = function () { $("bCopy").textContent = "Clé copiée ✓"; };
    if (navigator.clipboard) navigator.clipboard.writeText(key).then(done, function () {}); else { var r = document.createRange(); r.selectNodeContents($("keyVal")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  });
  $("bGo").addEventListener("click", function () { open(); });

  $("fKey").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target, em = (f.elements.email.value || "").trim().toLowerCase(), pw = f.elements.password.value || "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || !pw) { err("errKey", T("E-mail ou mot de passe incorrect.")); return; }
    if (!ON) { err("errKey", "L'espace entreprise ouvre bientôt."); return; }
    err("errKey", "");
    api("POST", "/login", {email: em, password: pw}).then(function (d) {
      if (!d.ok) { err("errKey", msgOf(d)); return; }
      key = d.accessKey; store(false, key); f.elements.password.value = ""; open();
    });
  });
  $("fOld").addEventListener("submit", function (e) {
    e.preventDefault(); var v = (e.target.elements.key.value || "").replace(/\s+/g, "").toLowerCase();
    if (!/^[0-9a-f]{48}$/.test(v)) { err("errOld", T("La clé contient 48 caractères (chiffres et lettres a à f).")); return; }
    if (!ON) { err("errOld", "L'espace entreprise ouvre bientôt."); return; }
    key = v; if (e.target.elements.remember.checked) store(false, key); err("errOld", ""); open();
  });
  [].forEach.call(document.querySelectorAll(".pweye"), function (b) { b.addEventListener("click", function () { var i = b.parentNode.querySelector("input"); i.type = i.type === "password" ? "text" : "password"; }); });
  /* Connexion ou inscription avec Google : l'adresse est vérifiée par Google ; l'inscription demande le nom de l'entreprise et l'acceptation des conditions. */
  window.AusGoogle.start(function (cred) {
    var isNew = !$("pNew").hidden, f = $("fNew"), m = (isNew ? $("pNew") : $("pKey")).querySelector(".gerr"), say = function (t) { m.textContent = t; m.hidden = !t; };
    say(""); if (!cred) { say(T("La connexion avec Google a échoué. Réessayez.")); return; }
    var body = {credential: cred};
    if (isNew) {
      if (!(f.elements.name.value || "").trim()) { say(T("Saisissez d'abord le nom de l'entreprise.")); f.elements.name.focus(); return; }
      if (!f.elements.consent.checked) { say(T("Cochez d'abord l'acceptation des conditions.")); return; }
      body.consent = true; body.name = f.elements.name.value.trim();
    }
    api("POST", "/google", body).then(function (d) {
      if (!d.ok) { say(d.error === "no_account" ? T("Aucun compte avec cette adresse Google. Cliquez sur « S'inscrire », saisissez le nom de l'entreprise, cochez les conditions, puis recommencez.") : d.error === "google_invalid" ? T("La connexion avec Google a échoué. Réessayez.") : msgOf(d)); return; }
      key = d.accessKey; store(false, key); open();
    });
  });
  $("goSignup").addEventListener("click", function () { tab("new"); window.scrollTo(0, 0); });
  $("goLogin").addEventListener("click", function () { tab("key"); window.scrollTo(0, 0); });
  $("goOld").addEventListener("click", function () { tab("old"); window.scrollTo(0, 0); });
  $("goNew2").addEventListener("click", function () { tab("key"); window.scrollTo(0, 0); });

  function open() { api("GET", "/me").then(function (d) { if (!d.ok) { if (d.error === "key") { store(false, ""); key = ""; } tab("key"); err("errKey", msgOf(d)); return; } dash(d.company); }); }

  function row(dl, k, v) { if (!v) return; var dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; dl.appendChild(dt); dl.appendChild(dd); }
  var current = null;
  function dash(c, recheck) {
    current = c; show("pDash"); window.scrollTo(0, 0);
    $("dName").textContent = c.name;
    var st = STATUS[c.status] || STATUS.pending; $("dStatus").textContent = T(st[0]) + " : " + (recheck ? T("votre modification sera vérifiée. ") : "") + T(st[1]);
    $("dStatus").className = "estatus " + c.status;
    $("dDecision").hidden = !c.decision; $("dDecision").textContent = c.decision ? T("Motif : ") + c.decision : "";
    var dl = $("dInfo"); dl.textContent = "";
    row(dl, T("Forme juridique"), T(LEGAL[c.legal])); row(dl, T("Registre"), [c.register, c.court].filter(Boolean).join(", "));
    row(dl, T("Chambre"), T(CHAMBER[c.chamber])); row(dl, T("Adresse"), c.street ? c.street + ", " + c.zip + " " + c.city : ""); row(dl, T("Site"), c.website);
    row(dl, T("Métiers"), (c.occupations || []).map(function (id) { var o = occ.filter(function (x) { return x.id === id; })[0]; return o ? OT(o) : id; }).join(", "));
    row(dl, T("Aides"), (c.support || []).map(function (s) { return T(SUPPORT[s]); }).join(", "));
    row(dl, T("Contact"), [c.firstName + " " + c.lastName, c.role, c.email].filter(Boolean).join(" · "));
    $("dTodo").hidden = companyComplete(c);
    offersInit(c);
  }

  function companyComplete(c) { return !!(c.legal && c.chamber && c.street && c.zip && c.city && c.website && (c.occupations || []).length); }
  /* ---------- Premiers pas ---------- */
  var cnt = {offers: 0, apps: 0, msg: false}, offerById = {}, sortByMatch = false;
  function renderSteps() {
    var ol = $("dStepList"); if (!ol || !current) return; ol.textContent = "";
    [[companyComplete(current), "Compléter les informations de l'entreprise"], [current.status === "approved", "Entreprise vérifiée par notre équipe"], [cnt.offers > 0, "Publier votre première offre"], [cnt.apps > 0, "Recevoir une première candidature"], [cnt.msg, "Écrire au candidat avec Kova"]].forEach(function (s) {
      var li = mk("li", s[0] ? "done" : ""); li.appendChild(mk("b", "", s[0] ? "✓" : "○")); li.appendChild(document.createTextNode(T(s[1]))); ol.appendChild(li);
    });
  }
  /* ---------- Radar de compatibilité (candidat ↔ offre) ---------- */
  var RTXT = {
    german_ok: "Allemand : niveau demandé atteint", german_1: "Allemand : un niveau en dessous de celui demandé", german_2: "Allemand : niveau nettement inférieur à celui demandé", german_unk: "Allemand : niveau non précisé",
    avail_ok: "Disponibilité : compatible avec la date de début", avail_late: "Disponibilité : quelques mois après la date de début", avail_far: "Disponibilité : bien après la date de début", avail_unk: "Disponibilité : non indiquée",
    cert_ok: "Diplôme : reconnu en Allemagne", cert_progress: "Diplôme : reconnaissance en cours", cert_todo: "Diplôme : reconnaissance pas encore demandée", cert_unk: "Diplôme : reconnaissance non précisée"
  };
  var RVERD = {high: "Très compatible", good: "Compatible", discuss: "À discuter", low: "Peu compatible", unknown: "Données insuffisantes"};
  function radarCard(m) {
    var d = mk("div", "radar"), h = mk("h4", "", T("Radar de compatibilité"));
    h.appendChild(mk("span", "rv " + m.verdict, T(RVERD[m.verdict]) + (m.score === null ? "" : " · " + m.score + " %"))); d.appendChild(h);
    if (m.score !== null) { var bar = mk("div", "rbar"), fill = mk("i"); fill.style.width = m.score + "%"; bar.appendChild(fill); d.appendChild(bar); }
    var ul = mk("ul");
    m.items.forEach(function (i) { ul.appendChild(mk("li", i.v, i.code === "filled" ? T("Profil complété : ") + i.n + "/5" : T(RTXT[i.code]))); });
    d.appendChild(ul);
    d.appendChild(mk("small", "", T("Indicatif : calculé à partir du profil déclaré par le candidat et de votre offre. La décision vous appartient.")));
    return d;
  }
  /* ---------- Offres de formation ---------- */
  var editOffer = null;
  function occOf(id) { return occ.filter(function (x) { return x.id === id; })[0] || {id: id, title_fr: id, title_de: "", duration_months: 36}; }
  function minFor(start) { var y = +String(start || "").slice(0, 4) || new Date().getFullYear(), ks = Object.keys(MIN_PAY).map(Number).sort(); return MIN_PAY[Math.min(Math.max(y, ks[0]), ks[ks.length - 1])]; }
  function payFields(values) {
    var f = $("fOffer"), o = occOf(f.elements.occupation.value), years = Math.ceil((o.duration_months || 36) / 12), box = $("oPay"); box.textContent = "";
    for (var i = 0; i < years; i++) {
      var l = document.createElement("label"); l.textContent = T("Indemnité mensuelle brute, année ") + (i + 1) + " (€) *";
      var inp = document.createElement("input"); inp.type = "number"; inp.min = "0"; inp.max = "5000"; inp.step = "1"; inp.inputMode = "numeric"; inp.name = "pay"; inp.required = true; if (values && values[i] != null) inp.value = values[i];
      l.appendChild(inp); box.appendChild(l);
    }
    minHint();
  }
  function minHint() {
    var f = $("fOffer"), o = occOf(f.elements.occupation.value), years = Math.ceil((o.duration_months || 36) / 12);
    if (NO_MIN_PAY.indexOf(o.id) >= 0) { $("oMin").textContent = T("Soins infirmiers : l'indemnité relève de la loi sur les professions de soins (PflBG), pas du barème minimal général."); return; }
    var mp = minFor(f.elements.start.value).slice(0, years);
    $("oMin").textContent = T("Minimum légal pour un début en ") + (String(f.elements.start.value).slice(0, 4) || T("cette année")) + " : " + mp.map(function (x, i) { return T("année ") + (i + 1) + " : " + x + " €"; }).join(", ") + T(" (sauf convention collective).");
  }
  function offersInit(c) {
    var ok = c.status === "approved"; $("oLocked").hidden = ok; $("oTools").hidden = !ok; $("fOffer").hidden = true; $("bNewOffer").hidden = false;
    var sel = $("oOcc"); sel.textContent = "";
    (c.occupations || []).forEach(function (id) { var o = occOf(id), op = document.createElement("option"); op.value = id; op.textContent = OT(o) + (o.title_de && OT(o) !== o.title_de ? " (" + o.title_de + ")" : ""); sel.appendChild(op); });
    loadOffers(); loadApps();
  }
  function loadOffers() {
    api("GET", "/me/offers").then(function (d) {
      var box = $("oList"); box.textContent = ""; if (!d.ok) return;
      cnt.offers = d.items.length; renderSteps();
      if (!d.items.length) { var p = document.createElement("p"); p.className = "muted"; p.textContent = "Aucune offre pour le moment."; box.appendChild(p); return; }
      d.items.forEach(function (x) {
        var card = document.createElement("article"); card.className = "ocard";
        var h = document.createElement("h3"); h.textContent = OT(occOf(x.occupation)); card.appendChild(h);
        var st = document.createElement("p"); st.className = "ost " + x.status; st.textContent = (T(OSTATUS[x.status] || "") || x.status) + (x.decision ? " : " + x.decision : ""); card.appendChild(st);
        var meta = document.createElement("p"); meta.className = "muted"; meta.textContent = T("Début ") + x.start + " · " + x.places + " " + T(x.places > 1 ? "places" : "place") + T(" · allemand ") + x.german + " · " + x.city + " · " + x.pay.join(" / ") + T(" € par mois"); card.appendChild(meta);
        var bar = document.createElement("div"); bar.className = "ebtns";
        function btn(label, cls, fn) { var b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = label; b.addEventListener("click", fn); bar.appendChild(b); }
        if (x.status !== "hidden") {
          btn("Modifier", "btn secondary", function () { openOffer(x); });
          btn(x.status === "published" ? "Fermer l'offre" : "Remettre en ligne", "btn secondary", function () { api("PATCH", "/me/offers/" + x.id, {status: x.status === "published" ? "closed" : "published"}).then(function (r) { if (r.ok) loadOffers(); else alert(omsg(r)); }); });
        }
        btn("Supprimer", "btn danger", function () { if (confirm(T("Supprimer cette offre ?"))) api("DELETE", "/me/offers/" + x.id).then(function () { loadOffers(); }); });
        card.appendChild(bar); box.appendChild(card);
      });
    });
  }
  function omsg(d) {
    if (d.error === "invalid" && d.field === "pay_min") return T("L'indemnité est inférieure au minimum légal (") + (d.min || []).map(function (x, i) { return T("année ") + (i + 1) + " : " + x + " €"; }).join(", ") + T("). Si une convention collective s'applique, cochez la case correspondante.");
    if (d.error === "invalid") return T("Vérifiez ") + T(OFIELD[d.field] || "le formulaire") + ".";
    return {not_verified: "Votre entreprise doit d'abord être vérifiée.", company_incomplete: "Complétez d'abord les informations de l'entreprise (« Modifier le profil »).", too_many: "Vous avez atteint le nombre maximal d'offres (30).", hidden: "Cette offre a été masquée par l'équipe."}[d.error] || msgOf(d);
  }
  function openOffer(x) {
    editOffer = x || null; var f = $("fOffer"); f.reset(); f.hidden = false; $("bNewOffer").hidden = true; err("errOffer", "");
    $("oLegend").textContent = x ? "Modifier l'offre" : "Nouvelle offre"; $("bOffer").textContent = x ? "Enregistrer" : "Publier l'offre";
    f.elements.occupation.disabled = !!x;
    if (x) { f.elements.occupation.value = x.occupation; f.elements.start.value = x.start; f.elements.places.value = x.places; f.elements.german.value = x.german; f.elements.city.value = x.city; f.elements.tariff.checked = !!x.tariff; f.elements.description.value = x.description || ""; f.elements.requirements.value = x.requirements || ""; f.elements.applyUrl.value = x.applyUrl || ""; f.elements.applyEmail.value = x.applyEmail || ""; }
    else { f.elements.city.value = current ? current.city : ""; if (current && current.website) f.elements.applyUrl.value = ""; }
    payFields(x ? x.pay : null); f.scrollIntoView({block: "start", behavior: "smooth"});
  }
  $("bNewOffer").addEventListener("click", function () { openOffer(null); });
  $("bOfferCancel").addEventListener("click", function () { $("fOffer").hidden = true; $("bNewOffer").hidden = false; });
  $("oOcc").addEventListener("change", function () { payFields(null); });
  $("fOffer").elements.start.addEventListener("change", minHint);
  $("fOffer").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target;
    var o = {start: f.elements.start.value, places: parseInt(f.elements.places.value, 10), german: f.elements.german.value, city: f.elements.city.value.trim(), tariff: f.elements.tariff.checked,
      pay: [].map.call(f.querySelectorAll('input[name="pay"]'), function (x) { return parseInt(x.value, 10); }), description: f.elements.description.value.trim(), requirements: f.elements.requirements.value.trim(),
      applyUrl: f.elements.applyUrl.value.trim(), applyEmail: f.elements.applyEmail.value.trim()};
    if (o.applyUrl && !/^https?:\/\//i.test(o.applyUrl)) o.applyUrl = "https://" + o.applyUrl;
    if (!editOffer) o.occupation = f.elements.occupation.value;
    if (!o.start) { err("errOffer", T("Vérifiez ") + T(OFIELD.start) + "."); return; }
    if (o.pay.some(isNaN)) { err("errOffer", T("Vérifiez ") + T(OFIELD.pay) + "."); return; }
    if (o.description.length < 30) { err("errOffer", T("Vérifiez ") + T(OFIELD.description) + "."); return; }
    $("bOffer").disabled = true;
    api(editOffer ? "PATCH" : "POST", editOffer ? "/me/offers/" + editOffer.id : "/me/offers", o).then(function (d) {
      $("bOffer").disabled = false;
      if (!d.ok) { err("errOffer", omsg(d)); return; }
      f.hidden = true; $("bNewOffer").hidden = false; loadOffers();
    });
  });
  /* ---------- Candidatures reçues ---------- */
  var NEXT_STEPS = {received: ["interview", "rejected"], interview: ["contract", "rejected"], contract: ["visa", "rejected"], visa: ["arrived", "rejected"], arrived: [], rejected: []};
  var ASTEPS = [["received", "📥 Reçue"], ["interview", "💬 Entretien"], ["contract", "📝 Contrat signé"], ["visa", "🛂 Démarches de visa"], ["arrived", "🎉 Arrivé en Allemagne"], ["rejected", "❌ Non retenue"]];
  var GERMAN_L = {none: "aucune notion", A1: "A1", A2: "A2", B1: "B1", B2: "B2", C1: "C1", C2: "C2"};
  function region(code) { try { return new Intl.DisplayNames([LG], {type: "region"}).of(code) || code; } catch (e) { return code; } }
  function mk(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  /* CV complet du candidat (aperçu pour l'entreprise, imprimable / PDF) */
  var CERT = {todo: "Diplôme de fin d'études : reconnaissance pas encore demandée", progress: "Diplôme de fin d'études : reconnaissance en cours", recognised: "Diplôme de fin d'études reconnu en Allemagne"};
  var LIC = {no: "Non", B: "Permis B", other: "Autre permis"};
  function cvSheet(c) {
    var d = mk("div", "cvsheet");
    function sec(title, nodes) { if (!nodes.length) return; var s = mk("section"); s.appendChild(mk("h4", "", title)); nodes.forEach(function (n) { s.appendChild(n); }); d.appendChild(s); }
    function ln(t) { return mk("p", "", t); }
    if (c.photo) { var ph = mk("img", "cvphoto"); ph.src = c.photo; ph.alt = ""; ph.width = 96; ph.height = 96; d.appendChild(ph); }
    d.appendChild(mk("h3", "", c.firstName + " " + c.lastName));
    var who = [];
    if (c.birthDate) who.push(T("Né(e) le ") + new Date(c.birthDate + "T00:00:00").toLocaleDateString(LG === "ar" ? "ar" : LG === "zh" ? "zh-CN" : LG) + (c.birthPlace ? T(" à ") + c.birthPlace : ""));
    who.push(T("Nationalité : ") + region(c.nationality)); who.push(T("Pays de résidence : ") + region(c.country) + (c.city ? " (" + c.city + ")" : ""));
    d.appendChild(mk("p", "cvmeta", who.join(" · ")));
    /* E-mail, téléphone et adresse n'arrivent qu'à partir de l'entretien : l'absence d'une coordonnée n'est jamais affichée comme « undefined » */
    var ct = []; if (c.email) ct.push("✉ " + c.email); if (c.phone) ct.push("☎ " + c.phone); if (c.address) ct.push(c.address);
    if (ct.length) d.appendChild(mk("p", "cvmeta", ct.join(" · ")));
    if (!c.email) d.appendChild(mk("p", "cvhint", T("E-mail, téléphone et adresse : visibles à partir de l'entretien.")));
    else if (!c.phone) d.appendChild(mk("p", "cvhint", T("Téléphone et adresse : visibles à partir de l'entretien.")));
    if (c.availability) d.appendChild(mk("p", "cvmeta", T("Disponible à partir de ") + c.availability));
    if (c.about) sec(T("Présentation"), [ln(c.about)]);
    sec(T("Formation"), (c.edu || []).map(function (x) { return ln([x.p, x.t, x.s].filter(Boolean).join(" · ")); }).concat(c.certStatus ? [ln(T(CERT[c.certStatus]))] : []));
    sec(T("Expérience"), (c.exp || []).map(function (x) { var b = mk("div"); b.appendChild(ln([x.p, x.r, x.o].filter(Boolean).join(" · "))); if (x.d) b.appendChild(mk("p", "cvsub", x.d)); return b; }));
    var lg = [ln(T("Allemand : ") + (T(GERMAN_L[c.german] || "") || c.german))].concat((c.langs || []).map(function (x) { return ln(x.l + " : " + (x.v === "native" ? T("Langue maternelle") : x.v)); }));
    sec(T("Langues"), lg);
    var sk = []; if (c.skills) sk.push(ln(c.skills)); if (c.license) sk.push(ln(T("Permis de conduire : ") + T(LIC[c.license])));
    sec(T("Compétences"), sk);
    if (c.interests) sec(T("Centres d'intérêt"), [ln(c.interests)]);
    d.appendChild(mk("p", "cvhint", T("Profil généré par CheckMyVisa à partir des informations saisies par le candidat. Non vérifié.")));
    return d;
  }
  function printCv(c) {
    var old = document.getElementById("cvPrint"); if (old) old.remove();
    var w = mk("div"); w.id = "cvPrint"; w.appendChild(cvSheet(c)); document.body.appendChild(w); document.body.classList.add("printing-cv");
    var done = function () { document.body.classList.remove("printing-cv"); w.remove(); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done); window.print();
  }
  /* Le dictionnaire de la page se charge après ce script : attendre qu'il soit prêt avant d'ouvrir un compte déjà connecté (sinon des textes restent en français). */
  function whenI18n(fn, n) { n = n || 0; if (LG === "fr" || (window.SI && window.SI.tr && window.SI.tr("Bienvenue")) || n > 40) fn(); else setTimeout(function () { whenI18n(fn, n + 1); }, 50); }
  function loadApps() {
    var box = $("aList"); box.textContent = "";
    Promise.all([api("GET", "/me/offers"), api("GET", "/me/applications")]).then(function (rs) {
      var d = rs[1]; box.textContent = ""; if (!d.ok) return;
      offerById = {}; if (rs[0].ok) rs[0].items.forEach(function (o) { offerById[o.id] = o; });
      cnt.apps = d.items.length; cnt.msg = d.items.some(function (x) { return x.messenger; }); renderSteps();
      if (!d.items.length) { box.appendChild(mk("p", "muted", "Aucune candidature pour le moment.")); return; }
      d.items.forEach(function (x) { var of = offerById[x.offerId]; x.match = of ? window.EmpMatch.match(x.candidate, of) : null; });
      if (sortByMatch) d.items.sort(function (a, b) { return ((b.match && b.match.score) || -1) - ((a.match && a.match.score) || -1); });
      var sb = mk("button", "btn secondary asort", sortByMatch ? "Trier par date" : "Trier par compatibilité"); sb.type = "button";
      sb.addEventListener("click", function () { sortByMatch = !sortByMatch; loadApps(); }); box.appendChild(sb);
      d.items.forEach(function (x) {
        var c = x.candidate, card = mk("article", "ocard acand");
        card.appendChild(mk("h3", "", c.firstName + " " + c.lastName));
        card.appendChild(mk("p", "muted", OT(occOf(x.offer.occupation)) + T(" · début ") + x.offer.start + T(" · reçue le ") + new Date(x.createdAt).toLocaleDateString(({en: "en-GB", ar: "ar", de: "de-DE", es: "es-ES", pt: "pt-PT", zh: "zh-CN"})[LG] || "fr-FR")));
        var dl = mk("dl", "fl");
        row(dl, "Nationalité", region(c.nationality)); row(dl, "Pays de résidence", region(c.country)); row(dl, "Allemand", T(GERMAN_L[c.german] || "") || c.german);
        card.appendChild(dl);
        if (x.match) card.appendChild(radarCard(x.match));
        var mail = mk("p");
        if (c.email) { var a = mk("a", "", "✉ " + c.email); a.href = "mailto:" + c.email + "?subject=" + encodeURIComponent("Ihre Bewerbung: " + (occOf(x.offer.occupation).title_de || "Ausbildung")); mail.appendChild(a); }
        else mail.appendChild(mk("span", "muted", "E-mail, téléphone et adresse : visibles à partir de l'entretien."));
        if (c.cvUrl && /^https:\/\//.test(c.cvUrl)) { if (mail.firstChild) mail.appendChild(document.createTextNode(" · ")); var cv = mk("a", "", "Voir le CV"); cv.href = c.cvUrl; cv.target = "_blank"; cv.rel = "noopener noreferrer nofollow"; mail.appendChild(cv); }
        card.appendChild(mail);
        var cvd = mk("details", "cvbox"); cvd.appendChild(mk("summary", "", "CV complet du candidat")); var sheet = cvSheet(c); cvd.appendChild(sheet);
        /* Photo à la demande : la liste ne la contient pas (réponses légères) ; chargée une fois, puis placée en tête du CV */
        if (!c.photo && c.hasPhoto) api("GET", "/me/applications/" + encodeURIComponent(x.id) + "/photo").then(function (pr) { if (pr && pr.ok && /^data:image\/jpeg;base64,/.test(pr.photo || "")) { c.photo = pr.photo; var im = mk("img", "cvphoto"); im.src = pr.photo; im.alt = ""; im.width = 96; im.height = 96; sheet.insertBefore(im, sheet.firstChild); } });
        var pb = mk("button", "btn secondary", "Imprimer / enregistrer en PDF"); pb.type = "button"; pb.addEventListener("click", function () { printCv(c); }); cvd.appendChild(pb); card.appendChild(cvd);
        var det = mk("details"); det.appendChild(mk("summary", "", "Message du candidat")); det.appendChild(mk("p", "txt", x.message));
        if (c.about) { det.appendChild(mk("h4", "", "Présentation")); det.appendChild(mk("p", "txt", c.about)); }
        card.appendChild(det);
        var lab = mk("label", "", "Étape de la candidature"), sel = mk("select");
        /* Seules l'étape actuelle et les suivantes autorisées sont proposées (le Worker refuse les sauts) */
        function fillSteps() { sel.textContent = ""; ASTEPS.forEach(function (s) { if (s[0] !== x.status && (NEXT_STEPS[x.status] || []).indexOf(s[0]) < 0) return; var op = mk("option", "", s[1]); op.value = s[0]; sel.appendChild(op); }); sel.value = x.status; sel.disabled = !(NEXT_STEPS[x.status] || []).length; }
        fillSteps(); lab.appendChild(sel); card.appendChild(lab);
        var ok = mk("p", "muted"); ok.setAttribute("aria-live", "polite"); card.appendChild(ok);
        var mw = mk("p", "muted"), mbtn = mk("button", "btn kovabtn", "Écrire au candidat (messagerie sécurisée Kova)"), mnote = mk("span", "muted"); mbtn.type = "button"; mbtn.insertBefore(kovaLogo(), mbtn.firstChild); mw.hidden = !x.messenger;
        mbtn.addEventListener("click", function () { openMessenger("/me/applications/" + x.id + "/messenger", mbtn, mnote); });
        mw.appendChild(mbtn); mw.appendChild(mnote); card.appendChild(mw);
        sel.addEventListener("change", function () {
          sel.disabled = true; ok.textContent = "";
          api("PATCH", "/me/applications/" + x.id, {status: sel.value}).then(function (r) { sel.disabled = false; if (r.ok) ok.textContent = "Étape enregistrée ✓ Le candidat la voit dans son espace."; else { sel.value = x.status; ok.textContent = msgOf(r); } if (r.ok) { x.status = r.status; mw.hidden = !r.messenger; fillSteps(); } });
        });
        box.appendChild(card);
      });
    });
  }

  function kovaLogo() { var i = document.createElement("img"); i.src = "images/kova-logo-64.png"; i.alt = ""; i.width = 22; i.height = 22; return i; }
  function openMessenger(path, btn, note) {
    var w = window.open("about:blank", "_blank"); btn.disabled = true; note.textContent = "";
    api("GET", path + "?lang=" + encodeURIComponent(document.documentElement.lang || "fr")).then(function (r) {
      btn.disabled = false;
      if (r && r.ok && r.url) { if (w) w.location.href = r.url; else location.href = r.url; }
      else { if (w) w.close(); note.textContent = msgOf(r); }
    });
  }
  $("bEdit").addEventListener("click", function () {
    if (!current) return; editing = true; document.body.classList.remove("authpg"); $("pwLab").hidden = true; var f = $("fNew"); f.classList.remove("signup");
    ["name", "legal", "register", "court", "chamber", "street", "zip", "city", "website", "sector", "about", "firstName", "lastName", "role", "email"].forEach(function (k) { f.elements[k].value = current[k] || ""; });
    renderOcc(current.occupations || []);
    [].forEach.call(f.querySelectorAll('input[name="support"]'), function (x) { x.checked = (current.support || []).indexOf(x.value) >= 0; });
    f.elements.consent.closest("label").hidden = true; $("bNew").textContent = "Enregistrer les modifications";
    show("pNew"); window.scrollTo(0, 0);
  });
  $("bOut").addEventListener("click", function () { key = ""; store(false, ""); location.reload(); });
  $("bDel").addEventListener("click", function () {
    if (!confirm(T("Supprimer définitivement le compte de l'entreprise et toutes ses données ?"))) return;
    api("DELETE", "/me").then(function (d) { if (d.ok) { key = ""; store(false, ""); alert("Compte supprimé."); location.reload(); } else alert(msgOf(d)); });
  });
  $("tabNew").addEventListener("click", function () { tab("new"); });
  $("tabKey").addEventListener("click", function () { tab("key"); });

  if (!ON) { $("eoff").hidden = false; tab("key"); }
  else { key = store(true); if (/^[0-9a-f]{48}$/.test(key)) whenI18n(open); else { key = ""; tab("key"); } }
})();
