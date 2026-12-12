// Tests du Worker espace entreprise Ausbildung (inscription, clé d'accès, profil, vérification). KV simulé en mémoire.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../worker/employer-worker.js", import.meta.url), "utf8");
const { default: worker, OCCUPATIONS } = await import("data:text/javascript;base64," + Buffer.from(source, "utf8").toString("base64"));
const catalogue = JSON.parse(await readFile(new URL("../ausbildung/data/occupations.json", import.meta.url), "utf8"));

const ORIGIN = "https://checkmyvisa.org";
function fakeKV() {
  const m = new Map();
  return { m,
    async get(k) { return m.has(k) ? m.get(k).v : null; },
    async put(k, v, o = {}) { m.set(k, { v: String(v), metadata: o.metadata }); },
    async delete(k) { m.delete(k); },
    async list({ prefix = "" } = {}) { return { keys: [...m.entries()].filter(([k]) => k.startsWith(prefix)).map(([name, e]) => ({ name, metadata: e.metadata })), list_complete: true }; } };
}
const mkEnv = () => ({ KV: fakeKV(), SECRET: "secret-test-phrase", ADMIN_KEY: "admin-test-key" });
let ipN = 0;
async function call(env, path, { method = "GET", body, headers = {}, ip } = {}) {
  const res = await worker.fetch(new Request("https://emp.test" + path, { method, headers: { Origin: ORIGIN, "CF-Connecting-IP": ip || "203.0.113." + ((ipN++ % 250) + 1), ...(body === undefined ? {} : { "Content-Type": "application/json" }), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) }), env);
  let data = null; try { data = await res.json(); } catch (e) { /* vide */ }
  return { status: res.status, data };
}
const sid = (n) => "emp-" + String(n).padStart(16, "0");
const company = (n, x = {}) => ({ sid: sid(n), consent: true, name: "Bäckerei Müller GmbH", legal: "gmbh", register: "HRB 12345", court: "Amtsgericht München", chamber: "hwk", street: "Hauptstraße 5", zip: "80331", city: "München", website: "https://www.baeckerei-mueller.de", sector: "Boulangerie", occupations: ["baecker", "verkaeufer"], support: ["housing", "language"], firstName: "Anna", lastName: "Müller", role: "Ausbilderin", email: `anna${n}@baeckerei-mueller.de`, password: "Motdepasse-2026", ...x });
const ADMIN = { "X-Admin-Key": "admin-test-key" };
const auth = (k) => ({ Authorization: "Bearer " + k });
async function register(env, n, x) { const r = await call(env, "/emp/companies", { method: "POST", body: company(n, x) }); assert.equal(r.status, 201, JSON.stringify(r.data)); return r.data; }

let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("  ok   " + name); };
console.log("Worker espace entreprise");

await t("la liste des métiers du Worker est celle du catalogue", () => assert.deepEqual(OCCUPATIONS, catalogue.occupations.map((o) => o.id)));

await t("inscription : compte en vérification, clé affichée une fois et jamais stockée en clair", async () => {
  const env = mkEnv(); const r = await register(env, 1);
  assert.equal(r.status, "pending"); assert.match(r.accessKey, /^[0-9a-f]{48}$/); assert.match(r.id, /^[0-9a-f]{20}$/);
  assert.ok(![...env.KV.m.values()].some((e) => e.v.includes(r.accessKey)), "clé stockée en clair");
  assert.ok(![...env.KV.m.values()].some((e) => e.v.includes("anna1@") && !e.v.includes("\"email\"")), "e-mail ailleurs que dans le profil");
});

await t("entreprise : mot de passe (8 à 128 caractères), haché ; connexion par e-mail ; pas d'exposition du hachage", async () => {
  const env = mkEnv();
  assert.equal((await call(env, "/emp/companies", { method: "POST", body: company(40, { password: "court" }) })).data.field, "password");
  const r = await register(env, 40);
  assert.ok(![...env.KV.m.values()].some((e) => e.v.includes("Motdepasse-2026")), "mot de passe stocké en clair");
  const ok = await call(env, "/emp/login", { method: "POST", body: { email: "ANNA40@baeckerei-mueller.de", password: "Motdepasse-2026" } });
  assert.equal(ok.status, 200); assert.match(ok.data.accessKey, /^[0-9a-f]{48}$/);
  const me = await call(env, "/emp/me", { headers: auth(ok.data.accessKey) }); assert.equal(me.data.company.email, "anna40@baeckerei-mueller.de"); assert.ok(!("pw" in me.data.company) && !("sessions" in me.data.company));
  assert.equal((await call(env, "/emp/login", { method: "POST", body: { email: "anna40@baeckerei-mueller.de", password: "faux-mot-de-passe" } })).status, 401);
  assert.equal((await call(env, "/emp/login", { method: "POST", body: { email: "inconnu@baeckerei-mueller.de", password: "Motdepasse-2026" } })).status, 401);
  assert.ok(r.accessKey);
});

await t("inscription idempotente : même demande (même e-mail et mot de passe) = même compte, nouvelle clé valable, aucun doublon ; sinon refus", async () => {
  const env = mkEnv(); const a = await register(env, 2);
  const b = await call(env, "/emp/companies", { method: "POST", body: company(2) });
  assert.equal(b.status, 200); assert.equal(b.data.id, a.id); assert.match(b.data.accessKey, /^[0-9a-f]{48}$/); assert.notEqual(b.data.accessKey, a.accessKey, "clé aléatoire, non déduite du sid");
  assert.equal((await call(env, "/emp/me", { headers: auth(b.data.accessKey) })).status, 200); assert.equal((await call(env, "/emp/me", { headers: auth(a.accessKey) })).status, 200);
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("c:")).length, 1);
  const bad = await call(env, "/emp/companies", { method: "POST", body: company(2, { password: "Autre-mot-de-passe-1" }) }); assert.equal(bad.status, 409); assert.ok(!bad.data.accessKey, "pas de clé sans le mot de passe");
  const bad2 = await call(env, "/emp/companies", { method: "POST", body: company(2, { email: "autre@baeckerei-mueller.de" }) }); assert.equal(bad2.status, 409); assert.ok(!bad2.data.accessKey);
});

await t("inscription : un e-mail = un seul compte", async () => {
  const env = mkEnv(); await register(env, 3);
  const r = await call(env, "/emp/companies", { method: "POST", body: company(4, { email: "anna3@baeckerei-mueller.de" }) });
  assert.equal(r.status, 409); assert.equal(r.data.error, "email_taken");
});

await t("inscription : champs contrôlés (consentement, code postal, site, immatriculation, métiers, e-mail)", async () => {
  const env = mkEnv();
  const bad = [[{ consent: false }, "consent"], [{ zip: "1234" }, "zip"], [{ website: "javascript:alert(1)" }, "website"], [{ register: "12345" }, "register"], [{ occupations: ["inconnu"] }, "occupations"], [{ email: "pas-un-mail" }, "email"], [{ legal: "x" }, "legal"], [{ chamber: "x" }, "chamber"], [{ sid: "abc" }, "sid"]];
  let i = 10; for (const [x, f] of bad) { const r = await call(env, "/emp/companies", { method: "POST", body: company(i++, x) }); assert.equal(r.status, 400, f); assert.ok(r.data.field === f || r.data.error === f, f + " : " + JSON.stringify(r.data)); }
  const ok = await call(env, "/emp/companies", { method: "POST", body: company(30, { register: "", court: "" }) }); assert.equal(ok.status, 201, "immatriculation facultative (artisans)");
});

await t("espace : la clé donne le profil sans hachages ni notes internes ; mauvaise clé refusée", async () => {
  const env = mkEnv(); const r = await register(env, 5);
  const g = await call(env, "/emp/me", { headers: auth(r.accessKey) });
  assert.equal(g.status, 200); assert.equal(g.data.company.name, "Bäckerei Müller GmbH"); assert.equal(g.data.company.status, "pending");
  for (const k of ["kh", "eh", "notes"]) assert.ok(!(k in g.data.company), k);
  assert.equal((await call(env, "/emp/me", { headers: auth("0".repeat(48)) })).status, 401);
  assert.equal((await call(env, "/emp/me")).status, 401);
});

