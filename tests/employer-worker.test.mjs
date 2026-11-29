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
const company = (n, x = {}) => ({ sid: sid(n), consent: true, name: "Bäckerei Müller GmbH", legal: "gmbh", register: "HRB 12345", court: "Amtsgericht München", chamber: "hwk", street: "Hauptstraße 5", zip: "80331", city: "München", website: "https://www.baeckerei-mueller.de", sector: "Boulangerie", occupations: ["baecker", "verkaeufer"], support: ["housing", "language"], firstName: "Anna", lastName: "Müller", role: "Ausbilderin", email: `anna${n}@baeckerei-mueller.de`, ...x });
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

await t("inscription idempotente : même demande = même compte et même clé, aucun doublon", async () => {
  const env = mkEnv(); const a = await register(env, 2);
  const b = await call(env, "/emp/companies", { method: "POST", body: company(2) });
  assert.equal(b.status, 200); assert.equal(b.data.id, a.id); assert.equal(b.data.accessKey, a.accessKey);
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("c:")).length, 1);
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
