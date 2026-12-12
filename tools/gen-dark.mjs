/* Génère ausbildung-dark.css : version sombre des couleurs écrites en dur dans les feuilles des pages Ausbildung.
   Usage : node tools/gen-dark.mjs   (réécrit ausbildung-dark.css). Les règles sont préfixées par html[data-theme="dark"]. */
import fs from "node:fs";
const FILES = ["site.css", "nav.css", "ausbildung-allemagne.css", "ausbildung-pays.css", "ausbildung-entreprise.css", "ausbildung-radar.css", "harmonie.css"];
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
/* L'aperçu du CV reste une « feuille » blanche, comme le PDF. */
const PAPER = /\.cv(doc|side|main|photo|goal|task|sheet|sub|meta|measure)\b|#cvPrint/;
function prefixSel(sel) { return splitTop(sel, ",").map(s => { s = s.trim(); if (/data-theme|\.dark\b/.test(s) || PAPER.test(s)) return null; if (/^(html|:root)\b/.test(s)) return s.replace(/^(html|:root)/, PFX); return PFX + " " + s }).filter(Boolean).join(",") }
function genRule(r) {
  const sel = prefixSel(r.sel); if (!sel) return "";
  const decls = splitTop(r.body, ";").map(d => d.trim()).filter(Boolean); const keep = [];
  for (const d of decls) { const k = d.indexOf(":"); if (k < 0) continue; const prop = d.slice(0, k).trim().toLowerCase(); let val = d.slice(k + 1).trim(); const imp = /!important\s*$/i.test(val); val = val.replace(/\s*!important\s*$/i, ""); if (prop.startsWith("--")) continue; const nv = mapValue(prop, val); if (nv) keep.push(`${prop}:${nv}${imp ? "!important" : ""}`) }
  return keep.length ? `${sel}{${keep.join(";")}}\n` : "";
}
function gen(blocks) { let s = ""; for (const b of blocks) { if (b.sel !== undefined) s += genRule(b); else if (b.inner && /^@media/.test(b.at)) { const inner = gen(b.inner); if (inner) s += `${b.at}{\n${inner}}\n` } } return s }
let css = `@media screen{
/* Mode sombre des pages Ausbildung — GÉNÉRÉ par tools/gen-dark.mjs : ne pas modifier à la main (relancer le script). */\n${PFX}{color-scheme:dark;--text:#e8eefc}\n`;
for (const f of FILES) { const g = gen(parseBlocks(fs.readFileSync(f, "utf8"))); if (g) css += `/* ${f} */\n${g}` }
css += `/* Ajustements manuels : images et fonds restés clairs */\n${PFX} img:not([src$=".svg"]){filter:brightness(.92)}\n${PFX} .cvdoc{color:#1f2328}\n${PFX} input,${PFX} select,${PFX} textarea{color-scheme:dark}\n`;
css += "}\n"; /* uniquement à l'écran : l'impression et le PDF du CV restent clairs */
fs.writeFileSync("ausbildung-dark.css", css);
console.log("ausbildung-dark.css :", css.length, "octets");
