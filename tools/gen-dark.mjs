/* Génère site-dark.css, app-dark.css, hostgo-dark.css et ausbildung-dark.css : version sombre des couleurs écrites en dur dans les feuilles des pages Ausbildung.
   Usage : node tools/gen-dark.mjs   (réécrit les 4 fichiers). Les règles sont préfixées par html[data-theme="dark"]. */
import fs from "node:fs";
const BUNDLES = {
  "site-dark.css": ["site.css", "nav.css", "harmonie.css", "shortcuts.css", "update-notice.css", "lang-first.css", "partner-form.css", "passerelle.css"],
  "app-dark.css": ["vc.css", "flight-hold.css", "hostgo-teaser.css", "vols.css", "hotels.css", "joury.css"],
  "hostgo-dark.css": ["hostgo.css", "hostgo-hote.css", "hostgo-admin.css", "hostgo-compte.css", "hostgo-offres.css", "hostgo-voyageur.css"],
  "ausbildung-dark.css": ["ausbildung-allemagne.css", "ausbildung-pays.css", "ausbildung-entreprise.css", "ausbildung-radar.css"]
};
const ALLCSS = [...new Set(Object.values(BUNDLES).flat().concat(["brand.css"]))];
const NAMED = {white: "#ffffff", black: "#000000", gray: "#808080", grey: "#808080", red: "#ff0000", green: "#008000", orange: "#ffa500", navy: "#000080"};
function toHsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60 } return [h, s, l] }
function fromHsl(h, s, l) { const f = n => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))) }; return [f(0), f(8), f(4)] }
function parse(tok) {
  tok = tok.trim().toLowerCase(); let m;
  if (NAMED[tok]) tok = NAMED[tok];
  if ((m = /^#([0-9a-f]{3,8})$/.exec(tok))) { let x = m[1]; if (x.length === 3 || x.length === 4) x = [...x].map(c => c + c).join(""); if (x.length !== 6 && x.length !== 8) return null; return {r: parseInt(x.slice(0, 2), 16), g: parseInt(x.slice(2, 4), 16), b: parseInt(x.slice(4, 6), 16), a: x.length === 8 ? parseInt(x.slice(6), 16) / 255 : 1} }
  if ((m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(tok))) { let a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]); return {r: +m[1], g: +m[2], b: +m[3], a} }
  return null;
}
function out(c) { const h = n => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0"); return c.a < 1 ? `rgba(${c.r},${c.g},${c.b},${+c.a.toFixed(3)})` : "#" + h(c.r) + h(c.g) + h(c.b) }
/* kind : bg (fond), fg (texte, icônes), bd (bordure) */
function tx(c, kind) {
  let [h, s, l] = toHsl(c.r, c.g, c.b), nl = l, ns = s;
  const tint = s < .12; /* gris neutres : teinte bleu nuit de la marque */
  if (kind === "bg") { if (l >= .6) { nl = .13 + (1 - l) * .30; ns = tint ? .38 : s * .55; if (tint) h = 222 } }
  else if (kind === "bd") { if (l >= .6) { nl = .24 + (1 - l) * .22; ns = tint ? .3 : s * .45; if (tint) h = 222 } }
  else { if (l <= .56) { nl = .93 - l * .42; ns = Math.min(s, .9) * .9 } }
  if (nl === l) return null;
  const [r, g, b] = fromHsl(h, ns, nl); return {r, g, b, a: c.a};
}
const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
function mapValue(prop, val) {
  let kind = null;
  if (/^(color|fill|stroke|text-decoration-color|caret-color|-webkit-text-fill-color|text-shadow)$/.test(prop)) kind = prop === "text-shadow" ? null : "fg";
  else if (/^background(-color|-image)?$/.test(prop)) kind = "bg";
  else if (/^(border|outline)(-(top|right|bottom|left|inline|block)(-(start|end))?)?(-color)?$/.test(prop)) kind = "bd";
  if (!kind) return null;
  let changed = false;
  const nv = val.replace(COLOR_RE, t => { const c = parse(t); if (!c || c.a === 0) return t; if (kind === "bg" && c.a < .6) { const l = toHsl(c.r, c.g, c.b)[2]; if (l > .85) return t } const n = tx(c, kind); if (!n) return t; changed = true; return out(n) });
  return changed ? nv : null;
}
function splitTop(str, sep) { const res = []; let d = 0, cur = "", q = ""; for (const ch of str) { if (q) { cur += ch; if (ch === q) q = ""; continue } if (ch === '"' || ch === "'") { q = ch; cur += ch; continue } if (ch === "(") d++; if (ch === ")") d--; if (ch === sep && d === 0) { res.push(cur); cur = "" } else cur += ch } res.push(cur); return res }
function parseBlocks(css) { /* -> [{sel, body}|{at, blocks}] */
  const res = []; let i = 0;
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  while (i < css.length) {
    const o = css.indexOf("{", i); if (o < 0) break; const head = css.slice(i, o).trim(); let d = 1, j = o + 1;
    while (j < css.length && d) { if (css[j] === "{") d++; else if (css[j] === "}") d--; j++ }
    const body = css.slice(o + 1, j - 1);
    if (head.startsWith("@")) res.push({at: head, inner: /^@media|^@supports/.test(head) ? parseBlocks(body) : null}); else res.push({sel: head, body});
    i = j;
  }
  return res;
}
const PFX = 'html[data-theme="dark"]';
/* Sélecteurs déjà traités à la main dans un thème sombre existant (ex. vc.css, brand.css) : on ne les écrase pas. */
const COVERED = new Set();
const norm = t => t.replace(/^(:root|html)?\[data-theme="dark"\]\s*/, "").replace(/^(html)?\.dark\s*/, "").trim();
const propBase = p => p.startsWith("--") ? p : p.replace(/^-webkit-/, "").split("-")[0];
function collectCovered(blocks) { for (const b of blocks) { if (b.sel !== undefined) { const sels = splitTop(b.sel, ",").map(x => x.trim()).filter(t => /\[data-theme="dark"\]|\.dark\b/.test(t)); if (!sels.length) continue; const props = splitTop(b.body, ";").map(d => d.split(":")[0].trim().toLowerCase()).filter(Boolean); for (const t of sels) for (const pr of props) COVERED.add(norm(t) + "|" + propBase(pr)) } else if (b.inner) collectCovered(b.inner) } }
/* L'aperçu du CV reste une « feuille » blanche, comme le PDF. */
const PAPER = /\.cv(doc|side|main|photo|goal|task|sheet|sub|meta|measure)\b|#cvPrint/;
function prefixSel(sel) { return splitTop(sel, ",").map(s => { s = s.trim(); if (/data-theme|\.dark\b/.test(s) || PAPER.test(s)) return null; if (/^(html|:root)\b/.test(s)) return s.replace(/^(html|:root)/, PFX); return PFX + " " + s }).filter(Boolean).join(",") }
/* Jetons de couleur de texte propres à certaines feuilles : valeur claire en mode sombre. */
const TEXT_TOKENS = {"--hg-ink": "#e8eefc", "--hg-muted": "#a8b8d6", "--hg-navy": "#b4c9ff", "--hg-blue": "#9dbcff", "--ink": "#e8eefc", "--muted": "#a9b6cf", "--navy": "#b4c9ff", "--blue": "#8fb4ff", "--text": "#e8eefc"};
const LIGHT_VAR = /var\(--(?:hg-)?(?:yellow|y|y2|orange|sky|accent-2)\b/;
function lightBg(decls) { /* le fond reste clair ou vif : on ne touche pas au texte sombre posé dessus */
  for (const d of decls) { const k = d.indexOf(":"); if (k < 0) continue; const prop = d.slice(0, k).trim().toLowerCase(); if (!/^background(-color)?$/.test(prop)) continue; const v = d.slice(k + 1);
    if (LIGHT_VAR.test(v)) return true;
    for (const t of v.match(COLOR_RE) || []) { const c = parse(t); if (!c || c.a < .6) continue; const n = tx(c, "bg") || c; const l = toHsl(n.r, n.g, n.b)[2]; if (l > .4) return true } }
  return false;
}
/* Variables de couleur locales (hors vc.css et brand.css, qui ont déjà leur thème) : valeurs sombres. */
const VAR_DARK = {"--bg": "#0b1428", "--ink": "#e8eefc", "--muted": "#a9b6cf", "--line": "#24344f", "--text": "#e8eefc"};
let CUR_FILE = "";
function genRule(r) {
  const entries = splitTop(r.sel, ",").map(x => x.trim()); const sel = prefixSel(r.sel); if (!sel) return "";
  const decls = splitTop(r.body, ";").map(d => d.trim()).filter(Boolean); const keep = []; const protectFg = lightBg(decls);
  for (const d of decls) { const k = d.indexOf(":"); if (k < 0) continue; const prop = d.slice(0, k).trim().toLowerCase(); let val = d.slice(k + 1).trim(); const imp = /!important\s*$/i.test(val); val = val.replace(/\s*!important\s*$/i, ""); if (prop.startsWith("--")) { if (!/^(vc|brand)\.css$/.test(CUR_FILE) && VAR_DARK[prop] && /^#|^rgb/i.test(val)) keep.push(`${prop}:${VAR_DARK[prop]}${imp ? "!important" : ""}`); continue }
    if (!imp && CUR_FILE !== "inline" && entries.every(e => COVERED.has(e + "|" + propBase(prop)))) continue; /* une règle claire en !important écrase tout thème sombre existant : on la reprend */
    let nv = null;
    if (/^(color|fill|stroke)$/.test(prop)) { if (protectFg) { keep.push(`${prop}:${val}${imp ? "!important" : ""}`); continue } const m = /^var\(\s*(--[a-z0-9-]+)\s*(?:,[^)]*)?\)$/.exec(val); if (m && TEXT_TOKENS[m[1]]) nv = TEXT_TOKENS[m[1]] }
    if (!nv) { if (protectFg && /^(color|fill|stroke|-webkit-text-fill-color|caret-color)$/.test(prop)) { keep.push(`${prop}:${val}${imp ? "!important" : ""}`); continue } nv = mapValue(prop, val) }
    if (nv) keep.push(`${prop}:${nv}${imp ? "!important" : ""}`) }
  return keep.length ? `${sel}{${keep.join(";")}}\n` : "";
}
function gen(blocks) { let s = ""; for (const b of blocks) { if (b.sel !== undefined) s += genRule(b); else if (b.inner && /^@media/.test(b.at)) { const inner = gen(b.inner); if (inner) s += `${b.at}{\n${inner}}\n` } } return s }
/* Styles écrits dans <style> de quelques pages : mêmes règles, dans inline-dark.css. */
const INLINE_PAGES = ["partenaires.html", "hostgo-demandes.html", "404.html"];
function inlineCss() { return INLINE_PAGES.map(f => [...fs.readFileSync(f, "utf8").matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join("\n")).join("\n") }
for (const f of ALLCSS) collectCovered(parseBlocks(fs.readFileSync(f, "utf8")));
for (const [outFile, files] of Object.entries(BUNDLES)) {
  let css = `@media screen{\n/* Mode sombre — GÉNÉRÉ par tools/gen-dark.mjs : ne pas modifier à la main (relancer le script). */\n`;
  if (outFile === "site-dark.css") css += `${PFX}{color-scheme:dark;--text:#e8eefc}\n`;
  for (const f of files) { CUR_FILE = f; const g = gen(parseBlocks(fs.readFileSync(f, "utf8"))); if (g) css += `/* ${f} */\n${g}` }
  if (outFile === "site-dark.css") css += `/* Ajustements manuels : images et champs de formulaire */\n${PFX} img:not([src$=".svg"]){filter:brightness(.92)}\n${PFX} input,${PFX} select,${PFX} textarea{color-scheme:dark}\n${PFX} th{background:var(--accent-soft,#102a63);color:var(--ink,#e8f0ff)}\n${PFX}{--orange:#8fb4ff;--orange-dark:#c3d6ff;--orange-soft:#102a63}\n${PFX} .cta{background:#1d4ed8;color:#fff}\n${PFX} .cta h2{color:#fff}\n${PFX} .vc-mute{color:#9fb0cf}\n`;
  if (outFile === "ausbildung-dark.css") {
    /* Feuille de CV : reste blanche et lisible (les règles sombres des pages ne doivent pas éclaircir son texte) */
    const T = "p,li,div,span,small,a,b,i,em,strong", D = `${PFX} body .cvdoc`;
    css += `${PFX} .cvdoc{color:#1f2328}\n${D} .cvmain :is(${T}){color:#1f2328}\n${D} .cvmain h1,${D} .cvmain h2{color:#10285a}\n${D} .cvmain .cvsub,${D} .cvmain .cvtask{color:#445}\n${D} .cvmain .cvgoal{color:#1a56db}\n${D} .cvside :is(${T}){color:#fff}\n${D} .cvside h2{color:#a9c1f5}\n`
    /* Aperçu du CV côté entreprise (.cvsheet) */
    const S = `${PFX} body .cvsheet`;
    css += `${PFX} .cvsheet{color:#1f2328}\n${S} :is(h3,p,div,li,span,small,a,b,i,em,strong){color:#1f2328}\n${S} h4{color:#10285a}\n${S} p.cvmeta{color:#334}\n${S} p.cvhint{color:#667}\n`;
  }
  css += "}\n"; /* uniquement à l'écran : l'impression et le PDF restent clairs */
  fs.writeFileSync(outFile, css);
  console.log(outFile, ":", css.length, "octets");
}
{ CUR_FILE = "inline"; const g = gen(parseBlocks(inlineCss())); const css = `@media screen{\n/* Mode sombre — GÉNÉRÉ par tools/gen-dark.mjs (styles écrits dans partenaires.html, hostgo-demandes.html, 404.html). */\n${g}}\n`; fs.writeFileSync("inline-dark.css", css); console.log("inline-dark.css :", css.length, "octets") }