await t("vérification par l'équipe : file d'attente avec indices, validation, refus motivé", async () => {
  const env = mkEnv(); const a = await register(env, 6); const b = await register(env, 7, { email: "chef@gmail.com", register: "" });
  assert.equal((await call(env, "/emp/admin/queue")).status, 401);
  const q = await call(env, "/emp/admin/queue?status=pending", { headers: ADMIN });
  assert.equal(q.data.items.length, 2); assert.equal(q.data.counts.pending, 2);
  const ia = q.data.items.find((x) => x.id === a.id), ib = q.data.items.find((x) => x.id === b.id);
  assert.deepEqual(ia.checks, { emailMatchesWebsite: true, freeMail: false, hasRegister: true });
  assert.deepEqual(ib.checks, { emailMatchesWebsite: false, freeMail: true, hasRegister: false });
  assert.ok(!("kh" in ia) && !("eh" in ia));
  assert.equal((await call(env, `/emp/admin/companies/${a.id}/approve`, { method: "POST", headers: ADMIN, body: {} })).status, 200);
  assert.equal((await call(env, `/emp/admin/companies/${b.id}/reject`, { method: "POST", headers: ADMIN, body: {} })).status, 400, "refus sans motif");
  assert.equal((await call(env, `/emp/admin/companies/${b.id}/reject`, { method: "POST", headers: ADMIN, body: { note: "Entreprise introuvable au registre." } })).status, 200);
  const ga = await call(env, "/emp/me", { headers: auth(a.accessKey) }); assert.equal(ga.data.company.status, "approved"); assert.ok(ga.data.company.verifiedAt);
  const gb = await call(env, "/emp/me", { headers: auth(b.accessKey) }); assert.equal(gb.data.company.status, "rejected"); assert.equal(gb.data.company.decision, "Entreprise introuvable au registre.");
});

await t("modification : un champ sensible repasse en vérification, un champ simple non", async () => {
  const env = mkEnv(); const a = await register(env, 8);
  await call(env, `/emp/admin/companies/${a.id}/approve`, { method: "POST", headers: ADMIN, body: {} });
  let p = await call(env, "/emp/me", { method: "PATCH", headers: auth(a.accessKey), body: { sector: "Boulangerie-pâtisserie", support: ["housing"] } });
  assert.equal(p.status, 200); assert.equal(p.data.recheck, false); assert.equal(p.data.company.status, "approved");
  p = await call(env, "/emp/me", { method: "PATCH", headers: auth(a.accessKey), body: { website: "https://autre-site.de" } });
  assert.equal(p.data.recheck, true); assert.equal(p.data.company.status, "pending");
  assert.equal((await call(env, "/emp/me", { method: "PATCH", headers: auth(a.accessKey), body: { zip: "abc" } })).status, 400);
});

await t("suppression : le compte, la clé et le verrou d'e-mail disparaissent", async () => {
  const env = mkEnv(); const a = await register(env, 9);
  assert.equal((await call(env, "/emp/me", { method: "DELETE", headers: auth(a.accessKey) })).status, 200);
  assert.equal((await call(env, "/emp/me", { headers: auth(a.accessKey) })).status, 401);
  assert.equal(env.KV.m.size - [...env.KV.m.keys()].filter((k) => k.startsWith("rl:")).length, 0);
  assert.equal((await call(env, "/emp/companies", { method: "POST", body: company(40, { email: "anna9@baeckerei-mueller.de" }) })).status, 201, "e-mail réutilisable");
});

await t("sécurité : origine étrangère refusée, corps trop gros refusé, limite d'inscriptions par adresse IP", async () => {
  const env = mkEnv();
  const r = await worker.fetch(new Request("https://emp.test/emp/companies", { method: "POST", headers: { Origin: "https://evil.example", "Content-Type": "application/json" }, body: JSON.stringify(company(50)) }), env);
  assert.equal(r.status, 403);
  assert.equal((await call(env, "/emp/companies", { method: "POST", body: company(51, { about: "x".repeat(20000) }) })).status, 413);
  let last; for (let i = 0; i < 6; i++) last = await call(env, "/emp/companies", { method: "POST", body: company(60 + i), ip: "192.0.2.9" });
  assert.equal(last.status, 429);
  assert.equal((await call({ KV: null }, "/emp/companies", { method: "POST", body: company(70) })).status, 503, "non configuré");
});

await t("conservation : les comptes refusés depuis plus de 30 jours sont effacés par la tâche de nuit", async () => {
  const env = mkEnv(); const a = await register(env, 11);
  await call(env, `/emp/admin/companies/${a.id}/reject`, { method: "POST", headers: ADMIN, body: { note: "Doublon." } });
  const c = JSON.parse(env.KV.m.get("c:" + a.id).v); c.updatedAt -= 31 * 86400000; env.KV.m.get("c:" + a.id).v = JSON.stringify(c);
  let p; await worker.scheduled({}, env, { waitUntil: (x) => { p = x; } }); await p;
  assert.equal(env.KV.m.has("c:" + a.id), false);
});

console.log(`${n} tests du Worker espace entreprise réussis`);

/* ---------- Étape 2 : offres de formation ---------- */
const { DURATION, MIN_PAY, minPay } = await import("data:text/javascript;base64," + Buffer.from(source, "utf8").toString("base64"));
const nextYear = new Date().getUTCFullYear() + 1;
const offer = (x = {}) => ({ occupation: "baecker", start: nextYear + "-08", places: 2, german: "B1", pay: [900, 1000, 1150], description: "Formation de boulanger dans une boulangerie artisanale familiale à Munich.", applyUrl: "https://www.baeckerei-mueller.de/karriere", ...x });
async function approvedCompany(env, nn) { const a = await register(env, nn); await call(env, `/emp/admin/companies/${a.id}/approve`, { method: "POST", headers: ADMIN, body: {} }); return a; }
let m2 = 0; const t2 = async (name, fn) => { await fn(); m2++; console.log("  ok   " + name); };
console.log("Offres de formation");

await t2("durées et barème minimal cohérents avec le catalogue et la loi", () => {
  assert.deepEqual(DURATION, Object.fromEntries(catalogue.occupations.map((o) => [o.id, o.duration_months])));
  assert.deepEqual(MIN_PAY[2027], [764, 902, 1031, 1070]); assert.equal(MIN_PAY[2026][0], 724);
  assert.deepEqual(minPay("2031-01"), MIN_PAY[2027], "année future : dernier barème connu");
});

await t2("publication réservée aux entreprises vérifiées", async () => {
  const env = mkEnv(); const a = await register(env, 100);
  const r = await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() });
  assert.equal(r.status, 403); assert.equal(r.data.error, "not_verified");
});

await t2("offre publiée visible publiquement avec la fiche de l'entreprise, sans e-mail du contact", async () => {
  const env = mkEnv(); const a = await approvedCompany(env, 101);
  const r = await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() });
  assert.equal(r.status, 201, JSON.stringify(r.data)); assert.equal(r.data.offer.city, "München", "ville de l'entreprise par défaut");
  const l = await call(env, "/emp/offers"); assert.equal(l.data.total, 1);
  const it = l.data.items[0]; assert.equal(it.company.name, "Bäckerei Müller GmbH"); assert.ok(it.company.verifiedAt);
  assert.ok(!JSON.stringify(it).includes("anna101@"), "e-mail du contact exposé"); assert.ok(!("companyId" in it));
  assert.equal((await call(env, "/emp/offers?occupation=koch")).data.total, 0);
  assert.equal((await call(env, "/emp/offers?occupation=baecker")).data.total, 1);
  assert.equal((await call(env, "/emp/offers/" + it.id)).status, 200);
});

await t2("contrôles : métier de l'entreprise, date, années d'indemnité, ordre, minimum légal, lien de candidature", async () => {
  const env = mkEnv(); const a = await approvedCompany(env, 102); const post = (x) => call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer(x) });
  const cases = [[{ occupation: "koch" }, "occupation"], [{ start: "2020-01" }, "start"], [{ pay: [900, 1000] }, "pay"], [{ pay: [1000, 900, 1100] }, "pay_order"], [{ pay: [500, 900, 1100] }, "pay_min"], [{ applyUrl: "http://x.de" }, "applyUrl"], [{ german: "Z9" }, "german"], [{ places: 0 }, "places"], [{ description: "court" }, "description"]];
  for (const [x, fld] of cases) { const r = await post(x); assert.equal(r.status, 400, fld); assert.equal(r.data.field, fld, fld + " : " + JSON.stringify(r.data)); }
  const low = await post({ pay: [500, 900, 1100] }); assert.ok(Array.isArray(low.data.min) && low.data.min.length === 3, "minimum renvoyé");
  assert.equal((await post({ pay: [500, 900, 1100], tariff: true })).status, 201, "convention collective déclarée");
  assert.equal((await post({ applyUrl: "", applyEmail: "ausbildung@baeckerei-mueller.de" })).status, 201, "candidature par e-mail");
  assert.equal((await post({ applyUrl: "" })).status, 201, "candidature uniquement via CheckMyVisa");
});

await t2("soins infirmiers : pas de barème BBiG, mais 3 années d'indemnité", async () => {
  const env = mkEnv(); const a = await register(env, 103, { occupations: ["pflegefachkraft"] }); await call(env, `/emp/admin/companies/${a.id}/approve`, { method: "POST", headers: ADMIN, body: {} });
  const r = await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer({ occupation: "pflegefachkraft", pay: [600, 700, 800] }) });
  assert.equal(r.status, 201, JSON.stringify(r.data));
});

