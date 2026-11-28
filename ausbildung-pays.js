/* Ausbildung : fiche d'un pays. Allemagne : données du catalogue vérifié (ausbildung/data/occupations.json). Autres pays : « en cours de vérification », rien d'inventé. */
(function () {
  "use strict";
  var d = document, P = window.AusPays, root = d.getElementById("pays");
  var m = /[?&]pays=([a-z]{2})\b/.exec(location.search || ""), id = m ? m[1] : "de";
  var p = P.filter(function (x) { return x.id === id; })[0] || P[0];
  function mk(tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function sec(h) { var s = mk("section", "psec"); s.appendChild(mk("h2", "", h)); root.appendChild(s); return s; }
  function pend(s) { s.appendChild(mk("p", "pend", "Informations en cours de vérification sur des sources officielles.")); }
  d.title = p.name + " : formation professionnelle | CheckMyVisa";
  var head = mk("div", "phead"), f = mk("span", "fl big"); f.innerHTML = p.flag; head.appendChild(f);
  var ht = mk("div"); ht.appendChild(mk("h1", "", p.name)); ht.appendChild(mk("p", "psys", p.system)); head.appendChild(ht); root.appendChild(head);
  var S = ["Le fonctionnement de la formation en " + p.name, "Les 14 métiers proposés", "Les conditions d'admission", "La durée et les langues requises", "Les possibilités de rémunération"];
  if (!p.ready) { S.forEach(function (h) { pend(sec(h)); }); return done(); }
  var s1 = sec(S[0]);
  s1.appendChild(mk("p", "", "L'Ausbildung est la formation professionnelle en alternance allemande, appelée aussi « système dual ». Vous apprenez un métier en entreprise (contrat de formation, indemnité) et vous suivez des cours dans une école professionnelle (Berufsschule). Vous êtes à la fois salarié de l'entreprise et élève de l'école, et vous passez un examen final devant la chambre compétente."));
  var s2 = sec(S[1]), s3 = sec(S[2]), s4 = sec(S[3]), s5 = sec(S[4]);
  s5.appendChild(mk("p", "", "La formation est rémunérée : vous recevez une indemnité de formation, qui augmente chaque année et suit souvent la convention collective. Le détail par métier figure dans chaque fiche du questionnaire."));
  fetch("./ausbildung/data/occupations.json", {cache: "no-cache"}).then(function (r) { return r.json(); }).then(function (data) {
    var g = data.general || {}, src = data.sources || {};
    function txt(k) { return g[k] && g[k].text && g[k].text.fr; }
    function srcLink(k) { var s = src[g[k] && g[k].source]; if (!s || !/^https:\/\//.test(s.url)) return null; var a = mk("a", "", "Source : " + s.title); a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer"; return a; }
    var ul = mk("ul", "mlist"), mn = 99, mx = 0;
    data.occupations.forEach(function (o) {
      mn = Math.min(mn, o.duration_months); mx = Math.max(mx, o.duration_months);
      var li = mk("li"); li.appendChild(mk("b", "", o.title_fr)); li.appendChild(mk("small", "", o.title_de + " · " + o.duration_months + " mois" + (o.training_type === "dual" ? "" : " · formation réglementée"))); ul.appendChild(li);
    });
    s2.appendChild(ul);
    s2.appendChild(Object.assign(mk("p", "actions"), {})).appendChild(Object.assign(mk("a", "btn", "Commencer le questionnaire"), {href: "./ausbildung/"}));
    [["visa_contract", s3], ["visa_funds", s3], ["visa_language", s4]].forEach(function (x) { var t = txt(x[0]); if (t) x[1].appendChild(mk("p", "", t)); });
    s4.appendChild(mk("p", "", "Durée : de " + mn + " à " + mx + " mois (2 à 3,5 ans) selon le métier."));
    var l = srcLink("visa_language"); if (l) { var n = mk("p", "note"); n.appendChild(l); s3.appendChild(n); }
    done();
  }).catch(function () { [s2, s3, s4].forEach(pend); done(); });
  function done() {
    var n = mk("p", "note", "Informations indicatives. CheckMyVisa ne place pas de candidats et ne garantit ni contrat de formation ni visa. Vérifiez toujours auprès des autorités compétentes.");
    root.appendChild(n);
  }
})();
