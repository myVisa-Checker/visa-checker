/* Vérification des entreprises (équipe CheckMyVisa). La clé d'administration n'est jamais enregistrée. */
(function () {
  "use strict";
  var CFG = window.EMP_CONFIG || {}, API = CFG.api || "";
  var $ = function (id) { return document.getElementById(id); }, adminKey = "", status = "pending";
  function api(method, path, body) {
    return fetch(API + path, {method: method, headers: {"Content-Type": "application/json", "X-Admin-Key": adminKey}, body: body ? JSON.stringify(body) : undefined})
      .then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return {ok: false, error: "network"}; });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function err(m) { $("aErr").textContent = m || ""; $("aErr").hidden = !m; }
  function load() {
    err(""); $("aList").textContent = "Chargement…";
    api("GET", "/admin/queue?status=" + status).then(function (d) {
      $("aList").textContent = "";
      if (!d.ok) { err({admin: "Clé refusée.", locked: "Trop d'essais : bloqué 15 minutes.", network: "Connexion impossible."}[d.error] || "Erreur."); return; }
      var c = d.counts || {}; $("aCounts").textContent = "En attente : " + (c.pending || 0) + " · Vérifiées : " + (c.approved || 0) + " · Refusées : " + (c.rejected || 0) + " · Suspendues : " + (c.suspended || 0);
      if (!d.items.length) { $("aList").appendChild(el("p", "muted", "Aucune entreprise dans cette liste.")); return; }
      d.items.forEach(function (x) {
        var card = el("article", "acard");
        card.appendChild(el("h2", "", x.name));
        var k = x.checks || {};
        var flags = el("ul", "aflags2");
        [[k.emailMatchesWebsite, "E-mail sur le domaine du site", "E-mail hors du domaine du site"], [!k.freeMail, "Messagerie professionnelle", "Messagerie gratuite (Gmail…)"], [k.hasRegister, "Numéro de registre fourni", "Pas de numéro de registre"]].forEach(function (f) { flags.appendChild(el("li", f[0] ? "okf" : "warnf", (f[0] ? "✓ " : "⚠ ") + (f[0] ? f[1] : f[2]))); });
        card.appendChild(flags);
        var dl = el("dl", "fl");
        [["Registre", [x.register, x.court].filter(Boolean).join(", ")], ["Adresse", x.street + ", " + x.zip + " " + x.city], ["Site", x.website], ["Chambre", x.chamber], ["Métiers", (x.occupations || []).join(", ")], ["Contact", x.firstName + " " + x.lastName + (x.role ? " (" + x.role + ")" : "") + " · " + x.email], ["Inscrite le", new Date(x.createdAt).toLocaleString("fr-FR")]].forEach(function (r) { if (!r[1]) return; dl.appendChild(el("dt", "", r[0])); dl.appendChild(el("dd", "", r[1])); });
        card.appendChild(dl);
        var links = el("p", "muted");
        var a1 = el("a", "", "Ouvrir le site"); a1.href = x.website; a1.target = "_blank"; a1.rel = "noopener noreferrer"; links.appendChild(a1);
        links.appendChild(document.createTextNode(" · "));
        var a2 = el("a", "", "Chercher au registre du commerce"); a2.href = "https://www.handelsregister.de/"; a2.target = "_blank"; a2.rel = "noopener noreferrer"; links.appendChild(a2);
        card.appendChild(links);
        var bar = el("div", "ebtns");
        [["approve", "Valider", "btn"], ["reject", "Refuser", "btn danger"], ["suspend", "Suspendre", "btn secondary"]].forEach(function (b) {
          if ((b[0] === "approve" && x.status === "approved") || (b[0] === "reject" && x.status === "rejected") || (b[0] === "suspend" && x.status === "suspended")) return;
          var bt = el("button", b[2], b[1]); bt.type = "button";
          bt.addEventListener("click", function () {
            var note = b[0] === "approve" ? "" : prompt("Motif (visible par l'entreprise) :");
            if (b[0] !== "approve" && !note) return;
            api("POST", "/admin/companies/" + x.id + "/" + b[0], {note: note}).then(function (r) { if (r.ok) load(); else err("Action impossible : " + (r.error || "erreur")); });
          });
          bar.appendChild(bt);
        });
        card.appendChild(bar); $("aList").appendChild(card);
      });
    });
  }
  function loadOffers(st) {
    err(""); $("aCounts").textContent = ""; $("aList").textContent = "Chargement…";
    api("GET", "/admin/offers?status=" + st).then(function (d) {
      $("aList").textContent = "";
      if (!d.ok) { err({admin: "Clé refusée.", locked: "Trop d'essais : bloqué 15 minutes.", network: "Connexion impossible."}[d.error] || "Erreur."); return; }
      if (!d.items.length) { $("aList").appendChild(el("p", "muted", "Aucune offre dans cette liste.")); return; }
      d.items.forEach(function (x) {
        var card = el("article", "acard");
        card.appendChild(el("h2", "", x.occupation + " · " + x.companyName));
        card.appendChild(el("p", "muted", "Entreprise : " + x.companyStatus + " · début " + x.start + " · " + x.places + " place(s) · allemand " + x.german + " · " + x.city + " · " + x.pay.join(" / ") + " €" + (x.tariff ? " (convention collective)" : "")));
        card.appendChild(el("p", "", x.description));
        if (x.applyUrl) card.appendChild(el("p", "muted", "Candidature : " + x.applyUrl));
        if (x.applyEmail) card.appendChild(el("p", "muted", "Candidature : " + x.applyEmail));
        var bar = el("div", "ebtns"), act = x.status === "hidden" ? ["restore", "Remettre en ligne", "btn"] : ["hide", "Masquer", "btn danger"];
        var bt = el("button", act[2], act[1]); bt.type = "button";
        bt.addEventListener("click", function () {
          var note = act[0] === "hide" ? prompt("Motif (visible par l'entreprise) :") : "";
          if (act[0] === "hide" && !note) return;
          api("POST", "/admin/offers/" + x.id + "/" + act[0], {note: note}).then(function (r) { if (r.ok) loadOffers(st); else err("Action impossible : " + (r.error || "erreur")); });
        });
        bar.appendChild(bt); card.appendChild(bar); $("aList").appendChild(card);
      });
    });
  }
  $("fAdm").addEventListener("submit", function (e) {
    e.preventDefault(); adminKey = e.target.elements.k.value; status = e.target.elements.s.value;
    if (status.indexOf("offers:") === 0) loadOffers(status.slice(7)); else load();
  });
})();
