#!/usr/bin/env node
/* Pages d'accueil par langue : /en/, /es/, /pt/, /de/, /ar/, /zh/ (le français reste à la racine).
   Chaque page est une copie de index.html avec <html lang dir>, <base href="/"> (les liens relatifs restent valides), titre et
   description traduits, adresse canonique propre et balises hreflang. La langue d'affichage est déduite de l'adresse (lang-menu.js).
   index.html est la source ; lancer après toute modification : node tools/build-langs.mjs  (bump-version.mjs le fait aussi).
   Option --check : échoue si un fichier généré n'est pas à jour. */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { rewriteLinks, withLangAlt } from "./pages.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://checkmyvisa.org";
export const LANGS = ["fr", "en", "es", "pt", "de", "ar", "zh"];
const HREF = { fr: "fr", en: "en", es: "es", pt: "pt", de: "de", ar: "ar", zh: "zh-Hans" };
const OGL = { fr: "fr_TN", en: "en_US", es: "es_ES", pt: "pt_PT", de: "de_DE", ar: "ar_TN", zh: "zh_CN" };
const url = (l) => ORIGIN + (l === "fr" ? "/" : "/" + l + "/");
/* Textes de l'en-tête (à relire par un locuteur natif). */
const META = {
  en: ["CheckMyVisa: your visa file checked before you apply", "Visa document checklist for travellers of all nationalities (France and e-Visa), refusal appeal pack, hotel and flight comparison tools. Available in several languages.", "Check your visa documents, prepare an appeal and compare hotels and flights.", "Your visa file, checked before you apply."],
  es: ["CheckMyVisa: su expediente de visado revisado antes de presentarlo", "Lista de documentos de visado para viajeros de todas las nacionalidades (Francia y e-Visa), paquete de recurso en caso de denegación, comparadores de hoteles y vuelos. Disponible en varios idiomas.", "Revise sus documentos de visado, prepare un recurso y compare hoteles y vuelos.", "Su expediente de visado, revisado antes de presentarlo."],
  pt: ["CheckMyVisa: o seu processo de visto verificado antes da entrega", "Lista de documentos de visto para viajantes de todas as nacionalidades (França e e-Visa), pacote de recurso em caso de recusa, comparadores de hotéis e voos. Disponível em vários idiomas.", "Verifique os seus documentos de visto, prepare um recurso e compare hotéis e voos.", "O seu processo de visto, verificado antes da entrega."],
  de: ["CheckMyVisa: Ihre Visa-Unterlagen geprüft, bevor Sie sie einreichen", "Checkliste der Visa-Unterlagen für Reisende aller Nationalitäten (Frankreich und e-Visa), Widerspruchspaket bei Ablehnung, Vergleich von Hotels und Flügen. In mehreren Sprachen verfügbar.", "Prüfen Sie Ihre Visa-Unterlagen, bereiten Sie einen Widerspruch vor und vergleichen Sie Hotels und Flüge.", "Ihre Visa-Unterlagen, geprüft vor der Einreichung."],
  ar: ["CheckMyVisa: ملف التأشيرة الخاص بك مُراجَع قبل التقديم", "قائمة وثائق التأشيرة للمسافرين من جميع الجنسيات (فرنسا وe-Visa)، وحزمة الطعن في حال الرفض، ومقارنة الفنادق والرحلات الجوية. متوفر بعدة لغات.", "راجع وثائق التأشيرة وجهّز طعنًا وقارن الفنادق والرحلات.", "ملف التأشيرة الخاص بك، مُراجَع قبل التقديم."],
  zh: ["CheckMyVisa：递交前先核对您的签证材料", "适用于各国旅客的签证材料清单（法国与电子签证）、被拒后的申诉材料包，以及酒店和机票比价工具。提供多种语言。", "核对签证材料，准备申诉，并比较酒店和机票。", "递交前先核对您的签证材料。"],
};
const alt = () => LIST_ALT;
const LIST_ALT = LANGS.map((l) => `<link rel="alternate" hreflang="${HREF[l]}" href="${url(l)}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${url("fr")}">`;
const MARK_A = "<!--hreflang-->", MARK_B = "<!--/hreflang-->";
/* Contenu pré-rendu (tools/prerender.mjs) : injecté dans les éléments que visa-app.js remplit au chargement. */
const PRE_FILE = path.join(root, "tools/prerender-data.json");
const PRE = existsSync(PRE_FILE) ? JSON.parse(readFileSync(PRE_FILE, "utf8")) : {};
function inject(html, l) {
  const d = PRE[l];
  if (!d) return html;
  for (const [id, c] of Object.entries(d)) {
    if (!c) continue;
    const re = new RegExp(`(<(\\w+)\\b[^>]*\\bid="${id}"[^>]*>)(?:<!--pre-->[\\s\\S]*?<!--/pre-->)?(</\\2>)`);
    if (!re.test(html)) throw new Error("élément introuvable pour le pré-rendu : #" + id);
    html = html.replace(re, (m, a, t, z) => a + "<!--pre-->" + c + "<!--/pre-->" + z);
  }
  return html;
}
/* Une seule langue par adresse : retire du HTML les blocs lang="xx" des autres langues. Dans un même parent, si un bloc existe dans la langue
   de la page, les autres sont supprimés ; pour pt/de/zh sans bloc propre, on garde l'anglais (repli prévu par les feuilles de style). */
const VOID = new Set(["meta", "link", "img", "br", "hr", "input", "source", "wbr", "area", "col", "base", "track", "embed"]);
export function stripLangs(html, L) {
  const re = /<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<(\/?)([a-zA-Z][\w:-]*)([^>]*)>/g;
  const root = { kids: [], tag: "#root" };
  const stack = [root];
  let m;
  while ((m = re.exec(html))) {
    if (m[0].startsWith("<!--") || m[1]) continue;
    const close = m[2] === "/", tag = m[3].toLowerCase();
    if (!close) {
      const lm = /\slang="([a-zA-Z-]+)"/.exec(m[4]);
      const node = { tag, start: m.index, end: m.index + m[0].length, lang: lm && tag !== "html" && !/\shreflang=/.test(m[4]) ? lm[1].toLowerCase() : "", kids: [] };
      stack[stack.length - 1].kids.push(node);
      if (!VOID.has(tag) && !/\/\s*$/.test(m[4])) stack.push(node);
    } else {
      let i = stack.length - 1;
      while (i > 0 && stack[i].tag !== tag) i--;
      if (i > 0) { stack[i].end = m.index + m[0].length; stack.length = i; }
    }
  }
  if (stack.length > 1) throw new Error("HTML non équilibré (balise <" + stack[stack.length - 1].tag + "> non fermée)");
  const cut = [];
  (function walk(n) {
    const g = n.kids.filter((k) => k.lang);
    if (g.length) {
      let keep = null;
      if (g.some((k) => k.lang === L)) keep = new Set([L]);
      else if (/^(pt|de|zh)$/.test(L) && g.some((k) => k.lang === "en")) keep = new Set(["en"]);
      if (keep) for (const k of g) if (!keep.has(k.lang)) cut.push([k.start, k.end]);
    }
    for (const k of n.kids) if (!cut.some(([a, b]) => k.start >= a && k.end <= b)) walk(k);
  })(root);
  cut.sort((a, b) => b[0] - a[0]);
  for (const [a, b] of cut) html = html.slice(0, a) + html.slice(b);
  return html;
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

export function build() {
  let src = readFileSync(path.join(root, "index.html"), "utf8");
  const block = `${MARK_A}\n${LIST_ALT}\n${MARK_B}`;
  if (src.includes(MARK_A)) src = src.replace(new RegExp(MARK_A + "[\\s\\S]*?" + MARK_B), block);
  else src = src.replace(/(<link rel="canonical" href="[^"]*">)/, `$1\n${block}`);
  src = withLangAlt(src, "index");
  const out = { "index.html": inject(src, "fr") };
  for (const l of LANGS.filter((x) => x !== "fr")) {
    const m = META[l];
    let h = inject(src, l);
    const rep = (re, to) => { if (!re.test(h)) throw new Error("motif introuvable : " + re); h = h.replace(re, () => to); };
    rep(/<html lang="fr">/, `<html lang="${l}"${l === "ar" ? ' dir="rtl"' : ""}>`);
    rep(/<meta charset="utf-8">/, `<meta charset="utf-8">\n<base href="/">`);
    rep(/<title>[^<]*<\/title>/, `<title>${esc(m[0])}</title>`);
    rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(m[1])}">`);
    rep(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(m[0])}">`);
    rep(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(m[2])}">`);
    rep(/<meta property="og:locale" content="[^"]*">\n(?:<meta property="og:locale:alternate" content="[^"]*">\n)*/, `<meta property="og:locale" content="${OGL[l]}">\n` + LANGS.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${OGL[x]}">`).join("\n") + "\n");
    rep(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(m[3])}">`);
    rep(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url(l)}">`);
    rep(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url(l)}">`);
    out[l + "/index.html"] = rewriteLinks(stripLangs(h, l), l);
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = build(), check = process.argv.includes("--check");
  let bad = 0;
  for (const [f, c] of Object.entries(out)) {
    const p = path.join(root, f);
    const cur = existsSync(p) ? readFileSync(p, "utf8") : null;
    if (check) { if (cur !== c) { console.error("Pas à jour :", f); bad++; } continue; }
    if (cur !== c) { mkdirSync(path.dirname(p), { recursive: true }); writeFileSync(p, c); }
  }
  if (check && bad) process.exit(1);
  console.log(check ? "Pages par langue à jour." : "Pages par langue générées : " + Object.keys(out).filter((f) => f !== "index.html").join(", "));
}
