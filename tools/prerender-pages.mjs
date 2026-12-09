#!/usr/bin/env node
/* Pages de contenu par langue : /en/guide-visa.html, /ar/faq.html, … (le français reste à l'adresse d'origine).
   Pour chaque page et chaque langue : ouvre la page dans un navigateur avec seulement le moteur de traduction (lang-menu.js, site-i18n.js, i18n/*),
   relève le HTML traduit (titre, description, texte), puis ajoute <base href="/">, l'adresse canonique de la langue, les balises hreflang réciproques,
   et réécrit les liens internes vers la version de la même langue. Met aussi à jour : balises hreflang des pages françaises, sitemap.xml,
   et la liste des pages dans lang-menu.js.
   Usage :  NODE_PATH="$(npm root -g)" node tools/prerender-pages.mjs [http://localhost:8123]   (serveur statique requis)
            node tools/prerender-pages.mjs --check   (sans navigateur : vérifie que les pages générées existent et sont à jour) */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://checkmyvisa.org";
const LANGS = ["fr", "en", "es", "pt", "de", "ar", "zh"], OTHER = LANGS.slice(1);
const HREF = { fr: "fr", en: "en", es: "es", pt: "pt", de: "de", ar: "ar", zh: "zh-Hans" };
import { PAGES, rewriteLinks, withLangAlt } from "./pages.mjs";
export { PAGES };
const rd = (f) => (existsSync(path.join(root, f)) ? readFileSync(path.join(root, f), "utf8") : "");
const url = (l, f) => ORIGIN + (l === "fr" ? "/" : "/" + l + "/") + (f === "index" ? "" : f);
const MA = "<!--hreflang-->", MB = "<!--/hreflang-->";
const hreflang = (f) => OTHER.concat(["fr"]).sort((a, b) => LANGS.indexOf(a) - LANGS.indexOf(b)).map((l) => `<link rel="alternate" hreflang="${HREF[l]}" href="${url(l, f)}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${url("fr", f)}">`;
/* Empreinte des sources d'une page générée : à relancer le générateur quand elle change. */
export function hash(f, l) {
  const n = f.replace(/\.html$/, "");
  const h = createHash("sha256");
  for (const x of [rd(f).replace(new RegExp(MA + "[\\s\\S]*?" + MB), ""), rd("site-i18n.js"), rd("i18n/common.js"), rd("i18n/" + n + ".js"), rd("i18n/" + l + "/common.js"), rd("i18n/" + l + "/" + n + ".js")]) h.update(x).update("\0");
  return h.digest("hex").slice(0, 16);
}
const withHreflang = (html, f) => {
  const block = `${MA}\n${hreflang(f)}\n${MB}`;
  if (html.includes(MA)) return html.replace(new RegExp(MA + "[\\s\\S]*?" + MB), block);
  if (!/<link rel="canonical" href="[^"]*">/.test(html)) throw new Error("pas de balise canonical : " + f);
  return html.replace(/(<link rel="canonical" href="[^"]*">)/, `$1\n${block}`);
};
function finish(html, f, l) {
  const rep = (re, to) => { if (!re.test(html)) throw new Error(`motif introuvable (${f} ${l}) : ${re}`); html = html.replace(re, () => to); };
  rep(/<meta charset="utf-8">/i, '<meta charset="utf-8">\n<base href="/">');
  rep(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url(l, f)}">`);
  if (/<meta property="og:url"/.test(html)) rep(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url(l, f)}">`);
  html = html.replace(new RegExp(MA + "[\\s\\S]*?" + MB), "");
  html = html.replace(/(<link rel="canonical" href="[^"]*">)/, `$1\n${MA}\n${hreflang(f)}\n${MB}`);
  html = rewriteLinks(html, l);
  return html.replace(/^(<!doctype html>)/i, `$1\n<!--src:${hash(f, l)}-->`);
}
function sitemap() {
  let s = rd("sitemap.xml");
  s = s.replace(/\s*<url>\s*<loc>https:\/\/checkmyvisa\.org\/(?:en|es|pt|de|ar|zh)\/[^<]*<\/loc>[\s\S]*?<\/url>/g, "");
  const known = new Set(["index", ...PAGES]);
  const alts = (f) => OTHER.concat(["fr"]).sort((a, b) => LANGS.indexOf(a) - LANGS.indexOf(b)).map((l) => `\n    <xhtml:link rel="alternate" hreflang="${HREF[l]}" href="${url(l, f)}"/>`).join("") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url("fr", f)}"/>`;
  const today = new Date().toISOString().slice(0, 10);
  const entry = (l, f, last) => `  <url><loc>${url(l, f)}</loc><lastmod>${last}</lastmod>${alts(f)}\n  </url>`;
  s = s.replace(/[ \t]*<url>\s*<loc>(https:\/\/checkmyvisa\.org\/([^<]*))<\/loc>(?:<lastmod>([^<]*)<\/lastmod>)?[\s\S]*?<\/url>/g, (m, loc, p, last) => {
    const f = p === "" ? "index" : p;
    if (!known.has(f)) return m;
    const lm = last || today;
    return [entry("fr", f, lm), ...OTHER.map((l) => entry(l, f, lm))].join("\n");
  });
  return s;
}
if (process.argv.includes("--check")) {
  let bad = 0;
  for (const f of PAGES) for (const l of OTHER) {
    const t = rd(l + "/" + f);
    if (!t) { console.error("Manquante :", l + "/" + f); bad++; continue; }
    if (!t.includes(`<!--src:${hash(f, l)}-->`)) { console.error("Pas à jour :", l + "/" + f); bad++; }
  }
  const lm = rd("lang-menu.js");
  if (!lm.includes("/*pages*/" + JSON.stringify(PAGES) + "/*end*/")) { console.error("Liste des pages de lang-menu.js à régénérer"); bad++; }
  if (bad) process.exit(1);
  console.log(`Pages de contenu par langue à jour (${PAGES.length} pages × ${OTHER.length} langues).`);
  process.exit(0);
}
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv.find((a) => /^https?:/.test(a)) || "http://localhost:8123";
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
const todo = only ? PAGES.filter((f) => f.startsWith(only)) : PAGES;
const browser = await chromium.launch();
async function render(f, l) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
  await ctx.route("**/*", (r) => {
    const u = new URL(r.request().url());
    if (u.origin !== base) return r.abort();
    if (r.request().resourceType() === "script" && !/\/(lang-menu|site-i18n)\.js$/.test(u.pathname) && !/\/i18n\//.test(u.pathname)) return r.abort();
    return r.continue();
  });
  const p = await ctx.newPage();
  await p.goto(`${base}/${f}?lang=${l}`, { waitUntil: "load" });
  await p.waitForTimeout(500);
  const html = await p.evaluate(() => {
    document.querySelectorAll(".sn-lang").forEach((e) => e.remove());
    document.querySelectorAll(".pg-hero").forEach((h) => {
      const inn = h.querySelector(".pg-in");
      if (inn) [...inn.children].filter((k) => !k.classList.contains("pg-tag")).forEach((k) => h.parentNode.insertBefore(k, h));
      h.remove();
    });
    document.querySelectorAll("script[src]").forEach((s) => { if (/i18n\/(es|pt|de|zh)\//.test(s.getAttribute("src") || "")) s.remove(); });
    return "<!doctype html>\n" + document.documentElement.outerHTML + "\n";
  });
  await ctx.close();
  return html;
}
let n = 0;
for (const f of todo) {
  const src = rd(f);
  const nsrc = withLangAlt(withHreflang(src, f), f);
  if (nsrc !== src) writeFileSync(path.join(root, f), nsrc);
  for (const l of OTHER) {
    mkdirSync(path.join(root, l), { recursive: true });
    writeFileSync(path.join(root, l, f), finish(await render(f, l), f, l));
    n++;
  }
  console.log("OK", f);
}
await browser.close();
writeFileSync(path.join(root, "lang-menu.js"), rd("lang-menu.js").replace(/\/\*pages\*\/[\s\S]*?\/\*end\*\//, () => "/*pages*/" + JSON.stringify(PAGES) + "/*end*/"));
writeFileSync(path.join(root, "sitemap.xml"), sitemap());
console.log(n + " pages générées.");
