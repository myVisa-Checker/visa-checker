/* Lettre de motivation type (Anschreiben) pour une candidature Ausbildung, en allemand, anglais ou français.
   Construite uniquement à partir des informations du profil et de l'offre : rien n'est inventé, aucune coordonnée (e-mail, téléphone, adresse) n'est incluse.
   Le candidat la relit et la modifie avant l'envoi. Sans réseau, déterministe. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CoverLetter = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var LANGS = ["de", "en", "fr"], MAX = 1900;
  var LOCALE = { de: "de-DE", en: "en-GB", fr: "fr-FR" };
  var X = {
    de: { hi: "Sehr geehrte Damen und Herren,", bye: "Mit freundlichen Grüßen",
      intro: function (j, o, f, s) { return "mit großem Interesse habe ich Ihr Angebot für die Ausbildung " + j + (o.city ? " in " + o.city : "") + " gelesen und bewerbe mich hiermit bei " + f + (s ? " zum " + s : "") + "."; },
      me: function (n, c) { return "Ich heiße " + n + (c ? " und komme aus " + c : "") + "."; },
      german: function (g) { return g === "native" ? "Deutsch ist meine Muttersprache." : "Meine Deutschkenntnisse liegen auf dem Niveau " + g + "."; },
      edu: function (e) { return "Meine bisherige Ausbildung: " + [e.t, e.s, e.p].filter(Boolean).join(", ") + "."; },
      exp: function (e) { return "Praktische Erfahrung habe ich als " + e.r + (e.o ? " bei " + e.o : "") + " gesammelt."; },
      skills: function (k) { return "Zu meinen Kenntnissen zählen: " + k + "."; },
      cert: { recognised: "Mein Schulabschluss ist in Deutschland anerkannt.", progress: "Die Anerkennung meines Schulabschlusses in Deutschland ist in Bearbeitung." },
      avail: function (a) { return "Ich kann ab " + a + " mit der Ausbildung beginnen."; },
      close: "Über die Einladung zu einem Gespräch würde ich mich sehr freuen." },
    en: { hi: "Dear Sir or Madam,", bye: "Kind regards",
      intro: function (j, o, f, s) { return "I read your offer for an apprenticeship (Ausbildung) as " + j + (o.city ? " in " + o.city : "") + " with great interest and I am applying to " + f + (s ? " for a start in " + s : "") + "."; },
      me: function (n, c) { return "My name is " + n + (c ? " and I come from " + c : "") + "."; },
      german: function (g) { return g === "native" ? "German is my native language." : "My German is at level " + g + "."; },
      edu: function (e) { return "My education so far: " + [e.t, e.s, e.p].filter(Boolean).join(", ") + "."; },
      exp: function (e) { return "I have practical experience as " + e.r + (e.o ? " at " + e.o : "") + "."; },
      skills: function (k) { return "My skills include: " + k + "."; },
      cert: { recognised: "My school-leaving certificate is recognised in Germany.", progress: "The recognition of my school-leaving certificate in Germany is in progress." },
      avail: function (a) { return "I can start the apprenticeship from " + a + "."; },
      close: "I would be delighted to be invited to an interview." },
    fr: { hi: "Madame, Monsieur,", bye: "Cordialement",
      intro: function (j, o, f, s) { return "J'ai lu avec beaucoup d'intérêt votre offre de formation en alternance (Ausbildung) de " + j + (o.city ? " à " + o.city : "") + " et je pose ma candidature auprès de " + f + (s ? " pour un début en " + s : "") + "."; },
      me: function (n, c) { return "Je m'appelle " + n + (c ? " et je viens de " + c : "") + "."; },
      german: function (g) { return g === "native" ? "L'allemand est ma langue maternelle." : "Mon niveau d'allemand est " + g + "."; },
      edu: function (e) { return "Ma formation jusqu'ici : " + [e.t, e.s, e.p].filter(Boolean).join(", ") + "."; },
      exp: function (e) { return "J'ai une expérience pratique comme " + e.r + (e.o ? " chez " + e.o : "") + "."; },
      skills: function (k) { return "Parmi mes compétences : " + k + "."; },
      cert: { recognised: "Mon diplôme de fin d'études secondaires est reconnu en Allemagne.", progress: "La reconnaissance de mon diplôme de fin d'études en Allemagne est en cours." },
      avail: function (a) { return "Je peux commencer la formation à partir de " + a + "."; },
      close: "Je serais heureux(se) d'être invité(e) à un entretien." }
  };
  function month(lang, ym) { var m = /^(\d{4})-(\d{2})/.exec(ym || ""); if (!m) return ""; try { return new Date(+m[1], +m[2] - 1, 1).toLocaleDateString(LOCALE[lang], { month: "long", year: "numeric" }); } catch (e) { return ym; } }
  /* c : profil ; offer : {occupation, city, start, company:{name}} ; titles : {job (intitulé du métier dans la langue de la lettre), country (pays d'origine dans cette langue)} */
  function build(lang, c, offer, titles) {
    lang = LANGS.indexOf(lang) >= 0 ? lang : "de"; var T = X[lang], o = offer || {}, ti = titles || {}, p = [];
    var name = [c.firstName, c.lastName].filter(Boolean).join(" "), firm = (o.company && o.company.name) || "";
    var s1 = [T.intro(ti.job || o.occupation || "", o, firm, month(lang, o.start))];
    var s2 = [T.me(name, ti.country || "")]; if (c.german) s2.push(T.german(c.german));
    var s3 = []; if (c.edu && c.edu[0] && c.edu[0].t) s3.push(T.edu(c.edu[0])); if (c.exp && c.exp[0] && c.exp[0].r) s3.push(T.exp(c.exp[0]));
    if (c.skills) s3.push(T.skills(String(c.skills).slice(0, 200))); if (T.cert[c.certStatus]) s3.push(T.cert[c.certStatus]);
    var s4 = []; if (c.availability) s4.push(T.avail(month(lang, c.availability))); s4.push(T.close);
    p = [T.hi, s1.join(" "), s2.join(" ")]; if (s3.length) p.push(s3.join(" ")); p.push(s4.join(" ")); p.push(T.bye + ",\n" + name);
    var out = p.join("\n\n"); return out.length > MAX ? out.slice(0, MAX) : out;
  }
  return Object.freeze({ build: build, LANGS: LANGS, MAX: MAX });
});
