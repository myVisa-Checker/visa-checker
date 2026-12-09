#!/usr/bin/env node
/* Pré-rendu de l'accueil : ouvre chaque version linguistique dans un navigateur, relève le contenu que visa-app.js construit
   (titre, accroche, page d'accueil, pied de page) et l'enregistre dans tools/prerender-data.json. build-langs.mjs l'injecte ensuite
   dans index.html et dans /en/ … /zh/, pour que le texte traduit soit présent dans le HTML lu par Google. Au chargement, visa-app.js
   remplace ce contenu par le sien : l'affichage ne change pas.
   Prérequis : Playwright (NODE_PATH="$(npm root -g)") et un serveur statique ; usage : node tools/prerender.mjs [http://localhost:8123]
   À relancer quand les textes de l'accueil changent, puis : node tools/build-langs.mjs */
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] || "http://localhost:8123";
export const IDS = ["brand", "sub", "h1", "home", "links", "disc", "legal"];
const out = {};
const b = await chromium.launch();
for (const l of ["fr", "en", "es", "pt", "de", "ar", "zh"]) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: l === "zh" ? "zh-CN" : l });
  await ctx.addInitScript((x) => { try { localStorage.setItem("vc_lang", x); } catch (e) { /* ignore */ } }, l);
  const p = await ctx.newPage();
  await p.goto(base + (l === "fr" ? "/" : "/" + l + "/"), { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  out[l] = await p.evaluate((ids) => {
    const r = {};
    for (const id of ids) {
      const e = document.getElementById(id);
      if (!e) continue;
      const c = e.cloneNode(true);
      c.querySelectorAll("script,canvas,[data-a3d]").forEach((n) => n.removeAttribute && n.removeAttribute("data-a3d"));
      r[id] = c.innerHTML.replace(/<!--\/?pre-->/g, "").trim();
    }
    return r;
  }, IDS);
  await ctx.close();
}
await b.close();
writeFileSync(path.join(root, "tools/prerender-data.json"), JSON.stringify(out, null, 1) + "\n");
for (const l of Object.keys(out)) console.log(l, IDS.map((i) => i + ":" + (out[l][i] || "").length).join(" "));
