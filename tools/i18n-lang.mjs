/* Outil de traduction des dictionnaires i18n/*.js (colonnes : [EN, AR, ES, PT]).
   node tools/i18n-lang.mjs export <fichier> <es|pt> <sortie.json>   -> liste {fr,en,tr} à compléter
   node tools/i18n-lang.mjs apply  <fichier> <es|pt> <entrée.json>   -> insère la colonne (vérifie balises HTML, liens, chiffres)
   node tools/i18n-lang.mjs status                                   -> avancement par fichier */
import fs from "node:fs";
import path from "node:path";
const COL = { es: 2, pt: 3 };
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "i18n");
function load(file) {
  const src = fs.readFileSync(path.join(dir, file), "utf8"), out = {};
  new Function("SI", src)({ add: (o) => Object.assign(out, o) });
  return { src, dict: out };
}
function head(src) { const m = /^\/\*[\s\S]*?\*\//.exec(src); return m ? m[0] : ""; }
function write(file, src, dict) {
  const h = head(src).replace(/EN \/ AR(?: \/ ES)?(?: \/ PT)?/, "EN / AR / ES / PT");
  fs.writeFileSync(path.join(dir, file), (h ? h + "\n" : "") + "SI.add(" + JSON.stringify(dict, null, 1) + ");\n");
}
const tags = (s) => (String(s).match(/<[^>]+>/g) || []).map((t) => t.replace(/\s+/g, " ")).sort().join("|");
const nums = (s) => (String(s).replace(/<[^>]*>/g, "").match(/https?:\/\/[^\s)<"]+|\d+/g) || []).sort().join("|");
const [cmd, file, lang, io] = process.argv.slice(2);
if (cmd === "status") {
  let tot = 0, es = 0, pt = 0;
  for (const f of fs.readdirSync(dir).filter((x) => /^(?!view-).*\.js$/.test(x))) {
    const { dict } = load(f), k = Object.values(dict);
    const e = k.filter((v) => v[2]).length, p = k.filter((v) => v[3]).length;
    tot += k.length; es += e; pt += p; console.log(f.padEnd(42), String(k.length).padStart(4), "ES", String(e).padStart(4), "PT", String(p).padStart(4));
  }
  console.log("TOTAL", tot, "ES", es, "PT", pt);
} else if (cmd === "export") {
  const { dict } = load(file), c = COL[lang];
  fs.writeFileSync(io, JSON.stringify(Object.entries(dict).filter(([, v]) => !v[c]).map(([fr, v]) => ({ fr, en: v[0], tr: "" })), null, 1));
} else if (cmd === "apply") {
  const { src, dict } = load(file), c = COL[lang], inp = JSON.parse(fs.readFileSync(io, "utf8")); let n = 0; const bad = [];
  for (const it of inp) {
    const v = dict[it.fr]; if (!v || !it.tr) { if (!v) bad.push("clé inconnue : " + it.fr.slice(0, 50)); continue; }
    if (tags(it.fr) !== tags(it.tr)) { bad.push("balises : " + it.fr.slice(0, 50)); continue; }
    if (nums(it.fr) !== nums(it.tr)) { bad.push("chiffres/URL : " + it.fr.slice(0, 50)); continue; }
    while (v.length < c) v.push(""); v[c] = it.tr; n++;
  }
  if (bad.length) { console.log("REFUSÉ (" + bad.length + ") :\n" + bad.join("\n")); }
  write(file, src, dict); console.log(file, lang, "appliqué", n, "/", inp.length);
}
