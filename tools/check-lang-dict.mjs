/* Vérifie qu'un dictionnaire i18n/<lang>/<page>.js a les mêmes clés que i18n/es/<page>.js, avec les mêmes balises HTML et variables. Usage : node tools/check-lang-dict.mjs pt [page…] */
import fs from "node:fs";
const lang = process.argv[2] || "pt", only = process.argv.slice(3);
function load(f) { let d = null; globalThis.SI = { addLang: (l, o) => { d = o; } }; globalThis.VC = { add: (o) => { d = o; }, addDe: (o) => { d = o; }, addZh: (o) => { d = o; }, addEs: (o) => { d = o; }, addPt: (o) => { d = o; } }; new Function(fs.readFileSync(f, "utf8"))(); return d; }
const tags = s => (String(s).match(/<[^>]*>/g) || []).map(t => t.replace(/\s+/g, " ").replace(/make-it-in-germany\.com\/(es|pt|en|fr)\//, "make-it-in-germany.com/L/")).sort().join("");
const nums = s => (String(s).match(/\{\w+\}|https?:\/\/[^\s"<>]+/g) || []).map(u => u.replace(/make-it-in-germany\.com\/(es|pt|en|fr)\//, "make-it-in-germany.com/L/")).sort().join("");
let bad = 0, n = 0;
for (const f of fs.readdirSync("i18n/es").filter(x => x.endsWith(".js"))) {
  const page = f.slice(0, -3); if (only.length && !only.includes(page)) continue;
  const p = `i18n/${lang}/${f}`;
  if (!fs.existsSync(p)) { console.log("MANQUE", p); bad++; continue; }
  let a, b; try { a = load(`i18n/es/${f}`); b = load(p); } catch (e) { console.log("ERREUR", p, e.message); bad++; continue; }
  for (const k of Object.keys(a)) {
    n++;
    if (!(k in b)) { console.log("CLÉ MANQUANTE", p, k.slice(0, 70)); bad++; continue; }
    if (tags(a[k]) !== tags(b[k])) { console.log("BALISES", p, k.slice(0, 70)); bad++; }
    if (nums(a[k]) !== nums(b[k])) { console.log("LIENS/VARIABLES", p, k.slice(0, 70)); bad++; }
    if (!String(b[k]).trim()) { console.log("VIDE", p, k.slice(0, 70)); bad++; }
  }
  for (const k of Object.keys(b)) if (!(k in a)) { console.log("CLÉ EN TROP", p, k.slice(0, 70)); bad++; }
}
console.log(bad ? `${bad} problème(s) sur ${n} entrées` : `OK : ${n} entrées`);
process.exit(bad ? 1 : 0);
