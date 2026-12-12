/* Espace candidat Ausbildung : compte sans mot de passe, candidatures, suivi des étapes. Gratuit. Appelle le Worker « visa-employers » seulement si EMP_CONFIG.apiEnabled. */
(function () {
  "use strict";
  var CFG = window.EMP_CONFIG || {}, API = CFG.api || "", ON = !!CFG.apiEnabled;
  var T = function (s) { var v = window.SI && window.SI.tr && window.SI.tr(s); if (!v) return s; return (/^\s/.test(s) ? " " : "") + v.replace(/<[^>]*>/g, "") + (/\s$/.test(s) ? " " : ""); };
  var LG = (window.SI && window.SI.lang) || "fr", OT = function (o) { return (LG === "es" && o.title_es) || (LG === "pt" && o.title_pt) || (LG === "de" && o.title_de) || (LG === "zh" && o.title_zh) || (LG === "en" && o.title_en) || (LG === "ar" && o.title_ar) || o.title_fr; };
  var $ = function (id) { return document.getElementById(id); };
  var LS = "cand_key", key = "", editing = false, occ = [], current = null, target = null;
  var COUNTRIES = "AF ZA AL DZ DE AD AO AG SA AR AM AU AT AZ BS BH BD BB BE BZ BJ BT BY MM BO BA BW BR BN BG BF BI KH CM CA CV CF CL CN CY CO KM CG CD KR KP CR CI HR CU DK DJ DM EG AE EC ER ES EE SZ US ET FJ FI FR GA GM GE GH GR GD GT GN GQ GW GY HT HN HU IN ID IQ IR IE IS IL IT JM JP JO KZ KE KG KI XK KW LA LS LV LB LR LY LI LT LU MK MG MY MW MV ML MT MA MH MU MR MX FM MD MC MN ME MZ NA NR NP NI NE NG NO NZ OM UG UZ PK PW PS PA PG PY NL PE PH PL PT QA DO CZ RO GB RU RW KN SM VC LC SB SV WS ST SN RS SC SL SG SK SI SO SD SS LK SE CH SR SY TJ TW TZ TD TH TL TG TO TT TN TM TR TV UA UY VU VA VE VN YE ZM ZW".split(" ");
  /* Cas du séjour, d'après la nationalité (mêmes règles que la fiche métier, section F) */
  var EU = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH".split(" ");
  var FREE41 = "AU CA IL JP KR NZ GB US".split(" ");
  var GERMAN_L = {none: "aucune notion", A1: "A1", A2: "A2", B1: "B1", B2: "B2", C1: "C1", C2: "C2"};
  var STEPS = [["received", "Envoyée"], ["interview", "Entretien"], ["contract", "Contrat signé"], ["visa", "Visa"], ["arrived", "Arrivée"]];
  var STATUS_TXT = {received: "📥 Envoyée : l'entreprise l'examine.", interview: "💬 Entretien : l'entreprise souhaite vous rencontrer. Surveillez vos e-mails.", contract: "📝 Contrat de formation signé. Préparez votre visa.", visa: "🛂 Démarches de visa en cours.", arrived: "🎉 Arrivé en Allemagne. Bonne formation !", rejected: "❌ Non retenue. Ne vous découragez pas : postulez à d'autres offres.", withdrawn: "↩ Retirée par vous."};
  var FIELD = {firstName: "le prénom", lastName: "le nom", email: "l'e-mail", nationality: "la nationalité", country: "le pays où vous vivez", german: "le niveau d'allemand", cvUrl: "le lien du CV (https://…)", birthDate: "la date de naissance", photo: "la photo", phone: "le téléphone", availability: "la disponibilité", license: "le permis de conduire", certStatus: "la reconnaissance du diplôme", password: "le mot de passe (8 caractères minimum)", consent: "l'acceptation des conditions", message: "le message (50 caractères minimum)"};
  var ERR = {messenger_closed: "La messagerie n'est pas ouverte pour cette candidature.", messenger_unavailable: "La messagerie est momentanément indisponible. Réessayez plus tard.", login: "E-mail ou mot de passe incorrect.", email_taken: "Un compte existe déjà avec cet e-mail. Connectez-vous.", rate: "Trop d'essais. Réessayez dans un moment.", key: "Clé d'accès inconnue. Vérifiez-la, sans espace.", too_big: "Texte trop long.", origin: "Requête refusée.", not_configured: "Service indisponible pour le moment.", network: "Connexion impossible. Vérifiez votre connexion internet et réessayez.", offer_unavailable: "Cette offre n'est plus disponible.", already_applied: "Vous avez déjà postulé à cette offre.", contact_in_text: "Les textes ne doivent contenir ni e-mail ni numéro de téléphone. Vos coordonnées sont transmises à l'entreprise à partir de l'entretien ; avant, vous échangez par Kova.", too_many: "Vous avez déjà 20 candidatures en cours. Retirez-en une pour postuler ailleurs.", closed: "Cette candidature est déjà close.", not_found: "Candidature introuvable."};

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function region(code) { try { return new Intl.DisplayNames([LG], {type: "region"}).of(code) || code; } catch (e) { return code; } }
  function store(get, val) { try { if (get) return localStorage.getItem(LS) || ""; if (val) localStorage.setItem(LS, val); else localStorage.removeItem(LS); } catch (e) { /* stockage indisponible */ } return ""; }
  function show(id) {
    ["pNew", "pKey", "pOld", "pKeyShow", "pDash", "pApps", "pApply", "pCheck", "pCv"].forEach(function (x) { $(x).hidden = x !== id && !(x === "pApps" && id === "pDash") && !(x === "pApply" && id === "pDash" && target); });
    document.querySelector(".etabs").hidden = true; document.body.classList.toggle("authpg", ["pNew", "pKey", "pOld"].indexOf(id) >= 0 && !editing);
    $("pTarget").hidden = !$("tOffer").textContent || id === "pDash" || !!key;
  }
  function tab(which) { $("tabNew").setAttribute("aria-selected", String(which === "new")); $("tabKey").setAttribute("aria-selected", String(which !== "new")); show(which === "new" ? "pNew" : which === "old" ? "pOld" : "pKey") }
  function err(id, msg) { $(id).textContent = msg || ""; $(id).hidden = !msg; if (msg) $(id).scrollIntoView({block: "center", behavior: "smooth"}); }
  function api(method, path, body) {
    var h = {"Content-Type": "application/json"}; if (key) h.Authorization = "Bearer " + key;
    return fetch(API + path, {method: method, headers: h, body: body ? JSON.stringify(body) : undefined})
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .catch(function () { return {ok: false, error: "network"}; });
  }
  function msgOf(d) { if (d.error === "invalid" || d.error === "consent") return T("Vérifiez ") + T(FIELD[d.field || d.error] || "le formulaire") + "."; return T(ERR[d.error] || "Une erreur est survenue. Réessayez."); }
  function sid() { var a = new Uint8Array(8); crypto.getRandomValues(a); return "cand-" + Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function occOf(id) { return occ.filter(function (x) { return x.id === id; })[0] || {id: id, title_fr: id, title_de: ""}; }
  function row(dl, k, v) { if (!v) return; dl.appendChild(el("dt", "", k)); dl.appendChild(el("dd", "", v)); }
  function offerLine(o, company) { return OT(occOf(o.occupation)) + " · " + company + " · " + o.city + T(" · début ") + o.start; }

  /* Listes de pays, triées par nom en français */
  var sorted = COUNTRIES.map(function (c) { return [c, region(c)]; }).sort(function (a, b) { return a[1].localeCompare(b[1], LG); });
  ["nationality", "country"].forEach(function (n) { var s = $("fNew").elements[n]; sorted.forEach(function (c) { var op = el("option", "", c[1]); op.value = c[0]; s.appendChild(op); }); });

  function renderOcc(selected, main) {
    var box = $("occList"); box.textContent = "";
    occ.forEach(function (o) {
      var l = el("label", "ck"), i = el("input"); i.type = "checkbox"; i.name = "occupations"; i.value = o.id; i.checked = selected.indexOf(o.id) >= 0;
      l.appendChild(i); l.appendChild(document.createTextNode(" " + OT(o))); box.appendChild(l);
    });
    syncMain(main);
  }
  /* Métier principal : à choisir parmi les métiers cochés (les autres sont secondaires) ; vide = aucun en particulier */
  function syncMain(want) {
    var sel = $("mainOcc"), keep = want === undefined ? sel.value : want; sel.textContent = "";
    var none = el("option", "", T("Aucun en particulier")); none.value = ""; sel.appendChild(none);
    [].slice.call(document.querySelectorAll('#occList input[name="occupations"]:checked')).forEach(function (i) { var op = el("option", "", OT(occOf(i.value))); op.value = i.value; sel.appendChild(op); });
    sel.value = [].some.call(sel.options, function (o) { return o.value === keep; }) ? keep : "";
  }
  $("occList").addEventListener("change", function () { syncMain(); });

  /* ---------- Situation de séjour ---------- */
  function visaBox(nat) {
    var box = $("dVisa"); box.textContent = "";
    var t, p;
    if (EU.indexOf(nat) >= 0) { t = "Pas de visa"; p = "Avec votre nationalité (Union européenne, EEE ou Suisse), vous pouvez faire votre formation en Allemagne sans visa ni titre de séjour."; }
    else if (FREE41.indexOf(nat) >= 0) { t = "Visa facultatif"; p = "Avec votre nationalité, vous pouvez entrer en Allemagne sans visa et demander le titre de séjour pour la formation sur place, dans les 90 jours. Votre contrat de formation signé est indispensable."; }
    else { t = "Visa nécessaire"; p = "Avec votre nationalité, il faut un visa de formation professionnelle demandé à l'ambassade ou au consulat d'Allemagne avant le départ, avec votre contrat de formation signé."; }
    box.appendChild(el("h3", "", T("Votre situation : ") + T(t)));
    box.appendChild(el("p", "", T(p)));
    var links = el("p", "muted"), L = [["./guide-ausbildung.html", "Guide Ausbildung"], ["./view-dossier.html", "Aïcha : vos documents"], ["./view-entretien.html", "Saden : préparer l'entretien"], ["./view-joury.html", "Joury"]];
    L.forEach(function (x, i) { if (i) links.appendChild(document.createTextNode(" · ")); var a = el("a", "", x[1]); a.href = x[0]; links.appendChild(a); });
    box.appendChild(links);
    box.appendChild(el("small", "", "Information générale, à confirmer auprès de l'ambassade d'Allemagne de votre pays."));
  }

  /* ---------- Inscription et profil ---------- */
  /* CV : champs simples et lignes répétables (langues, formation, expérience) */
  var CVF = ["birthDate", "birthPlace", "city", "phone", "address", "availability", "license", "certStatus", "skills", "interests"];
  var LVL = [["native", "Langue maternelle"], ["A1", "A1"], ["A2", "A2"], ["B1", "B1"], ["B2", "B2"], ["C1", "C1"], ["C2", "C2"]];
  function mkRows(box, specs, max, addLabel) {
    var list = el("div", "rrows"), add = el("button", "btn secondary", T(addLabel)); add.type = "button"; box.appendChild(list); box.appendChild(add);
    function line(v) {
      var r = el("div", "rrow");
      specs.forEach(function (sp) {
        var lab = el("label", sp.wide ? "rwide" : "", T(sp.label)), c;
        if (sp.sel) { c = el("select"); sp.sel.forEach(function (o) { var op = el("option", "", T(o[1])); op.value = o[0]; c.appendChild(op); }); }
        else if (sp.area) { c = el("textarea"); c.rows = 2; c.maxLength = sp.max; }
        else { c = el("input"); c.maxLength = sp.max; if (sp.ph) c.placeholder = T(sp.ph); }
        c.dataset.k = sp.k; c.value = (v && v[sp.k]) || (sp.sel ? sp.sel[0][0] : ""); lab.appendChild(c); r.appendChild(lab);
      });
      var rm = el("button", "linkbtn", T("Retirer")); rm.type = "button"; rm.addEventListener("click", function () { list.removeChild(r); add.hidden = false; }); r.appendChild(rm); list.appendChild(r);
      add.hidden = list.children.length >= max;
    }
    add.addEventListener("click", function () { line(null); });
    return {
      get: function () { return [].slice.call(list.children).map(function (r) { var o = {}; [].slice.call(r.querySelectorAll("[data-k]")).forEach(function (c) { o[c.dataset.k] = (c.value || "").trim(); }); return o; }).filter(function (o) { return o[specs[0].k]; }); },
      set: function (arr) { list.textContent = ""; (arr || []).slice(0, max).forEach(line); if (!list.children.length) line(null); add.hidden = list.children.length >= max; }
    };
  }
  var boxes = {
    langs: mkRows($("rowsLangs"), [{k: "l", label: "Langue", max: 30, ph: "Ex. Arabe, Français, Anglais"}, {k: "v", label: "Niveau", sel: LVL}], 6, "Ajouter une langue"),
    edu: mkRows($("rowsEdu"), [{k: "t", label: "Diplôme ou formation", max: 100}, {k: "s", label: "Établissement", max: 100}, {k: "p", label: "Période", max: 40, ph: "Ex. 2013 – 2017"}, {k: "recog", label: "Reconnaissance du diplôme en Allemagne", sel: [["", "Non précisée"], ["todo", "Pas encore demandée"], ["progress", "En cours"], ["recognised", "Reconnu"], ["notneeded", "Non nécessaire"]]}, {k: "recogRef", label: "Référence du dossier (facultatif)", max: 80}, {k: "recogDate", label: "Date de décision (AAAA-MM)", max: 7, ph: "Ex. 2026-03"}], 5, "Ajouter une formation"),
    exp: mkRows($("rowsExp"), [{k: "r", label: "Poste ou stage", max: 100}, {k: "o", label: "Entreprise", max: 100}, {k: "p", label: "Période", max: 40, ph: "Ex. 03/2018 – 06/2020"}, {k: "d", label: "Missions principales (3 à 5 points)", max: 300, area: true, wide: true}], 5, "Ajouter une expérience")
  };
  boxes.langs.set([]); boxes.edu.set([]); boxes.exp.set([]);
  /* Le dictionnaire de la page se charge après ce script : attendre qu'il soit prêt avant d'ouvrir un compte déjà connecté (sinon des textes restent en français). */
  function whenI18n(fn, n) { n = n || 0; if (LG === "fr" || (window.SI && window.SI.tr && window.SI.tr("Bienvenue")) || n > 40) fn(); else setTimeout(function () { whenI18n(fn, n + 1); }, 50); }
  function read(f) {
    var o = {}; ["firstName", "lastName", "email", "nationality", "country", "german", "about", "cvUrl"].forEach(function (k) { o[k] = (f.elements[k].value || "").trim(); });
    o.email = o.email.toLowerCase(); if (o.cvUrl && !/^https?:\/\//i.test(o.cvUrl)) o.cvUrl = "https://" + o.cvUrl;
    o.occupations = [].slice.call(f.querySelectorAll('input[name="occupations"]:checked')).map(function (x) { return x.value; });
    o.mainOccupation = o.occupations.indexOf(f.elements.mainOccupation.value) >= 0 ? f.elements.mainOccupation.value : "";
    CVF.forEach(function (k) { o[k] = (f.elements[k].value || "").trim(); });
    o.langs = boxes.langs.get(); o.edu = boxes.edu.get(); o.exp = boxes.exp.get(); o.photo = photoData;
    return o;
  }
  function pwOk(p) { return typeof p === "string" && p.length >= 8 && p.length <= 128; }
  function check(o, f) {
    var req = editing ? ["firstName", "lastName", "email", "nationality", "country", "german"] : ["firstName", "lastName", "email"];
    for (var i = 0; i < req.length; i++) if (!o[req[i]]) return req[i];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o.email)) return "email";
    if (o.cvUrl && !/^https:\/\/[^\s]+\.[^\s]+/.test(o.cvUrl)) return "cvUrl";
    if (!editing && !pwOk(f.elements.password.value)) return "password";
    if (!editing && !f.elements.consent.checked) return "consent";
    return "";
  }
  $("fNew").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target, o = read(f), bad = check(o, f);
    if (bad) { err("errNew", T("Vérifiez ") + T(FIELD[bad]) + "."); var x = f.elements[bad]; if (x && x.focus) x.focus(); return; }
    if (!ON) { err("errNew", "Les comptes candidats ouvrent bientôt."); return; }
    err("errNew", ""); $("bNew").disabled = true;
    var p;
    if (editing) p = api("PATCH", "/cand/me", o);
    else { if (!f.dataset.sid) f.dataset.sid = sid(); o.sid = f.dataset.sid; o.consent = true; o.password = f.elements.password.value; p = api("POST", "/candidates", o); }
    p.then(function (d) {
      $("bNew").disabled = false;
      if (!d.ok) { err("errNew", msgOf(d)); return; }
      if (editing) { editing = false; f.classList.add("signup"); $("bNew").textContent = "Créer mon compte"; dash(d.candidate); return; }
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
    if (!ON) { err("errKey", "Les comptes candidats ouvrent bientôt."); return; }
    err("errKey", "");
    api("POST", "/cand/login", {email: em, password: pw}).then(function (d) {
      if (!d.ok) { err("errKey", msgOf(d)); return; }
      key = d.accessKey; store(false, key); f.elements.password.value = ""; open();
    });
  });
  $("fOld").addEventListener("submit", function (e) {
    e.preventDefault(); var v = (e.target.elements.key.value || "").replace(/\s+/g, "").toLowerCase();
    if (!/^[0-9a-f]{48}$/.test(v)) { err("errOld", T("La clé contient 48 caractères (chiffres et lettres a à f).")); return; }
    if (!ON) { err("errOld", "Les comptes candidats ouvrent bientôt."); return; }
    key = v; if (e.target.elements.remember.checked) store(false, key); err("errOld", ""); open();
  });
  /* Case des conditions non cochée : le message s'affiche à côté de la case (et non en haut de page), on y amène l'écran. */
  function consentWarn(f) {
    var box = f.querySelector(".consent"), m = $("errConsent");
    if (!m) { m = document.createElement("p"); m.id = "errConsent"; m.className = "eerr"; m.setAttribute("role", "alert"); box.parentNode.insertBefore(m, box.nextSibling); }
    m.textContent = T("Cochez d'abord l'acceptation des conditions."); m.hidden = false;
    box.scrollIntoView({block: "center"}); f.elements.consent.focus();
    f.elements.consent.addEventListener("change", function () { m.hidden = true; }, {once: true});
  }
  /* Connexion ou inscription avec Google : l'adresse est vérifiée par Google ; l'inscription demande l'acceptation des conditions. */
  window.AusGoogle.start(function (cred) {
    var isNew = !$("pNew").hidden, f = $("fNew"), m = (isNew ? $("pNew") : $("pKey")).querySelector(".gerr"), say = function (t) { m.textContent = t; m.hidden = !t; };
    say(""); if (!cred) { say(T("La connexion avec Google a échoué. Réessayez.")); return; }
    var body = {credential: cred};
    if (isNew) { if (!f.elements.consent.checked) { say(""); consentWarn(f); return; } body.consent = true; }
    api("POST", "/cand/google", body).then(function (d) {
      if (!d.ok) { say(d.error === "no_account" ? T("Aucun compte avec cette adresse Google. Cliquez sur « S'inscrire », cochez les conditions, puis recommencez.") : d.error === "google_invalid" ? T("La connexion avec Google a échoué. Réessayez.") : msgOf(d)); return; }
      key = d.accessKey; store(false, key); open();
    });
  });
  [].forEach.call(document.querySelectorAll(".pweye"), function (b) { b.addEventListener("click", function () { var i = b.parentNode.querySelector("input"); i.type = i.type === "password" ? "text" : "password"; }); });
  function kovaLogo() { var i = document.createElement("img"); i.src = "images/kova-logo-64.png"; i.alt = ""; i.width = 22; i.height = 22; return i; }
  function openMessenger(path, btn, note) {
    var w = window.open("about:blank", "_blank"); btn.disabled = true; note.textContent = "";
    api("GET", path + "?lang=" + encodeURIComponent(document.documentElement.lang || "fr")).then(function (r) {
      btn.disabled = false;
      if (r && r.ok && r.url) { if (w) w.location.href = r.url; else location.href = r.url; }
      else { if (w) w.close(); note.textContent = msgOf(r); }
    });
  }
  function open() { api("GET", "/cand/me").then(function (d) { if (!d.ok) { if (d.error === "key") { store(false, ""); key = ""; } tab("key"); err("errKey", msgOf(d)); return; } dash(d.candidate); }); }

  /* Métiers choisis dans l'outil « Choisir mon métier » : transmis dans l'adresse (#metiers=…), jamais envoyés avant votre accord */
  var pendingOcc = (/[#&]metiers=([a-z_,]+)/.exec(location.hash) || [0, ""])[1].split(",").filter(Boolean).slice(0, 14);
  function bridgeOcc(u) {
    var box = $("dOccBridge"), ids = pendingOcc.filter(function (id) { return occ.some(function (o) { return o.id === id; }) && (u.occupations || []).indexOf(id) < 0; });
    box.hidden = !ids.length; if (!ids.length) return;
    $("dOccNames").textContent = ids.map(function (id) { return OT(occOf(id)); }).join(", ");
    $("bOccAdd").onclick = function () {
      $("bOccAdd").disabled = true;
      api("PATCH", "/cand/me", {occupations: (u.occupations || []).concat(ids).slice(0, 14)}).then(function (d) {
        $("bOccAdd").disabled = false; if (!d.ok) { box.hidden = true; return; }
        pendingOcc = []; try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignoré */ }
        current = d.candidate; dash(d.candidate); $("dOccDone").hidden = false;
      });
    };
  }
  function dash(u) {
    current = u; show("pDash"); window.scrollTo(0, 0);
    $("dName").textContent = T("Bonjour ") + u.firstName;
    var dl = $("dInfo"); dl.textContent = "";
    row(dl, T("Nom"), u.firstName + " " + u.lastName); row(dl, T("E-mail"), u.email);
    row(dl, T("Nationalité"), region(u.nationality)); row(dl, T("Pays"), region(u.country)); row(dl, T("Allemand"), T(GERMAN_L[u.german] || "") || u.german);
    row(dl, T("Ville"), u.city); row(dl, T("Naissance"), [u.birthDate, u.birthPlace].filter(Boolean).join(" · ")); row(dl, T("Téléphone"), u.phone);
    row(dl, T("Langues"), (u.langs || []).map(function (x) { return x.l + " (" + (x.v === "native" ? T("Langue maternelle") : x.v) + ")"; }).join(", "));
    row(dl, T("Formation"), (u.edu || []).map(function (x) { return [x.t, x.s, x.p].filter(Boolean).join(", "); }).join(" ; "));
    row(dl, T("Expérience"), (u.exp || []).map(function (x) { return [x.r, x.o, x.p].filter(Boolean).join(", "); }).join(" ; "));
    row(dl, T("Compétences"), u.skills);
    var mainOc = (u.occupations || []).indexOf(u.mainOccupation) >= 0 ? u.mainOccupation : (u.occupations || [])[0];
    row(dl, T("Métier principal"), mainOc ? OT(occOf(mainOc)) : "");
    row(dl, T("Métiers secondaires"), (u.occupations || []).filter(function (id) { return id !== mainOc; }).map(function (id) { return OT(occOf(id)); }).join(", "));
    bridgeOcc(u);
    row(dl, "CV", u.cvUrl);
    $("dTodo").hidden = !!(u.nationality && u.country && u.german);
    if (u.nationality) visaBox(u.nationality); else $("dVisa").textContent = "";
    if (target) { $("apOffer").textContent = offerLine(target, target.company.name); $("fApply").reset(); err("errApply", ""); }
    loadApps(); loadHist();
  }
  /* Photo : recadrée en carré et réduite sur l'appareil (JPEG), jamais envoyée en grand format */
  var photoData = "";
  function setPhoto(v) { photoData = v || ""; var im = $("photoPrev"); im.hidden = !photoData; if (photoData) im.src = photoData; $("photoDel").hidden = !photoData; }
  $("photoDel").addEventListener("click", function () { setPhoto(""); $("photoIn").value = ""; });
  /* Recadrage : l'image se déplace sous un cadre carré (souris, doigt ou flèches) et se zoome (curseur ou + / −) ; le résultat est un JPEG 320×320 */
  var crop = {img: null, zoom: 1, ox: 0, oy: 0}, CV_S = 280;
  function cropBase() { return CV_S / Math.min(crop.img.width, crop.img.height); }
  function cropClamp() {
    var k = cropBase() * crop.zoom, w = crop.img.width * k, h = crop.img.height * k;
    crop.ox = Math.min(0, Math.max(CV_S - w, crop.ox)); crop.oy = Math.min(0, Math.max(CV_S - h, crop.oy));
  }
  function cropDraw(c, S) {
    var x = c.getContext("2d"), k = cropBase() * crop.zoom * (S / CV_S);
    x.fillStyle = "#fff"; x.fillRect(0, 0, S, S); x.drawImage(crop.img, crop.ox * (S / CV_S), crop.oy * (S / CV_S), crop.img.width * k, crop.img.height * k);
  }
  function cropRender() { cropClamp(); cropDraw($("pcCanvas"), CV_S); }
  function cropZoom(z, cx, cy) {
    z = Math.min(3, Math.max(1, z)); var old = cropBase() * crop.zoom; cx = cx == null ? CV_S / 2 : cx; cy = cy == null ? CV_S / 2 : cy;
    var px = (cx - crop.ox) / old, py = (cy - crop.oy) / old; crop.zoom = z; var k = cropBase() * z; crop.ox = cx - px * k; crop.oy = cy - py * k; $("pcZoom").value = z; cropRender();
  }
  function cropOpen(img) {
    crop.img = img; crop.zoom = 1; var k = cropBase(); crop.ox = (CV_S - img.width * k) / 2; crop.oy = (CV_S - img.height * k) / 2; $("pcZoom").value = 1;
    $("photoCrop").hidden = false; cropRender(); $("pcCanvas").focus();
  }
  function cropClose() { $("photoCrop").hidden = true; crop.img = null; $("photoIn").value = ""; }
  (function () {
    var cv = $("pcCanvas"), drag = null;
    cv.addEventListener("pointerdown", function (e) { drag = {x: e.clientX, y: e.clientY, ox: crop.ox, oy: crop.oy}; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignoré */ } });
    cv.addEventListener("pointermove", function (e) { if (!drag || !crop.img) return; var r = cv.getBoundingClientRect(), f = CV_S / r.width; crop.ox = drag.ox + (e.clientX - drag.x) * f; crop.oy = drag.oy + (e.clientY - drag.y) * f; cropRender(); });
    ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function () { drag = null; }); });
    cv.addEventListener("wheel", function (e) { if (!crop.img) return; e.preventDefault(); var r = cv.getBoundingClientRect(); cropZoom(crop.zoom + (e.deltaY < 0 ? 0.1 : -0.1), (e.clientX - r.left) * CV_S / r.width, (e.clientY - r.top) * CV_S / r.height); }, {passive: false});
    cv.addEventListener("keydown", function (e) {
      if (!crop.img) return; var st = e.shiftKey ? 20 : 6, h = true;
      if (e.key === "ArrowLeft") crop.ox += st; else if (e.key === "ArrowRight") crop.ox -= st; else if (e.key === "ArrowUp") crop.oy += st; else if (e.key === "ArrowDown") crop.oy -= st;
      else if (e.key === "+" || e.key === "=") cropZoom(crop.zoom + 0.1); else if (e.key === "-" || e.key === "_") cropZoom(crop.zoom - 0.1); else if (e.key === "Escape") { cropClose(); return; } else h = false;
      if (h) { e.preventDefault(); cropRender(); }
    });
    $("pcZoom").addEventListener("input", function () { cropZoom(+this.value); });
    $("pcCancel").addEventListener("click", cropClose);
    $("pcOk").addEventListener("click", function () {
      if (!crop.img) return; var S = 320, c = document.createElement("canvas"); c.width = S; c.height = S; cropDraw(c, S);
      var q = 0.85, d = c.toDataURL("image/jpeg", q); while (d.length > 55000 && q > 0.4) { q -= 0.1; d = c.toDataURL("image/jpeg", q); }
      if (d.length > 55000) { err("errNew", T("Photo trop lourde. Choisissez-en une autre.")); return; }
      err("errNew", ""); setPhoto(d); cropClose(); $("photoDel").focus();
    });
  })();
  $("photoIn").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    var rd = new FileReader(), img = new Image();
    img.onload = function () { if (img.width < 40 || img.height < 40) { err("errNew", T("Photo illisible. Choisissez-en une autre.")); return; } err("errNew", ""); cropOpen(img); };
    img.onerror = function () { err("errNew", T("Photo illisible. Choisissez-en une autre.")); };
    rd.onerror = img.onerror; rd.onload = function () { img.src = rd.result; }; rd.readAsDataURL(f);
  });

  /* Vérification puis génération du CV (aperçu et PDF) */
  var cvSrc = "dash", cvForm = null;
  var CL = window.CvLabels;
  var cvLangNow = "";
  /* Le CV est généré dans la langue choisie (allemand, anglais ou français), indépendante de celle de l'interface ; les textes saisis ne sont pas traduits */
  function cvData(src) { return src === "form" ? Object.assign({}, current || {}, read($("fNew"))) : current; }
  function cvDoc(c, lang) {
    lang = CL.norm(lang) || CL.pick(c.cvLang, LG); function L(k, sub) { return CL.t(lang, k, sub); }
    var d = el("div", "cvdoc"), side = el("aside", "cvside"), main = el("div", "cvmain");
    d.lang = lang; d.dir = "ltr"; d.setAttribute("data-no-i18n", "");
    function sec(box, title, nodes) { if (!nodes.length) return; var s = el("section"); s.appendChild(el("h2", "", title)); nodes.forEach(function (n) { s.appendChild(n); }); box.appendChild(s); }
    function ln(t) { return el("p", "", t); }
    if (c.photo) { var im = el("img", "cvphoto"); im.src = c.photo; im.alt = ""; im.width = 120; im.height = 120; side.appendChild(im); }
    var ct = [ln(c.email)]; if (c.phone) ct.push(ln(c.phone)); if (c.address) ct.push(ln(c.address)); if (c.city) ct.push(ln(c.city + (c.country ? ", " + CL.region(lang, c.country) : "")));
    sec(side, L("contact"), ct);
    var lg = []; if (c.german) lg.push(ln(L("german") + CL.level(lang, c.german))); (c.langs || []).forEach(function (x) { lg.push(ln(x.l + " : " + (x.v === "native" ? L("native") : x.v))); });
    sec(side, L("languages"), lg);
    var sk = []; if (c.skills) sk.push(ln(c.skills)); if (c.license) sk.push(ln(L("licence") + L("lic", c.license)));
    sec(side, L("skills"), sk);
    if (c.interests) sec(side, L("interests"), [ln(c.interests)]);
    main.appendChild(el("h1", "", c.firstName + " " + c.lastName));
    var who = []; if (c.birthDate) who.push(L("born") + CL.date(lang, c.birthDate) + (c.birthPlace ? L("bornIn") + c.birthPlace : ""));
    if (c.nationality) who.push(L("nationality") + CL.region(lang, c.nationality)); if (c.availability) who.push(L("available") + c.availability);
    if (who.length) main.appendChild(el("p", "cvsub", who.join(" · ")));
    main.appendChild(el("p", "cvgoal", L("goal")));
    if (c.about) sec(main, L("about"), [ln(c.about)]);
    sec(main, L("education"), (c.edu || []).map(function (x) { return ln(CL.eduLine(lang, x)); }).concat(c.certStatus ? [ln(L("cert", c.certStatus))] : []));
    sec(main, L("experience"), (c.exp || []).map(function (x) { var b = el("div"); b.appendChild(ln([x.p, x.r, x.o].filter(Boolean).join(" · "))); if (x.d) b.appendChild(el("p", "cvtask", x.d)); return b; }));
    d.appendChild(side); d.appendChild(main); return d;
  }
  function openCheck(src) {
    cvSrc = src; var c = cvData(src), ul = $("chkList"); ul.textContent = ""; err("errCheck", "");
    var items = [
      ["Prénom, nom et e-mail", !!(c.firstName && c.lastName && c.email), true], ["Nationalité", !!c.nationality, true], ["Pays où vous vivez", !!c.country, true], ["Niveau d'allemand", !!c.german, true],
      ["Date et lieu de naissance", !!(c.birthDate && c.birthPlace), false], ["Ville et téléphone", !!(c.city && c.phone), false], ["Au moins une langue", !!(c.langs && c.langs.length), false],
      ["Au moins une formation", !!(c.edu && c.edu.length), false], ["Au moins une expérience ou un stage", !!(c.exp && c.exp.length), false], ["Compétences", !!c.skills, false], ["Photo (facultative)", !!c.photo, false]
    ], ok = true;
    items.forEach(function (it) {
      var li = el("li", it[1] ? "ok" : it[2] ? "ko" : "tip", (it[1] ? "✓ " : it[2] ? "✗ " : "○ ") + T(it[0]) + (it[1] ? "" : it[2] ? " — " + T("obligatoire") : " — " + T("conseillé")));
      if (!it[1] && it[2]) ok = false; ul.appendChild(li);
    });
    $("bCvGo").disabled = !ok; show("pCheck"); window.scrollTo(0, 0);
  }
  /* Nombre de pages A4 : le CV est mesuré dans une copie hors écran à la largeur d'une page (210 mm), avec la mise en page d'impression */
  function cvPages(c, lang) {
    var m = el("div", "cvmeasure"); m.setAttribute("aria-hidden", "true"); m.appendChild(cvDoc(c, lang)); document.body.appendChild(m);
    var r = m.getBoundingClientRect(), pages = r.width ? Math.max(1, Math.ceil(r.height / (r.width * 297 / 210) - 0.02)) : 1; m.remove(); return pages;
  }
  function cvWarn(c, lang) { var n = cvPages(c, lang), w = $("cvPageWarn"); w.textContent = n > 2 ? T("Votre CV dépasse deux pages A4. Raccourcissez les textes : une candidature d'Ausbildung est lue en quelques minutes.") : n > 1 ? T("Votre CV dépasse une page A4. C'est accepté, mais un CV d'Ausbildung tient en général sur 1 ou 2 pages : raccourcissez les textes si possible.") : ""; w.hidden = n < 2; }
  /* Nom du fichier PDF : le navigateur reprend le titre de la page, « CV_Nom_Prénom » sans accents ni espaces */
  function cvTitle(c) { return "CV_" + [c.lastName, c.firstName].filter(Boolean).join("_").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, ""); }
  function renderCv(c) { cvLangNow = CL.pick(c.cvLang, LG); $("cvLangSel").value = cvLangNow; $("cvOut").textContent = ""; $("cvOut").appendChild(cvDoc(c, cvLangNow)); cvWarn(c, cvLangNow); show("pCv"); window.scrollTo(0, 0); }
  $("cvLangSel").addEventListener("change", function () {
    cvLangNow = CL.norm(this.value) || cvLangNow; $("cvOut").textContent = ""; $("cvOut").appendChild(cvDoc(current, cvLangNow)); cvWarn(current, cvLangNow);
    if (current && current.cvLang !== cvLangNow) api("PATCH", "/cand/me", {cvLang: cvLangNow}).then(function (d) { if (d.ok) current = d.candidate; }); /* mémorisée : le CV envoyé aux entreprises suit ce choix */
  });
  $("bGenCv").addEventListener("click", function () { openCheck("form"); });
  $("bCv").addEventListener("click", function () { openCheck("dash"); });
  $("bCvFix").addEventListener("click", function () { if (cvSrc === "form") show("pNew"); else $("bEdit").click(); });
  $("bCvBack").addEventListener("click", function () { dash(current); });
  $("bCvGo").addEventListener("click", function () {
    if (cvSrc === "dash") { renderCv(current); return; }
    var f = $("fNew"), o = read(f); $("bCvGo").disabled = true; err("errCheck", "");
    api("PATCH", "/cand/me", o).then(function (d) {
      $("bCvGo").disabled = false;
      if (!d.ok) { err("errCheck", msgOf(d)); return; }
      current = d.candidate; editing = false; f.classList.add("signup"); $("bNew").textContent = "Créer mon compte"; renderCv(current);
    });
  });
  $("bCvPdf").addEventListener("click", function () {
    var old = $("cvPrint"); if (old) old.remove();
    var w = el("div"); w.id = "cvPrint"; w.lang = cvLangNow; w.setAttribute("data-no-i18n", ""); w.appendChild(cvDoc(current, cvLangNow)); w.firstChild.style.minHeight = (cvPages(current, cvLangNow) * 273) + "mm"; /* la colonne colorée couvre toutes les pages */ document.body.appendChild(w); document.body.classList.add("printing-cv");
    var title = document.title; document.title = cvTitle(current);
    var done = function () { document.body.classList.remove("printing-cv"); w.remove(); document.title = title; window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done); window.print();
  });

  $("bEdit").addEventListener("click", function () {
    if (!current) return; editing = true; document.body.classList.remove("authpg"); $("pwLab").hidden = true; var f = $("fNew"); f.classList.remove("signup");
    ["firstName", "lastName", "email", "nationality", "country", "german", "about", "cvUrl"].forEach(function (k) { f.elements[k].value = current[k] || ""; });
    CVF.forEach(function (k) { f.elements[k].value = current[k] || ""; }); boxes.langs.set(current.langs); boxes.edu.set(current.edu); boxes.exp.set(current.exp); setPhoto(current.photo || "");
    renderOcc(current.occupations || [], current.mainOccupation || ""); f.querySelector(".consent").hidden = true; $("bNew").textContent = "Enregistrer";
    document.querySelector(".etabs").hidden = true; ["pDash", "pApps", "pApply", "pKey"].forEach(function (x) { $(x).hidden = true; }); $("pNew").hidden = false; window.scrollTo(0, 0);
  });
  $("bOut").addEventListener("click", function () { key = ""; store(false, ""); location.href = location.pathname; });
  $("bDel").addEventListener("click", function () {
    if (!confirm(T("Supprimer votre compte et toutes vos candidatures ? Cette action est définitive."))) return;
    api("DELETE", "/cand/me").then(function (d) { if (d.ok) { key = ""; store(false, ""); alert("Compte supprimé."); location.href = location.pathname; } else alert(msgOf(d)); });
  });

  /* ---------- Candidature ---------- */
  /* Lettre de motivation type : écrite dans le champ du message ; remplace seulement un champ vide ou encore intact (jamais le texte du candidat) */
  var lastLetter = "";
  $("bLetter").addEventListener("click", function () {
    var ta = $("fApply").elements.message, msg = $("letterMsg"), cur = ta.value.trim();
    if (!current || !target || !window.CoverLetter) return;
    if (cur && cur !== lastLetter) { msg.textContent = T("Votre message contient déjà du texte : videz le champ pour générer une lettre type."); return; }
    var lang = $("letterLang").value, job = occOf(target.occupation);
    var country = ""; try { country = current.country ? new Intl.DisplayNames([lang], {type: "region"}).of(current.country) : ""; } catch (x) { /* ignoré */ }
    lastLetter = window.CoverLetter.build(lang, current, target, {job: job["title_" + lang] || job.title_de || job.title_fr || "", country: country});
    ta.value = lastLetter; msg.textContent = T("Lettre générée. Relisez-la, complétez-la avec vos propres mots, puis envoyez."); ta.focus();
  });
  $("fApply").addEventListener("submit", function (e) {
    e.preventDefault(); var msg = (e.target.elements.message.value || "").trim();
    if (msg.length < 50) { err("errApply", T("Vérifiez ") + T(FIELD.message) + "."); return; }
    $("bApply").disabled = true;
    api("POST", "/cand/me/applications", {offerId: target.id, message: msg}).then(function (d) {
      $("bApply").disabled = false;
      if (!d.ok) { err("errApply", msgOf(d)); return; }
      target = null; history.replaceState(null, "", location.pathname); $("pApply").hidden = true; loadApps(true, d.application);
    });
  });
  $("bApplyCancel").addEventListener("click", function () { target = null; history.replaceState(null, "", location.pathname); $("pApply").hidden = true; });

  function timeline(a) {
    var ol = el("ol", "tl"), idx = -1;
    STEPS.forEach(function (s, i) { if (a.history.some(function (h) { return h.status === s[0]; }) || a.status === s[0]) idx = Math.max(idx, i); });
    if (a.status !== "rejected" && a.status !== "withdrawn") idx = Math.max(idx, STEPS.map(function (s) { return s[0]; }).indexOf(a.status));
    STEPS.forEach(function (s, i) { var li = el("li", i < idx ? "done" : i === idx ? "now" : "", T(s[1])); if (i === idx) li.setAttribute("aria-current", "step"); ol.appendChild(li); });
    return ol;
  }
  /* Offres qui correspondent au profil : offres publiques des métiers du candidat (6 au plus), classées localement */
  var REASON = {occ_main: "Votre métier principal", occ_second: "L'un de vos métiers secondaires", occ_other: "Autre métier que les vôtres", german_ok: "Niveau d'allemand suffisant", german_1: "Niveau d'allemand : un niveau en dessous", german_2: "Niveau d'allemand : deux niveaux ou plus en dessous", avail_ok: "Disponible à temps", avail_late: "Disponible avec un léger retard", avail_far: "Disponible trop tard", cert_ok: "Diplôme reconnu", cert_progress: "Reconnaissance du diplôme en cours", cert_todo: "Reconnaissance du diplôme à demander"};
  /* Historique du CV : 5 dernières versions (Worker), enregistrement manuel et restauration */
  var LANG_NAME = {de: "Deutsch", en: "English", fr: "Français"};
  function dateOf(t) { return new Date(t).toLocaleDateString(({en: "en-GB", ar: "ar", de: "de-DE", es: "es-ES", pt: "pt-PT", zh: "zh-CN"})[LG] || "fr-FR"); }
  function loadHist() {
    api("GET", "/cand/me/cv-versions").then(function (d) {
      var ul = $("dHistL"); ul.textContent = ""; if (!d.ok) return;
      if (!d.items.length) ul.appendChild(el("li", "muted", T("Aucune version enregistrée pour le moment.")));
      d.items.forEach(function (v, i) {
        var li = el("li", "mitem"); li.appendChild(el("strong", "", dateOf(v.at))); li.appendChild(el("span", "muted", " · " + (LANG_NAME[v.lang] || T("langue non précisée")) + " · " + (v.occupations || []).length + T(" métier(s)") + (v.photo ? T(" · avec photo") : "")));
        var b = el("button", "btn secondary", T("Restaurer cette version")); b.type = "button";
        b.addEventListener("click", function () {
          if (!confirm(T("Restaurer cette version ? Vos informations de CV actuelles seront remplacées (la version actuelle est d'abord gardée). Vos candidatures déjà envoyées ne changent pas."))) return;
          b.disabled = true; api("POST", "/cand/me/cv-versions/" + v.id + "/restore").then(function (r) {
            if (!r.ok) { b.disabled = false; $("dHistMsg").textContent = msgOf(r); return; }
            current = r.candidate; dash(current); $("dHist").open = true; $("dHistMsg").textContent = T("Version restaurée ✓");
          });
        });
        li.appendChild(el("br")); li.appendChild(b); ul.appendChild(li);
      });
    });
  }
  $("bHistSave").addEventListener("click", function () {
    $("bHistSave").disabled = true;
    api("POST", "/cand/me/cv-versions").then(function (r) {
      $("bHistSave").disabled = false; $("dHistMsg").textContent = r.ok ? T(r.created ? "Version enregistrée ✓" : "Aucun changement depuis la dernière version.") : msgOf(r); if (r.ok) loadHist();
    });
  });
  var matchSeq = 0;
  function loadMatch(applied) {
    var sec = $("dMatch"), seq = ++matchSeq, u = current; if (!u || !window.CandMatch) { sec.hidden = true; return; }
    var occs = (u.occupations || []).slice(0, 6), urls = occs.length ? occs.map(function (o) { return API + "/offers?occupation=" + encodeURIComponent(o); }) : [API + "/offers"];
    Promise.all(urls.map(function (x) { return fetch(x).then(function (r) { return r.json(); }).then(function (d) { return d.ok ? d.items || [] : []; }).catch(function () { return []; }); })).then(function (lists) {
      if (seq !== matchSeq) return; var seen = {}, all = []; lists.forEach(function (l) { l.forEach(function (o) { if (!seen[o.id]) { seen[o.id] = 1; all.push(o); } }); });
      var top = window.CandMatch.rank(u, all, applied).slice(0, 5), ol = $("dMatchL"); ol.textContent = ""; sec.hidden = !top.length;
      top.forEach(function (r) {
        var li = el("li", "mitem"), o = r.offer, why = r.items.filter(function (i) { return REASON[i.code]; }).map(function (i) { return T(REASON[i.code]); });
        li.appendChild(el("strong", "", offerLine(o, o.company.name))); li.appendChild(el("span", "mscore", r.score === null ? "" : " — " + r.score + " %"));
        if (why.length) li.appendChild(el("p", "muted", why.join(" · ")));
        var a = el("a", "btn secondary", T("Voir l'offre et postuler")); a.href = "./ausbildung-candidat-espace.html?offre=" + o.id; li.appendChild(a); ol.appendChild(li);
      });
    });
  }
  function loadApps(justSent, sent) {
    var box = $("aList"); box.textContent = T("Chargement…");
    api("GET", "/cand/me/applications").then(function (d) {
      box.textContent = ""; if (!d.ok) { box.appendChild(el("p", "eerr", msgOf(d))); return; }
      /* la liste serveur peut mettre jusqu'à une minute à montrer une candidature toute neuve : on affiche celle que le serveur vient de confirmer */
      d.items = d.items || []; if (sent && sent.id && !d.items.some(function (x) { return x.id === sent.id; })) d.items.unshift(sent);
      loadMatch((d.items || []).filter(function (x) { return x.status !== "withdrawn"; }).map(function (x) { return x.offerId || (x.offer && x.offer.id); }).filter(Boolean));
      if (justSent) box.appendChild(el("p", "okmsg", "Candidature envoyée ✓ L'entreprise peut voir votre CV. Suivez sa réponse ici."));
      if (!d.items.length) { var p = el("p", "muted", "Aucune candidature pour le moment. "); var a = el("a", "", "Voir les offres"); a.href = "./ausbildung-offres.html"; p.appendChild(a); box.appendChild(p); return; }
      d.items.forEach(function (x) {
        var card = el("article", "ocard");
        card.appendChild(el("h3", "", OT(occOf(x.offer.occupation))));
        card.appendChild(el("p", "muted", x.offer.companyName + " · " + x.offer.city + T(" · début ") + x.offer.start + T(" · envoyée le ") + new Date(x.createdAt).toLocaleDateString(({en: "en-GB", ar: "ar", de: "de-DE", es: "es-ES", pt: "pt-PT", zh: "zh-CN"})[LG] || "fr-FR")));
        if (x.cvInfo) card.appendChild(el("p", "muted", T("CV envoyé le ") + dateOf(x.cvInfo.at) + (LANG_NAME[x.cvInfo.lang] ? " · " + LANG_NAME[x.cvInfo.lang] : "")));
        card.appendChild(timeline(x));
        card.appendChild(el("p", "ost " + x.status, T(STATUS_TXT[x.status] || "") || x.status));
        if (x.status === "contract" || x.status === "visa") { var pv = el("p", "muted"); var av = el("a", "", "Préparer mon dossier de visa avec Aïcha"); av.href = "./view-dossier.html"; pv.appendChild(av); card.appendChild(pv); }
        if (x.messenger) {
          var mp = el("p", "muted"), mb = el("button", "btn kovabtn", "Écrire à l'entreprise (messagerie sécurisée Kova)"), mn = el("span", "muted"); mb.type = "button"; mb.insertBefore(kovaLogo(), mb.firstChild);
          mb.addEventListener("click", function () { openMessenger("/cand/me/applications/" + x.id + "/messenger", mb, mn); });
          mp.appendChild(mb); mp.appendChild(mn); card.appendChild(mp);
          card.appendChild(el("p", "muted", "Messagerie privée ouverte parce que l'entreprise a accepté votre candidature. Elle se ferme si la candidature est refusée, retirée ou terminée. Rien d'autre n'y est relié."));
        }
        var det = el("details"); det.appendChild(el("summary", "", "Mon message")); det.appendChild(el("p", "txt", x.message)); card.appendChild(det);
        if (["received", "interview", "contract", "visa"].indexOf(x.status) >= 0) {
          var bar = el("div", "ebtns"), b = el("button", "btn secondary", "Retirer ma candidature"); b.type = "button";
          b.addEventListener("click", function () { if (confirm(T("Retirer cette candidature ? L'entreprise ne la verra plus."))) api("POST", "/cand/me/applications/" + x.id + "/withdraw").then(function (r) { if (r.ok) loadApps(); else alert(msgOf(r)); }); });
          bar.appendChild(b); card.appendChild(bar);
        }
        box.appendChild(card);
      });
    });
  }

  /* ---------- Démarrage ---------- */
  $("tabNew").addEventListener("click", function () { tab("new"); });
  $("tabKey").addEventListener("click", function () { tab("key"); });
  $("goSignup").addEventListener("click", function () { tab("new"); window.scrollTo(0, 0); });
  $("goLogin").addEventListener("click", function () { tab("key"); window.scrollTo(0, 0); });
  $("goOld").addEventListener("click", function () { tab("old"); window.scrollTo(0, 0); });
  $("goNew2").addEventListener("click", function () { tab("key"); window.scrollTo(0, 0); });
  function start() {
    var m = /[?&]offre=([0-9a-f]{20})/.exec(location.search);
    var go = function () { key = store(true); if (key && /^[0-9a-f]{48}$/.test(key)) whenI18n(open); else tab("key"); };
    if (!m) { go(); return; }
    fetch(API + "/offers/" + m[1]).then(function (r) { return r.json(); }).then(function (d) {
      if (d.ok) { target = d.offer; $("tOffer").textContent = offerLine(target, target.company.name); }
      else { $("tOffer").textContent = ERR.offer_unavailable; $("tHint").hidden = true; $("pTarget").hidden = false; }
      go();
    }).catch(go);
  }
  fetch("./ausbildung/data/occupations.json").then(function (r) { return r.json(); }).then(function (d) { occ = d.occupations || []; renderOcc([]); })
    .catch(function () { $("occList").textContent = "Impossible de charger la liste des métiers. Rechargez la page."; })
    .then(function () { if (ON) start(); else { $("eoff").hidden = false; tab("key"); } });
})();