await t2("gestion : liste, modification, fermeture, suppression ; une autre entreprise ne peut pas y toucher", async () => {
  const env = mkEnv(); const a = await approvedCompany(env, 104); const b = await approvedCompany(env, 105);
  const id = (await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() })).data.offer.id;
  assert.equal((await call(env, "/emp/me/offers", { headers: auth(a.accessKey) })).data.items.length, 1);
  assert.equal((await call(env, "/emp/me/offers/" + id, { method: "PATCH", headers: auth(b.accessKey), body: { places: 5 } })).status, 404);
  const p = await call(env, "/emp/me/offers/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { places: 5 } }); assert.equal(p.data.offer.places, 5);
  assert.equal((await call(env, "/emp/me/offers/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { pay: [100, 200, 300] } })).data.field, "pay_min");
  await call(env, "/emp/me/offers/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "closed" } });
  assert.equal((await call(env, "/emp/offers")).data.total, 0, "fermée = invisible");
  await call(env, "/emp/me/offers/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "published" } });
  assert.equal((await call(env, "/emp/offers")).data.total, 1);
  assert.equal((await call(env, "/emp/me/offers/" + id, { method: "DELETE", headers: auth(a.accessKey) })).status, 200);
  assert.equal((await call(env, "/emp/offers")).data.total, 0);
});

await t2("entreprise suspendue ou repassée en vérification : ses offres disparaissent ; suppression du compte = offres effacées", async () => {
  const env = mkEnv(); const a = await approvedCompany(env, 106);
  await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() });
  await call(env, "/emp/me", { method: "PATCH", headers: auth(a.accessKey), body: { website: "https://nouveau.de" } });
  assert.equal((await call(env, "/emp/offers")).data.total, 0, "en vérification");
  await call(env, `/emp/admin/companies/${a.id}/approve`, { method: "POST", headers: ADMIN, body: {} });
  assert.equal((await call(env, "/emp/offers")).data.total, 1);
  await call(env, `/emp/admin/companies/${a.id}/suspend`, { method: "POST", headers: ADMIN, body: { note: "Signalements." } });
  assert.equal((await call(env, "/emp/offers")).data.total, 0, "suspendue");
  await call(env, "/emp/me", { method: "DELETE", headers: auth(a.accessKey) });
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("f:")).length, 0);
});

await t2("équipe : liste et masquage motivé d'une offre, motif visible par l'entreprise, réouverture impossible", async () => {
  const env = mkEnv(); const a = await approvedCompany(env, 107);
  const id = (await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() })).data.offer.id;
  const l = await call(env, "/emp/admin/offers", { headers: ADMIN }); assert.equal(l.data.items[0].companyName, "Bäckerei Müller GmbH");
  assert.equal((await call(env, `/emp/admin/offers/${id}/hide`, { method: "POST", headers: ADMIN, body: {} })).status, 400);
  await call(env, `/emp/admin/offers/${id}/hide`, { method: "POST", headers: ADMIN, body: { note: "Indemnité trompeuse." } });
  assert.equal((await call(env, "/emp/offers")).data.total, 0);
  assert.equal((await call(env, "/emp/me/offers", { headers: auth(a.accessKey) })).data.items[0].decision, "Indemnité trompeuse.");
  assert.equal((await call(env, "/emp/me/offers/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "published" } })).status, 409);
});

console.log(`${m2} tests des offres de formation réussis`);

/* ---------- Étape 3 : compte candidat et candidatures ---------- */
let m3 = 0; const t3 = async (name, fn) => { await fn(); m3++; console.log("  ok   " + name); };
console.log("Candidats et candidatures");
await (async () => {
  const env = mkEnv(); const cd = (n) => ({ sid: "cand-" + String(n).padStart(16, "0"), consent: true, firstName: "A", lastName: "B", email: `pw${n}@example.org`, country: "TN", nationality: "TN", german: "B1", password: "Motdepasse-2026" });
  const bad = await call(env, "/emp/candidates", { method: "POST", body: { ...cd(1), password: "court" } }); assert.equal(bad.data.field, "password");
  const reg = await call(env, "/emp/candidates", { method: "POST", body: cd(1) }); assert.equal(reg.status, 201);
  assert.ok(![...env.KV.m.values()].some((e) => e.v.includes("Motdepasse-2026")), "mot de passe stocké en clair");
  const ok = await call(env, "/emp/cand/login", { method: "POST", body: { email: "PW1@example.org", password: "Motdepasse-2026" } }); assert.equal(ok.status, 200); assert.match(ok.data.accessKey, /^[0-9a-f]{48}$/);
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(ok.data.accessKey) })).data.candidate.email, "pw1@example.org");
  assert.ok(!("pw" in (await call(env, "/emp/cand/me", { headers: auth(ok.data.accessKey) })).data.candidate), "hachage exposé");
  assert.equal((await call(env, "/emp/cand/login", { method: "POST", body: { email: "pw1@example.org", password: "mauvais-mot-de-passe" } })).status, 401);
  assert.equal((await call(env, "/emp/cand/login", { method: "POST", body: { email: "inconnu@example.org", password: "Motdepasse-2026" } })).status, 401);
  for (let i = 0; i < 6; i++) await call(env, "/emp/cand/login", { method: "POST", body: { email: "pw1@example.org", password: "Motdepasse-2026" }, ip: "7.7.7." + i });
  assert.ok([...env.KV.m.keys()].filter((k) => k.startsWith("ck:")).length <= 6, "sessions non plafonnées");
  n++; console.log("  ok   candidats : mot de passe (8 à 128 caractères), haché, connexion par e-mail, sessions plafonnées");
})();
const cand = (n, x = {}) => ({ sid: "cand-" + String(n).padStart(16, "0"), consent: true, firstName: "Amina", lastName: "Ben Ali", email: `amina${n}@example.org`, country: "TN", nationality: "TN", german: "B1", occupations: ["baecker"], about: "Motivée.", password: "Motdepasse-2026", ...x });
async function regCand(env, n, x) { const r = await call(env, "/emp/candidates", { method: "POST", body: cand(n, x), ip: "9.9.9." + (n % 200) }); assert.equal(r.status === 201 || r.status === 200, true, JSON.stringify(r.data)); return r.data; }
const MSG = "Bonjour, je souhaite faire ma formation de boulanger chez vous, j'ai déjà un an d'expérience.";
async function setup(env, n) {
  const a = await approvedCompany(env, n);
  const off = (await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() })).data.offer;
  const u = await regCand(env, n); return { a, off, u };
}

await t3("inscription candidat : consentement, champs, idempotente, e-mail unique, clé non stockée", async () => {
  const env = mkEnv();
  assert.equal((await call(env, "/emp/candidates", { method: "POST", body: cand(1, { consent: false }) })).data.error, "consent");
  for (const [x, fld] of [[{ email: "x" }, "email"], [{ nationality: "Tunisie" }, "nationality"], [{ german: "D" }, "german"], [{ cvUrl: "http://cv.example.org" }, "cvUrl"], [{ firstName: "" }, "firstName"]])
    assert.equal((await call(env, "/emp/candidates", { method: "POST", body: cand(1, x) })).data.field, fld);
  const u = await regCand(env, 1); assert.match(u.accessKey, /^[0-9a-f]{48}$/);
  assert.equal((await regCand(env, 1)).id, u.id, "idempotente");
  assert.equal((await call(env, "/emp/candidates", { method: "POST", body: cand(2, { email: "amina1@example.org" }) })).status, 409);
  assert.ok(![...env.KV.m.values()].some((v) => String(v.value ?? v).includes(u.accessKey)), "clé en clair stockée");
  const me = await call(env, "/emp/cand/me", { headers: auth(u.accessKey) }); assert.equal(me.data.candidate.firstName, "Amina"); assert.ok(!("kh" in me.data.candidate));
  assert.equal((await call(env, "/emp/cand/me", { headers: auth("0".repeat(48)) })).status, 401);
  const p = await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { german: "B2", about: "Nouveau" } }); assert.equal(p.data.candidate.german, "B2");
});

await t3("candidature : offre publique seulement, message requis, une seule par offre", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 200);
  const post = (b) => call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: b });
  assert.equal((await post({ offerId: off.id, message: "court" })).data.field, "message");
  assert.equal((await post({ offerId: "f".repeat(20), message: MSG })).status, 404);
  const r = await post({ offerId: off.id, message: MSG }); assert.equal(r.status, 201, JSON.stringify(r.data));
  assert.equal(r.data.application.status, "received"); assert.equal(r.data.application.offer.companyName, "Bäckerei Müller GmbH"); assert.ok(!("companyId" in r.data.application));
  assert.equal((await post({ offerId: off.id, message: MSG })).data.error, "already_applied");
  await call(env, "/emp/me/offers/" + off.id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "closed" } });
  const u2 = await regCand(env, 201); assert.equal((await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u2.accessKey), body: { offerId: off.id, message: MSG } })).status, 404, "offre fermée");
  assert.equal((await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items.length, 1, "l'ancienne candidature reste");
});

