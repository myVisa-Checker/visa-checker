/* Fabrique visa-matrix.json (moteur « Passeport ➔ Destination ») à partir du jeu de données ouvert Passport Index (licence MIT).
   Source : https://github.com/imorte/passport-index-data
   Usage : node tools/build-matrix.mjs chemin/passport-index-tidy-iso2.csv AAAA-MM-JJ (date de mise à jour de la source), puis node bump-version.mjs.
   Une lettre ou un nombre par couple : v visa consulaire, e e-Visa, a visa à l'arrivée, t autorisation électronique (eTA), f sans visa (durée non indiquée),
   nombre = sans visa pendant ce nombre de jours, n entrée refusée, - même pays. */
import fs from "node:fs";
const [file, updated] = process.argv.slice(2);
if (!file || !/^\d{4}-\d\d-\d\d$/.test(updated || "")) throw new Error("usage : node tools/build-matrix.mjs <csv> <AAAA-MM-JJ>");
const MAP = { "visa required": "v", "e-visa": "e", "visa on arrival": "a", eta: "t", "visa free": "f", "no admission": "n", "-1": "-" };
const cells = {}, codes = new Set();
for (const line of fs.readFileSync(file, "utf8").trim().split(/\r?\n/).slice(1)) {
  const [p, d, r] = line.split(",");
  const v = MAP[r] || (/^\d+$/.test(r) ? r : null);
  if (v === null) throw new Error("valeur inconnue : " + line);
  codes.add(p); codes.add(d); cells[p + d] = v;
}
const list = [...codes].sort(), rows = {};
for (const p of list) rows[p] = list.map((d) => (p === d ? "-" : cells[p + d] || "?")).join(",");
fs.writeFileSync("visa-matrix.json", JSON.stringify({ updated, source: "https://github.com/imorte/passport-index-data", license: "MIT", codes: list, rows }));
console.log("visa-matrix.json :", list.length, "pays,", fs.statSync("visa-matrix.json").size, "octets");
