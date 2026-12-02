/* Ausbildung : Radar de réalisme. Classe les pays selon la situation saisie, uniquement à partir de critères tirés de sources officielles (voir modele-pays-ausbildung). Un critère sans source reste « à confirmer ». Aucune donnée n'est envoyée ni stockée. */
(function () {
  "use strict";
  var d = document, P = window.AusPays;
  function mk(tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  var T = function (s) { var v = window.SI && window.SI.tr && window.SI.tr(s); if (!v) return s; return (/^\s/.test(s) ? " " : "") + v.replace(/<[^>]*>/g, "") + (/\s$/.test(s) ? " " : ""); };
  var UNK = "à confirmer";
  /* route : "ok" voie confirmée par une source officielle ; "unk" non confirmée. eu : pays de l'UE/EEE/Suisse (pas de visa pour un citoyen de l'UE). */
  var C = {
    de: { route: "ok", eu: true, lang: "de", langTxt: "allemand B1 (niveau en général exigé pour le visa)", extra: "Contrat de formation rémunéré avec une entreprise ; pas de preuve de ressources à fournir comme pour un étudiant.", url: "./ausbildung/", src: "Fiches Ausbildung CheckMyVisa (sources officielles datées)" },
    fr: { route: "ok", eu: true, funds: 877.5, fundsTxt: "877,50 € par mois", extra: "Voie étudiante (visa long séjour) ; l'apprentissage en alternance n'est pas détaillé sur la fiche officielle.", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231", src: "Service-Public" },
    es: { route: "ok", open: true, eu: true, minAge: 18, extra: "Voie étudiante : 100 % de l'IPREM par mois (montant à confirmer), assurance santé ; travail jusqu'à 30 h par semaine.", url: "https://www.inclusion.gob.es/web/migraciones/w/estancia-por-estudios", src: "Ministerio de Inclusión (nov. 2025)" },
    pt: { route: "ok", open: true, eu: true, extra: "Visa E9 pour un cours de moins d'un an ; au-delà, visa de résidence d'études à confirmer. Ressources : montant à confirmer.", url: "https://www.vfsglobal.com/one-pager/portugal/uae/english/pdf/E9%20-%20Professional%20Training.pdf", src: "Fiche consulaire Portugal (sans date)" },
    it: { route: "ok", open: true, eu: true, needDip: 1, extra: "Cours de 24 mois maximum ; ressources selon le tableau A de la directive de 2000 (montant à confirmer) ; assurance santé sans limitation.", url: "https://ambmaputo.esteri.it/wp-content/uploads/2026/06/STUDY-VOCATIONAL-TRAINING.pdf", src: "Affaires étrangères italiennes (25 mai 2026)" },
    fi: { route: "ok", eu: true, funds: 800, fundsTxt: "800 € par mois (9 600 € sur le compte pour un an)", extra: "Place confirmée dans un établissement, assurance maladie privée.", url: "https://migri.fi/en/residence-permit-application-for-studies", src: "Migri" },
    ca: { route: "ok", open: true, eu: false, extra: "Lettre d'acceptation d'un établissement désigné, attestation provinciale (CAQ au Québec), preuve de fonds (montant à confirmer).", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html", src: "IRCC" },
    au: { route: "ok", open: true, eu: false, extra: "Visa étudiant 500, formation professionnelle autorisée ; inscription confirmée et assurance OSHC avant la demande ; travail jusqu'à 48 h par quinzaine.", url: "https://www.studyaustralia.gov.au/en_in/plan-your-move/your-guide-to-visas/student-visa-subclass-500.html", src: "Study Australia" },
    nz: { route: "ok", open: true, eu: false, extra: "20 000 NZD par an de ressources, frais de scolarité payés, assurance ; travail jusqu'à 25 h par semaine.", url: "https://www.immigration.govt.nz/visas/fee-paying-student-visa/", src: "Immigration New Zealand" },
    jp: { route: "unk", eu: false, extra: "Statut « Étudiant » possible pour un établissement de formation professionnelle ; niveau de japonais et ressources non confirmés.", url: "https://www.studyinjapan.go.jp/en/assets/pdf/life/immigration_procedures.pdf", src: "Study in Japan" }
  };
  function readForm() {
    var langs = {}; [].forEach.call(d.querySelectorAll('input[name="lang"]:checked'), function (c) { langs[c.value] = true; });
    var a = parseInt(d.getElementById("rage").value, 10), dip = d.getElementById("rdip").value, bud = d.getElementById("rbud").value;
    return { age: isNaN(a) ? null : a, dip: dip === "" ? null : +dip, bud: bud === "" ? null : +bud, eu: d.getElementById("reu").checked, langs: langs };
  }
  function evaluate(id, u) {
    var c = C[id], crit = [], gaps = 0, free = u.eu && c.eu;
    if (c.route === "unk") crit.push(["unk", T("Voie pour un candidat étranger non confirmée par une source officielle")]);
    else crit.push(["ok", free ? T("Citoyen de l'UE/EEE/Suisse : pas de visa à demander") : T("Voie confirmée par une source officielle")]);
    if (c.minAge) {
      if (u.age === null) crit.push(["unk", T("Âge minimum ") + c.minAge + T(" ans : ") + T(UNK)]);
      else if (u.age < c.minAge) { crit.push(["gap", T("Âge minimum ") + c.minAge + T(" ans (vous : ") + u.age + ")"]); gaps++; }
      else crit.push(["ok", T("Âge minimum ") + c.minAge + T(" ans rempli")]);
    }
    if (c.lang) {
      if (u.langs[c.lang]) crit.push(["ok", T("Langue : ") + T(c.langTxt) + T(" déclarée")]);
      else { crit.push(["gap", T("Langue : ") + T(c.langTxt) + T(" non déclaré")]); gaps++; }
    }
    if (c.funds && !free) {
      if (u.bud === null) crit.push(["unk", T("Ressources exigées : ") + T(c.fundsTxt) + " : " + T(UNK)]);
      else if (u.bud < c.funds) { crit.push(["gap", T("Ressources exigées : ") + T(c.fundsTxt) + T(" (vous : moins)")]); gaps++; }
      else crit.push(["ok", T("Ressources exigées : ") + T(c.fundsTxt)]);
    }
    if (c.needDip) {
      if (u.dip === null) crit.push(["unk", T("Justificatif de formation antérieure : ") + T(UNK)]);
      else if (u.dip < c.needDip) { crit.push(["gap", T("Justificatif de formation antérieure exigé (aucun diplôme déclaré)")]); gaps++; }
      else crit.push(["ok", T("Formation antérieure justifiable")]);
    }
    var v = c.route === "unk" ? "unk" : gaps ? "gap" : (c.open && !free ? "maybe" : "ok");
    return { id: id, v: v, gaps: gaps, crit: crit };
  }
  var VL = { ok: "Réaliste", maybe: "Voie ouverte", gap: "À préparer", unk: "À vérifier" }, ORD = { ok: 0, maybe: 1, gap: 2, unk: 3 }, IC = { ok: "✓", gap: "✗", unk: "?" };
  function render(u) {
    var res = P.map(function (p) { return evaluate(p.id, u); });
    res.sort(function (a, b) { return ORD[a.v] - ORD[b.v] || a.gaps - b.gaps; });
    var list = d.getElementById("rlist"); list.textContent = "";
    res.forEach(function (r) {
      var p = P.filter(function (x) { return x.id === r.id; })[0], c = C[r.id];
      var card = mk("article", "rcard"), head = mk("div", "rhead"), f = mk("span", "fl"); f.innerHTML = p.flag;
      head.appendChild(f); head.appendChild(mk("h3", "", T(p.name))); head.appendChild(mk("b", "v v-" + r.v, T(VL[r.v]))); card.appendChild(head);
      card.appendChild(mk("p", "rsys", T(p.system)));
      var ul = mk("ul", "rcrit");
      r.crit.forEach(function (k) { var li = mk("li"); li.appendChild(mk("span", "i i-" + k[0], IC[k[0]])); li.appendChild(mk("span", "", k[1])); ul.appendChild(li); });
      var li2 = mk("li"); li2.appendChild(mk("span", "i i-unk", "i")); li2.appendChild(mk("span", "", T(c.extra))); ul.appendChild(li2);
      card.appendChild(ul);
      var s = mk("p", "rsrc"), a = mk("a", "", T("Source : ") + T(c.src)); a.href = c.url; if (/^https?:/.test(c.url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; } s.appendChild(a); card.appendChild(s);
      list.appendChild(card);
    });
    var sec = d.getElementById("rres"); sec.hidden = false; sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  d.getElementById("rform").addEventListener("submit", function (e) { e.preventDefault(); render(readForm()); });
})();