await t3("entreprise : voit le profil du candidat, change l'étape ; le candidat suit l'historique", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 210); const b = await approvedCompany(env, 211);
  const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
  const l = await call(env, "/emp/me/applications", { headers: auth(a.accessKey) }); const it = l.data.items[0];
  assert.equal(it.candidate.email, "", "e-mail masqué avant l'entretien"); assert.equal(it.message, MSG); assert.ok(!("candidateId" in it));
  assert.equal((await call(env, "/emp/me/applications", { headers: auth(b.accessKey) })).data.items.length, 0, "autre entreprise");
  assert.equal((await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(b.accessKey), body: { status: "interview" } })).status, 404);
  assert.equal((await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "withdrawn" } })).status, 400);
  assert.equal((await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "arrived" } })).data.error, "bad_transition", "pas de saut d'étape");
  for (const st of ["interview", "contract", "visa"]) assert.equal((await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: st } })).data.status, st);
  assert.equal((await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0].candidate.email, "amina210@example.org", "e-mail visible dès l'entretien");
  const mine = (await call(env, "/emp/cand/me/applications", { headers: auth(u.accessKey) })).data.items[0];
  assert.equal(mine.status, "visa"); assert.deepEqual(mine.history.map((h) => h.status), ["received", "interview", "contract", "visa"]);
});

await t3("retrait par le candidat : l'entreprise ne la voit plus et ne peut plus la modifier", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 220);
  const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
  assert.equal((await call(env, `/emp/cand/me/applications/${id}/withdraw`, { method: "POST", headers: auth(u.accessKey) })).data.status, "withdrawn");
  assert.equal((await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items.length, 0);
  assert.equal((await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "interview" } })).status, 404);
  assert.equal((await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).status, 201, "peut recandidater après retrait");
});

await t3("suppression du compte candidat ou entreprise : candidatures effacées ; purge des candidatures closes", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 230);
  await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } });
  await call(env, "/emp/cand/me", { method: "DELETE", headers: auth(u.accessKey) });
  assert.equal([...env.KV.m.keys()].filter((k) => /^(a|u|ck|ue):/.test(k)).length, 0, "données candidat restantes");
  const u2 = await regCand(env, 231);
  const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u2.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
  await call(env, "/emp/me", { method: "DELETE", headers: auth(a.accessKey) });
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("a:")).length, 0, "candidature d'une entreprise supprimée");
  const { a: c3, off: o3, u: u3 } = await setup(env, 232);
  const id3 = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u3.accessKey), body: { offerId: o3.id, message: MSG } })).data.application.id;
  await call(env, "/emp/me/applications/" + id3, { method: "PATCH", headers: auth(c3.accessKey), body: { status: "rejected" } });
  const real = Date.now; Date.now = () => real() + 181 * 86400000;
  try { let p; await worker.scheduled({}, env, { waitUntil: (x) => { p = x; } }); await p; } finally { Date.now = real; }
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("a:")).length, 0, "purge");
  void id;
});

/* ---- Messagerie KOVA : ouverte seulement après acceptation par l'entreprise ---- */
await t3("Kova : désactivée sans réglages ; ouverte seulement dès l'acceptation, liens à usage unique, fermée au refus", async () => {
  const calls = []; const realFetch = globalThis.fetch;
  globalThis.fetch = async (u, o) => { const body = o.body ? JSON.parse(o.body) : null; calls.push({ u: String(u), o, body });
    if (String(u).endsWith("/invitations")) return new Response(JSON.stringify({ conversationId: "c1", invitations: body.participants.map((p) => ({ externalUserId: p.externalUserId, userId: "k", url: "https://kova.test/invite#" + p.role + calls.length, expiresAt: "x" })) }), { status: 201 });
    return new Response(JSON.stringify({ closed: true }), { status: 200 }); };
  try {
    const env = mkEnv(); const { a, off, u } = await setup(env, 240);
    const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
    assert.equal((await call(env, `/emp/cand/me/applications/${id}/messenger`, { headers: auth(u.accessKey) })).status, 403, "reçue : fermée");
    env.KOVA_API_URL = "https://api.kova.test"; env.KOVA_HMAC_KEY_ID = "k1"; env.KOVA_HMAC_SECRET = "s3cret";
    assert.equal((await call(env, `/emp/cand/me/applications/${id}/messenger`, { headers: auth(u.accessKey) })).status, 403, "reçue : toujours fermée");
    assert.equal(calls.length, 0);
    const r = await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "interview" } });
    assert.equal(r.data.messenger, true);
    assert.equal((await call(env, "/emp/cand/me/applications", { headers: auth(u.accessKey) })).data.items[0].messenger, true);
    const c1 = await call(env, `/emp/cand/me/applications/${id}/messenger`, { headers: auth(u.accessKey) });
    assert.equal(c1.status, 200); assert.match(c1.data.url, /^https:\/\/kova\.test\/invite#candidate/);
    const inv = calls[0]; assert.ok(!/@|\+216|rue /.test(JSON.stringify(inv.body)), "aucune coordonnée du candidat envoyée à Kova"); assert.equal(inv.body.module, "ausbildung"); assert.deepEqual(inv.body.participants.map((p) => p.role).sort(), ["candidate", "company"]);
    assert.ok(inv.o.headers["x-kova-signature"] && inv.o.headers["x-kova-key-id"] === "k1" && /^[0-9a-f]{32}$/.test(inv.o.headers["x-kova-nonce"]));
    const c2 = await call(env, "/emp/me/applications/" + id + "/messenger", { headers: auth(a.accessKey) });
    assert.match(c2.data.url, /#company/); assert.equal(calls.length, 1, "le lien de l'entreprise vient du stock, sans révoquer");
    const c3 = await call(env, "/emp/me/applications/" + id + "/messenger", { headers: auth(a.accessKey) });
    assert.equal(c3.status, 200); assert.equal(calls.length, 2, "lien utilisé : nouveau lien");
    const other = await regCand(env, 241);
    assert.equal((await call(env, `/emp/cand/me/applications/${id}/messenger`, { headers: auth(other.accessKey) })).status, 404, "autre candidat");
    const b = await approvedCompany(env, 242);
    assert.equal((await call(env, "/emp/me/applications/" + id + "/messenger", { headers: auth(b.accessKey) })).status, 404, "autre entreprise");
    await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "rejected" } });
    assert.ok(calls.at(-1).u.endsWith("/agreements/ausb-" + id + "/close"), "fermée au refus");
    assert.equal((await call(env, `/emp/cand/me/applications/${id}/messenger`, { headers: auth(u.accessKey) })).status, 403);
    assert.equal((await call(env, "/emp/cand/me/applications", { headers: auth(u.accessKey) })).data.items[0].messenger, false);
    assert.ok(!("kova" in (await call(env, "/emp/cand/me/applications", { headers: auth(u.accessKey) })).data.items[0]));
  } finally { globalThis.fetch = realFetch; }
});

await t3("Kova : panne de la messagerie => 502 propre, sans fuite", async () => {
  const realFetch = globalThis.fetch; globalThis.fetch = async () => new Response("{}", { status: 500 });
  try {
    const env = mkEnv(); env.KOVA_API_URL = "https://api.kova.test"; env.KOVA_HMAC_KEY_ID = "k1"; env.KOVA_HMAC_SECRET = "s3cret";
    const { a, off, u } = await setup(env, 250);
    const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
    await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "interview" } });
    const r = await call(env, `/emp/cand/me/applications/${id}/messenger`, { headers: auth(u.accessKey) });
    assert.equal(r.status, 502); assert.equal(r.data.error, "messenger_unavailable");
  } finally { globalThis.fetch = realFetch; }
});

await t3("CV complet : champs validés ; téléphone et adresse masqués avant l'entretien", async () => {
  const env = mkEnv();
  for (const [x, fld] of [[{ birthDate: "2020-01-01" }, "birthDate"], [{ birthDate: "abc" }, "birthDate"], [{ phone: "<script>" }, "phone"], [{ availability: "2026-13" }, "availability"], [{ license: "X" }, "license"], [{ certStatus: "x" }, "certStatus"]])
    assert.equal((await call(env, "/emp/candidates", { method: "POST", body: cand(300, x) })).data.field, fld);
  const full = { birthDate: "1999-05-17", city: "Tunis", phone: "+216 20 000 000", availability: "2027-09", license: "B", skills: "Soudure, lecture de plans",
    langs: [{ l: "Arabe", v: "native" }, { l: "Allemand", v: "B1" }, { l: "x", v: "Z9" }], birthPlace: "Sfax", address: "12 rue Habib Bourguiba, Tunis", interests: "Football", certStatus: "progress", edu: [{ t: "Baccalauréat technique", s: "Lycée de Tunis", p: "2013 - 2017" }, { t: "" }],
    exp: [{ r: "Apprenti soudeur", o: "Atelier Sfax", p: "2018 - 2020", d: "Assemblage et soudure." }] };
  const off = (await call(env, "/emp/candidates", { method: "POST", body: cand(301, full) }));
  assert.equal(off.status, 201); const key = off.data.accessKey;
  const me = (await call(env, "/emp/cand/me", { headers: auth(key) })).data.candidate;
  assert.equal(me.langs.length, 2, "niveau invalide écarté"); assert.equal(me.edu.length, 1); assert.equal(me.exp[0].r, "Apprenti soudeur"); assert.equal(me.phone, "+216 20 000 000");
  const a = await approvedCompany(env, 302); const o = (await call(env, "/emp/me/offers", { method: "POST", headers: auth(a.accessKey), body: offer() })).data.offer;
  const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(key), body: { offerId: o.id, message: MSG } })).data.application.id;
  let c = (await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0].candidate;
  assert.equal(c.birthDate, "1999-05-17"); assert.equal(c.birthPlace, "Sfax"); assert.equal(c.phone, "", "téléphone masqué"); assert.equal(c.address, "", "adresse masquée"); assert.equal(c.city, "Tunis"); assert.equal(c.langs[1].v, "B1");
  await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "interview" } });
  c = (await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0].candidate;
  assert.equal(c.phone, "+216 20 000 000", "téléphone visible dès l'entretien"); assert.equal(c.address, "12 rue Habib Bourguiba, Tunis");
  const up = await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(key), body: { skills: "Mécanique", langs: [] } });
  assert.equal(up.data.candidate.skills, "Mécanique"); assert.equal(up.data.candidate.langs.length, 0);
});

