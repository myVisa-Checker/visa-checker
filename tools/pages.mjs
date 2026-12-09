/* Pages de contenu qui ont une version par langue (/en/guide-visa.html …) : générées par tools/prerender-pages.mjs. */
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PAGES = readdirSync(root).filter((f) => /^(a-propos|conditions|confidentialite|contact|cookies|faq|mentions-legales|guide-[a-z0-9-]+)\.html$/.test(f)).sort();
/* Liens internes d'une page de langue : vers la version de la même langue des pages traduites (et de l'accueil). */
export function rewriteLinks(html, l) {
  const set = new Set(PAGES);
  return html.replace(/<a\b[^>]*>/g, (tag) => {
    if (/\shreflang=/.test(tag)) return tag;
    return tag.replace(/(\shref=")([^"#?]*)([^"]*)(")/, (m, a, p, rest, z) => {
      const q = p.replace(/^\.\//, "").replace(/^\//, "");
      if (/^[a-z]+:/i.test(p) || p.startsWith("//")) return m;
      if (set.has(q)) return `${a}/${l}/${q}${rest}${z}`;
      if (q === "" || q === "index.html") return `${a}/${l}/${rest}${z}`;
      return m;
    });
  });
}
/* Liens explorables vers les 7 versions d'une page (en plus des balises hreflang et du sitemap) : un robot d'indexation les suit sans JavaScript. */
const NAMES = [["fr", "fr", "Français"], ["en", "en", "English"], ["es", "es", "Español"], ["pt", "pt", "Português"], ["de", "de", "Deutsch"], ["ar", "ar", "العربية"], ["zh", "zh-Hans", "中文"]];
export const LA = "<!--lang-alt-->", LB = "<!--/lang-alt-->";
export function langAlt(f) {
  const links = NAMES.map(([l, h, n]) => `<a lang="${h}" hreflang="${h}" href="${(l === "fr" ? "/" : "/" + l + "/") + (f === "index" ? "" : f)}">${n}</a>`).join(" · ");
  return `${LA}\n<nav class="lang-alt" aria-label="Languages" dir="ltr" style="text-align:center;padding:14px 12px 22px;font-size:.85rem;line-height:2">${links}</nav>\n${LB}`;
}
export function withLangAlt(html, f) {
  const block = langAlt(f);
  if (html.includes(LA)) return html.replace(new RegExp(LA + "[\\s\\S]*?" + LB), () => block);
  if (!html.includes("</body>")) throw new Error("pas de </body> : " + f);
  return html.replace("</body>", () => block + "\n</body>");
}
