/* Ausbildung : choix du pays (cartes + liste déroulante avec recherche). Un pays vérifié mène directement au questionnaire (« Votre profession ») ; les autres ne sont pas cliquables. Aucune donnée personnelle, aucun stockage. */
(function () {
  "use strict";
  var d = document, P = window.AusPays, cards = d.getElementById("cards"), q = d.getElementById("cq"), list = d.getElementById("clist"), btn = d.getElementById("cbtn");
  var URL = "./ausbildung/";
  var lang = window.SI && window.SI.lang || "fr";
  var pt = lang === "pt";
  var coming = pt ? "Informações em breve" : lang === "de" ? "Informationen in Kürze verfügbar" : lang === "zh" ? "相关信息即将发布" : coming;
  var noCountry = pt ? "Nenhum país encontrado" : lang === "de" ? "Kein Land gefunden" : lang === "zh" ? "未找到国家" : noCountry;
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function mk(tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  P.forEach(function (p) {
    var a = mk(p.ready ? "a" : "div", "cc" + (p.ready ? " on" : " off")); if (p.ready) a.href = URL;
    var f = mk("span", "fl"); f.innerHTML = p.flag; a.appendChild(f);
    a.appendChild(mk("b", "", p.name)); a.appendChild(mk("small", "", p.system));
    if (!p.ready) a.appendChild(mk("em", "", coming));
    cards.appendChild(a);
  });
  function fill(filter) {
    list.textContent = ""; var n = norm(filter || ""), k = 0;
    P.forEach(function (p) {
      if (n && norm(p.name + " " + p.system).indexOf(n) < 0) return;
      var li = mk("li"); li.setAttribute("role", "option");
      var a = mk(p.ready ? "a" : "span", p.ready ? "" : "off"); if (p.ready) a.href = URL; else li.setAttribute("aria-disabled", "true");
      var f = mk("span", "fl"); f.innerHTML = p.flag; a.appendChild(f);
      a.appendChild(mk("span", "ln", p.name)); a.appendChild(mk("small", "", p.ready ? p.system : coming));
      li.appendChild(a); list.appendChild(li); k++;
    });
    if (!k) { var e = mk("li", "none", noCountry); list.appendChild(e); }
  }
  function open(v) { fill(v); list.hidden = false; q.setAttribute("aria-expanded", "true"); }
  function close() { list.hidden = true; q.setAttribute("aria-expanded", "false"); }
  q.addEventListener("focus", function () { open(q.value); });
  q.addEventListener("input", function () { open(q.value); });
  q.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
    if (e.key === "Enter") { var a = list.querySelector("a"); if (a) { e.preventDefault(); location.href = a.href; } }
  });
  btn.addEventListener("click", function () { if (list.hidden) { open(""); q.focus(); } else close(); });
  d.addEventListener("click", function (e) { if (!d.getElementById("combo").contains(e.target)) close(); });
})();