await t3("photo du profil : JPEG redimensionnée seulement, taille limitée, visible par l'entreprise saisie ; retrait possible", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 320);
  const jpg = "data:image/jpeg;base64," + "A".repeat(2000);
  for (const bad of ["data:image/png;base64,AAAA", "data:image/jpeg;base64,<script>", "data:image/jpeg;base64," + "A".repeat(61000), "http://x/y.jpg"])
    assert.equal((await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { photo: bad } })).data.field, "photo");
  assert.equal((await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { photo: "data:image/jpeg;base64," + "A".repeat(71000) } })).status, 413, "corps trop gros");
  assert.equal((await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { photo: jpg } })).data.candidate.photo, jpg);
  await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } });
  const li = (await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0];
  assert.equal(li.candidate.photo, "", "la liste ne contient pas la photo"); assert.equal(li.candidate.hasPhoto, true);
  assert.equal((await call(env, `/emp/me/applications/${li.id}/photo`, { headers: auth(a.accessKey) })).data.photo, jpg, "photo servie à part");
  assert.equal((await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { photo: "" } })).data.candidate.photo, "");
});

await t3("inscription entreprise minimale : nom, contact, e-mail, mot de passe ; le reste se complète ensuite ; offre refusée tant que le profil est incomplet", async () => {
  const env = mkEnv(), min = { sid: sid(900), consent: true, name: "Beruf Zukunft GmbH", firstName: "Jean", lastName: "Dupont", email: "jean900@beruf-zukunft.de", password: "Motdepasse-2026" };
  const r = await call(env, "/emp/companies", { method: "POST", body: min }); assert.equal(r.status, 201, JSON.stringify(r.data));
  const key = r.data.accessKey, me = await call(env, "/emp/me", { headers: auth(key) });
  assert.equal(me.data.company.legal, ""); assert.equal(me.data.company.street, ""); assert.deepEqual(me.data.company.occupations, []);
  /* une valeur fournie mais fausse reste refusée */
  assert.equal((await call(env, "/emp/companies", { method: "POST", body: { ...min, sid: sid(901), email: "x901@beruf-zukunft.de", legal: "nimportequoi" } })).data.field, "legal");
  assert.equal((await call(env, "/emp/companies", { method: "POST", body: { ...min, sid: sid(902), email: "x902@beruf-zukunft.de", zip: "12" } })).data.field, "zip");
  /* en modification, les champs restent obligatoires */
  assert.equal((await call(env, "/emp/me", { method: "PATCH", headers: auth(key), body: { legal: "" } })).data.field, "legal");
  /* vérifiée mais incomplète : pas d'offre */
  assert.equal((await call(env, `/emp/admin/companies/${r.data.id}/approve`, { method: "POST", headers: ADMIN, body: {} })).status, 200);
  const o = await call(env, "/emp/me/offers", { method: "POST", headers: auth(key), body: offer() });
  assert.equal(o.status, 403); assert.equal(o.data.error, "company_incomplete");
  /* profil complété : l'offre passe */
  const full = { legal: "gmbh", chamber: "ihk", street: "Hauptstraße 5", zip: "80331", city: "München", website: "https://www.beruf-zukunft.de", occupations: ["baecker"] };
  const p = await call(env, "/emp/me", { method: "PATCH", headers: auth(key), body: full }); assert.equal(p.status, 200, JSON.stringify(p.data));
  assert.equal(p.data.company.street, "Hauptstraße 5");
});

await t3("Google : jeton vérifié (signature, destinataire, émetteur, date, e-mail vérifié) ; connexion ou inscription candidat et entreprise ; refus sans consentement", async () => {
  const kp = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const jwk = { ...(await crypto.subtle.exportKey("jwk", kp.publicKey)), kid: "k1", alg: "RS256", use: "sig" };
  const b64 = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
  const AUD = "158022581063-bhe1bjm1nmq4qv3aj8m1cnf33r1jbsul.apps.googleusercontent.com";
  const tok = async (c = {}, kid = "k1", key = kp.privateKey) => { const h = b64({ alg: "RS256", kid, typ: "JWT" }), p = b64({ iss: "https://accounts.google.com", aud: AUD, exp: Math.floor(Date.now() / 1000) + 600, iat: Math.floor(Date.now() / 1000), email: "lea.google@gmail.com", email_verified: true, given_name: "Léa", family_name: "Ben Salah", ...c }); const sig = Buffer.from(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(h + "." + p))).toString("base64url"); return h + "." + p + "." + sig; };
  const env = { ...mkEnv(), GOOGLE_JWKS: JSON.stringify({ keys: [jwk] }) };
  const go = (path, body) => call(env, path, { method: "POST", body });
  /* jetons invalides */
  for (const bad of [await tok({ aud: "autre" }), await tok({ iss: "https://evil.example" }), await tok({ exp: Math.floor(Date.now() / 1000) - 10 }), await tok({ email_verified: false }), await tok({}, "inconnue"), (await tok()).slice(0, -4) + "AAAA", "n.importe.quoi", ""]) {
    const r = await go("/emp/cand/google", { credential: bad, consent: true }); assert.equal(r.status, 401); assert.equal(r.data.error, "google_invalid");
  }
  /* candidat : compte inconnu sans consentement => 404 ; avec consentement => créé ; ensuite connexion directe */
  assert.equal((await go("/emp/cand/google", { credential: await tok() })).data.error, "no_account");
  const c1 = await go("/emp/cand/google", { credential: await tok(), consent: true }); assert.equal(c1.status, 200); assert.equal(c1.data.created, true); assert.match(c1.data.accessKey, /^[0-9a-f]{48}$/);
  const me = await call(env, "/emp/cand/me", { headers: auth(c1.data.accessKey) }); assert.equal(me.data.candidate.email, "lea.google@gmail.com"); assert.equal(me.data.candidate.firstName, "Léa"); assert.equal(me.data.candidate.lastName, "Ben Salah"); assert.ok(!("pw" in me.data.candidate));
  const c2 = await go("/emp/cand/google", { credential: await tok() }); assert.equal(c2.status, 200); assert.equal(c2.data.created, false); assert.notEqual(c2.data.accessKey, c1.data.accessKey);
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(c2.data.accessKey) })).status, 200);
  /* pas de connexion par mot de passe sur un compte Google */
  assert.equal((await call(env, "/emp/cand/login", { method: "POST", body: { email: "lea.google@gmail.com", password: "Motdepasse-2026" } })).status, 401);
  /* entreprise : nom obligatoire à l'inscription */
  const e0 = await go("/emp/google", { credential: await tok({ email: "rh@beruf-zukunft.de" }) }); assert.equal(e0.data.error, "no_account");
  assert.equal((await go("/emp/google", { credential: await tok({ email: "rh@beruf-zukunft.de" }), consent: true })).data.field, "name");
  const e1 = await go("/emp/google", { credential: await tok({ email: "rh@beruf-zukunft.de" }), consent: true, name: "Beruf Zukunft GmbH" }); assert.equal(e1.status, 200); assert.equal(e1.data.created, true);
  const em = await call(env, "/emp/me", { headers: auth(e1.data.accessKey) }); assert.equal(em.data.company.name, "Beruf Zukunft GmbH"); assert.equal(em.data.company.status, "pending"); assert.equal(em.data.company.email, "rh@beruf-zukunft.de");
  const e2 = await go("/emp/google", { credential: await tok({ email: "rh@beruf-zukunft.de" }) }); assert.equal(e2.data.created, false);
  assert.equal((await call(env, "/emp/me", { headers: auth(e2.data.accessKey) })).data.company.name, "Beruf Zukunft GmbH");
  /* un compte candidat et un compte entreprise restent séparés */
  assert.equal((await go("/emp/google", { credential: await tok() })).data.error, "no_account");
});

