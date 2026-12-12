#!/usr/bin/env node
// Tests de base de CheckMyVisa. Aucune dépendance : node tests/run.mjs
// Vérifie la syntaxe des scripts, la validité des JSON, les fichiers référencés, la cohérence de version
// et le rendu de la section e-Visa pour les trois passeports (tn, ma, dz) dans les trois langues.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import vm from "node:vm";
import { posix } from "node:path";

let pass = 0, fail = 0;
const ok = (name, cond, detail = "") => { if (cond) { pass++; console.log("  ok   " + name); } else { fail++; console.log("  FAIL " + name + (detail ? " : " + detail : "")); } };
const read = (f) => readFileSync(f, "utf8");

console.log("Syntaxe JavaScript");
for (const f of ["vc-shared.js", "view-dossier-app.js", "view-joury-app.js", "view-entretien-app.js", "i18n/view-common.js", "i18n/view-dossier.js", "i18n/view-joury.js", "i18n/view-entretien.js", "visa-app.js", "flight-hold.js", "vols.js", "hotels.js", "joury.js", "redact.js", "avatar3d.js", "partner-form.js", "visa-pwa.js", "sw.js", "worker/visa-chat-worker.js", "worker/visa-proxy-worker.js", "worker/visa-flight-worker.js", "bump-version.mjs", "ausbildung/app.js","hostgo.js", "hostgo-hote.js", "hostgo-draft.js", "hostgo-map.js", "hostgo-match.js", "hostgo-offres.js", "hostgo-config.js", "hostgo-admin.js", "hostgo-voyageur.js", "hostgo-compte.js", "ausbildung/career-matcher.js", "ausbildung/tests/matcher.test.js"]) {
  try { execFileSync(process.execPath, ["--check", f], { stdio: "pipe" }); ok(f, true); } catch (e) { ok(f, false, String(e.stderr || e.message).split("\n")[0]); }
}

console.log("JSON");
for (const f of ["manifest.json", "rdv.json", "version.json", "ausbildung/data/occupations.json", "ausbildung/schemas/occupation.schema.json"]) {
  try { JSON.parse(read(f)); ok(f, true); } catch (e) { ok(f, false, e.message); }
}

console.log("Paiement (préparation Konnect / Flouci)");
const payJs = read("visa-app.js"), payHtml = read("index.html");
ok("ancienne méthode D17 retirée", !/\bD17\b/.test(payJs));
ok("aucun montant fixe dans le parcours de paiement", !/SVC_PRICE|Payer 10 DT|Pay 10 TND/.test(payJs));
ok("Konnect et Flouci affichés comme moyens à venir", /paymentMethodsHtml/.test(payJs) && /Konnect/.test(payJs) && /flouci/.test(payJs));
ok("adresse de facturation annoncée sans collecte prématurée", /Adresse de facturation/.test(payJs) && /Aucune adresse ni donnée bancaire n’est collectée/.test(payJs));
const payCss = read("vc.css");
ok("styles des deux moyens de paiement présents", /pay-konnect/.test(payCss) && /pay-flouci/.test(payCss));

console.log("Fichiers référencés par index.html");
const html = read("index.html");
const refs = [...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)].map((m) => m[1])
  .filter((r) => !/^(https?:|data:|mailto:|tel:|\/\/)/.test(r));
