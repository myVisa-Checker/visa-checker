/* Page d'accueil Ausbildung (maquette « Construisez votre avenir ») : en-tête, vignettes candidat / entreprise, 10 pays, 4 langues, liens, mise en page 390/1280 px.
   Usage : python3 -m http.server 8770 (racine du dépôt) puis node ausbildung/tests/hub.e2e.cjs [url] */
"use strict";
const assert = require("assert"), {chromium} = require("playwright");
const BASE = process.argv[2] || "http://localhost:8770";
const EXPECT = {
  de: ["Ich bin Bewerber", "Ich vertrete ein Unternehmen", "Gestalten Sie Ihre berufliche Zukunft international"],
  en: ["I am a candidate", "I represent a company", "Build your professional future internationally"],
  fr: ["Je suis candidat", "Je représente une entreprise", "Construisez votre avenir professionnel à l'international"],
  ar: ["أنا مترشح", "أمثّل شركة", "ابنِ مستقبلك المهني على المستوى الدولي"]
};
(async () => {
  const browser = await chromium.launch();
  for (const [w, h] of [[390, 844], [1280, 900]]) {
    for (const lang of ["de", "en", "fr", "ar"]) {
      const ctx = await browser.newContext({viewport: {width: w, height: h}, serviceWorkers: "block"}), p = await ctx.newPage();
      const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
      await p.goto(`${BASE}/ausbildung-allemagne.html?lang=${lang}`); await p.waitForSelector(".atile");
      await p.waitForLoadState("load");
      const tag = `${lang}@${w}`;
      const labels = await p.$$eval(".atile h3", (e) => e.map((x) => x.textContent.trim()));
      assert.deepEqual(labels, [EXPECT[lang][0], EXPECT[lang][1]], tag + " : titres des vignettes");
      assert.equal((await p.textContent("#ah1")).trim(), EXPECT[lang][2], tag + " : titre de l'en-tête");
      assert.equal(await p.getAttribute("#hub", "dir"), lang === "ar" ? "rtl" : "ltr", tag + " : sens de lecture");
      assert.equal(await p.getAttribute("#hub", "lang"), lang);
      const hrefs = await p.$$eval(".atile a.btn", (e) => e.map((a) => a.getAttribute("href")));
      assert.deepEqual(hrefs, ["./ausbildung-candidat-espace.html", "./ausbildung-entreprise.html"], tag + " : boutons des vignettes");
      const box = await p.$$eval(".atile", (e) => e.map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));
      assert.equal(box[0][0], box[1][0], tag + " : vignettes de même largeur " + JSON.stringify(box));
      if (w >= 1280) assert.equal(box[0][1], box[1][1], tag + " : vignettes de même hauteur sur PC " + JSON.stringify(box));
      assert.ok(await p.$eval(".ah-img", (i) => i.complete && i.naturalWidth > 0), tag + " : image d'en-tête chargée");
      assert.equal(await p.$$eval(".aflags li", (e) => e.length), 10, tag + " : 10 pays dans le bandeau");
      assert.equal(await p.$$eval(".cgrid .cc", (e) => e.length), 10, tag + " : 10 cartes pays");
      assert.equal(await p.$$eval(".cgrid .cc.on", (e) => e.length), 1, tag + " : un seul pays ouvert (Allemagne)");
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, tag + " : pas de défilement horizontal");
      assert.equal((await p.title()).length > 10, true);
      assert.deepEqual(errs, [], tag + " : aucune erreur " + errs.join("|"));
      if (w === 390 && lang === "fr" && process.env.SHOT_DIR) await p.screenshot({path: process.env.SHOT_DIR + "/hub-390-fr.png", fullPage: true});
      await ctx.close();
    }
  }
  // liens : vignettes et carte Allemagne
  {
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, serviceWorkers: "block"}), p = await ctx.newPage();
    await p.goto(`${BASE}/ausbildung-allemagne.html?lang=fr`);
    await p.click("#candidats a.btn"); await p.waitForURL(/ausbildung-candidat\.html/);
    await p.goto(`${BASE}/ausbildung-allemagne.html?lang=fr`);
    await p.click("#entreprises a.btn"); await p.waitForURL(/ausbildung-entreprise\.html/);
    await p.goto(`${BASE}/ausbildung-allemagne.html?lang=fr`);
    await p.click(".btn.go"); await p.waitForFunction(() => location.hash === "#pays");
    await p.click(".cgrid .cc.on"); await p.waitForURL(/\/ausbildung\/$/);
    await p.waitForSelector(".pick-card"); await ctx.close();
  }
  // accueil → vignette Ausbildung → page d'accueil Ausbildung
  {
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, serviceWorkers: "block"}), p = await ctx.newPage();
    // Visiteur de retour : sa langue est déjà enregistrée (sinon l'écran « choix de la langue » de la première visite recouvre l'accueil).
    await ctx.addInitScript(() => { try { localStorage.setItem("vc_lang", "fr"); } catch (e) { /* ignore */ } });
    await p.goto(`${BASE}/?accueil=1`); await p.waitForSelector("a.aus-link", {state: "attached"});
    const hrefs = await p.$$eval("a.aus-link", (e) => e.map((a) => a.getAttribute("href")));
    assert.ok(hrefs.length >= 1 && hrefs.every((h) => h === "./ausbildung-allemagne.html"), "carte d'accueil → hub : " + hrefs);
    await p.locator("a.aus-link:visible").first().click(); await p.waitForURL(/ausbildung-allemagne\.html/); await p.waitForSelector(".atile");
    await ctx.close();
  }
  await browser.close();
  console.log("Ausbildung page d'accueil (en-tête, vignettes, 10 pays, DE/EN/FR/AR, liens, 390 et 1280 px) : toutes les vérifications sont passées.");
})().catch((e) => { console.error(e); process.exit(1); });