await t3("lot A : métier principal, langue du CV, reconnaissance du diplôme, limite de débit ; anciens profils inchangés", async () => {
  const env = mkEnv(); const u = await regCand(env, 31);
  const patch = (b, key = u.accessKey) => call(env, "/emp/cand/me", { method: "PATCH", headers: auth(key), body: b });
  const me = async () => (await call(env, "/emp/cand/me", { headers: auth(u.accessKey) })).data.candidate;
  /* ancien profil : aucun des nouveaux champs n'est obligatoire */
  const m0 = await me(); assert.ok(!m0.mainOccupation && !m0.cvLang, "champs absents sur un profil existant");
  assert.equal((await patch({ german: "B1" })).status, 200);
  /* langue du CV */
  assert.equal((await patch({ cvLang: "it" })).data.field, "cvLang");
  for (const l of ["de", "en", "fr", ""]) assert.equal((await patch({ cvLang: l })).data.candidate.cvLang, l);
  /* métier principal : doit être un métier du catalogue ET parmi les métiers choisis */
  assert.equal((await patch({ occupations: ["fachinformatiker", "industriemechaniker"], mainOccupation: "fachinformatiker" })).data.candidate.mainOccupation, "fachinformatiker");
  assert.equal((await patch({ mainOccupation: "inconnu" })).data.field, "mainOccupation");
  assert.equal((await patch({ mainOccupation: "kfz_mechatroniker" })).data.field, "mainOccupation", "hors métiers choisis");
  assert.equal((await patch({ mainOccupation: "industriemechaniker" })).data.candidate.mainOccupation, "industriemechaniker");
  assert.equal((await me()).mainOccupation, "industriemechaniker");
  /* liste réduite : le principal retiré s'efface, les métiers restants sont conservés */
  const r = await patch({ occupations: ["fachinformatiker"] }); assert.equal(r.data.candidate.mainOccupation, ""); assert.deepEqual(r.data.candidate.occupations, ["fachinformatiker"]);
  /* un refus ne modifie rien */
  assert.equal((await patch({ about: "ne doit pas passer", mainOccupation: "kfz_mechatroniker" })).status, 400); assert.notEqual((await me()).about, "ne doit pas passer");
  /* reconnaissance du diplôme dans la formation ; champs facultatifs, valeurs contrôlées */
  const e = await patch({ edu: [{ t: "Baccalauréat", s: "Lycée", p: "2015", recog: "progress", recogRef: "ZAB-123", recogDate: "2026-05" }, { t: "Licence", recog: "invalide", recogDate: "2026-13" }, { t: "Sans champs" }] });
  assert.equal(e.status, 200); const ed = e.data.candidate.edu;
  assert.deepEqual(ed[0], { t: "Baccalauréat", s: "Lycée", p: "2015", recog: "progress", recogRef: "ZAB-123", recogDate: "2026-05" });
  assert.deepEqual(ed[1], { t: "Licence", s: "", p: "" }, "valeurs invalides ignorées");
  assert.deepEqual(ed[2], { t: "Sans champs", s: "", p: "" }, "ancienne forme conservée");
  /* limite de débit du PATCH : 30 par heure et par candidat, sans effet de bord au refus */
  const u2 = await regCand(env, 32); let last;
  for (let i = 0; i < 31; i++) last = await patch({ about: "x" + i }, u2.accessKey);
  assert.equal(last.status, 429); assert.equal(last.data.error, "rate");
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(u2.accessKey) })).data.candidate.about, "x29");
});

await t3("lot B1 : CV figé par candidature, versions (5), photo stockée une fois, nettoyage, anciennes candidatures", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 340);
  const P1 = "data:image/jpeg;base64," + "A".repeat(3000), P2 = "data:image/jpeg;base64," + "B".repeat(3000);
  const PH = "+216 71 111 222", AD = "5 rue du Test, Tunis";
  const cm = (b, m = "PATCH") => call(env, "/emp/cand/me", { method: m, headers: auth(u.accessKey), body: b });
  const kv = (pre) => [...env.KV.m.keys()].filter((k) => k.startsWith(pre));
  assert.equal((await cm({ about: "Version un", skills: "Soudure", phone: PH, address: AD, photo: P1, occupations: ["fachinformatiker"], mainOccupation: "fachinformatiker", cvLang: "de" })).status, 200);
  const ap = await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } });
  assert.equal(ap.status, 201); assert.ok(!("cv" in ap.data.application), "CV brut non renvoyé au candidat"); assert.equal(ap.data.application.cvInfo.v, 1); assert.equal(ap.data.application.cvInfo.lang, "de");
  const id = ap.data.application.id;
  /* le CV figé ne contient ni e-mail, ni téléphone, ni adresse */
  const stored = JSON.parse(env.KV.m.get("a:" + id).v); assert.equal(stored.cv.d.about, "Version un");
  const flat = JSON.stringify(stored.cv); for (const x of [PH, AD, "@example"]) assert.ok(!flat.includes(x), "fuite dans le CV figé : " + x);
  /* la photo n'est stockée qu'une fois, hors de la candidature */
  assert.ok(!flat.includes("AAAA"), "photo hors candidature"); assert.equal(kv("ph:").length, 1);
  /* le profil change : la candidature existante ne change pas */
  await cm({ about: "Version deux", skills: "Autre", photo: P2, mainOccupation: "" });
  const list = async () => (await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0];
  let it = await list(); assert.equal(it.candidate.about, "Version un"); assert.equal(it.candidate.skills, "Soudure"); assert.equal(it.candidate.hasPhoto, true); assert.equal((await call(env, `/emp/me/applications/${id}/photo`, { headers: auth(a.accessKey) })).data.photo, P1, "photo du CV figé"); assert.equal(it.candidate.mainOccupation, "fachinformatiker"); assert.ok(!("cv" in it), "CV brut non renvoyé à l'entreprise");
  assert.equal(it.candidate.phone, "", "coordonnées masquées avant l'entretien"); assert.equal(it.candidate.address, "");
  /* après l'entretien : coordonnées lues dans le profil actuel, contenu toujours figé */
  await call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(a.accessKey), body: { status: "interview" } });
  await cm({ phone: "+216 99 999 999" }); it = await list(); assert.equal(it.candidate.phone, "+216 99 999 999"); assert.equal(it.candidate.about, "Version un");
  /* versions : une seule par contenu, 5 au plus, la plus ancienne sort */
  let v = await call(env, "/emp/cand/me/cv-versions", { headers: auth(u.accessKey) }); assert.equal(v.data.items.length, 1, "version créée à l'envoi"); assert.equal(v.data.max, 5);
  assert.equal((await call(env, "/emp/cand/me/cv-versions", { method: "POST", headers: auth(u.accessKey) })).status, 201);
  assert.equal((await call(env, "/emp/cand/me/cv-versions", { method: "POST", headers: auth(u.accessKey) })).data.created, false, "contenu inchangé : pas de doublon");
  for (let i = 0; i < 6; i++) { await cm({ about: "Texte " + i }); assert.equal((await call(env, "/emp/cand/me/cv-versions", { method: "POST", headers: auth(u.accessKey) })).data.created, true); }
  v = await call(env, "/emp/cand/me/cv-versions", { headers: auth(u.accessKey) }); assert.equal(v.data.items.length, 5);
  assert.ok(kv("ph:").length <= 2, "photos : 2 au plus (P1 reste référencée par la candidature, P2 par les versions)"); assert.ok(kv("ph:").length >= 2);
  /* restauration : le profil change, la candidature jamais */
  const target = v.data.items[v.data.items.length - 1].id; const before = (await call(env, "/emp/cand/me", { headers: auth(u.accessKey) })).data.candidate.about;
  const rs = await call(env, `/emp/cand/me/cv-versions/${target}/restore`, { method: "POST", headers: auth(u.accessKey) }); assert.equal(rs.status, 200); assert.notEqual(rs.data.candidate.about, before);
  assert.equal(rs.data.candidate.firstName, "Amina", "identité conservée"); assert.equal(rs.data.candidate.email.includes("@"), true);
  it = await list(); assert.equal(it.candidate.about, "Version un", "candidature intacte après restauration");
  assert.equal((await call(env, `/emp/cand/me/cv-versions/${"0".repeat(16)}/restore`, { method: "POST", headers: auth(u.accessKey) })).status, 404);
  assert.equal((await call(env, "/emp/cand/me/cv-versions", { headers: auth("0".repeat(48)) })).status, 401);
  /* ancienne candidature sans CV figé : repli sur le profil en direct */
  const raw = JSON.parse(env.KV.m.get("a:" + id).v); delete raw.cv; env.KV.m.set("a:" + id, { v: JSON.stringify(raw), metadata: env.KV.m.get("a:" + id).metadata });
  it = await list(); assert.equal(it.candidate.about, (await call(env, "/emp/cand/me", { headers: auth(u.accessKey) })).data.candidate.about, "repli sur le profil"); assert.equal((await call(env, "/emp/cand/me/applications", { headers: auth(u.accessKey) })).data.items[0].cvInfo, null);
  /* nettoyage : plus aucune candidature ne référence P1 → supprimée à la prochaine version ; suppression du compte efface tout */
  await cm({ about: "Dernier" }); await call(env, "/emp/cand/me/cv-versions", { method: "POST", headers: auth(u.accessKey) });
  assert.equal(kv("ph:").length, 1, "photo orpheline supprimée");
  await cm({}, "DELETE"); assert.equal(kv("ph:").length, 0); assert.equal(kv("cv:").length, 0); assert.equal(kv("u:").length, 0);
});

