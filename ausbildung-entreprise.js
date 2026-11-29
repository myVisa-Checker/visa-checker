/* Espace entreprise Ausbildung : inscription, clé d'accès, tableau de bord. Appelle le Worker « visa-employers » seulement si EMP_CONFIG.apiEnabled. */
(function () {
  "use strict";
  var CFG = window.EMP_CONFIG || {}, API = CFG.api || "", ON = !!CFG.apiEnabled;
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
  var FIELD = {name: "le nom de l'entreprise", legal: "la forme juridique", register: "le numéro au registre (ex. HRB 12345)", chamber: "la chambre compétente", street: "la rue", zip: "le code postal (5 chiffres)", city: "la ville", website: "le site internet (https://…)", occupations: "au moins un métier", firstName: "le prénom", lastName: "le nom", email: "l'e-mail", consent: "l'acceptation des conditions"};
  var ERR = {email_taken: "Un compte existe déjà avec cet e-mail.", rate: "Trop d'essais. Réessayez dans un moment.", key: "Clé d'accès inconnue. Vérifiez-la, sans espace.", too_big: "Texte trop long.", origin: "Requête refusée.", not_configured: "Service indisponible pour le moment.", network: "Connexion impossible. Vérifiez votre connexion internet et réessayez."};

  function store(get, val) { try { if (get) return localStorage.getItem(LS) || ""; if (val) localStorage.setItem(LS, val); else localStorage.removeItem(LS); } catch (e) { /* stockage indisponible */ } return ""; }
  function show(id) { ["pNew", "pKey", "pKeyShow", "pDash"].forEach(function (x) { $(x).hidden = x !== id; }); document.querySelector(".etabs").hidden = id === "pKeyShow" || id === "pDash"; }
  function tab(which) { $("tabNew").setAttribute("aria-selected", String(which === "new")); $("tabKey").setAttribute("aria-selected", String(which === "key")); show(which === "new" ? "pNew" : "pKey"); }
  function err(el, msg) { $(el).textContent = msg || ""; $(el).hidden = !msg; if (msg) $(el).scrollIntoView({block: "center", behavior: "smooth"}); }
  function api(method, path, body) {
    var h = {"Content-Type": "application/json"}; if (key) h.Authorization = "Bearer " + key;
    return fetch(API + path, {method: method, headers: h, body: body ? JSON.stringify(body) : undefined})
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { d.httpStatus = r.status; return d; }); })
      .catch(function () { return {ok: false, error: "network"}; });
  }
  function msgOf(d) { if (d.error === "invalid" || d.error === "consent") return "Vérifiez " + (FIELD[d.field || d.error] || "le formulaire") + "."; return ERR[d.error] || "Une erreur est survenue. Réessayez."; }
  function sid() { var a = new Uint8Array(8); crypto.getRandomValues(a); return "emp-" + Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }

  /* Métiers : lus dans le catalogue officiel du module */
  function renderOcc(selected) {
    var box = $("occList"); box.textContent = "";
    occ.forEach(function (o) {
      var l = document.createElement("label"); l.className = "ck";
      var i = document.createElement("input"); i.type = "checkbox"; i.name = "occupations"; i.value = o.id; i.checked = !!(selected && selected.indexOf(o.id) >= 0);
      l.appendChild(i); l.appendChild(document.createTextNode(" " + o.title_fr + " "));
      var s = document.createElement("small"); s.textContent = "(" + o.title_de + ")"; l.appendChild(s); box.appendChild(l);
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
  function check(o, f) {
    var req = ["name", "legal", "chamber", "street", "zip", "city", "website", "firstName", "lastName", "email"];
    for (var i = 0; i < req.length; i++) if (!o[req[i]]) return req[i];
    if (!/^\d{5}$/.test(o.zip)) return "zip";
    if (o.register && !/^(HRA|HRB|GNR|PR|VR)\s?\d{1,7}(\s?[A-Z]{1,3})?$/i.test(o.register)) return "register";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o.email)) return "email";
    if (!o.occupations.length) return "occupations";
    if (!editing && !f.elements.consent.checked) return "consent";
    return "";
  }

  $("fNew").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target, o = read(f), bad = check(o, f);
    if (bad) { err("errNew", "Vérifiez " + FIELD[bad] + "."); var el = f.elements[bad]; if (el && el.focus) el.focus(); return; }
    if (!ON) { err("errNew", "Les inscriptions ouvrent bientôt. Écrivez-nous depuis la page Contact."); return; }
    err("errNew", ""); $("bNew").disabled = true;
    var p;
    if (editing) p = api("PATCH", "/me", o);
    else { if (!f.dataset.sid) f.dataset.sid = sid(); o.sid = f.dataset.sid; o.consent = true; p = api("POST", "/companies", o); }
    p.then(function (d) {
      $("bNew").disabled = false;
      if (!d.ok) { err("errNew", msgOf(d)); return; }
      if (editing) { editing = false; dash(d.company, d.recheck); return; }
      key = d.accessKey; $("keyVal").textContent = key; show("pKeyShow"); window.scrollTo(0, 0);
    });
  });

  $("bCopy").addEventListener("click", function () {
    var done = function () { $("bCopy").textContent = "Clé copiée ✓"; };
    if (navigator.clipboard) navigator.clipboard.writeText(key).then(done, function () {}); else { var r = document.createRange(); r.selectNodeContents($("keyVal")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  });
  $("bGo").addEventListener("click", function () { open(); });

  $("fKey").addEventListener("submit", function (e) {
    e.preventDefault(); var v = (e.target.elements.key.value || "").replace(/\s+/g, "").toLowerCase();
    if (!/^[0-9a-f]{48}$/.test(v)) { err("errKey", "La clé contient 48 caractères (chiffres et lettres a à f)."); return; }
    if (!ON) { err("errKey", "L'espace entreprise ouvre bientôt."); return; }
    key = v; if (e.target.elements.remember.checked) store(false, key); err("errKey", ""); open();
  });

  function open() { api("GET", "/me").then(function (d) { if (!d.ok) { if (d.error === "key") { store(false, ""); key = ""; } tab("key"); err("errKey", msgOf(d)); return; } dash(d.company); }); }

  function row(dl, k, v) { if (!v) return; var dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; dl.appendChild(dt); dl.appendChild(dd); }
  var current = null;
  function dash(c, recheck) {
    current = c; show("pDash"); window.scrollTo(0, 0);
    $("dName").textContent = c.name;
    var st = STATUS[c.status] || STATUS.pending; $("dStatus").textContent = st[0] + " : " + (recheck ? "votre modification sera vérifiée. " : "") + st[1];
    $("dStatus").className = "estatus " + c.status;
    $("dDecision").hidden = !c.decision; $("dDecision").textContent = c.decision ? "Motif : " + c.decision : "";
    var dl = $("dInfo"); dl.textContent = "";
    row(dl, "Forme juridique", LEGAL[c.legal]); row(dl, "Registre", [c.register, c.court].filter(Boolean).join(", "));
    row(dl, "Chambre", CHAMBER[c.chamber]); row(dl, "Adresse", c.street + ", " + c.zip + " " + c.city); row(dl, "Site", c.website);
    row(dl, "Métiers", (c.occupations || []).map(function (id) { var o = occ.filter(function (x) { return x.id === id; })[0]; return o ? o.title_fr : id; }).join(", "));
    row(dl, "Aides", (c.support || []).map(function (s) { return SUPPORT[s]; }).join(", "));
    row(dl, "Contact", [c.firstName + " " + c.lastName, c.role, c.email].filter(Boolean).join(" · "));
  }
  $("bEdit").addEventListener("click", function () {
    if (!current) return; editing = true; var f = $("fNew");
    ["name", "legal", "register", "court", "chamber", "street", "zip", "city", "website", "sector", "about", "firstName", "lastName", "role", "email"].forEach(function (k) { f.elements[k].value = current[k] || ""; });
    renderOcc(current.occupations || []);
    [].forEach.call(f.querySelectorAll('input[name="support"]'), function (x) { x.checked = (current.support || []).indexOf(x.value) >= 0; });
    f.elements.consent.closest("label").hidden = true; $("bNew").textContent = "Enregistrer les modifications";
    show("pNew"); window.scrollTo(0, 0);
  });
  $("bOut").addEventListener("click", function () { key = ""; store(false, ""); location.reload(); });
  $("bDel").addEventListener("click", function () {
    if (!confirm("Supprimer définitivement le compte de l'entreprise et toutes ses données ?")) return;
    api("DELETE", "/me").then(function (d) { if (d.ok) { key = ""; store(false, ""); alert("Compte supprimé."); location.reload(); } else alert(msgOf(d)); });
  });
  $("tabNew").addEventListener("click", function () { tab("new"); });
  $("tabKey").addEventListener("click", function () { tab("key"); });

  if (!ON) $("eoff").hidden = false;
  else { key = store(true); if (/^[0-9a-f]{48}$/.test(key)) open(); else key = ""; }
})();