for (const r of [...new Set(refs)]) ok(r, r === "/" || existsSync(r.replace(/^\//, "")));

console.log("Sitemap");
const urls = [...read("sitemap.xml").matchAll(/<loc>https:\/\/checkmyvisa\.org\/([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const u of urls) { const p = u === "" ? "index.html" : u.endsWith("/") ? u + "index.html" : u; ok("sitemap : " + (u || "/"), existsSync(p)); }

console.log("Version");
const vj = JSON.parse(read("version.json")).version;
const sw = (read("sw.js").match(/const VERSION = "([^"]*)"/) || [])[1];
ok("sw.js et version.json ont la même version", vj === sw, vj + " / " + sw);

console.log("Sécurité (contrôles simples)");
ok("CSP présente dans index.html", /Content-Security-Policy/.test(html));
ok("CSP interdit les objets et les formulaires externes", /object-src 'none'/.test(html) && /form-action 'none'/.test(html));
const secretRe = /(AIza[0-9A-Za-z_-]{30,}|sk-[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
for (const f of ["visa-app.js", "joury.js", "visa-pwa.js", "index.html", "worker/visa-chat-worker.js", "worker/visa-proxy-worker.js"]) ok("aucune clé secrète dans " + f, !secretRe.test(read(f)));
const workerCode = read("worker/visa-chat-worker.js").split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
ok("aucun prestataire de paiement n'est codé en dur", !/KONNECT|FLOUCI|D17|PAY_MOCK/.test(workerCode));
ok("création et vérification de paiement désactivées explicitement", /body\.action === "pay_create" \|\| body\.action === "pay_check"/.test(workerCode) && /payment_unavailable/.test(workerCode));
ok("accès par codes existants conservé", /INTERVIEW_CODES/.test(workerCode) && /mint:/.test(workerCode));
ok("limite KV documentée comme best-effort", /KV n'offre pas d'incrément atomique/.test(read("worker/visa-chat-worker.js")));

console.log("Réservation de vol temporaire (module flight-hold)");
{
  const fh = read("flight-hold.js"), fw = read("worker/visa-flight-worker.js");
  const url = (fh.match(/var FLIGHT_URL = "([^"]*)"/) || [])[1];
  ok("module désactivé tant que FLIGHT_URL est vide (ou en https)", url === "" || /^https:\/\//.test(url), String(url));
  ok("vol Duffel réservé au propriétaire (FLIGHT_LIVE false, ?fh=test mémorisé)", /var FLIGHT_LIVE = false;/.test(fh) && /vc-owner-flight/.test(fh) && /ownerFlight\(\)/.test(read("visa-app.js")));
  ok("billet d'avion : plus d'agences ni de serveurs, uniquement vols.html (Duffel)", !/S\.need==="flight"&&window\.VCFlightHold/.test(read("visa-app.js")) && /nd\.dataset\.need==="flight"\)\{location\.href="\.\/vols\.html"/.test(read("visa-app.js")));
  ok("Worker : filtre Hold et commande de type hold", /requires_instant_payment === false/.test(fw) && /type: "hold"/.test(fw));
  ok("Worker : contrôle d'origine et clé en secret", /origin !== allowed/.test(fw) && /env\.DUFFEL_API_KEY/.test(fw) && !/duffel_(test|live)_[A-Za-z0-9]{10,}/.test(fw));
  ok("Worker : aucune donnée passager dans les journaux", !/console\.(log|error)\([^)]*(passenger|given_name|family_name|email|phone)/.test(fw));
  ok("Worker : échéance sauvegardée en KV et statut hold/expired/issued", /holdStatus/.test(fw) && /fh:order:/.test(fw) && /\/flight\/status/.test(fw) && /"expired"/.test(fw));
  ok("récapitulatif : échéance, compte à rebours et statut « expirée » en FR/EN/ES/AR/DE/ZH", (fh.match(/stExpired:/g) || []).length === 6 && (fh.match(/untilT:/g) || []).length === 6 && /function paint/.test(fh));
  ok("CSP autorise le Worker visa-flight", /connect-src[^"]*visa-flight\.rabehfly\.workers\.dev/.test(html));
  ok("clic « Billet d'avion » ouvre vols.html (si le module est actif)", /data-need[\s\S]{0,40}|nd\.dataset\.need==="flight"/.test(read("visa-app.js")) && /vols\.html/.test(read("visa-app.js")));
  ok("vols.html : CSP autorise le Worker visa-flight, scripts locaux seulement", /connect-src[^"]*visa-flight\.rabehfly\.workers\.dev/.test(read("vols.html")) && !/<script(?![^>]*src=)/.test(read("vols.html")));
  ok("Worker : /flight/places et classe de cabine validée", /\/flight\/places/.test(fw) && /CABINS/.test(fw));
  ok("vols.js : FR/EN/ES/PT/AR/DE/ZH et page inactive tant que le module est caché", (read("vols.js").match(/untilT:/g) || []).length === 7 && /FH\.enabled\(\)/.test(read("vols.js")));
  ok("fichiers du module dans le cache hors ligne", /"flight-hold\.js"/.test(read("sw.js")) && /"flight-hold\.css"/.test(read("sw.js")));
  ok("récapitulatif : mention « non émis » et date limite présentes en FR/EN/ES/AR/DE/ZH", (fh.match(/badge:/g) || []).length === 6 && (fh.match(/doc:/g) || []).length === 6);
}

console.log("Contraste des couleurs de marque (brand.css, WCAG AA = 4,5)");
{
  const css = read("brand.css");
  const grab = (re) => { const m = css.match(re); const o = {}; if (m) for (const x of m[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) o[x[1]] = x[2].trim(); return o; };
  const light = grab(/:root\{([\s\S]*?)\n\}/), dark = { ...light, ...grab(/:root\[data-theme="dark"\]\{([\s\S]*?)\n\}/) };
  const res = (map, v, d = 0) => { v = v.trim(); const m = v.match(/^var\((--[a-z0-9-]+)\)$/); return m && d < 8 ? res(map, map[m[1]] || "", d + 1) : v; };
  const rgb = (h) => { h = h.replace("#", ""); if (h.length === 3) h = [...h].map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
  const lum = (h) => { const [r, g, b] = rgb(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const pairs = [["--ink", "--bg"], ["--ink", "--surface"], ["--muted", "--bg"], ["--muted", "--surface"], ["--accent", "--surface"], ["--accent-ink", "--surface"], ["--on-accent", "--accent"]];
  for (const [name, map] of [["clair", light], ["sombre", dark]]) for (const [f, g] of pairs) {
    const a = res(map, map[f] || ""), b = res(map, map[g] || "");
    if (!/^#[0-9a-f]{3,6}$/i.test(a) || !/^#[0-9a-f]{3,6}$/i.test(b)) { ok(name + " " + f + " sur " + g, false, "valeur illisible : " + a + " / " + b); continue; }
    const r = ratio(a, b); ok(name + " " + f + " sur " + g + " = " + r.toFixed(1), r >= 4.5);
  }
}

console.log("Section e-Visa (tn, ma, dz × fr, en, ar)");
const src = read("visa-app.js").split("\n");
const a = src.findIndex((l) => l.startsWith("/* ===== e-Visa section"));
const b = src.findIndex((l) => l.startsWith("function evTitle"));
const ORIS = [{ id: "tn", n: { fr: "Tunisie", en: "Tunisia", ar: "تونس" } }, { id: "ma", n: { fr: "Maroc", en: "Morocco", ar: "المغرب" } }, { id: "dz", n: { fr: "Algérie", en: "Algeria", ar: "الجزائر" } }];
const ctx = { document: { addEventListener() {} }, window: { addEventListener() {} }, ORIS, S: { lang: "fr", origin: "tn", done: {}, evc: "" }, FLAGS: {}, flag: (c) => c, needsHtml: () => "", console };
vm.createContext(ctx);
let loaded = true;
try { vm.runInContext(src.slice(a, b + 1).join("\n") + "\nthis.api={evList,evListHtml,evDetailHtml,EVORI,EV,EVCONT,EVCK,VMX,VMCOND,VMDELAY,vmResult,setVM:(v)=>{VM=v}};", ctx); } catch (e) { loaded = false; ok("chargement du bloc e-Visa", false, e.message); }
if (loaded) {
  const api = ctx.api;
  for (const o of ["tn", "ma", "dz"]) for (const L of ["fr", "en", "ar"]) {
    ctx.S.origin = o; ctx.S.lang = L;
    let bad = [];
    try { const h = api.evListHtml(); if (/undefined|NaN/.test(h)) bad.push("liste"); } catch (e) { bad.push("liste : " + e.message); }
    for (const c of api.evList()) {
      ctx.S.evc = c.id;
      try { const h = api.evDetailHtml({}); if (/undefined|NaN|null/.test(h)) bad.push(c.id); } catch (e) { bad.push(c.id + " : " + e.message); }
      if (!api.EVCONT[c.id]) bad.push(c.id + " sans continent");
    }
    ok("e-Visa " + o + "/" + L + " (" + api.evList().length + " pays)", bad.length === 0, bad.slice(0, 5).join(", "));
  }
  ok("e-Visa : 6 continents, Amérique du Nord et du Sud séparées", api.EVCK.join() === "eu,af,na,sa,as,oc" && api.EVCONT.bo === "sa" && api.EVCONT.cu === "na" && Object.values(api.EVCONT).every((k) => api.EVCK.includes(k)));
  const vm_ = JSON.parse(read("visa-matrix.json"));
  ok("moteur : matrice complète (" + vm_.codes.length + " pays)", vm_.codes.length >= 195 && vm_.codes.every((c) => { const r = (vm_.rows[c] || "").split(","); return r.length === vm_.codes.length && r.every((v) => /^([veatfn-]|\d+)$/.test(v)); }));
  api.setVM(vm_);
  const badVm = [];
  for (const p of ["TN", "MA", "DZ", "FR", "IN"]) {
    ctx.S.origin = ["TN", "MA", "DZ"].includes(p) ? p.toLowerCase() : "tn";
    for (const L of Object.keys(api.VMX)) { ctx.S.lang = ["fr", "en", "es", "ar"].includes(L) ? L : "en"; for (const d of vm_.codes) { try { const h = api.vmResult(p, d, L); if (/undefined|NaN|\bnull\b/.test(h)) badVm.push(p + ">" + d + "/" + L); } catch (e) { badVm.push(p + ">" + d + " : " + e.message); } } }
  }
  ok("moteur : résultat lisible pour chaque destination (6 langues)", badVm.length === 0, badVm.slice(0, 5).join(", "));
  ctx.S.origin = "dz"; ctx.S.lang = "fr";
  ok("moteur : condition Algérie ➔ Turquie et lien officiel", /35-50/.test(api.vmResult("DZ", "TR", "fr")) && /mfa\.gov\.tr/.test(api.vmResult("DZ", "TR", "fr")));
  ok("moteur : choix du passeport par boutons retiré", !/data-evo|id="evsel"/.test(api.evListHtml()));
  api.setVM(null);
  for (const o of ["ma", "dz"]) { const miss = Object.keys(api.EVORI[o]).filter((id) => !api.EV.some((c) => c.id === id)); ok("EVORI." + o + " : tous les pays sont définis", miss.length === 0, miss.join(",")); }
}

const jouryHtml = read("joury.html"), jouryJs = read("joury.js"), worker = read("worker/visa-chat-worker.js");
ok("ancienne bulle Assistant CheckMyVisa retirée", !/id="vc-btn"/.test(html) && !/id="vc-box"/.test(html));
const appSrc = read("visa-app.js");
ok("accès Joury et Aicha depuis l'accueil", /vc-hero-assistant/.test(appSrc) && /joury\.html/.test(appSrc) && /view-dossier\.html/.test(appSrc));
ok("ancien bouton flottant Joury retiré (HTML et CSS)", !/joury-fab/.test(html));
ok("Aicha dispose d’un import documentaire", /id="aichaFile"/.test(jouryHtml) && /id="aichaAnalyse"/.test(jouryHtml));
ok("accès entretien Aicha contrôlé par code", /id="aichaCode"/.test(jouryHtml) && /mode:"interview",check:true/.test(jouryJs));
ok("modes Joury et Aicha séparés", /mode:mode\|\|""/.test(jouryJs) && /joury-refusal/.test(jouryJs) && /aicha-review/.test(jouryJs));
ok("prompts spécialisés présents dans le Worker", /SYSTEM_JOURY_REFUSAL/.test(worker) && /SYSTEM_AICHA_REVIEW/.test(worker) && /Tu es Aicha/.test(worker));

console.log("Checklist personnalisée et détection des pièces manquantes");
const checklistJs = read("visa-app.js");
const checklistHtml = read("index.html");
ok("détection dynamique des documents obligatoires manquants", /var missing=req\.filter\(function\(i\)\{return !S\.done\[i\.id\]\}\)/.test(checklistJs) && /missing\.map\(function\(i\)\{return '<li>'\+i\[S\.lang\]\[0\]/.test(checklistJs));
ok("état vide explicite quand toutes les pièces sont cochées", /allDone:"Tous les documents obligatoires sont cochés"/.test(checklistJs));
ok("aucun score de préparation ni pourcentage dans le rendu checklist", !/aria-valuenow|pct\+" %|Avancement du dossier|File progress/.test(checklistJs.slice(checklistJs.indexOf("function render(){"), checklistJs.indexOf("function go("))) && !/id="barfill"/.test(checklistHtml));
ok("liste des pièces manquantes annoncée aux technologies d'assistance", /role="status" aria-live="polite"/.test(checklistJs) && /\.missing-docs/.test(read("vc.css")));


console.log("Assistants : suppression des anciens accès séparés");
const assistantJs = read("visa-app.js");
ok("ancienne carte Entraînement entretien retirée", !/function ivCardHtml\(/.test(assistantJs) && !/\+ivCardHtml\(\)/.test(assistantJs));
ok("ancienne carte AI Visa Recovery retirée", !/function recoveryCardHtml\(/.test(assistantJs) && !/\+recoveryCardHtml\(\)/.test(assistantJs));
ok("ancien bloc entretien autonome retiré de la checklist", !/\+interviewHtml\(\)/.test(assistantJs));
ok("ancien bouton entretien autonome (dont USA) retiré", !assistantJs.includes("data-iv-open") && !assistantJs.includes("IVICON"));
ok("espace Joury/Aicha conserve ses deux cartes", (jouryHtml.match(/class="action assistant-card /g) || []).length === 2);

console.log("Worker visa-proxy (versionné dans le dépôt)");
const proxy = read("worker/visa-proxy-worker.js");
const proxyCode = proxy.split("\n").filter((l) => !/^\s*(\/\/|\/?\*)/.test(l)).join("\n");
ok("les lettres payantes ne sont plus dans le code public", !/const PACK = \[/.test(proxy) && !proxy.includes('"id":"m_employee"') && !proxy.includes("Commission de recours contre les décisions de refus"));
ok("formulaire /admin/pack présent, sans script", /path === "\/admin\/pack"/.test(proxy) && /form-action 'self'/.test(proxy));
ok("aucun reste du fournisseur IA abandonné (ANTHROPIC, x-api-key)", !/ANTHROPIC|x-api-key|AI_MODEL/.test(proxyCode));
ok("aucune route du Radar RDV supprimé", !/\/radar|RADAR_/.test(proxyCode));
ok("origines par défaut : domaine officiel seulement", /DEFAULT_ORIGINS = "https:\/\/checkmyvisa\.org,https:\/\/www\.checkmyvisa\.org"/.test(proxy));
ok("chaque route payante vérifie l'origine et le jeton", (proxyCode.match(/checkToken\(env, tok, "pack"\)/g) || []).length >= 3);
ok("visa-chat : ancien domaine github.io retiré des origines", !/github\.io/.test(read("worker/visa-chat-worker.js")));

console.log("Service worker : précache");
const swSrc = read("sw.js");
const pre = [...(swSrc.match(/const PRECACHE = \[([\s\S]*?)\];/) || ["", ""])[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
ok("liste de précache lue", pre.length > 10, String(pre.length));
for (const u of pre) ok("précache : " + u, u === "./" ? existsSync("index.html") : existsSync(u));
for (const f of ["visa-app.min.js", "visa-pwa.js", "avatar3d.js", "redact.js"]) ok("précache contient " + f, pre.includes(f));

console.log("Pages : CSP, 404, fichiers hérités");
for (const f of ["index.html", "joury.html", "aicha.html", "partenaires.html", "a-propos.html", "guide-visa.html", "faq.html", "contact.html", "conditions.html", "confidentialite.html"]) {
  const h = read(f);
  ok("CSP dans " + f, /Content-Security-Policy/.test(h) && /object-src 'none'/.test(h) && /script-src 'self'/.test(h));
}
// Pages view-* : CSP avec empreinte (sha256) de chaque script inline. Si un script inline change,
// ce test échoue et indique qu'il faut recalculer l'empreinte (sinon le navigateur bloquerait le script).
for (const f of ["view-dossier.html", "view-joury.html", "view-entretien.html", "view-recours.html"]) {
  const h = read(f);
  const csp = (h.match(/http-equiv="Content-Security-Policy" content="([^"]*)"/) || [])[1] || "";
  ok("CSP dans " + f, /object-src 'none'/.test(csp) && /script-src 'self'/.test(csp) && !/script-src[^;]*'unsafe-inline'/.test(csp) && !/connect-src[^;]*\*/.test(csp));
  const inline = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1].replace(/\r\n/g, "\n"));
  const missing = inline.filter((code) => !csp.includes("'sha256-" + createHash("sha256").update(code, "utf8").digest("base64") + "'"));
  ok("empreintes des scripts inline à jour dans " + f, missing.length === 0, missing.length + " script(s) sans empreinte");
  ok("noindex dans " + f, /name="robots" content="noindex"/.test(h));
}
// Pages Aïcha, Joury, Saden : traduites en EN/AR (plus de data-fr-only), scripts externes, dictionnaires complets.
console.log("Traductions des pages Aïcha, Joury et Saden");
for (const [f, dic] of [["view-dossier.html", "view-dossier"], ["view-joury.html", "view-joury"], ["view-entretien.html", "view-entretien"]]) {
  const h = read(f);
  ok("plus de data-fr-only dans " + f, !/data-fr-only/.test(h));
  ok("dictionnaires chargés par " + f, h.includes('i18n/view-common.js') && h.includes("i18n/" + dic + ".js"));
  ok("aucun script inline dans " + f, ![...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].length);
  const entries = {}; vm.runInNewContext(read("i18n/view-common.js") + "\n" + read("i18n/" + dic + ".js"), { VC: { add: (o) => Object.assign(entries, o) } });
  const bad = Object.entries(entries).filter(([k, v]) => !Array.isArray(v) || v.length !== 2 || !v[0] || !v[1] || (/[\u0600-\u06FF]/.test(v[0]) && v[0] !== v[1]) || !/[\u0600-\u06FF]/.test(v[1]) && !/^[\w <>"=/\u2190-\u2193.:-]+$/.test(v[1]));
  ok("dictionnaire " + dic + " : " + Object.keys(entries).length + " entrées EN et AR complètes", bad.length === 0, bad.slice(0, 2).map((e) => e[0]).join(" | "));
}
ok("404.html présente", existsSync("404.html"));
for (const f of ["app.js", "data.js", "style.css", "visa-chat.js", "chat-loader.js", "LISEZMOI.txt", "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png", "icons/radar-rdv.webp"]) ok("fichier hérité absent : " + f, !existsSync(f));
ok("index.html : canonical et og:image", /rel="canonical"/.test(html) && /property="og:image"/.test(html));
ok("index.html : plus de règles CSS de l'ancienne bulle", !/#vc-(btn|box|head|msgs)/.test(html));

console.log("Worker visa-rules : tests d'exécution");
try {
  execFileSync(process.execPath, ["tests/visa-rules-worker.test.mjs"], { stdio: "inherit" });
  ok("visa-rules-worker : API, règles, validation et CORS", true);
} catch (e) {
  ok("visa-rules-worker : API, règles, validation et CORS", false, String(e.stderr || e.message).split("\n")[0]);
}
try {
  execFileSync(process.execPath, ["tools/sync-rules.mjs", "--check"], { stdio: "pipe" });
  ok("règles d'éligibilité : visa-proxy synchronisé avec la source unique visa-rules-worker.js", true);
} catch (e) {
  ok("règles d'éligibilité : visa-proxy synchronisé avec la source unique visa-rules-worker.js", false, "node tools/sync-rules.mjs");
}

console.log("Workers visa-proxy et visa-chat : durcissements (exécution)");
try {
  execFileSync(process.execPath, ["tests/workers-hardening.test.mjs"], { stdio: "inherit" });
  ok("workers-hardening : codes, limites, validation, verrous", true);
} catch (e) {
  ok("workers-hardening : codes, limites, validation, verrous", false, String(e.stderr || e.message).split("\n")[0]);
}

console.log("Worker visa-proxy : rendez-vous en direct (exécution)");
try {
  execFileSync(process.execPath, ["tests/rdv-worker.test.mjs"], { stdio: "inherit" });
  ok("rdv-worker : signalements, confirmation à 3 appareils, délais, limites", true);
} catch (e) {
  ok("rdv-worker : signalements, confirmation à 3 appareils, délais, limites", false, String(e.stderr || e.message).split("\n")[0]);
}
ok("hostgo.html : CSP, script externe, sitemap et cache hors ligne", /script-src 'self'/.test(read("hostgo.html")) && !/<script>[^<]/.test(read("hostgo.html")) && /hostgo\.html/.test(read("sitemap.xml")) && /hostgo\.html/.test(read("sw.js")) && /hostgo\.css/.test(read("sw.js")) && /hostgo-teaser\.css/.test(read("sw.js")) && /hostgo-teaser\.css/.test(read("index.html")));
ok("vitrine Host & Go : modèle d'accueil branché, sans les six profils", /id="hg-tpl"/.test(read("index.html")) && /\["aus-tpl","hg-tpl","f90-tpl","sl-tpl"\]/.test(read("visa-app.js")) && !/Host &amp; Work|Étudiant/.test(read("index.html").split('id="hg-tpl"')[1].split("</template>")[0]));
ok("Host & Go : deux rôles (Hôte, Voyageur) puis six thèmes d'échange", /data-role="host"/.test(read("hostgo.html")) && /data-role="traveler-worker"/.test(read("hostgo.html")) && ["family","farm","garden","guesthouse","exchange","pets"].every((id) => read("hostgo.js").includes('id: "' + id + '"')) && !/Étudiant|Professionnel/i.test(read("hostgo.html") + read("hostgo.js")));
{
  const html = read("hostgo-compte.html"), js = read("hostgo-compte.js");
  const dict = JSON.parse(js.slice(js.indexOf("var T = ") + 8, js.indexOf("[lang];", js.indexOf("var T = "))));
  const langs = ["fr", "en", "ar", "es", "pt", "de", "zh"], keys = Object.keys(dict.fr).sort();
  const used = [...html.matchAll(/data-i="([A-Za-z0-9_]+)"/g)].map((m) => m[1]);
  ok("Host & Go : page compte (7 langues aux mêmes clés, toutes les clés du HTML traduites, aucun script en ligne, noindex, CSP limitée à Google Identity, cache hors ligne)",
    langs.every((l) => dict[l] && JSON.stringify(Object.keys(dict[l]).sort()) === JSON.stringify(keys) && keys.every((k) => String(dict[l][k]).trim())) && used.every((k) => k in dict.fr) &&
    !/<script(?![^>]*\ssrc=)[^>]*>/i.test(html) && /name="robots" content="noindex/.test(html) && /script-src 'self' https:\/\/accounts\.google\.com\/gsi\/client;/.test(html) && !/unsafe-eval|script-src[^;]*\*/.test(html) &&
    ["hostgo-compte.html", "hostgo-compte.css", "hostgo-compte.js"].every((f) => read("sw.js").includes(f)));
  ok("Host & Go : page compte (jeton lu seulement dans le fragment puis effacé de l'adresse ; aucune donnée personnelle écrite avec innerHTML ; session en stockage local seulement)",
    /#t=/.test(js) && /history\.replaceState/.test(js) && !/innerHTML/.test(js) && !/sessionStorage|document\.cookie/.test(js));
}
ok("Host & Go : parcours voyageur (formules, compte sans mot de passe ni carte, /contact, liens légaux, cache hors ligne, sitemap, lien depuis le rôle)", !/type="password"|type="tel"|cc-number|cardnumber/i.test(read("hostgo-voyageur.html")) && /href="\.\/conditions\.html"/.test(read("hostgo-voyageur.html")) && /href="\.\/confidentialite\.html"/.test(read("hostgo-voyageur.html")) && /visa-chat\.rabehfly\.workers\.dev\/contact/.test(read("hostgo-voyageur.js")) && read("worker/visa-chat-worker.js").includes("Partenariat / Autre demande") && read("hostgo-voyageur.js").includes('SUBJECT = "Partenariat / Autre demande"') && ["hostgo-voyageur.html","hostgo-voyageur.css","hostgo-voyageur.js"].every((f) => read("sw.js").includes(f)) && /hostgo-voyageur\.html/.test(read("sitemap.xml")) && /hostgo-voyageur\.html/.test(read("hostgo.js")) && !/workaway|Go & Host|go&host/i.test(read("hostgo-voyageur.html") + read("hostgo-voyageur.js") + read("hostgo-voyageur.css")) && !/id="hg-form"/.test(read("hostgo.html")));
ok("Host & Go : inscription hôte (sans mot de passe, liens légaux, /contact, cache hors ligne, sitemap)", !/type="password"|type="tel"/.test(read("hostgo-hote.html")) && /href="\.\/conditions\.html"/.test(read("hostgo-hote.html")) && /href="\.\/confidentialite\.html"/.test(read("hostgo-hote.html")) && !/id="terms"[^>]*>[^]*href="#terms"/.test(read("hostgo-hote.html")) && /visa-chat\.rabehfly\.workers\.dev\/contact/.test(read("hostgo-hote.js")) && /hostgo-hote\.html/.test(read("sw.js")) && /hostgo-hote\.html/.test(read("sitemap.xml")) && /hostgo-hote\.html/.test(read("hostgo.html")) && !/Go & Host|go&host|workaway/i.test(read("hostgo-hote.html") + read("hostgo-hote.js") + read("hostgo-hote.css")) && ["st1","st2","ac","ty","pl","av","st3","cx","lg","st4","am","ad","oi","ph","st5"].every((i) => read("hostgo-hote.html").includes('id="' + i + '"')));
ok("images Host & Go présentes et listées dans le cache hors ligne", ["hero","voyageur","hote"].every((n) => existsSync("images/hostgo/" + n + ".webp") && read("sw.js").includes("images/hostgo/" + n + ".webp")));
ok("Host & Go : thèmes d'expérience en bas de page (découverte culturelle, volontariat, ONG + 4 tuiles) en 7 langues, images en cache hors ligne", [["ferme","webp"],["hotes","webp"],["echange","webp"],["animaux","webp"],["culture","webp"],["benevolat","webp"],["ong","webp"]].every(([n, e]) => existsSync("images/hostgo/theme-" + n + "." + e) && read("sw.js").includes("images/hostgo/theme-" + n + "." + e) && (read("hostgo.html").includes("theme-" + n + "." + e) || read("hostgo.js").includes("theme-" + n + "." + e))) && !/theme-famille|theme-jardin/.test(read("hostgo.html") + read("sw.js")) && ["Découverte culturelle","Volontariat & projets sociaux","ONG","Cuisine locale, artisanat, traditions et savoir-faire.","Participer à un projet, donner un coup de main et échanger ses compétences.","Cultural discovery","Kulturelle Entdeckungen","文化探索","志愿服务与社会项目","اكتشاف الثقافة"].every((t) => read("hostgo.js").includes(t)) && !/Vie en famille/.test(read("hostgo.html")));

console.log("Worker visa-flight : routes hôtels (exécution)");
try {
  execFileSync(process.execPath, ["tests/hotels-worker.test.mjs"], { stdio: "inherit" });
  ok("hotels-worker : villes, recherche, chambres annulables, réservation fermée par défaut", true);
} catch (e) {
  ok("hotels-worker : villes, recherche, chambres annulables, réservation fermée par défaut", false, String(e.stderr || e.message).split("\n")[0]);
}
try {
  execFileSync(process.execPath, ["tests/flight-book-guard.test.mjs"], { stdio: "inherit" });
  ok("flight-book-guard : interrupteur d'urgence et Turnstile sur /flight/book", true);
} catch (e) {
  ok("flight-book-guard : interrupteur d'urgence et Turnstile sur /flight/book", false, String(e.stderr || e.message).split("\n")[0]);
}
try {
  execFileSync(process.execPath, ["tests/chat-worker-guard.test.mjs"], { stdio: "inherit" });
  ok("chat-worker-guard : Turnstile sur assistants IA, /partner et /contact", true);
} catch (e) {
  ok("chat-worker-guard : Turnstile sur assistants IA, /partner et /contact", false, String(e.stderr || e.message).split("\n")[0]);
}
try {
  execFileSync(process.execPath, ["tests/chat-stars.test.mjs"], { stdio: "inherit" });
  ok("chat-stars : pas d'astérisques dans les réponses IA", true);
} catch (e) {
  ok("chat-stars : pas d'astérisques dans les réponses IA", false, String(e.stderr || e.message).split("\n")[0]);
}
{
  const hh = read("hotels.html"), hj = read("hotels.js"), swc = read("sw.js");
  ok("hotels.html : CSP autorise le Worker visa-flight, scripts locaux seulement", /connect-src[^"]*visa-flight\.rabehfly\.workers\.dev/.test(hh) && !/<script(?![^>]*src=)/.test(hh));
  ok("hotels.js : FR/EN/ES/PT/AR/DE/ZH et page inactive tant que le module est caché", (hj.match(/confirm:/g) || []).length === 7 && (hj.match(/whyT:/g) || []).length === 7 && /FH\.enabled\(\)/.test(hj));
  ok("hotels.js : réservation d'hôtel annoncée « bientôt » si le Worker la ferme", /booking_disabled/.test(hj) && (hj.match(/soon:/g) || []).length === 7);
  ok("hotels : fichiers dans le cache hors ligne", ["hotels.html", "hotels.js", "hotels.css", "images/hero-hotels.jpg"].every((f) => swc.includes('"' + f + '"') && existsSync(f)));
  ok("« Réservation d'hôtel » ouvre hotels.html seulement pour le propriétaire", /need==="hotel"&&ownerFlight\(\)\)\{location\.href="\.\/hotels\.html"/.test(read("visa-app.js")));
}

console.log("Ausbildung Career Matcher (module intégré dans /ausbildung/)");
try {
  execFileSync(process.execPath, ["ausbildung/tests/matcher.test.js"], { stdio: "inherit" });
  execFileSync(process.execPath, ["ausbildung/tests/i18n.test.js"], { stdio: "inherit" });
  execFileSync(process.execPath, ["ausbildung/tests/data.test.js"], { stdio: "inherit" });
  ok("ausbildung : moteur, catalogue, schéma et vocabulaire du questionnaire", true);
} catch (e) {
  ok("ausbildung : moteur, catalogue, schéma et vocabulaire du questionnaire", false, String(e.stderr || e.message).split("\n")[0]);
}
{
  const ah = read("ausbildung/index.html"), aa = read("ausbildung/app.js"), swa = read("sw.js"), idx = read("index.html"), cmn = read("visa-app.js");
  const csp = (ah.match(/http-equiv="Content-Security-Policy" content="([^"]*)"/) || [])[1] || "";
  ok("ausbildung/index.html : CSP stricte, aucun script inline, aucune ressource externe", /script-src 'self'/.test(csp) && /object-src 'none'/.test(csp) && /form-action 'none'/.test(csp) && !/script-src[^;]*'unsafe-inline'/.test(csp) && !/<script(?![^>]*\bsrc=)/.test(ah) && !/(?:src|href)="https?:\/\/(?!checkmyvisa\.org)/.test(ah.replace(/<link rel="canonical"[^>]*>/, "")));
  ok("ausbildung/index.html : aucune requête réseau vers un tiers (connect-src 'self')", /connect-src 'self'(;|")/.test(csp));
  const aref = [...ah.matchAll(/(?:src|href)="(\.{1,2}\/[^"#?]*)(?:\?[^"]*)?"/g)].map((m) => m[1]);
  const missingA = [...new Set(aref)].filter((r) => !existsSync(posix.normalize("ausbildung/" + r)));
  ok("ausbildung/index.html : fichiers référencés présents", missingA.length === 0, missingA.join(", "));
  ok("ausbildung/app.js : catalogue chargé en relatif, aucun envoi de données", /fetch\("\.\/data\/occupations\.json"\)/.test(aa) && !/method\s*:\s*["']POST|sendBeacon|XMLHttpRequest|localStorage|sessionStorage|document\.cookie/.test(aa));
  ok("ausbildung : plus dans la navigation du haut (accueil et pages), accès par la carte d'accueil seulement (plus dans le pied de page)", !/<li><a href="[^"]*">Ausbildung<\/a><\/li>/.test(idx) && ["a-propos.html", "contact.html", "faq.html", "guide-visa.html", "partenaires.html", "ausbildung/index.html"].every((f) => !/<li><a href="[^"]*">Ausbildung<\/a><\/li>/.test(read(f))) && !/<div class="links">[^\n]*href="\.\/ausbildung-allemagne\.html">Ausbildung<\/a>/.test(idx));
  ok("ausbildung : question « expérience » en cases à cocher (réponses multiples, « Aucune expérience » exclusive)", /\{id:"experience",values:\[[^\]]*\],multi:true\}/.test(aa) && /\{id:"education",values:\[[^\]]*\]\}/.test(aa) && /"training"/.test(aa.match(/\{id:"experience",values:\[[^\]]*\]/)[0]) && /t\.value === "none"/.test(aa));
  ok("ausbildung : libellés de navigation FR/EN/ES/AR de l'accueil", (cmn.match(/"\.\/ausbildung-allemagne\.html":"Ausbildung"/g) || []).length === 4);
  const tpl = idx.slice(idx.indexOf('<template id="aus-tpl">'), idx.indexOf("</template>"));
  ok("accueil : carte Ausbildung active (carte entière cliquable vers ./ausbildung-allemagne.html, textes en HTML traduits, plus de « bientôt »)", (tpl.match(/<a class="aus-link au-link" href="\.\/ausbildung-allemagne\.html"><img /g) || []).length === 1 && !/BIENTÔT|COMING SOON|قريباً<\/p>/.test(tpl));
  ok("accueil : carte Ausbildung compacte (Allemagne seule en HTML), images présentes et mises en cache hors ligne", ["images/ausbildung-v3-600.webp", "images/ausbildung-v3-1200.webp"].every((f) => existsSync(f) && swa.includes('"' + f + '"')) && tpl.includes('class="au-in"') && (tpl.match(/class="au-chip"/g) || []).length === 0 && !/flags\/(de|fr|it|es|pt|ca|fi|au|nz|jp)\.png/.test(tpl) && !/aus-cta|aus-steps|aus-word/.test(tpl + read("vc.css")));
  ok("accueil : quatre vitrines (Ausbildung, Host & Go, First90, Safe Landing) branchées, images en cache hors ligne", ["aus-tpl", "hg-tpl", "f90-tpl", "sl-tpl"].every((id) => idx.includes('<template id="' + id + '">') && read("visa-app.js").includes('"' + id + '"')) && ["first90-card-v2", "safelanding-card-v2"].every((n) => [600, 1200].every((w) => existsSync("images/" + n + "-" + w + ".webp") && swa.includes(n + "-" + w + ".webp"))));
  ok("ausbildung : fichiers du module dans le cache hors ligne", ["ausbildung/", "ausbildung/ausbildung.css", "ausbildung/career-matcher.js", "ausbildung/app.js", "ausbildung/i18n.js", "ausbildung/fiche.js", "ausbildung/data/occupations.json"].every((f) => swa.includes('"' + f + '"')));
  ok("service worker : catalogue Ausbildung servi hors ligne (règle JSON dédiée)", /isAusbildungData/.test(swa) && /ausbildung\\\/data/.test(swa));
  ok("ausbildung : passerelle vers le dossier visa et impression du résultat", /id="toVisa" href="\.\.\/\?accueil=1"/.test(ah) && /id="print"/.test(ah) && /window\.print\(\)/.test(aa) && /@media print/.test(read("ausbildung/ausbildung.css")));
  ok("guide CultureBridge « S'installer en Allemagne » : page, traductions, carte dans Guide, lien Host & Go, précache, sitemap, CSP", (() => { const g = read("guide-arrivee-allemagne.html"), t = read("i18n/guide-arrivee-allemagne.js"); return /script-src 'self'/.test(g) && g.includes("i18n/guide-arrivee-allemagne.js") && /Anmeldung/.test(g) && /18,36/.test(g) && /gesetze-im-internet\.de\/bmg\/__17\.html/.test(g) && (t.match(/^ "/gm) || []).length >= 70 && /guide-arrivee-allemagne\.html/.test(read("guide-visa.html")) && /guide-arrivee-allemagne\.html/.test(read("hostgo.html")) && /"guide-arrivee-allemagne\.html"/.test(swa) && /"i18n\/guide-arrivee-allemagne\.js"/.test(swa) && /guide-arrivee-allemagne\.html/.test(read("sitemap.xml")); })());
  ok("guide Ausbildung : page, carte dans Guide, précache, sitemap, CSP", existsSync("guide-ausbildung.html") && /guide-ausbildung\.html/.test(read("guide-visa.html")) && /"guide-ausbildung\.html"/.test(swa) && /guide-ausbildung\.html/.test(read("sitemap.xml")) && /script-src 'self'/.test(read("guide-ausbildung.html")));
  ok("ausbildung : page dans le sitemap", /checkmyvisa\.org\/ausbildung\//.test(read("sitemap.xml")));
  // Page d'accueil Ausbildung (deux vignettes + présentation, 4 langues)
  {
    const hh = read("ausbildung-allemagne.html"), hj = read("ausbildung-allemagne.js"), hc = read("ausbildung-allemagne.css");
    ok("hub Ausbildung : vignettes « candidat / entreprise » avec boutons (nouvelle maquette), sans lettres de langue ; accès au questionnaire", /class="atile"/.test(hh) && !/class="tile"/.test(hh) && !/lang4|sn-lang/.test(hh) && !/data-no-switcher/.test(hh) && /class="lang-alt"/.test(hh) && !/\.tile|\.lang4/.test(hc) && /id="candidats"/.test(hh) && /id="entreprises"/.test(hh) && /href="\.\/ausbildung-candidat-espace\.html"/.test(hh));
    ok("hub Ausbildung : CSP stricte, aucun script inline, scripts et styles locaux", /script-src 'self'/.test(hh) && !/<script(?![^>]*\bsrc=)[^>]*>/.test(hh) && !/(src|href)="https?:\/\/[^"]*\.(js|css)"/.test(hh));
    const T = new Function("window", hj.replace(/^[\s\S]*?var T = /, "var T = ").replace(/\n  var LANGS[\s\S]*$/, "\nreturn T;"))({});
    const keys = Object.keys(T.fr);
    ok("hub Ausbildung : DE, EN, FR et AR complets (mêmes clés, aucun texte vide)", ["de", "en", "ar"].every((l) => JSON.stringify(Object.keys(T[l])) === JSON.stringify(keys) && keys.every((k) => String(T[l][k]).trim())));
    ok("hub Ausbildung : toutes les clés data-t du HTML existent dans les 4 langues", [...hh.matchAll(/data-t="([^"]+)"/g)].every((m) => ["fr", "de", "en", "ar"].every((l) => T[l][m[1]])));
    ok("hub Ausbildung : texte français du HTML identique au dictionnaire (repli sans JavaScript)", [...hh.matchAll(/data-t="([^"]+)"[^>]*>([^<]*)</g)].every((m) => m[2].replace(/&amp;/g, "&").trim() === T.fr[m[1]]));
    ok("hub Ausbildung : précache hors ligne, plan du site, images, lien depuis l'accueil", ["ausbildung-allemagne.html", "ausbildung-allemagne.css", "ausbildung-allemagne.js"].every((f) => existsSync(f) && swa.includes('"' + f + '"')) && /ausbildung-allemagne\.html/.test(read("sitemap.xml")));
    const cj = read("ausbildung-candidat.html"), pj = read("ausbildung-candidat.js"), pd = read("ausbildung-pays-data.js");
    ok("Ausbildung : choix du pays (5 pays, liste déroulante avec recherche) ; l'Allemagne mène directement au questionnaire, sans page pays intermédiaire", /Choisissez votre destination de formation/.test(cj) && /role="combobox"/.test(cj) && (pd.match(/\{id: "/g) || []).length === 5 && !/id: "ca"/.test(pd) && !/id: "pt"/.test(pd) && !/id: "fr"/.test(pd) && !/id: "it"/.test(pd) && !/id: "es"/.test(pd) && /ready: true/.test(pd) && /"\.\/ausbildung\/"/.test(pj) && !existsSync("ausbildung-pays.html") && !existsSync("ausbildung-pays.js") && !/Allemagne|Germany|Deutschland/.test(hh) && !/<svg viewBox="0 0 30 20"/.test(hh) && !/\b14 m/.test(hh) && [1,2,3,4].every((n) => read("ausbildung-candidat-espace.html").includes("images/aus-step" + n + ".webp") && existsSync("images/aus-step" + n + ".webp") && swa.includes("images/aus-step" + n + ".webp")) && !/ausbildung-pays\.html/.test(hh + pj + swa));
    ok("Ausbildung : Radar de réalisme (sans script en ligne, sans stockage, précaché, au plan du site, lien depuis le choix du pays, critères sourcés)", (() => { const h = read("ausbildung-radar.html"), j = read("ausbildung-radar.js"); return !/<script(?![^>]*\bsrc=)/.test(h) && /script-src 'self'/.test(h) && !/localStorage|sessionStorage|fetch\(|XMLHttpRequest/.test(j) && !/\.innerHTML\s*=\s*(?!\s*p\.flag)/.test(j) && ["ausbildung-radar.html", "ausbildung-radar.js", "ausbildung-radar.css"].every((f) => existsSync(f) && swa.includes('"' + f + '"')) && /ausbildung-radar\.html/.test(read("sitemap.xml")) && /ausbildung-radar\.html/.test(cj) && /\bde: \{ route/.test(j) && ["fi", "au", "nz", "jp", "ca"].every((k) => !new RegExp("\\b" + k + ": \\{ route").test(j)) && !/\bca: \{ route/.test(j) && !/\bpt: \{ route/.test(j) && !/\bes: \{ route/.test(j) && !/\bfr: \{ route/.test(j) && !/\bit: \{ route/.test(j) && !/unicode|Tunis/i.test(h + j); })());
    ok("bouton retour commun : présent sur toutes les pages hors accueil, précaché", (() => { return readdirSync(".").filter((f) => f.endsWith(".html") && f !== "index.html" && f !== "hostgo-preview.html").every((f) => { const h = read(f); return /back\.js/.test(h) || /class="back"|id="pickBack"|← /.test(h); }) && swa.includes('"back.js"'); })());
    ok("Ausbildung : engagements de gratuité affichés sur le choix du pays", ["Aucun paiement pour consulter les entreprises.", "Aucun paiement pour accéder aux coordonnées ou candidater.", "Aucun frais de mise en relation facturé au candidat."].every((x) => cj.includes(x)));
    ok("Ausbildung : page de choix du pays sans script en ligne ni innerHTML de données externes, précachée hors ligne", ["ausbildung-candidat.html"].every((f) => !/<script(?![^>]*\bsrc=)/.test(read(f)) && /script-src 'self'/.test(read(f)) && swa.includes('"' + f + '"')) && !/\.innerHTML\s*=\s*(?!\s*p\.flag)/.test(pj));
  }
}

{
  const cat = JSON.parse(read("ausbildung/data/occupations.json")), fj = read("ausbildung/fiche.js"), ii = read("ausbildung/i18n.js");
  ok("Ausbildung : chaque source du catalogue a une date de vérification et une date de revue postérieure ; fiche signale « à revérifier » (FR/EN/ES/PT/DE/AR/ZH)", Object.values(cat.sources).every((s) => /^\d{4}-\d{2}-\d{2}$/.test(s.checked) && /^\d{4}-\d{2}-\d{2}$/.test(s.review_by) && s.review_by > s.checked) && /review_by/.test(fj) && (ii.match(/"f\.stale"/g) || []).length === 7);
  ok("Ausbildung : durées du catalogue identiques à celles du Worker entreprises", (() => { const w = read("worker/employer-worker.js"), m = /const DURATION = \{([^}]*)\}/.exec(w)[1]; const dw = Object.fromEntries([...m.matchAll(/(\w+): (\d+)/g)].map((x) => [x[1], +x[2]])); return cat.occupations.length === Object.keys(dw).length && cat.occupations.every((o) => dw[o.id] === o.duration_months); })());
  ok("Ausbildung : rémunération minimale légale du Worker identique au catalogue officiel (BBiMindVergFBek 2026 et 2027, sources datées)", (() => { const w = read("worker/employer-worker.js"), mp = JSON.parse((/MIN_PAY = (\{[^}]*\})/.exec(w)[1]).replace(/(\d{4}):/g, '"$1":')); const lm = cat.legal_min_pay; return Object.keys(lm).length === Object.keys(mp).length && Object.keys(lm).every((y) => JSON.stringify(lm[y].years) === JSON.stringify(mp[y]) && cat.sources[lm[y].source] && /^https:\/\/www\.gesetze-im-internet\.de\//.test(cat.sources[lm[y].source].url)); })());
}

{
  const oh = read("hostgo-offres.html"), oj = read("hostgo-offres.js");
  ok("Host & Go offres : page sans script en ligne, noindex tant que l'API n'est pas déployée, CSP limitée au Worker hostgo", !/<script(?![^>]*\bsrc=)/.test(oh) && /name="robots" content="noindex"/.test(oh) && /connect-src 'self' https:\/\/hostgo\.rabehfly\.workers\.dev/.test(oh) && !/unsafe-eval/.test(oh));
  ok("Host & Go offres : textes d'offres insérés en textContent (pas d'innerHTML ni eval)", !/innerHTML|insertAdjacentHTML|document\.write|eval\(|new Function/.test(oj));
  ok("Host & Go offres : adresse de l'API identique au Worker et aux routes testées", /workers\.dev\/hg"/.test(oj) && ["/offers", "/session", "/unlock", "/report", "/contact"].every((x) => oj.includes(x)));
  ok("Host & Go offres : disponible hors ligne (cache) mais absent du sitemap tant qu'il n'est pas ouvert", read("sw.js").includes('"hostgo-offres.js"') && !read("sitemap.xml").includes("hostgo-offres"));
}
try {
  execFileSync(process.execPath, ["tests/employer-worker.test.mjs"], { stdio: "inherit" });
  ok("employer-worker : inscription, clé d'accès, profil, vérification par l'équipe, suppression", true);
} catch (e) { ok("employer-worker : inscription, clé d'accès, profil, vérification par l'équipe, suppression", false); }
{
  const eh = read("ausbildung-entreprise.html"), ej = read("ausbildung-entreprise.js"), ec = read("ausbildung-entreprise-config.js"), ah = read("ausbildung-admin.html");
  ok("espace candidat : formulaire de CV complet (naissance, contact, langues, formation, expérience, compétences) ; espace entreprise : CV imprimable avec téléphone masqué avant l'entretien", ["birthDate", "birthPlace", "phone", "certStatus", 'id="rowsLangs"', 'id="rowsEdu"', 'id="rowsExp"', 'name="skills"'].every((k) => read("ausbildung-candidat-espace.html").includes(k)) && /cvSheet/.test(read("ausbildung-entreprise.js")) && /printing-cv/.test(read("ausbildung-allemagne.css")) && !/innerHTML/.test(read("ausbildung-candidat-espace.js") + read("ausbildung-entreprise.js")));
  ok("espace entreprise : radar de compatibilité candidat ↔ offre, premiers pas, ressources officielles (BBiG, IHK, ZDH), module précaché, sans innerHTML", /ausbildung-entreprise-match\.js/.test(eh) && /window\.EmpMatch\.match/.test(ej) && /id="dStepList"/.test(eh) && /id="eRes"/.test(eh) && /gesetze-im-internet\.de\/bbig_2005/.test(eh) && /"ausbildung-entreprise-match\.js"/.test(read("sw.js")) && !/innerHTML/.test(read("ausbildung-entreprise-match.js")));
  ok("espace entreprise : API activée (Worker visa-employers déployé), connexion e-mail + mot de passe (champs masqués), liens légaux, sans script en ligne, précaché", /apiEnabled: true, api: "https:\/\/visa-employers\.rabehfly\.workers\.dev\/emp"/.test(ec) && (eh.match(/type="password"/g) || []).length === 2 && /autocomplete="new-password"/.test(eh) && /"\/login"/.test(ej) && !/type="tel"/.test(eh) && /conditions\.html/.test(eh) && /confidentialite\.html/.test(eh) && !/<script(?![^>]*\bsrc=)/.test(eh) && /connect-src 'self' https:\/\/visa-employers\.rabehfly\.workers\.dev/.test(eh) && ["ausbildung-entreprise.html", "ausbildung-entreprise.js", "ausbildung-entreprise.css", "ausbildung-entreprise-config.js"].every((f) => read("sw.js").includes('"' + f + '"')) && !/innerHTML/.test(ej));
  ok("espace entreprise : règles de vérification expliquées aux entreprises", ["repasse en vérification", "Un e-mail correspond à un seul compte", "effacée automatiquement après 30 jours", "supprimer votre compte"].every((x) => eh.includes(x)));
  ok("offres : barème minimal identique dans le Worker et la page entreprise ; page publique sans innerHTML, liens https et nofollow, précachée", (() => { const w = read("worker/employer-worker.js"), mp = (t) => (t.match(/MIN_PAY = (\{[^}]*\})/) || [])[1].replace(/\s/g, ""); const oj = read("ausbildung-offres.js"), oh = read("ausbildung-offres.html"); return mp(w) === mp(ej) && !/innerHTML/.test(oj) && /protocol === "https:"/.test(oj) && /nofollow/.test(oj) && /connect-src 'self' https:\/\/visa-employers/.test(oh) && ["ausbildung-offres.html", "ausbildung-offres.js"].every((f) => read("sw.js").includes('"' + f + '"')) && read("sitemap.xml").includes("ausbildung-offres.html"); })());
  ok("espace candidat : connexion e-mail + mot de passe (champs masqués, autocomplete), sans innerHTML, consentement, CSP du Worker, précaché, dans le plan du site", (() => { const h = read("ausbildung-candidat-espace.html"), j = read("ausbildung-candidat-espace.js"); return (h.match(/type="password"/g) || []).length === 2 && /autocomplete="current-password"/.test(h) && /autocomplete="new-password"/.test(h) && !/type="tel"/.test(h) && /\/cand\/login/.test(j) && !/localStorage\.setItem\([^)]*password/i.test(j) && !/innerHTML/.test(j) && /name="consent"/.test(h) && /connect-src 'self' https:\/\/visa-employers/.test(h) && !/<script>/.test(h) && ["ausbildung-candidat-espace.html", "ausbildung-candidat-espace.js"].every((f) => read("sw.js").includes('"' + f + '"')) && read("sitemap.xml").includes("ausbildung-candidat-espace.html") && /\/cand\/me\/applications/.test(j); })());
  ok("candidatures : bouton « Candidater avec CheckMyVisa » sur les offres, « Candidatures reçues » chez l'entreprise, lien depuis le choix du pays", /ausbildung-candidat-espace\.html\?offre=/.test(read("ausbildung-offres.js")) && /id="pApps"/.test(eh) && /\/me\/applications/.test(ej) && /ausbildung-candidat-espace\.html/.test(read("ausbildung-candidat.html")));
  ok("espace candidat : listes de séjour identiques à la fiche métier (UE/EEE/CH, § 41 AufenthV)", (() => { const j = read("ausbildung-candidat-espace.js"); return /FREE41 = "AU CA IL JP KR NZ GB US"/.test(j) && /\bCH\b/.test((j.match(/var EU = "([^"]+)"/) || [])[1] || ""); })());
  ok("offres : chaque fiche métier mène aux offres de son métier", /ausbildung-offres\.html\?metier=/.test(read("ausbildung/fiche.js")));
  ok("espace entreprise : la tuile « entreprise » y mène ; page d'administration non indexée et hors cache", /href="\.\/ausbildung-entreprise\.html"/.test(read("ausbildung-allemagne.html")) && /noindex/.test(ah) && !read("sw.js").includes("ausbildung-admin") && !read("sitemap.xml").includes("ausbildung-admin") && !/innerHTML/.test(read("ausbildung-admin.js")));
}
try {
  execFileSync(process.execPath, ["tests/hostgo-worker.test.mjs"], { stdio: "inherit" });
  ok("hostgo-worker : offres, filtres, signalement, modération, accès gratuit et déblocage", true);
} catch (e) {
  ok("hostgo-worker : offres, filtres, signalement, modération, accès gratuit et déblocage", false, String(e.stderr || e.message).split("\n")[0]);
}
try {
  execFileSync(process.execPath, ["tests/hostgo-draft.test.mjs"], { stdio: "inherit" });
  ok("hostgo-draft : sauvegarde progressive, reprise, protection des données, anti-doublon", true);
} catch (e) {
  ok("hostgo-draft : sauvegarde progressive, reprise, protection des données, anti-doublon", false, String(e.stderr || e.message).split("\n")[0]);
}
{
  const hh = read("hostgo-hote.html"), hj = read("hostgo-hote.js");
  ok("Host & Go : tous les pays du monde (codes ISO, recherche, noms FR/EN/AR) dans le formulaire hôte, les filtres, le voyageur, l'admin et le Worker", (() => { const c = read("hostgo-countries.js"), w = read("worker/hostgo-worker.js"), codes = (c.match(/var CODES = \(([\s\S]*?)\)\.split/) || [, ""])[1].match(/"([^"]*)"/g).map((x) => x.slice(1, -1)).join(" ").split(/\s+/).filter(Boolean); return codes.length >= 240 && codes.includes("br") && w.includes(codes.join(" ")) && ["hostgo-hote.html", "hostgo-offres.html", "hostgo-voyageur.html", "hostgo-admin.html"].every((f) => { const h = read(f); return h.includes("hostgo-countries.js") && h.indexOf("hostgo-countries.js") < h.indexOf(f.replace(".html", ".js")); }) && read("sw.js").includes('"hostgo-countries.js"') && /HC\.searchable\(country/.test(read("hostgo-hote.js")); })());
  try { execFileSync(process.execPath, ["tests/hostgo-continents.test.mjs"], { stdio: "inherit" }); ok("Host & Go : continents de la recherche (couverture, doublons, 7 langues)", true); } catch (e) { ok("Host & Go : continents de la recherche (couverture, doublons, 7 langues)", false, String(e.stderr || e.message).split("\n")[0]); }
  try { execFileSync(process.execPath, ["tests/hostgo-match.test.mjs"], { stdio: "inherit" }); ok("HostMatch v1 : code voyageur, règles bloquantes, score, classement", true); } catch (e) { ok("HostMatch v1 : code voyageur, règles bloquantes, score, classement", false, String(e.stderr || e.message).split("\n")[0]); }
  ok("HostMatch : le voyageur envoie un code matching, l'admin le classe sans réseau supplémentaire, encarts « Bientôt » HostMatch et Messagerie", (() => { const v = read("hostgo-voyageur.js"), ah = read("hostgo-admin.html"), h = read("hostgo.html"); return /Code matching : /.test(v) && /id="dest"/.test(read("hostgo-voyageur.html")) && ah.indexOf("hostgo-match.js") > 0 && ah.indexOf("hostgo-match.js") < ah.indexOf("hostgo-admin.js") && /id="m-in"/.test(ah) && /id="hostmatch"/.test(h) && /id="messagerie"/.test(h) && read("sw.js").includes('"hostgo-match.js"'); })());
  try { execFileSync(process.execPath, ["tests/hostgo-map.test.mjs"], { stdio: "inherit" }); ok("hostgo-map : projection, recherche, position, traductions", true); } catch (e) { ok("hostgo-map : projection, recherche, position, traductions", false, String(e.stderr || e.message).split("\n")[0]); }
  ok("Host & Go hôte : carte OpenStreetMap à l'étape Adresse (CSP limitée aux tuiles et à Nominatim, script chargé avant le formulaire, précaché, attribution, mentionnée dans la politique de confidentialité)", (() => { const csp = (hh.match(/Content-Security-Policy" content="([^"]+)"/) || [])[1] || "", m = read("hostgo-map.js"); return /img-src [^;]*https:\/\/tile\.openstreetmap\.org/.test(csp) && /connect-src [^;]*https:\/\/nominatim\.openstreetmap\.org/.test(csp) && /id="ad-map"/.test(hh) && hh.indexOf("hostgo-map.js") > 0 && hh.indexOf("hostgo-map.js") < hh.indexOf("hostgo-hote.js") && read("sw.js").includes('"hostgo-map.js"') && /openstreetmap\.org\/copyright/.test(m) && !/innerHTML\s*=\s*(?!['"])\S/.test(m) && /OpenStreetMap/.test(read("confidentialite.html")) && /"geo"/.test(read("hostgo-draft.js")); })());
  ok("Host & Go hôte : module de brouillon chargé avant le formulaire, en script externe, et mis en cache hors ligne", hh.indexOf("hostgo-draft.js") > 0 && hh.indexOf("hostgo-draft.js") < hh.indexOf("hostgo-hote.js") && read("sw.js").includes('"hostgo-draft.js"'));
  ok("Host & Go hôte : API activée (Worker hostgo déployé), configuration chargée avant le formulaire, CSP et cache à jour", /apiEnabled:\s*true, api: "https:\/\/hostgo\.rabehfly\.workers\.dev\/hg"/.test(read("hostgo-config.js")) && hh.indexOf("hostgo-config.js") > 0 && hh.indexOf("hostgo-config.js") < hh.indexOf("hostgo-hote.js") && /connect-src[^"]*hostgo\.rabehfly\.workers\.dev/.test(hh) && read("sw.js").includes('"hostgo-config.js"') && /noindex/.test(read("hostgo-offres.html")));
  ok("Host & Go hôte : toutes les étapes revérifiées avant l'envoi (brouillon repris sans adresse) et champ refusé par le serveur -> retour à l'étape concernée", (() => { const j = read("hostgo-hote.js"); return /for \(var vi = 0; vi < LAST; vi\+\+\) \{ var vf = validators\[IDS\[vi\]\]; if \(vf && !vf\(\)\) \{ show\(vi\)/.test(j) && /bad_address: "ad"/.test(j); })());
  ok("Host & Go hôte : alerte e-mail à l'équipe pour chaque nouvelle offre API (pas pour un renvoi), sans adresse ni textes, sans bloquer", (() => { const j = read("hostgo-hote.js"), f = j.slice(j.indexOf("function notifyNew"), j.indexOf("function apiSubmit")); return /if \(!x\.body\.duplicate\) notifyNew\(/.test(j) && /hostgo-admin\.html/.test(f) && !/addr|ta-|texts/.test(f) && /\.catch\(/.test(f) && /keepalive: true/.test(f); })());
  ok("Host & Go hôte : envoi API avec identifiant de demande, délai, jeton hors localStorage, photos vérifiées par signature", /CFG\.apiEnabled/.test(hj) && /sid: sid/.test(hj) && /TIMEOUT = 15000/.test(hj) && /AbortController/.test(hj) && /sniff\(/.test(hj) && /PH_TOTAL/.test(hj) && !/localStorage\.setItem\("hg_manage"/.test(hj));
  ok("Kova : messagerie inactive par défaut (messenger:false), ouverte seulement après acceptation, logo présent, aucun innerHTML, pages et fichiers en cache", (() => {
    const mj = read("hostgo-messagerie.js"), hm = read("hostgo-demandes.html"), sw = read("sw.js"), cj = read("ausbildung-candidat-espace.js"), ej = read("ausbildung-entreprise.js");
    return /messenger:\s*false/.test(read("hostgo-config.js")) && /if \(!CFG\.messenger\) return/.test(mj) && !/innerHTML|insertAdjacentHTML|outerHTML/.test(mj) && /noindex/.test(hm) && /script-src 'self';/.test(hm)
      && ["hostgo-demandes.html", "hostgo-messagerie.js", "images/kova-logo-64.png"].every((f) => sw.includes('"' + f + '"')) && /x\.messenger/.test(cj) && /x\.messenger/.test(ej) && /kova-logo-64\.png/.test(cj) && /kova-logo-64\.png/.test(ej)
      && /hostgo-messagerie\.js/.test(read("hostgo-offres.html")) && !read("sw.js").includes("kova.app");
  })());
  const HGF = ["hostgo.html", "hostgo.js", "hostgo-hote.html", "hostgo-hote.js", "hostgo-voyageur.html", "hostgo-voyageur.js", "hostgo-offres.html", "hostgo-offres.js", "hostgo-admin.html", "hostgo-admin.js", "hostgo-config.js", "worker/hostgo-worker.js"];
  ok("Host & Go : adresse officielle hostandgo@checkmyvisa.org, aucune adresse d'un autre projet dans les fichiers Host & Go", read("hostgo-hote.js").includes("hostandgo@checkmyvisa.org") && read("hostgo-voyageur.js").includes("hostandgo@checkmyvisa.org") && HGF.every((f) => !/(contact|partnership|support)@checkmyvisa\.org/.test(read(f))));
  const ad = read("hostgo-admin.html"), aj = read("hostgo-admin.js");
  ok("Host & Go modération : page noindex, CSP stricte, clé jamais stockée, contenu affiché en texte, pas de formulaire", /name="robots" content="noindex, nofollow"/.test(ad) && /script-src 'self';/.test(ad) && !/unsafe-eval/.test(ad) && !/localStorage|sessionStorage|document\.cookie/.test(aj) && !/innerHTML|insertAdjacentHTML|outerHTML/.test(aj) && !read("sw.js").includes("hostgo-admin"));
  ok("Host & Go consultation : photos publiques servies par le Worker, CSP img-src limitée, alternative textuelle", /img-src 'self' data: https:\/\/hostgo\.rabehfly\.workers\.dev;/.test(read("hostgo-offres.html")) && /\.alt = alt/.test(read("hostgo-offres.js")));
  ok("Host & Go hôte : bandeau de reprise et état de sauvegarde présents", /id="draft-banner"/.test(hh) && /id="draft-status"[^>]*aria-live="polite"/.test(hh) && /id="draft-resume"/.test(hh) && /id="draft-restart"/.test(hh));
  ok("Host & Go hôte : textes du brouillon en FR, EN et AR", ["fr", "en", "ar"].every((l) => new RegExp("\\b" + l + ": \\{ title:").test(hj)));
  ok("Host & Go hôte : envoi sans doublon (verrou, identifiant de demande, parties déjà envoyées ignorées)", /if \(sending\) return/.test(hj) && /Réf\. demande/.test(hj) && /planParts/.test(hj) && /rememberSent/.test(hj));
  ok("Host & Go hôte : aucun consentement ni photo écrit dans le stockage", !/localStorage\.setItem\([^)]*(terms|marketing)/.test(hj) && !/hg_host_draft[^;]*(terms|marketing)/.test(hj));
}

// ---- Garde-fous de livraison (audit 25 nov. 2026) ----
{
  const sw = read("sw.js");
  const used = new Set();
  for (const f of ["hostgo.js", "hostgo-hote.js", "hostgo-voyageur.js"]) {
    const src = read(f);
    for (const m of src.matchAll(/\["([a-z]{2})","[^"]*"/g)) used.add(m[1]);
    for (const m of src.matchAll(/\.c:\{([^}]*)\}/g)) for (const k of m[1].matchAll(/([a-z]{2}):"/g)) used.add(k[1]);
  }
  const missing = [...used].filter((c) => existsSync("flags/" + c + ".png") && !sw.includes('"flags/' + c + '.png"'));
  ok("drapeaux Host & Go présents dans le précache", missing.length === 0, missing.join(", "));
  const hg = read("hostgo.js");
  ok("Host & Go : aucun profil d'exemple, ou bien étiquetés Exemple en FR/EN/AR", !/demo/.test(hg) || (/badge:"Exemple"/.test(hg) && /badge:"Example"/.test(hg) && /badge:"مثال"/.test(hg)));
  ok("Host & Go : plus de promesse « Sign In » / réseau mondial", !/Sign In|Global Network|Safe & Secure/.test(hg + read("hostgo.html").replace(/data-i="[a-z]+">[^<]*/g, "")));
}

{
  const keysOf = (src, a, b) => new Set([...src.slice(a, b).matchAll(/(?:^|[\s,{])([a-zA-Z_][\w]*):/g)].map((m) => m[1]));
  const check = (file, dict) => {
    const lines = read(file).split("\n"), start = lines.findIndex((l) => l.startsWith("  var " + dict + " = {"));
    if (start < 0) return;
    const mark = (lg) => lines.findIndex((l, i) => i > start && l.startsWith("    " + lg + ": {"));
    const a = mark("fr"), b = mark("en"), c = mark("ar"), endIdx = lines.findIndex((l, i) => i > c && l.startsWith("  };"));
    const [fr, en, ar] = [lines.slice(a + 1, b).join("\n"), lines.slice(b + 1, c).join("\n"), lines.slice(c + 1, endIdx).join("\n")].map((t) => keysOf(t, 0, t.length));
    const miss = [...fr].filter((k) => !en.has(k) || !ar.has(k));
    ok("traductions " + file + " (" + dict + ") : mêmes clés en FR/EN/AR", miss.length === 0, miss.slice(0, 8).join(", "));
  };
  check("hostgo-hote.js", "T"); check("hostgo-hote.js", "X"); check("hostgo-voyageur.js", "T");
}

/* Version minifiée de l'accueil : jamais périmée par rapport à visa-app.js, et réellement chargée par la page et le cache hors ligne */
{
  const min = readFileSync("visa-app.min.js", "utf8"), sum = createHash("sha256").update(readFileSync("visa-app.js")).digest("hex").slice(0, 16);
  ok("visa-app.min.js à jour (relancer node tools/build-min.mjs si ce test échoue)", min.startsWith("/* visa-app.js sha256:" + sum + " */"));
  ok("visa-app.min.js : syntaxe valide et plus légère que la source", (() => { try { new vm.Script(min); return min.length < readFileSync("visa-app.js", "utf8").length; } catch (e) { return false; } })());
  ok("accueil : charge visa-app.min.js (jamais la source) ; lang-menu.js en defer", /src="visa-app\.min\.js" defer/.test(read("index.html")) && !/src="visa-app\.js"/.test(read("index.html")) && /src="lang-menu\.js" defer/.test(read("index.html")));
}

/* Données structurées (JSON-LD) : valides, présentes sur l'accueil, la FAQ et chaque guide ; sitemap complet */
{
  const ld = (f) => { const m = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(read(f)); try { return m ? JSON.parse(m[1])["@graph"] : null; } catch (e) { return null; } };
  const home = ld("index.html"), faq = ld("faq.html");
  ok("JSON-LD accueil : Organization + WebSite", !!home && home.some((x) => x["@type"] === "Organization") && home.some((x) => x["@type"] === "WebSite"));
  ok("JSON-LD FAQ : FAQPage avec au moins 5 questions", !!faq && faq.some((x) => x["@type"] === "FAQPage" && x.mainEntity.length >= 5));
  const guides = readdirSync(".").filter((f) => /^guide-.*\.html$/.test(f)), bad = guides.filter((f) => { const g = ld(f); return !g || !g.some((x) => x["@type"] === "Article" && x.headline) || !g.some((x) => x["@type"] === "BreadcrumbList"); });
  ok("JSON-LD guides : Article + fil d'Ariane sur chacun des " + guides.length, guides.length >= 20 && !bad.length, bad.join(", "));
  const sm = read("sitemap.xml");
  ok("sitemap : accueil Ausbildung (/ausbildung/) présent", sm.includes("https://checkmyvisa.org/ausbildung/<"));
  ok("pages Ausbildung indexables : balises de partage (Open Graph)", ["ausbildung-candidat", "ausbildung-entreprise", "ausbildung-offres", "ausbildung-radar"].every((f) => /property="og:title"/.test(read(f + ".html"))));
  ok("liens partenaires (identifiant d'affilié) : mention visible « aff-note »", /var AFFN=/.test(read("visa-app.js")) && /aff-note/.test(read("vc.css")));
}

/* Guest Preview côté hôte : fiche nette, sans innerHTML, textes dans les 3 langues */
{
  const mj = read("hostgo-messagerie.js"), css = read("hostgo-hote.css"), hm = read("hostgo-demandes.html");
  ok("Guest Preview hôte : fiche hgo-gc (couverture, initiale, étiquettes, mention « déclaré ») sans innerHTML", /hgo-gc-cover/.test(mj) && /hgo-gc-badge/.test(mj) && !/innerHTML/.test(mj) && ["hgo-gc", "hgo-gc-av", "hgo-gc-tag", "hgo-gc-block"].every((c) => css.includes("." + c)));
  ok("Guest Preview hôte : gpDeclared et gpFoot présents en FR, EN et AR ; liste des pays chargée avant la messagerie", (mj.match(/gpDeclared:/g) || []).length === 3 && (mj.match(/gpFoot:/g) || []).length === 3 && hm.indexOf("hostgo-countries.js") > 0 && hm.indexOf("hostgo-countries.js") < hm.indexOf("hostgo-messagerie.js"));
}

/* Ausbildung : anglais et arabe sur les pages à texte produit par JavaScript */
{
  const pages = ["offres", "radar", "entreprise", "candidat", "candidat-espace"], swt = read("sw.js");
  const keysOf = (f) => { const o = {}; (0, eval)("var SI={addLang:function(l,m){globalThis.__d=m}};" + read(f)); return Object.keys(globalThis.__d); };
  for (const p of pages) {
    const es = keysOf(`i18n/es/ausbildung-${p}.js`);
    for (const l of ["en", "ar"]) {
      const ks = keysOf(`i18n/${l}/ausbildung-${p}.js`), d = globalThis.__d;
      ok(`Ausbildung ${p} : ${l} couvre toutes les clés de l'espagnol, sans valeur vide, précaché`, es.every((k) => ks.includes(k)) && ks.length === es.length && Object.values(d).every((v) => typeof v === "string" && v.trim()) && swt.includes(`"i18n/${l}/ausbildung-${p}.js"`));
    }
  }
  ok("site-i18n : l'anglais et l'arabe chargent leur dictionnaire de page seulement si data-i18n-ext est présent", /EA = !EXT && IDX >= 0 && !!d\.querySelector\("\[data-i18n-ext\]"\)/.test(read("site-i18n.js")) && /DX = \{ en: \{\}, ar: \{\}/.test(read("site-i18n.js")));
}

console.log("\n" + pass + " réussis, " + fail + " échoués");

process.exit(fail ? 1 : 0);