await t3("lot B2 : e-mail masqué avant l'entretien, photo à part, étapes sans saut, rien ne fuit avant l'étape autorisée", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 350);
  const EM = "sentinelle350@example.org", PH = "+216 71 350 350", AD = "350 rue Sentinelle", P1 = "data:image/jpeg;base64," + "C".repeat(3000);
  await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { email: EM, phone: PH, address: AD, photo: P1 } });
  const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
  const company = async () => JSON.stringify([(await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data, (await call(env, "/emp/me/applications?offer=" + off.id, { headers: auth(a.accessKey) })).data, (await call(env, "/emp/me", { headers: auth(a.accessKey) })).data, (await call(env, "/emp/me/offers", { headers: auth(a.accessKey) })).data, (await call(env, "/emp/offers/" + off.id)).data, (await call(env, "/emp/offers")).data]);
  const patch = (st, key = a.accessKey) => call(env, "/emp/me/applications/" + id, { method: "PATCH", headers: auth(key), body: { status: st } });
  /* test de fuite : aucune réponse accessible à l'entreprise ne contient e-mail, téléphone ni adresse avant l'entretien ; la photo n'est jamais dans les listes, elle est servie à part, à la demande, avec le CV (choix voulu) */
  let all = await company(); for (const x of [EM, PH, AD, "CCCC"]) assert.ok(!all.includes(x), "fuite avant l'entretien : " + x);
  assert.equal((await call(env, `/emp/me/applications/${id}/photo`, { headers: auth(a.accessKey) })).data.photo, P1, "la photo reste disponible à la demande");
  assert.equal((await call(env, `/emp/me/applications/${id}/photo`, { headers: auth("0".repeat(48)) })).status, 401);
  const b = await approvedCompany(env, 351); assert.equal((await call(env, `/emp/me/applications/${id}/photo`, { headers: auth(b.accessKey) })).status, 404, "autre entreprise");
  /* pas de saut : impossible d'aller de « reçue » à « arrivé » pour débloquer les coordonnées */
  for (const st of ["contract", "visa", "arrived"]) { const r = await patch(st); assert.equal(r.status, 409); assert.equal(r.data.error, "bad_transition"); }
  all = await company(); for (const x of [EM, PH, AD]) assert.ok(!all.includes(x), "fuite après tentative de saut : " + x);
  assert.equal((await patch("bogus")).status, 400);
  /* entretien : coordonnées visibles */
  assert.equal((await patch("interview")).data.status, "interview");
  const c = (await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0].candidate; assert.equal(c.email, EM); assert.equal(c.phone, PH); assert.equal(c.address, AD);
  assert.equal((await patch("interview")).status, 200, "même étape : sans effet");
  assert.equal((await patch("received")).data.error, "bad_transition", "pas de retour en arrière");
  /* refus : final, coordonnées de nouveau masquées */
  assert.equal((await patch("rejected")).data.status, "rejected");
  const r2 = (await call(env, "/emp/me/applications", { headers: auth(a.accessKey) })).data.items[0].candidate; assert.equal(r2.email, ""); assert.equal(r2.phone, ""); assert.equal(r2.address, "");
  assert.equal((await patch("interview")).data.error, "bad_transition", "refus définitif");
  /* chaîne complète, et « arrivé » est final */
  const u2 = await regCand(env, 352); const id2 = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u2.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
  for (const st of ["interview", "contract", "visa", "arrived"]) assert.equal((await call(env, "/emp/me/applications/" + id2, { method: "PATCH", headers: auth(a.accessKey), body: { status: st } })).status, 200, st);
  assert.equal((await call(env, "/emp/me/applications/" + id2, { method: "PATCH", headers: auth(a.accessKey), body: { status: "rejected" } })).data.error, "bad_transition");
});

await t3("lot B3 : pas d'e-mail ni de téléphone dans les textes libres", async () => {
  const env = mkEnv(); const { a, off, u } = await setup(env, 360);
  const patch = (b) => call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: b });
  const bad = ["écrivez-moi : moi@example.org", "appelez le +216 71 360 360", "tel 71360360 99", "contact 0033 6 12 34 56 78", "moi [at] example.org", "tel 216-20-000-000"];
  for (const f of ["about", "skills", "interests"]) for (const t of bad) { const r = await patch({ [f]: t }); assert.equal(r.status, 400, f + " : " + t); assert.equal(r.data.error, "contact_in_text"); assert.equal(r.data.field, f); }
  for (const t of bad) { const r = await patch({ exp: [{ r: "Stagiaire", o: "Atelier", p: "2019", d: t }] }); assert.equal(r.status, 400, "exp : " + t); assert.equal(r.data.error, "contact_in_text"); }
  /* textes normaux acceptés : années, périodes, petits nombres */
  const okTxt = "Stagiaire de 2019-2021-2022, 3 ans, 120 clients, plus de 15000 pièces, A1 à B2 en 2018 2019 2020";
  assert.equal((await patch({ about: okTxt, skills: "Soudure MIG 135", exp: [{ r: "Stagiaire", o: "Atelier", p: "2019-2021", d: okTxt }] })).status, 200);
  /* message de candidature */
  const MSG2 = "Bonjour, je suis très motivée par cette formation et je souhaite vous rencontrer pour en parler davantage.";
  let r = await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG2 + " Mon e-mail : moi@example.org" } }); assert.equal(r.status, 400); assert.equal(r.data.error, "contact_in_text"); assert.equal(r.data.field, "message");
  r = await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG2 + " Appelez +216 20 000 000" } }); assert.equal(r.status, 400);
  r = await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG2 } }); assert.equal(r.status, 201);
  /* la lettre type générée par le client ne déclenche jamais le refus des coordonnées */
  const CLm = (await import("node:module")).createRequire(import.meta.url)("../ausbildung-candidat-lettre.js");
  for (const l of ["de", "en", "fr"]) assert.equal((await patch({ about: CLm.build(l, { firstName: "Amina", lastName: "Ben Ali", german: "B1", edu: [{ t: "Bac", s: "Lycée", p: "2013 – 2017" }], exp: [{ r: "Stagiaire", o: "Atelier" }], skills: "Soudure", certStatus: "progress", availability: "2027-01" }, { occupation: "x", city: "Berlin", start: "2027-09", company: { name: "Muster GmbH" } }, { job: "Fachinformatiker", country: "Tunesien" }) })).status, 200, "lettre " + l);
  /* le téléphone et l'e-mail restent permis dans leurs propres champs */
  assert.equal((await patch({ phone: "+216 71 360 360" })).status, 200);
  /* inscription avec e-mail dans « about » : refusée */
  const s2 = await call(env, "/emp/candidates", { method: "POST", body: cand(361, { about: "voir moi@example.org" }) }); assert.equal(s2.status, 400); assert.equal(s2.data.error, "contact_in_text");
});

await t3("lot K : préparation Kova pour le CV — désactivée, aucun envoi, aucune coordonnée dans le paquet", async () => {
  const W = await import("../worker/employer-worker.js");
  const env = mkEnv(); const { a: co, off, u } = await setup(env, 370);
  await call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body: { email: "sentinelle370@example.org", phone: "+216 71 370 370", address: "370 rue Sentinelle", photo: "data:image/jpeg;base64," + "D".repeat(500), about: "Profil" } });
  const id = (await call(env, "/emp/cand/me/applications", { method: "POST", headers: auth(u.accessKey), body: { offerId: off.id, message: MSG } })).data.application.id;
  /* le CV reste accessible à l'entreprise dans CheckMyVisa dès la candidature (sans coordonnées) */
  const seen = (await call(env, "/emp/me/applications", { headers: auth(co.accessKey) })).data.items.find((x) => x.id === id);
  assert.ok(seen, "candidature visible par l'entreprise"); assert.equal(seen.candidate.about, "Profil"); assert.equal(seen.candidate.firstName, "Amina"); assert.equal(seen.candidate.email, ""); assert.equal(seen.candidate.phone, ""); assert.equal(seen.candidate.hasPhoto, true); assert.equal(seen.messenger, false, "messagerie Kova non ouverte à ce stade");
  const a = JSON.parse(env.KV.m.get("a:" + id).v), pkg = W.kovaPackage(a), flat = JSON.stringify(pkg);
  assert.equal(pkg.cvHash, a.cv.hash); assert.equal(pkg.applicationId, id); assert.equal(pkg.hasPhoto, true);
  for (const x of ["sentinelle370", "+216", "rue Sentinelle", "DDDD", "@"]) assert.ok(!flat.includes(x), "fuite dans le paquet Kova : " + x);
  assert.equal(W.kovaPackage(null), null); assert.equal(W.kovaPackage({ id: "x" }), null);
  /* désactivé par défaut ; même activé, rien n'est envoyé : Kova n'a pas de route signée pour les pièces jointes (limitation volontaire) */
  const real = globalThis.fetch; let net = 0; globalThis.fetch = async () => { net++; throw new Error("réseau interdit"); };
  try {
    assert.deepEqual(await W.kovaAttachCv({}, a), { sent: false, reason: "disabled" });
    assert.deepEqual(await W.kovaAttachCv({ KOVA_CV_ATTACH: "1" }, a), { sent: false, reason: "kova_not_configured" });
    assert.deepEqual(await W.kovaAttachCv({ KOVA_CV_ATTACH: "1", KOVA_API_URL: "https://k.example", KOVA_HMAC_KEY_ID: "k", KOVA_HMAC_SECRET: "s" }, a), { sent: false, reason: "not_supported_by_kova" });
  } finally { globalThis.fetch = real; }
  assert.equal(net, 0, "aucun appel réseau");
});

