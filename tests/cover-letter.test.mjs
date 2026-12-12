import assert from "node:assert/strict";
import { createRequire } from "node:module";
const CL = createRequire(import.meta.url)("../ausbildung-candidat-lettre.js");
let n = 0; const t = (name, fn) => { fn(); n++; console.log("  ok  ", name); };
const c = { firstName: "Amina", lastName: "Ben Salah", german: "B1", edu: [{ t: "Baccalauréat", s: "Lycée Ibn Khaldoun", p: "2015" }], exp: [{ r: "Stagiaire", o: "Atelier Sfax" }], skills: "Soudure, Excel", certStatus: "progress", availability: "2027-01", email: "secret@example.org", phone: "+216 20 000 000", address: "1 rue X", about: "ne pas copier" };
const o = { occupation: "fachinformatiker", city: "Berlin", start: "2027-09", company: { name: "Muster GmbH" } };
const ti = { job: "Fachinformatiker/in", country: "Tunesien" };
t("allemand : lettre complète personnalisée", () => {
  const s = CL.build("de", c, o, ti);
  for (const x of ["Sehr geehrte Damen und Herren,", "Muster GmbH", "Berlin", "Fachinformatiker/in", "Amina Ben Salah", "Tunesien", "Niveau B1", "Baccalauréat, Lycée Ibn Khaldoun, 2015", "Stagiaire bei Atelier Sfax", "Soudure, Excel", "Anerkennung meines Schulabschlusses", "Mit freundlichen Grüßen"]) assert.ok(s.includes(x), x);
  assert.ok(/September 2027/.test(s) && /Januar 2027/.test(s), "mois en allemand");
});
t("anglais et français : libellés dans la langue demandée", () => {
  assert.ok(/Dear Sir or Madam/.test(CL.build("en", c, o, { job: "IT specialist", country: "Tunisia" })) && /September 2027/.test(CL.build("en", c, o, ti)));
  const f = CL.build("fr", c, o, { job: "Informaticien", country: "Tunisie" }); assert.ok(/Madame, Monsieur/.test(f) && /septembre 2027/.test(f) && /Cordialement/.test(f));
});
t("aucune coordonnée, aucun texte libre recopié, jamais undefined", () => {
  for (const l of ["de", "en", "fr"]) { const s = CL.build(l, c, o, ti); assert.ok(!/@|\+216|rue X|ne pas copier|undefined|null/.test(s), l); }
  const m = CL.build("de", { firstName: "A", lastName: "B" }, { occupation: "x" }, {}); assert.ok(!/undefined|null|\bund komme aus\b/.test(m) && m.length >= 50, m);
});
t("longueur ≤ 1900 et langue inconnue → allemand ; muttersprache", () => {
  assert.ok(CL.build("de", { ...c, skills: "x".repeat(5000), edu: [{ t: "y".repeat(100), s: "z".repeat(100) }] }, o, ti).length <= 1900);
  assert.ok(/Sehr geehrte/.test(CL.build("xx", c, o, ti))); assert.ok(/Muttersprache/.test(CL.build("de", { ...c, german: "native" }, o, ti)));
});
console.log(`${n} tests de la lettre de motivation réussis`);