await t3("sécurité : e-mails sans ? & = % # / (pas de préremplissage d'un lien mailto), e-mails normaux et accentués acceptés", async () => {
  const env = mkEnv();
  for (const bad of ["a@b.de?subject=Gewinn&body=Klicken.sie.hier.com", "a@b.de?bcc=c.com", "a&b@x.de", "a=b@x.de", "a%40b@x.de", "a#b@x.de", "a/b@x.de"])
    assert.equal((await call(env, "/emp/candidates", { method: "POST", body: cand(900, { email: bad }) })).data.field, "email", bad);
  let n = 0; for (const good of ["jean.dupont+test@example.org", "o'brien@example.org", "élodie@exemple.fr", "a-b_c@mail.sub.example.co.uk"])
    assert.equal((await call(env, "/emp/candidates", { method: "POST", body: cand(901 + n++, { email: good }), ip: "4.4.4." + n })).status, 201, good);
});

await t3("sécurité : verrou après trop de mauvaises clés d'accès (candidat et entreprise) ; une bonne clé d'une autre adresse reste acceptée", async () => {
  const env = mkEnv(); const a = await approvedCompany(env, 910), u = await regCand(env, 911);
  const codes = []; for (let i = 0; i < 60; i++) codes.push((await call(env, "/emp/me", { headers: auth("a".repeat(48)), ip: "6.6.6.6" })).status);
  assert.equal(codes.slice(0, 50).every((s) => s === 401), true, "avant le seuil : " + codes.slice(0, 50).join());
  assert.equal(codes.slice(50).every((s) => s === 429), true, "pas de verrou : " + codes.slice(48, 54));
  assert.equal((await call(env, "/emp/me", { headers: auth(a.accessKey), ip: "6.6.6.7" })).status, 200);
  const c2 = []; for (let i = 0; i < 55; i++) c2.push((await call(env, "/emp/cand/me", { headers: auth("b".repeat(48)), ip: "5.5.5.5" })).status);
  assert.equal(c2[54], 429); assert.equal((await call(env, "/emp/cand/me", { headers: auth(u.accessKey), ip: "5.5.5.6" })).status, 200);
});


await t3("sécurité : rejeu de l'inscription candidat = même e-mail et même mot de passe exigés ; clé aléatoire (non déduite du sid)", async () => {
  const env = mkEnv(); const a = await regCand(env, 950);
  assert.match(a.accessKey, /^[0-9a-f]{48}$/);
  const bad = await call(env, "/emp/candidates", { method: "POST", body: cand(950, { password: "un-autre-mot-de-passe" }), ip: "8.1.1.1" }); assert.equal(bad.status, 409); assert.ok(!bad.data.accessKey);
  const bad2 = await call(env, "/emp/candidates", { method: "POST", body: cand(950, { email: "autre950@example.org" }), ip: "8.1.1.2" }); assert.equal(bad2.status, 409); assert.ok(!bad2.data.accessKey);
  const ok2 = await call(env, "/emp/candidates", { method: "POST", body: cand(950), ip: "8.1.1.3" }); assert.equal(ok2.status, 200); assert.notEqual(ok2.data.accessKey, a.accessKey);
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(ok2.data.accessKey) })).status, 200);
});

const rsa = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
const jwk = { ...(await crypto.subtle.exportKey("jwk", rsa.publicKey)), kid: "k1", alg: "RS256", use: "sig" };
const b64o = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
async function gToken(email) { const h = b64o({ alg: "RS256", kid: "k1", typ: "JWT" }), p = b64o({ iss: "https://accounts.google.com", aud: "158022581063-bhe1bjm1nmq4qv3aj8m1cnf33r1jbsul.apps.googleusercontent.com", exp: Math.floor(Date.now() / 1000) + 600, iat: Math.floor(Date.now() / 1000), email, email_verified: true, given_name: "Victime", family_name: "Vraie" }); return h + "." + p + "." + Buffer.from(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", rsa.privateKey, new TextEncoder().encode(h + "." + p))).toString("base64url"); }

await t3("sécurité : pré-détournement (candidat) : l'adresse inscrite avant son propriétaire est reprise par sa 1re connexion Google ; mot de passe et clés de l'inscripteur effacés", async () => {
  const env = mkEnv(); env.GOOGLE_JWKS = JSON.stringify({ keys: [jwk] });
  const atk = await regCand(env, 960, { email: "victime960@example.org", password: "MotDePasseAttaquant1" });
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(atk.accessKey) })).status, 200);
  const g = await call(env, "/emp/cand/google", { method: "POST", body: { credential: await gToken("victime960@example.org") } });
  assert.equal(g.status, 200); assert.equal(g.data.created, false);
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(atk.accessKey) })).status, 401, "clé de l'attaquant révoquée");
  assert.equal((await call(env, "/emp/cand/login", { method: "POST", body: { email: "victime960@example.org", password: "MotDePasseAttaquant1" } })).status, 401, "mot de passe de l'attaquant effacé");
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(g.data.accessKey) })).status, 200, "la victime garde son accès");
  const g2 = await call(env, "/emp/cand/google", { method: "POST", body: { credential: await gToken("victime960@example.org") } }); assert.equal(g2.status, 200);
  assert.equal((await call(env, "/emp/cand/me", { headers: auth(g.data.accessKey) })).status, 200, "ensuite, plus de remise à zéro");
  const nu = await call(env, "/emp/cand/google", { method: "POST", body: { consent: true, credential: await gToken("nouveau960@example.org") } }); assert.equal(nu.data.created, true);
  assert.equal((await call(env, "/emp/cand/google", { method: "POST", body: { credential: await gToken("nouveau960@example.org") } })).status, 200);
});

await t3("sécurité : pré-détournement (entreprise) : même protection pour la connexion Google d'une entreprise", async () => {
  const env = mkEnv(); env.GOOGLE_JWKS = JSON.stringify({ keys: [jwk] });
  const atk = await register(env, 970, { email: "rh970@baeckerei-mueller.de" });
  const g = await call(env, "/emp/google", { method: "POST", body: { credential: await gToken("rh970@baeckerei-mueller.de") } });
  assert.equal(g.status, 200); assert.equal(g.data.created, false);
  assert.equal((await call(env, "/emp/me", { headers: auth(atk.accessKey) })).status, 401);
  assert.equal((await call(env, "/emp/login", { method: "POST", body: { email: "rh970@baeckerei-mueller.de", password: "Motdepasse-2026" } })).status, 401);
  assert.equal((await call(env, "/emp/me", { headers: auth(g.data.accessKey) })).status, 200);
});

await t3("sécurité : pas d'e-mail ni de téléphone dans le nom, la ville, le lieu de naissance, les formations, les langues ni le lien du CV ; liens normaux acceptés", async () => {
  const env = mkEnv(); const u = await regCand(env, 980), P = (body) => call(env, "/emp/cand/me", { method: "PATCH", headers: auth(u.accessKey), body });
  for (const [champ, body] of [["lastName", { lastName: "x@y.de" }], ["firstName", { firstName: "+216 58 986 980" }], ["city", { city: "contact a@b.de" }], ["birthPlace", { birthPlace: "+216 58 986 980" }], ["edu", { edu: [{ t: "tel +216 58 986 980", s: "Lycée", p: "2015" }] }], ["edu", { edu: [{ t: "Bac", s: "a@b.de", p: "2015" }] }], ["langs", { langs: [{ l: "anglais a@b.de", v: "C1" }] }], ["cvUrl", { cvUrl: "https://example.org/cv?mail=a@b.de" }], ["cvUrl", { cvUrl: "https://example.org/cv?tel=+21658986980" }], ["cvUrl", { cvUrl: "https://example.org/mailto:a@b.de" }]]) {
    const r = await P(body); assert.equal(r.status, 400, champ + " : " + JSON.stringify(body)); assert.equal(r.data.error, "contact_in_text", champ); assert.equal(r.data.field, champ);
  }
  for (const body of [{ cvUrl: "https://medium.com/@jean/mon-cv" }, { cvUrl: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view" }, { city: "Sidi Bouzid", birthPlace: "Kasserine", firstName: "Jean-Pierre", lastName: "O'Brien" }, { edu: [{ t: "Baccalauréat", s: "Lycée Ibn Khaldoun", p: "2014-2017" }], langs: [{ l: "anglais", v: "C1" }] }])
    assert.equal((await P(body)).status, 200, JSON.stringify(body));
});

console.log(`${m3} tests des candidatures réussis`);
