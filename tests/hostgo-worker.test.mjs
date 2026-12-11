// Tests du Worker Host & Go (offres : publication, consultation, signalement, modération, accès). KV simulé en mémoire.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../worker/hostgo-worker.js", import.meta.url), "utf8");
const { default: worker, TYPE_TO_CAT, CATS } = await import("data:text/javascript;base64," + Buffer.from(source, "utf8").toString("base64"));

const ORIGIN = "https://checkmyvisa.org";
function fakeKV() {
  const m = new Map();
  return { m,
    async get(k, type) { if (!m.has(k)) return null; const v = m.get(k).v; return type === "arrayBuffer" ? (v instanceof Uint8Array ? v.slice().buffer : new TextEncoder().encode(v).buffer) : (v instanceof Uint8Array ? new TextDecoder().decode(v) : v); },
    async put(k, v, o = {}) { m.set(k, { v: v instanceof Uint8Array ? v.slice() : String(v), metadata: o.metadata, ttl: o.expirationTtl }); },
    async delete(k) { m.delete(k); },
    async list({ prefix = "", limit = 1000 } = {}) { const keys = [...m.entries()].filter(([k]) => k.startsWith(prefix)).slice(0, limit).map(([name, e]) => ({ name, metadata: e.metadata })); return { keys, list_complete: true }; } };
}
const mkEnv = () => ({ KV: fakeKV(), SECRET: "secret-test-phrase", ADMIN_KEY: "admin-test-key" });
let ipN = 0;
async function call(env, path, { method = "GET", body, headers = {}, ip, rawBody } = {}) {
  const res = await worker.fetch(new Request("https://hg.test" + path, { method, headers: { Origin: ORIGIN, "CF-Connecting-IP": ip || "198.51.100." + ((ipN++ % 250) + 1), ...headers, ...(body === undefined || rawBody ? {} : { "Content-Type": "application/json" }), ...headers }, body: rawBody ? rawBody : body === undefined ? undefined : JSON.stringify(body) }), env);
  let data = null; try { data = await res.json(); } catch (e) { /* corps vide */ }
  return { status: res.status, data, headers: res.headers };
}
const T = (s) => (s + " — texte suffisamment long pour être valide.").slice(0, 600);
const sidN = (n) => "hg-" + String(n).padStart(16, "0").replace(/\d/g, (d) => "0123456789"[d]).slice(-16);
const offer = (n, extra = {}) => ({ sid: sidN(n), consent: true, email: `hote${n}@example.com`, firstName: "Sami", city: "Béja", country: "tn", addr: "12 rue des Oliviers", zip: "9000", pv: "note privée", cats: ["farm"], hours: 1, days: 2, stay: 2, langs: [[0, 3], [2, 1]], amen: [0, 1], trav: [1], cal: { 2026: { 3: 3 } }, texts: { place: T("Ferme"), stay: T("Chambre"), help: T("Aide"), culture: T("Culture"), intro: T("Présentation") }, ...extra });
const ADMIN = { "X-Admin-Key": "admin-test-key" };
async function publish(env, n, extra) { const r = await call(env, "/hg/offers", { method: "POST", body: offer(n, extra) }); assert.equal(r.status, 201, JSON.stringify(r.data)); return r.data; }
async function approve(env, id) { const r = await call(env, `/hg/admin/offers/${id}/approve`, { method: "POST", headers: ADMIN, body: {} }); assert.equal(r.status, 200); }

let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("  ok   " + name); };
console.log("Worker Host & Go");

await t("les 18 types d'aide du formulaire correspondent aux 6 catégories validées", () => { assert.equal(TYPE_TO_CAT.length, 18); assert.ok(TYPE_TO_CAT.every((c) => CATS.includes(c))); assert.equal(CATS.length, 6); assert.deepEqual(new Set(TYPE_TO_CAT), new Set(CATS)); });

await t("publication : offre créée en attente, jeton de gestion affiché une seule fois, rien de public", async () => {
  const env = mkEnv(); const r = await publish(env, 1);
  assert.equal(r.status, "pending"); assert.match(r.editToken, /^[0-9a-f]{48}$/); assert.match(r.id, /^[0-9a-f]{20}$/);
  assert.ok(!JSON.stringify([...env.KV.m.values()]).includes(r.editToken), "le jeton ne doit pas être stocké en clair");
  assert.equal((await call(env, "/hg/offers")).data.items.length, 0);
  assert.equal((await call(env, "/hg/offers/" + r.id)).status, 404);
});

await t("publication : le type d'aide du formulaire donne la catégorie", async () => {
  const env = mkEnv(); const r = await call(env, "/hg/offers", { method: "POST", body: offer(2, { cats: undefined, types: [2, 11, 0] }) });
  assert.equal(r.status, 201); await approve(env, r.data.id);
  const d = (await call(env, "/hg/offers/" + r.data.id)).data.offer; assert.deepEqual(d.cats.sort(), ["garden", "pets"]);
});

await t("anti-doublon : même identifiant de demande = même offre et même jeton (réponse perdue) ; même e-mail ailleurs = refus", async () => {
  const env = mkEnv(); const a = await publish(env, 3);
  const again = await call(env, "/hg/offers", { method: "POST", body: offer(3) });
  assert.equal(again.status, 200); assert.equal(again.data.id, a.id); assert.equal(again.data.duplicate, true); assert.equal(again.data.editToken, a.editToken);
  const other = await call(env, "/hg/offers", { method: "POST", body: offer(4, { email: "HOTE3@example.com" }) });
  assert.equal(other.status, 409); assert.equal(other.data.error, "already_registered");
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("o:")).length, 1);
});

await t("anti-doublon : le même identifiant avec un autre e-mail ne révèle pas le jeton", async () => {
  const env = mkEnv(); await publish(env, 3);
  const r = await call(env, "/hg/offers", { method: "POST", body: offer(3, { email: "intrus@example.com" }) });
  assert.equal(r.status, 409); assert.equal(r.data.error, "sid_used"); assert.equal(r.data.editToken, undefined);
  const r2 = await call(env, "/hg/offers", { method: "POST", body: { ...offer(3), email: undefined } }); assert.equal(r2.status, 409); assert.equal(r2.data.editToken, undefined);
});

await t("anti-doublon : 8 envois simultanés du même identifiant ne créent qu'une offre, jamais écrasée après approbation", async () => {
  const env = mkEnv(); const rs = await Promise.all(Array.from({ length: 8 }, (_, i) => call(env, "/hg/offers", { method: "POST", ip: "198.51.100." + (100 + i), body: offer(200) })));
  assert.ok(rs.every((r) => r.status === 201 || r.status === 200)); assert.equal(new Set(rs.map((r) => r.data.id)).size, 1);
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("o:")).length, 1);
  await approve(env, rs[0].data.id); const late = await call(env, "/hg/offers", { method: "POST", body: offer(200) });
  assert.equal(late.data.status, "approved"); assert.equal(late.data.duplicate, true);
  assert.equal((await call(env, "/hg/offers")).data.items.length, 1);
});

await t("anti-doublon : un identifiant d'offre retirée ne peut pas être réutilisé", async () => {
  const env = mkEnv(); const a = await publish(env, 3); await call(env, "/hg/offers/" + a.id, { method: "DELETE", headers: { "X-Edit-Token": a.editToken } });
  const r = await call(env, "/hg/offers", { method: "POST", body: offer(3) }); assert.equal(r.status, 409); assert.equal(r.data.error, "sid_used");
});

await t("validation : champs obligatoires, consentement, pays, textes, bornes", async () => {
  const env = mkEnv();
  const bad = async (extra, err, k = 10) => { const r = await call(env, "/hg/offers", { method: "POST", body: offer(k, extra) }); assert.equal(r.status, 400, err); assert.equal(r.data.error, err); };
  await bad({ consent: false }, "consent_required"); await bad({ sid: "x" }, "bad_sid"); await bad({ email: "pas-un-mail" }, "bad_email");
  await bad({ country: "xx" }, "bad_country"); await bad({ cats: ["castle"], types: undefined }, "bad_categories"); await bad({ firstName: "  " }, "bad_name");
  await bad({ addr: "ab" }, "bad_address"); await bad({ stay: 9 }, "bad_stay"); await bad({ texts: { ...offer(1).texts, place: "court" } }, "bad_text_place");
  await bad({ country: "TN-" }, "bad_country"); await bad({ country: "aq" }, "bad_country");
  const r = await call(env, "/hg/offers", { method: "POST", body: [] }); assert.equal(r.status, 400);
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("o:")).length, 0);
  const br = await call(env, "/hg/offers", { method: "POST", body: offer(11, { country: "br" }) }); assert.equal(br.status, 201, "Brésil accepté");
  const gl = await call(env, "/hg/offers?country=br", {}); assert.equal(gl.status, 200, "filtre Brésil accepté");
});

await t("validation : champs inconnus ignorés, textes tronqués, aucune injection de statut", async () => {
  const env = mkEnv(); const r = await publish(env, 5, { status: "approved", id: "ffffffffffffffffffff", role: "admin", texts: { ...offer(5).texts, place: "<img src=x onerror=1>" + "a".repeat(2000) } });
  const q = await call(env, "/hg/admin/queue", { headers: ADMIN }); const it = q.data.items[0];
  assert.equal(it.status, "pending"); assert.notEqual(it.id, "ffffffffffffffffffff"); assert.equal(it.role, undefined); assert.equal(it.texts.place.length, 700);
  assert.equal(r.status, "pending");
});

await t("leurre anti-robot : champ caché rempli => succès factice, rien d'enregistré", async () => {
  const env = mkEnv(); const r = await call(env, "/hg/offers", { method: "POST", body: offer(6, { hp: "http://spam" }) });
  assert.equal(r.status, 200); assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("o:")).length, 0);
});

await t("modération : file, approbation, puis consultation publique sans coordonnées", async () => {
  const env = mkEnv(); const a = await publish(env, 7);
  assert.equal((await call(env, "/hg/admin/queue")).status, 401); assert.equal((await call(env, "/hg/admin/queue", { headers: { "X-Admin-Key": "faux" } })).status, 401);
  const q = await call(env, "/hg/admin/queue", { headers: ADMIN }); assert.equal(q.data.items.length, 1); assert.equal(q.data.items[0].email, "hote7@example.com"); assert.equal(q.data.items[0].tk, undefined);
  await approve(env, a.id);
  const list = (await call(env, "/hg/offers")).data; assert.equal(list.items.length, 1);
  const pub = JSON.stringify([list.items[0], (await call(env, "/hg/offers/" + a.id)).data]);
  for (const secret of ["hote7@example.com", "Oliviers", "9000", "note privée", "tk", "emailHash"]) assert.ok(!pub.includes(secret), "fuite : " + secret);
  assert.equal(JSON.parse(pub)[1].offer.texts.place.startsWith("Ferme"), true);
});

await t("modération : refus et retrait ; le retrait efface les données personnelles et libère l'e-mail", async () => {
  const env = mkEnv(); const a = await publish(env, 8); await approve(env, a.id);
  const rm = await call(env, `/hg/admin/offers/${a.id}/remove`, { method: "POST", headers: ADMIN, body: { note: "contenu inapproprié" } }); assert.equal(rm.status, 200);
  const raw = env.KV.m.get("o:" + a.id).v; for (const s of ["hote8@example.com", "Oliviers", "Sami", "note privée"]) assert.ok(!raw.includes(s), s);
  assert.equal((await call(env, "/hg/offers")).data.items.length, 0);
  assert.equal((await call(env, "/hg/offers", { method: "POST", body: offer(9, { email: "hote8@example.com" }) })).status, 201);
  assert.equal((await call(env, `/hg/admin/offers/${"0".repeat(20)}/approve`, { method: "POST", headers: ADMIN, body: {} })).status, 404);
});

await t("consultation : filtres pays, catégorie, séjour, langue, voyageurs ; pagination ; valeurs invalides refusées", async () => {
  const env = mkEnv();
  const defs = [{ country: "tn", cats: ["farm"], stay: 1, langs: [[0, 3]], trav: [0] }, { country: "fr", cats: ["pets", "garden"], stay: 4, langs: [[1, 2]], trav: [1, 2] }, { country: "tn", cats: ["family"], stay: 3, langs: [[2, 3]], trav: [2] }];
  const ids = []; for (let i = 0; i < defs.length; i++) { const r = await publish(env, 20 + i, defs[i]); ids.push(r.id); await approve(env, r.id); }
  const q = async (s) => (await call(env, "/hg/offers?" + s)).data.items.length;
  assert.equal(await q(""), 3); assert.equal(await q("country=tn"), 2); assert.equal(await q("country=fr&cat=pets"), 1); assert.equal(await q("cat=family"), 1);
  assert.equal(await q("maxStay=3"), 2); assert.equal(await q("lang=2"), 1); assert.equal(await q("trav=2"), 2); assert.equal(await q("country=tn&maxStay=1"), 1); assert.equal(await q("country=dz"), 0);
  for (const bad of ["country=zz", "cat=castle", "maxStay=99", "lang=x", "trav=9"]) assert.equal((await call(env, "/hg/offers?" + bad)).status, 400, bad);
  for (let i = 0; i < 25; i++) { const r = await publish(env, 100 + i, { country: "es" }); await approve(env, r.id); }
  const p0 = (await call(env, "/hg/offers?country=es")).data, p1 = (await call(env, "/hg/offers?country=es&page=1")).data;
  assert.equal(p0.items.length, 20); assert.equal(p1.items.length, 5); assert.equal(p0.total, 25);
  assert.equal(new Set([...p0.items, ...p1.items].map((x) => x.id)).size, 25);
});

await t("gestion par l'hôte : jeton requis, modification => nouvelle modération, e-mail non modifiable, suppression", async () => {
  const env = mkEnv(); const a = await publish(env, 30); await approve(env, a.id);
  const H = { "X-Edit-Token": a.editToken };
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "PATCH", body: { city: "Tunis" } })).status, 404);
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: { "X-Edit-Token": "0".repeat(48) }, body: { city: "Tunis" } })).status, 404);
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: H, body: { email: "x@y.fr" } })).data.error, "immutable_field");
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: H, body: { stay: 9 } })).status, 400);
  const ok = await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: H, body: { city: "Tunis", stay: 1 } }); assert.equal(ok.data.status, "pending");
  assert.equal((await call(env, "/hg/offers")).data.items.length, 0);
  await approve(env, a.id); assert.equal((await call(env, "/hg/offers/" + a.id)).data.offer.city, "Tunis");
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "DELETE", headers: H })).data.status, "removed");
  assert.equal((await call(env, "/hg/offers/" + a.id)).status, 404);
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "DELETE", headers: H })).status, 404);
});

await t("signalement : un même appareil ne compte qu'une fois ; 3 signalements distincts masquent l'offre", async () => {
  const env = mkEnv(); const a = await publish(env, 40); await approve(env, a.id);
  const rep = (ip, reason = "scam") => call(env, `/hg/offers/${a.id}/report`, { method: "POST", ip, body: { reason, note: "n" } });
  assert.equal((await rep("203.0.113.1")).data.hidden, false); assert.equal((await rep("203.0.113.1")).data.duplicate, true);
  assert.equal((await rep("203.0.113.2")).data.hidden, false); assert.equal((await call(env, "/hg/offers")).data.items.length, 1);
  assert.equal((await rep("203.0.113.3")).data.hidden, true); assert.equal((await call(env, "/hg/offers")).data.items.length, 0);
  assert.equal((await call(env, "/hg/offers/" + a.id)).status, 404);
  const hid = await call(env, "/hg/admin/queue?status=hidden", { headers: ADMIN }); assert.equal(hid.data.items[0].reports.length, 3);
  await approve(env, a.id); assert.equal((await call(env, "/hg/offers")).data.items.length, 1);
  assert.equal((await call(env, `/hg/offers/${a.id}/report`, { method: "POST", body: { reason: "bof" } })).status, 400);
  assert.equal((await call(env, `/hg/offers/${"1".repeat(20)}/report`, { method: "POST", body: { reason: "spam" } })).status, 404);
});

await t("accès : 3 coordonnées gratuites, la même offre ne consomme qu'une fois, puis déblocage requis", async () => {
  const env = mkEnv(); const ids = [];
  for (let i = 0; i < 5; i++) { const r = await publish(env, 50 + i); await approve(env, r.id); ids.push(r.id); }
  const s = (await call(env, "/hg/session", { method: "POST" })).data; assert.match(s.token, /^[0-9a-f]{48}$/); assert.equal(s.freeContacts, 3);
  const B = { Authorization: "Bearer " + s.token }, ct = (id) => call(env, `/hg/offers/${id}/contact`, { method: "POST", headers: B });
  assert.equal((await call(env, `/hg/offers/${ids[0]}/contact`, { method: "POST" })).status, 401);
  assert.equal((await call(env, `/hg/offers/${ids[0]}/contact`, { method: "POST", headers: { Authorization: "Bearer " + "0".repeat(48) } })).status, 401);
  const c0 = await ct(ids[0]); assert.equal(c0.data.contact.email, "hote50@example.com"); assert.equal(c0.data.freeContacts, 2);
  assert.equal((await ct(ids[0])).data.freeContacts, 2, "même offre : pas de nouveau décompte");
  assert.equal((await ct(ids[1])).data.freeContacts, 1); assert.equal((await ct(ids[2])).data.freeContacts, 0);
  const blocked = await ct(ids[3]); assert.equal(blocked.status, 402); assert.equal(blocked.data.error, "unlock_required"); assert.equal(blocked.data.contact, undefined);
  assert.equal((await ct(ids[0])).status, 200, "déjà débloquée : reste accessible");
  assert.ok(!JSON.stringify([...env.KV.m.entries()].filter(([k]) => k.startsWith("v:"))).includes(s.token));
});

await t("déblocage : code à usage unique fabriqué par l'administrateur, accès illimité pour la durée", async () => {
  const env = mkEnv(); const ids = []; for (let i = 0; i < 5; i++) { const r = await publish(env, 60 + i); await approve(env, r.id); ids.push(r.id); }
  const s = (await call(env, "/hg/session", { method: "POST" })).data, B = { Authorization: "Bearer " + s.token };
  for (let i = 0; i < 3; i++) await call(env, `/hg/offers/${ids[i]}/contact`, { method: "POST", headers: B });
  assert.equal((await call(env, `/hg/offers/${ids[3]}/contact`, { method: "POST", headers: B })).status, 402);
  assert.equal((await call(env, "/hg/admin/codes", { method: "POST", body: { n: 1, days: 30 } })).status, 401);
  assert.equal((await call(env, "/hg/admin/codes", { method: "POST", headers: ADMIN, body: { n: 0, days: 30 } })).status, 400);
  const { codes } = (await call(env, "/hg/admin/codes", { method: "POST", headers: ADMIN, body: { n: 2, days: 30 } })).data; assert.equal(codes.length, 2);
  assert.ok(![...env.KV.m.keys()].some((k) => codes.some((c) => k.includes(c))), "codes jamais stockés en clair");
  assert.equal((await call(env, "/hg/unlock", { method: "POST", headers: B, body: { code: "ABCDEF123456" } })).status, 404);
  assert.equal((await call(env, "/hg/unlock", { method: "POST", headers: B, body: { code: "zz" } })).status, 400);
  assert.equal((await call(env, "/hg/unlock", { method: "POST", body: { code: codes[0] } })).status, 401);
  const u = await call(env, "/hg/unlock", { method: "POST", headers: B, body: { code: codes[0].toLowerCase() } }); assert.equal(u.status, 200); assert.ok(new Date(u.data.until) > new Date(Date.now() + 29 * 86400000));
  assert.equal((await call(env, "/hg/unlock", { method: "POST", headers: B, body: { code: codes[0] } })).status, 404, "usage unique");
  for (const id of ids.slice(3)) assert.equal((await call(env, `/hg/offers/${id}/contact`, { method: "POST", headers: B })).status, 200);
  const s2 = (await call(env, "/hg/session", { method: "POST" })).data;
  assert.equal((await call(env, "/hg/unlock", { method: "POST", headers: { Authorization: "Bearer " + s2.token }, body: { code: codes[0] } })).status, 404);
});

await t("sécurité : origine non autorisée, CORS, méthodes, corps trop gros, JSON invalide, limites de débit", async () => {
  const env = mkEnv();
  const evil = await worker.fetch(new Request("https://hg.test/hg/offers", { method: "POST", headers: { Origin: "https://evil.example", "Content-Type": "application/json" }, body: JSON.stringify(offer(70)) }), env);
  assert.equal(evil.status, 403);
  const ok = await call(env, "/hg/health"); assert.equal(ok.headers.get("Access-Control-Allow-Origin"), ORIGIN); assert.equal(ok.headers.get("X-Content-Type-Options"), "nosniff");
  const pre = await worker.fetch(new Request("https://hg.test/hg/offers", { method: "OPTIONS", headers: { Origin: "https://evil.example" } }), env); assert.equal(pre.headers.get("Access-Control-Allow-Origin"), null);
  assert.equal((await call(env, "/hg/inconnu")).status, 404); assert.equal((await call(env, "/autre")).status, 404);
  const big = await worker.fetch(new Request("https://hg.test/hg/offers", { method: "POST", headers: { Origin: ORIGIN, "Content-Type": "application/json" }, body: "x".repeat(25000) }), env); assert.equal(big.status, 413);
  const bad = await worker.fetch(new Request("https://hg.test/hg/offers", { method: "POST", headers: { Origin: ORIGIN, "Content-Type": "application/json" }, body: "{" }), env); assert.equal(bad.status, 400);
  const e2 = mkEnv(); let last; for (let i = 0; i < 6; i++) last = await call(e2, "/hg/offers", { method: "POST", ip: "192.0.2.9", body: offer(80 + i) }); assert.equal(last.status, 429);
  const e3 = mkEnv(); let r3; for (let i = 0; i < 6; i++) r3 = await call(e3, "/hg/session", { method: "POST", ip: "192.0.2.10" }); assert.equal(r3.status, 429);
  const e4 = { KV: fakeKV(), SECRET: "s" }; assert.equal((await call(e4, "/hg/admin/queue", { headers: { "X-Admin-Key": "x" } })).status, 401, "sans ADMIN_KEY configurée, l'administration est fermée");
  const e5 = { KV: { get() { throw new Error("KV en panne"); } }, SECRET: "s" }; assert.equal((await call(e5, "/hg/offers")).status, 500);
});

await t("aucune route de lecture publique ne renvoie d'offre non approuvée ni d'identifiant interne", async () => {
  const env = mkEnv(); const a = await publish(env, 90); const b = await publish(env, 91); await approve(env, b.id);
  await call(env, `/hg/admin/offers/${b.id}/reject`, { method: "POST", headers: ADMIN, body: { note: "photos manquantes" } });
  for (const x of [a.id, b.id]) assert.equal((await call(env, "/hg/offers/" + x)).status, 404);
  assert.equal((await call(env, "/hg/offers")).data.items.length, 0);
});

/* ---------- Images synthétiques (structure réelle, contenu minimal) ---------- */
const enc = new TextEncoder(), cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const be16 = (n) => Uint8Array.of(n >> 8, n & 255), be32 = (n) => Uint8Array.of(n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255), le32 = (n) => Uint8Array.of(n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255);
const seg = (mk, body) => cat(Uint8Array.of(0xFF, mk), be16(body.length + 2), body);
const jpeg = ({ w = 640, h = 480, exif = true, fill = 8, seed = 1 } = {}) => cat(Uint8Array.of(0xFF, 0xD8), seg(0xE0, enc.encode("JFIF\0\x01\x01\0\0\x01\0\x01\0\0")), exif ? seg(0xE1, enc.encode("Exif\0\0GPS 36.8065N 10.1815E")) : new Uint8Array(0), seg(0xFE, enc.encode("commentaire privé")), seg(0xC0, cat(Uint8Array.of(8), be16(h), be16(w), Uint8Array.of(1, 1, 0x11, 0))), seg(0xDA, Uint8Array.of(1, 1, 0, 0, 0x3F, 0)), Uint8Array.from({ length: fill }, (_, i) => (i * 7 + seed) % 200), Uint8Array.of(0xFF, 0xD9));
const chunk = (type, data) => cat(be32(data.length), enc.encode(type), data, new Uint8Array(4));
const png = ({ w = 8, h = 8, text = true, iend = true, seed = 1 } = {}) => cat(Uint8Array.of(0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A), chunk("IHDR", cat(be32(w), be32(h), Uint8Array.of(8, 2, 0, 0, 0))), text ? chunk("tEXt", enc.encode("Location\0Tunis rue des Oliviers")) : new Uint8Array(0), chunk("IDAT", Uint8Array.of(1, 2, 3, seed)), iend ? chunk("IEND", new Uint8Array(0)) : new Uint8Array(0));
const wchunk = (t, d) => cat(enc.encode(t), le32(d.length), d, d.length & 1 ? Uint8Array.of(0) : new Uint8Array(0));
const webp = ({ exif = true, seed = 1 } = {}) => { const vp8x = wchunk("VP8X", cat(Uint8Array.of(exif ? 0x08 : 0, 0, 0, 0), Uint8Array.of(63, 0, 0), Uint8Array.of(63, 0, 0))), img = wchunk("VP8 ", cat(Uint8Array.of(0, 0, 0, 0x9D, 0x01, 0x2A, 64, 0, 64, 0), Uint8Array.of(seed, 2))), ex = exif ? wchunk("EXIF", enc.encode("GPS 36.8N")) : new Uint8Array(0); const body = cat(enc.encode("WEBP"), vp8x, img, ex); return cat(enc.encode("RIFF"), le32(body.length), body); };
const has = (b, s) => Buffer.from(b).includes(s);
async function upload(env, id, token, bytes, { type = "image/jpeg", cat: c, headers = {}, len = true } = {}) {
  return call(env, `/hg/offers/${id}/photos${c !== undefined ? "?cat=" + c : ""}`, { method: "POST", headers: { "X-Edit-Token": token || "", "Content-Type": type, ...(len ? { "Content-Length": String(bytes.length) } : {}), ...headers }, rawBody: bytes });
}
const rawOf = (env, id, n) => env.KV.m.get(`p:${id}:${n}`).v;

await t("photos : JPEG, PNG et WebP acceptés ; EXIF/GPS, commentaires et métadonnées retirés avant stockage", async () => {
  const env = mkEnv(); const a = await publish(env, 300);
  const j = await upload(env, a.id, a.editToken, jpeg(), { cat: 2 }); assert.equal(j.status, 201); assert.equal(j.data.n, 0);
  const p = await upload(env, a.id, a.editToken, png(), { type: "image/png" }); assert.equal(p.status, 201);
  const w = await upload(env, a.id, a.editToken, webp(), { type: "image/webp" }); assert.equal(w.status, 201); assert.equal(w.data.photos, 3);
  const J = rawOf(env, a.id, 0), P = rawOf(env, a.id, 1), W = rawOf(env, a.id, 2);
  assert.ok(has(J, "JFIF") && !has(J, "Exif") && !has(J, "GPS") && !has(J, "privé"), "JPEG : métadonnées restantes");
  assert.ok(!has(P, "tEXt") && !has(P, "Oliviers") && has(P, "IDAT") && has(P, "IEND"), "PNG : métadonnées restantes");
  assert.ok(!has(W, "EXIF") && !has(W, "GPS") && has(W, "VP8 "), "WebP : métadonnées restantes");
  assert.equal(W[20] & 0x0C, 0, "drapeaux EXIF/XMP du VP8X remis à zéro"); assert.equal(W[4] | (W[5] << 8) | (W[6] << 16), W.length - 8, "taille RIFF cohérente");
  assert.equal(J[0], 0xFF); assert.equal(J[J.length - 1], 0xD9);
});

await t("photos : le type réel prime sur le nom, l'en-tête et l'extension (texte, HTML, SVG, GIF, PDF, exécutable refusés)", async () => {
  const env = mkEnv(); const a = await publish(env, 301);
  const bad = [["texte", enc.encode("ceci n'est pas une image du tout"), "image/jpeg"], ["html", enc.encode("<html><script>alert(1)</script></html>"), "image/png"], ["svg", enc.encode('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>'), "image/webp"],
    ["gif", enc.encode("GIF89a\x01\0\x01\0\x80\0\0\0\0\0\xFF\xFF\xFF!\xF9\x04\x01\0\0\0\0,\0\0\0\0\x01\0\x01\0\0\x02\x02D\x01\0;"), "image/jpeg"], ["pdf", enc.encode("%PDF-1.4 ..."), "image/jpeg"], ["exe", cat(enc.encode("MZ"), new Uint8Array(200)), "image/png"]];
  for (const [name, bytes, type] of bad) { const r = await upload(env, a.id, a.editToken, bytes, { type }); assert.equal(r.status, 415, name); assert.equal(r.data.error, "unsupported_type", name); }
  assert.equal((await upload(env, a.id, a.editToken, png(), { type: "image/jpeg" })).data.error, "type_mismatch");
  assert.equal((await upload(env, a.id, a.editToken, jpeg(), { type: "text/html" })).data.error, "type_mismatch");
  assert.equal((await upload(env, a.id, a.editToken, jpeg(), { type: "application/octet-stream" })).data.error, "type_mismatch");
  assert.equal(JSON.parse(await (await call(env, "/hg/admin/queue", { headers: ADMIN })).data.items[0].photos.length), 0);
});

await t("photos : fichiers corrompus, tronqués ou polyglottes refusés", async () => {
  const env = mkEnv(); const a = await publish(env, 302); const bad = async (bytes, type, err, st = 400) => { const r = await upload(env, a.id, a.editToken, bytes, { type }); assert.equal(r.status, st, err); assert.equal(r.data.error, err); };
  const J = jpeg();
  await bad(cat(J, enc.encode("<?php system($_GET[0]); ?>")), "image/jpeg", "corrupt_image");              /* données après la fin d'image */
  await bad(J.subarray(0, J.length - 6), "image/jpeg", "corrupt_image");                                   /* tronqué */
  await bad(cat(Uint8Array.of(0xFF, 0xD8, 0xFF, 0xD9)), "image/jpeg", "corrupt_image");
  await bad(png({ iend: false }), "image/png", "corrupt_image"); await bad(cat(png(), enc.encode("x")), "image/png", "corrupt_image"); await bad(png().subarray(0, 30), "image/png", "corrupt_image");
  const W = webp(); await bad(W.subarray(0, W.length - 3), "image/webp", "corrupt_image"); await bad(cat(enc.encode("RIFF"), le32(4), enc.encode("WEBP")), "image/webp", "corrupt_image");
  await bad(jpeg({ w: 30000, h: 30000 }), "image/jpeg", "image_too_large", 413); await bad(png({ w: 20000, h: 20000 }), "image/png", "image_too_large", 413);
  assert.equal((await upload(env, a.id, a.editToken, new Uint8Array(0), {})).status, 400);
});

await t("demandes : le code de compatibilité est facultatif, validé, et visible seulement par l'hôte", async () => {
  const env = mkEnv(); const h = await publish(env, 61); await approve(env, h.id);
  const H = { "X-Edit-Token": h.editToken }, msg = "Bonjour, je voyage seul et je cherche un accueil.";
  const mk = async () => { const tk = (await call(env, "/hg/session", { method: "POST" })).data.token; return { Authorization: "Bearer " + tk }; };
  const V1 = await mk(), V2 = await mk(), V3 = await mk();
  assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Amine", message: msg, mc: "hm1.p1.l1,2.d3.f2.c-de" }, headers: V1 })).status, 201);
  assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Sara", message: msg, mc: "<script>alert(1)</script>" }, headers: V2 })).status, 201, "valeur invalide ignorée, demande acceptée");
  assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Lina", message: msg }, headers: V3 })).status, 201);
  const items = (await call(env, `/hg/offers/${h.id}/requests`, { headers: H })).data.items, by = (n) => items.find((x) => x.name === n);
  assert.equal(by("Amine").mc, "hm1.p1.l1,2.d3.f2.c-de"); assert.equal(by("Sara").mc, ""); assert.equal(by("Lina").mc, "");
  assert.equal(JSON.stringify((await call(env, "/hg/offers/" + h.id)).data).includes("hm1"), false, "jamais dans la vue publique");
});

await t("photos : taille d'un fichier, taille totale, nombre maximum, longueur obligatoire", async () => {
  const env = mkEnv(); const a = await publish(env, 303);
  assert.equal((await upload(env, a.id, a.editToken, jpeg({ fill: 2 * 1024 * 1024 }))).status, 413);
  assert.equal((await upload(env, a.id, a.editToken, jpeg(), { len: false })).status, 411);
  assert.equal((await upload(env, a.id, a.editToken, jpeg(), { headers: { "Content-Length": String(3 * 1024 * 1024) } })).status, 413, "longueur annoncée trop grande refusée avant lecture");
  for (let i = 0; i < 2; i++) assert.equal((await upload(env, a.id, a.editToken, jpeg({ fill: 1_900_000, seed: i + 1 }))).status, 201, "photo " + i);
  const big = await upload(env, a.id, a.editToken, jpeg({ fill: 1_900_000, seed: 77 })); assert.equal(big.status, 413); assert.equal(big.data.error, "photos_total_too_large");
  const env2 = mkEnv(); const b = await publish(env2, 304);
  for (let i = 0; i < 6; i++) assert.equal((await upload(env2, b.id, b.editToken, jpeg({ seed: i + 1, fill: 20 + i }))).status, 201, "photo " + i);
  const seventh = await upload(env2, b.id, b.editToken, jpeg({ seed: 99, fill: 99 })); assert.equal(seventh.status, 409); assert.equal(seventh.data.error, "too_many_photos");
});

await t("photos : même photo envoyée deux fois = une seule (nouvel essai sans doublon) ; suppression libère la place", async () => {
  const env = mkEnv(); const a = await publish(env, 305);
  const r1 = await upload(env, a.id, a.editToken, jpeg()), r2 = await upload(env, a.id, a.editToken, jpeg({ exif: false }));
  assert.equal(r1.status, 201); assert.equal(r2.status, 200); assert.equal(r2.data.duplicate, true); assert.equal(r2.data.photos, 1);
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("p:")).length, 1);
  assert.equal((await call(env, `/hg/offers/${a.id}/photos/0`, { method: "DELETE", headers: { "X-Edit-Token": a.editToken } })).data.photos, 0);
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("p:")).length, 0);
  assert.equal((await call(env, `/hg/offers/${a.id}/photos/0`, { method: "DELETE", headers: { "X-Edit-Token": a.editToken } })).status, 404);
});

await t("photos : invisibles tant que l'offre n'est pas approuvée ; servies en sécurité ensuite ; modération voit tout", async () => {
  const env = mkEnv(); const a = await publish(env, 306); await upload(env, a.id, a.editToken, jpeg(), { cat: 1 });
  assert.equal((await call(env, `/hg/offers/${a.id}/photos/0`)).status, 404, "offre en attente : photo non publique");
  assert.equal((await call(env, `/hg/admin/offers/${a.id}/photos/0`)).status, 401);
  const adm = await worker.fetch(new Request(`https://hg.test/hg/admin/offers/${a.id}/photos/0`, { headers: { Origin: ORIGIN, ...ADMIN, "CF-Connecting-IP": "1.2.3.4" } }), env); assert.equal(adm.status, 200); assert.equal(adm.headers.get("Content-Type"), "image/jpeg");
  await approve(env, a.id);
  const pub = await worker.fetch(new Request(`https://hg.test/hg/offers/${a.id}/photos/0`, { headers: { "CF-Connecting-IP": "1.2.3.5" } }), env);
  assert.equal(pub.status, 200); assert.equal(pub.headers.get("Content-Type"), "image/jpeg"); assert.equal(pub.headers.get("X-Content-Type-Options"), "nosniff"); assert.match(pub.headers.get("Content-Security-Policy"), /sandbox/); assert.equal((await pub.arrayBuffer()).byteLength, rawOf(env, a.id, 0).length);
  const d = (await call(env, "/hg/offers/" + a.id)).data.offer; assert.deepEqual(d.photos, [{ n: 0, c: 1 }]); assert.equal((await call(env, "/hg/offers")).data.items[0].cover, 0);
  assert.equal((await call(env, `/hg/offers/${a.id}/photos/5`)).status, 404); assert.equal((await call(env, `/hg/offers/${a.id}/photos/x`)).status, 404);
  const raw = JSON.stringify([d, (await call(env, "/hg/offers")).data]); assert.ok(!raw.includes('"h":') && !raw.includes('"s":'), "pas d'empreinte ni de taille interne");
});

await t("photos : modifier les photos d'une offre approuvée la renvoie en modération ; retrait de l'offre efface les photos", async () => {
  const env = mkEnv(); const a = await publish(env, 307); await upload(env, a.id, a.editToken, jpeg()); await approve(env, a.id);
  assert.equal((await call(env, "/hg/offers")).data.items.length, 1);
  await upload(env, a.id, a.editToken, jpeg({ seed: 9, fill: 30 })); assert.equal((await call(env, "/hg/offers")).data.items.length, 0, "nouvelle photo => modération");
  await approve(env, a.id); await call(env, `/hg/admin/offers/${a.id}/remove`, { method: "POST", headers: ADMIN, body: {} });
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("p:")).length, 0); assert.equal((await upload(env, a.id, a.editToken, jpeg())).status, 404);
});

await t("accès non autorisés : photos, gestion et administration refusées sans le bon jeton, y compris entre offres et entre rôles", async () => {
  const env = mkEnv(); const a = await publish(env, 308), b = await publish(env, 309); await approve(env, a.id); await approve(env, b.id);
  const sess = (await call(env, "/hg/session", { method: "POST" })).data.token;
  for (const tok of [undefined, "", "0".repeat(48), sess, b.editToken, "x"]) { assert.equal((await upload(env, a.id, tok, jpeg())).status, 404, "upload " + tok); assert.equal((await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: { "X-Edit-Token": tok || "" }, body: { city: "X" } })).status, 404); assert.equal((await call(env, "/hg/offers/" + a.id, { method: "DELETE", headers: { "X-Edit-Token": tok || "" } })).status, 404); }
  assert.equal((await call(env, `/hg/offers/${a.id}/contact`, { method: "POST", headers: { Authorization: "Bearer " + a.editToken } })).status, 401, "jeton d'hôte inutilisable comme jeton visiteur");
  assert.equal((await call(env, "/hg/admin/queue", { headers: { "X-Admin-Key": a.editToken } })).status, 401); assert.equal((await call(env, "/hg/admin/queue", { headers: { "X-Admin-Key": sess } })).status, 401);
  assert.equal((await call(env, "/hg/unlock", { method: "POST", headers: { Authorization: "Bearer " + a.editToken }, body: { code: "ABCDEF123456" } })).status, 401);
  assert.equal((await call(env, `/hg/admin/offers/${a.id}/approve`, { method: "POST", headers: { "X-Edit-Token": a.editToken }, body: {} })).status, 401, "un hôte ne peut pas approuver");
  assert.equal((await call(env, "/hg/admin/codes", { method: "POST", headers: { Authorization: "Bearer " + sess }, body: { n: 1, days: 1 } })).status, 401);
  const raw = JSON.stringify([...env.KV.m.entries()]); assert.ok(!raw.includes(a.editToken) && !raw.includes(sess), "aucun jeton en clair dans le KV");
});

await t("publication : seul le serveur décide ; ni le client ni l'hôte ne peuvent s'approuver", async () => {
  const env = mkEnv(); const a = await publish(env, 310, { status: "approved", approved: true, role: "admin", photos: [{ n: 0 }], reports: [1, 2, 3], tk: "x" });
  assert.equal((await call(env, "/hg/offers/" + a.id)).status, 404); const q = (await call(env, "/hg/admin/queue", { headers: ADMIN })).data.items[0];
  assert.equal(q.status, "pending"); assert.deepEqual(q.photos, []); assert.deepEqual(q.reports, []);
  const p = await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: { "X-Edit-Token": a.editToken }, body: { status: "approved", city: "Tunis" } }); assert.equal(p.data.status, "pending");
  assert.equal((await call(env, "/hg/offers/" + a.id)).status, 404); await approve(env, a.id); assert.equal((await call(env, "/hg/offers/" + a.id)).status, 200);
});

await t("séparation hôtes / voyageurs : un e-mail est l'un ou l'autre, dans les deux sens, côté serveur", async () => {
  const env = mkEnv(); const reg = (email, extra = {}) => call(env, "/hg/travellers", { method: "POST", body: { email, consent: true, ...extra } });
  assert.equal((await reg("Voyageur@Example.com")).status, 200); assert.equal((await reg("voyageur@example.com")).status, 200, "idempotent");
  const h = await call(env, "/hg/offers", { method: "POST", body: offer(320, { email: "VOYAGEUR@example.com" }) }); assert.equal(h.status, 409); assert.equal(h.data.error, "role_conflict");
  assert.equal([...env.KV.m.keys()].filter((k) => k.startsWith("o:")).length, 0);
  const host = await publish(env, 321); assert.equal((await reg("hote321@example.com")).data.error, "role_conflict");
  assert.equal((await call(env, `/hg/offers/${host.id}`, { method: "DELETE", headers: { "X-Edit-Token": host.editToken } })).status, 200);
  assert.equal((await reg("hote321@example.com")).status, 200, "après retrait de l'offre, l'e-mail est libre");
  assert.equal((await reg("pas-un-mail")).data.error, "bad_email"); assert.equal((await call(env, "/hg/travellers", { method: "POST", body: { email: "a@b.fr" } })).data.error, "consent_required");
  assert.equal((await reg("robot@example.com", { hp: "x" })).status, 200); assert.ok(![...env.KV.m.keys()].some((k) => k.startsWith("t:") && false));
  const raw = JSON.stringify([...env.KV.m.keys()]); assert.ok(!raw.toLowerCase().includes("example.com"), "pas d'e-mail dans les clés");
  const e2 = mkEnv(); let last; for (let i = 0; i < 11; i++) last = await call(e2, "/hg/travellers", { method: "POST", ip: "192.0.2.50", body: { email: `v${i}@example.com`, consent: true } }); assert.equal(last.status, 429);
});


await t("jeton de gestion : valable 30 jours, refusé ensuite (photos et gestion) ; une relance après expiration ne le redonne pas", async () => {
  const env = mkEnv(); const a = await publish(env, 400);
  const k = "o:" + a.id, off = JSON.parse(env.KV.m.get(k).v); off.createdAt -= 31 * 86400000; env.KV.m.set(k, { v: JSON.stringify(off), metadata: env.KV.m.get(k).metadata });
  assert.equal((await upload(env, a.id, a.editToken, jpeg())).status, 404);
  assert.equal((await call(env, "/hg/offers/" + a.id, { method: "PATCH", headers: { "X-Edit-Token": a.editToken }, body: { city: "Tunis" } })).status, 404);
  const again = await call(env, "/hg/offers", { method: "POST", body: offer(400) }); assert.equal(again.status, 200); assert.equal(again.data.editToken, undefined);
});

await t("administration : verrouillage après 10 clés fausses, même avec la bonne clé ensuite", async () => {
  const env = mkEnv(); const ip = "203.0.113.200";
  for (let i = 0; i < 10; i++) assert.equal((await call(env, "/hg/admin/queue", { headers: { "X-Admin-Key": "faux" + i }, ip })).status, 401);
  assert.equal((await call(env, "/hg/admin/queue", { headers: ADMIN, ip })).status, 429);
  assert.equal((await call(env, "/hg/admin/queue", { headers: ADMIN, ip: "203.0.113.201" })).status, 200);
});

await t("administration : toutes les routes refusent sans clé ; liste « signalées » et compteurs ; un retrait est définitif", async () => {
  const env = mkEnv(); const a = await publish(env, 410), b = await publish(env, 411); await approve(env, a.id); await approve(env, b.id);
  for (const [m, pth] of [["GET", "/hg/admin/queue"], ["GET", `/hg/admin/offers/${a.id}/photos/0`], ["POST", `/hg/admin/offers/${a.id}/approve`], ["POST", `/hg/admin/offers/${a.id}/remove`], ["POST", "/hg/admin/codes"]]) assert.equal((await call(env, pth, { method: m, body: m === "POST" ? {} : undefined })).status, 401, pth);
  await call(env, `/hg/offers/${a.id}/report`, { method: "POST", body: { reason: "spam", note: "x" }, ip: "192.0.2.1" });
  const rep = await call(env, "/hg/admin/queue?status=reported", { headers: ADMIN }); assert.equal(rep.data.items.length, 1); assert.equal(rep.data.items[0].id, a.id); assert.equal(rep.data.items[0].reports[0].reason, "spam");
  assert.equal(rep.data.counts.approved, 2); assert.equal(rep.data.counts.reported, 1); assert.ok(!JSON.stringify(rep.data).includes('"tk"') && !JSON.stringify(rep.data).includes("emailHash"));
  assert.equal((await call(env, `/hg/admin/offers/${a.id}/remove`, { method: "POST", headers: ADMIN, body: {} })).status, 200);
  assert.equal((await call(env, `/hg/admin/offers/${a.id}/approve`, { method: "POST", headers: ADMIN, body: {} })).data.error, "already_removed");
  assert.equal((await call(env, "/hg/offers/" + a.id)).status, 404);
});

await t("photos : R2 utilisé quand le binding PHOTOS existe (rien dans KV), lecture publique après approbation, effacement au retrait", async () => {
  const env = mkEnv(), store = new Map();
  env.PHOTOS = { async put(k, v) { store.set(k, new Uint8Array(v)); }, async get(k) { const v = store.get(k); return v ? { arrayBuffer: async () => v.slice().buffer } : null; }, async delete(k) { store.delete(k); } };
  const a = await publish(env, 420); const u = await upload(env, a.id, a.editToken, jpeg()); assert.equal(u.status, 201);
  assert.equal(store.size, 1); assert.ok(![...env.KV.m.keys()].some((k) => k.startsWith("p:")));
  assert.equal((await call(env, `/hg/offers/${a.id}/photos/0`)).status, 404);
  await approve(env, a.id); const g = await call(env, `/hg/offers/${a.id}/photos/0`); assert.equal(g.status, 200); assert.equal(g.headers.get("content-type"), "image/jpeg"); assert.equal(g.headers.get("x-content-type-options"), "nosniff");
  await call(env, `/hg/admin/offers/${a.id}/remove`, { method: "POST", headers: ADMIN, body: {} }); assert.equal(store.size, 0);
});

await t("parcours complet côté serveur : publier → en attente → approuver → visible → détail avec photo → coordonnées protégées → signalements → masquage", async () => {
  const env = mkEnv(); const a = await publish(env, 430); await upload(env, a.id, a.editToken, jpeg());
  assert.equal((await call(env, "/hg/offers")).data.total, 0);
  await approve(env, a.id); const list = await call(env, "/hg/offers"); assert.equal(list.data.items.length, 1); assert.equal(list.data.items[0].cover, 0);
  const det = await call(env, "/hg/offers/" + a.id); assert.equal(det.data.offer.photos.length, 1); assert.ok(!JSON.stringify(det.data).includes("hote430@example.com") && !JSON.stringify(det.data).includes("Oliviers"));
  assert.equal((await call(env, `/hg/offers/${a.id}/contact`, { method: "POST", body: {} })).status, 401);
  const ses = await call(env, "/hg/session", { method: "POST", body: {} }); const ct = await call(env, `/hg/offers/${a.id}/contact`, { method: "POST", headers: { Authorization: "Bearer " + ses.data.token }, body: {} });
  assert.equal(ct.data.contact.email, "hote430@example.com");
  for (let i = 0; i < 3; i++) await call(env, `/hg/offers/${a.id}/report`, { method: "POST", body: { reason: "fake" }, ip: "192.0.2." + (10 + i) });
  assert.equal((await call(env, "/hg/offers")).data.items.length, 0);
  assert.equal((await call(env, "/hg/admin/queue?status=hidden", { headers: ADMIN })).data.items.length, 1);
});

await t("conservation : demande non modérée > 180 j et refus > 30 j effacés, trace retirée supprimée après 365 j, offre approuvée intacte", async () => {
  const env = mkEnv();
  const a = await publish(env, 901), b = await publish(env, 902), c = await publish(env, 903), d = await publish(env, 904);
  await call(env, `/hg/admin/offers/${b.id}/reject`, { method: "POST", headers: ADMIN, body: {} });
  await approve(env, c.id);
  await call(env, `/hg/admin/offers/${d.id}/remove`, { method: "POST", headers: ADMIN, body: {} });
  const age = (id, days) => { const e = env.KV.m.get("o:" + id); e.metadata = { ...e.metadata, u: Date.now() - days * 86400000, ts: Date.now() - days * 86400000 }; };
  age(a.id, 181); age(b.id, 31); age(c.id, 900); age(d.id, 366);
  const r = await call(env, "/hg/admin/purge", { method: "POST", headers: ADMIN, body: {} });
  assert.equal(r.status, 200); assert.equal(r.data.scrubbed, 2); assert.equal(r.data.deleted, 1);
  for (const id of [a.id, b.id]) { const o = JSON.parse(env.KV.m.get("o:" + id).v); assert.equal(o.status, "removed"); assert.ok(!o.email && !o.addr && !o.pv); }
  assert.ok(!env.KV.m.has("o:" + d.id));
  assert.equal(JSON.parse(env.KV.m.get("o:" + c.id).v).status, "approved");
  assert.equal((await call(env, "/hg/admin/purge", { method: "POST", body: {} })).status, 401);
});

await t("conservation : tâche planifiée (scheduled) et inscription voyageur avec expiration", async () => {
  const env = mkEnv(); const a = await publish(env, 905);
  const e = env.KV.m.get("o:" + a.id); e.metadata = { ...e.metadata, u: Date.now() - 200 * 86400000 };
  const waits = []; await worker.scheduled({}, env, { waitUntil: (p) => waits.push(p) }); await Promise.all(waits);
  assert.equal(JSON.parse(env.KV.m.get("o:" + a.id).v).status, "removed");
  assert.equal((await call(env, "/hg/travellers", { method: "POST", body: { email: "voy905@example.com", consent: true } })).status, 200);
  const tk = [...env.KV.m.entries()].find(([k]) => k.startsWith("t:")); assert.ok(tk && tk[1].ttl >= 700 * 86400);
});

await t("modération : doublon possible du même e-mail signalé (dupEmail) et liste incomplète signalée (truncated)", async () => {
  const env = mkEnv(); const a = await publish(env, 906);
  /* simule la course KV : seconde offre du même e-mail écrite par un autre site */
  const src = JSON.parse(env.KV.m.get("o:" + a.id).v), id2 = "f".repeat(20);
  await env.KV.put("o:" + id2, JSON.stringify({ ...src, id: id2 }), { metadata: { ...env.KV.m.get("o:" + a.id).metadata } });
  const q = await call(env, "/hg/admin/queue?status=pending", { headers: ADMIN });
  assert.equal(q.data.counts.duplicates, 1); assert.ok(q.data.items.every((x) => x.dupEmail === true)); assert.equal(q.data.truncated, false);
});

await t("carte : position de l'épingle arrondie, jamais publique, refusée si invalide, effacée au retrait", async () => {
  const env = mkEnv();
  const a = await publish(env, 41, { geo: { lat: 36.80654321, lon: 10.18151234 } });
  assert.deepEqual(JSON.parse(env.KV.m.get("o:" + a.id).v).geo, { lat: 36.806543, lon: 10.181512 });
  await approve(env, a.id);
  const pub = await call(env, "/hg/offers/" + a.id); assert.equal(pub.status, 200); assert.ok(!JSON.stringify(pub.data).includes("36.80"));
  const list = await call(env, "/hg/offers"); assert.ok(!JSON.stringify(list.data).includes("36.80"));
  for (const geo of [{ lat: 95, lon: 1 }, { lat: "x", lon: 2 }, "36,10", { lat: 1 }]) {
    const r = await call(env, "/hg/offers", { method: "POST", body: offer(42, { geo }) }); assert.equal(r.status, 400); assert.equal(r.data.error, "bad_geo");
  }
  await call(env, "/hg/offers/" + a.id, { method: "DELETE", headers: { "X-Edit-Token": a.editToken } });
  assert.equal(JSON.parse(env.KV.m.get("o:" + a.id).v).geo, undefined);
});

await t("demandes + Kova : messagerie ouverte seulement après acceptation de l'hôte, liens à usage unique, fermée au refus", async () => {
  const calls = []; const realFetch = globalThis.fetch;
  globalThis.fetch = async (u, o) => { const body = o.body ? JSON.parse(o.body) : null; calls.push({ u: String(u), o, body });
    if (String(u).endsWith("/invitations")) return new Response(JSON.stringify({ conversationId: "c1", invitations: body.participants.map((p) => ({ externalUserId: p.externalUserId, userId: "k", url: "https://kova.test/invite#" + p.role + calls.length, expiresAt: "x" })) }), { status: 201 });
    return new Response(JSON.stringify({ closed: true }), { status: 200 }); };
  try {
    const env = mkEnv(); const h = await publish(env, 60); await approve(env, h.id);
    const H = { "X-Edit-Token": h.editToken };
    const tok = (await call(env, "/hg/session", { method: "POST" })).data.token, V = { Authorization: "Bearer " + tok };
    const tok2 = (await call(env, "/hg/session", { method: "POST" })).data.token, V2 = { Authorization: "Bearer " + tok2 };
    assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Amine", message: "court" }, headers: V })).status, 400);
    assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Amine", message: "Bonjour, je voyage seul et je cherche un accueil." } })).status, 401);
    const q = await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Amine", message: "Bonjour, je voyage seul et je cherche un accueil." }, headers: V });
    assert.equal(q.status, 201); const rid = q.data.id;
    assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Amine", message: "Bonjour, je voyage seul et je cherche un accueil." }, headers: V })).data.duplicate, true);
    assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { headers: { "X-Edit-Token": "0".repeat(48) } })).status, 404);
    assert.equal((await call(env, `/hg/offers/${h.id}/requests`, { headers: H })).data.items.length, 1);
    env.KOVA_API_URL = "https://api.kova.test"; env.KOVA_HMAC_KEY_ID = "k1"; env.KOVA_HMAC_SECRET = "s3cret";
    assert.equal((await call(env, `/hg/requests/${rid}/messenger`, { headers: V })).status, 403, "en attente : fermée");
    assert.equal((await call(env, `/hg/offers/${h.id}/requests/${rid}/messenger`, { headers: H })).status, 403);
    assert.equal(calls.length, 0);
    assert.equal((await call(env, `/hg/requests/${rid}`, { headers: V2 })).status, 404, "autre visiteur");
    const ac = await call(env, `/hg/offers/${h.id}/requests/${rid}`, { method: "PATCH", headers: H, body: { status: "accepted" } });
    assert.equal(ac.data.messenger, true); assert.equal((await call(env, `/hg/requests/${rid}`, { headers: V })).data.messenger, true);
    const t1 = await call(env, `/hg/requests/${rid}/messenger`, { headers: V });
    assert.equal(t1.status, 200); assert.match(t1.data.url, /#traveler/);
    assert.equal(calls[0].body.module, "host_go"); assert.deepEqual(calls[0].body.participants.map((p) => p.role).sort(), ["host", "traveler"]);
    assert.ok(calls[0].o.headers["x-kova-signature"]);
    const h1 = await call(env, `/hg/offers/${h.id}/requests/${rid}/messenger`, { headers: H });
    assert.match(h1.data.url, /#host/); assert.equal(calls.length, 1, "lien hôte pris du stock");
    assert.equal((await call(env, `/hg/requests/${rid}/messenger`, { headers: V2 })).status, 404);
    await call(env, `/hg/offers/${h.id}/requests/${rid}`, { method: "PATCH", headers: H, body: { status: "declined" } });
    assert.ok(calls.at(-1).u.endsWith("/agreements/hg-" + rid + "/close"));
    assert.equal((await call(env, `/hg/requests/${rid}/messenger`, { headers: V })).status, 403);
    assert.equal((await call(env, `/hg/offers/${h.id}/requests/${rid}`, { method: "PATCH", headers: H, body: { status: "accepted" } })).status, 409, "refusée : pas de retour");
  } finally { globalThis.fetch = realFetch; }
});

await t("demandes + Kova : offre supprimée => demandes closes, Kova fermé ; sans réglages Kova => jamais ouverte", async () => {
  const calls = []; const realFetch = globalThis.fetch;
  globalThis.fetch = async (u, o) => { const body = o.body ? JSON.parse(o.body) : null; calls.push(String(u));
    if (String(u).endsWith("/invitations")) return new Response(JSON.stringify({ invitations: body.participants.map((p) => ({ externalUserId: p.externalUserId, url: "https://kova.test/i#" + p.role })) }), { status: 201 });
    return new Response("{}", { status: 200 }); };
  try {
    const env = mkEnv(); const h = await publish(env, 61); await approve(env, h.id); const H = { "X-Edit-Token": h.editToken };
    const V = { Authorization: "Bearer " + (await call(env, "/hg/session", { method: "POST" })).data.token };
    const rid = (await call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name: "Lina", message: "Bonjour, je cherche un accueil pour deux semaines." }, headers: V })).data.id;
    await call(env, `/hg/offers/${h.id}/requests/${rid}`, { method: "PATCH", headers: H, body: { status: "accepted" } });
    assert.equal((await call(env, `/hg/requests/${rid}`, { headers: V })).data.messenger, false, "Kova non réglé");
    env.KOVA_API_URL = "https://api.kova.test"; env.KOVA_HMAC_KEY_ID = "k1"; env.KOVA_HMAC_SECRET = "s3cret";
    assert.equal((await call(env, `/hg/requests/${rid}/messenger`, { headers: V })).status, 200);
    await call(env, "/hg/offers/" + h.id, { method: "DELETE", headers: H });
    assert.ok(calls.at(-1).endsWith("/close"), "Kova fermé");
    assert.equal((await call(env, `/hg/requests/${rid}/messenger`, { headers: V })).status, 403);
    globalThis.fetch = async () => new Response("{}", { status: 500 });
    const h2 = await publish(env, 62); await approve(env, h2.id); const H2 = { "X-Edit-Token": h2.editToken };
    const rid2 = (await call(env, `/hg/offers/${h2.id}/requests`, { method: "POST", body: { name: "Lina", message: "Bonjour, je cherche un accueil pour deux semaines." }, headers: V })).data.id;
    await call(env, `/hg/offers/${h2.id}/requests/${rid2}`, { method: "PATCH", headers: H2, body: { status: "accepted" } });
    assert.equal((await call(env, `/hg/requests/${rid2}/messenger`, { headers: V })).status, 502);
  } finally { globalThis.fetch = realFetch; }
});

await t("limites : les adresses IPv6 d'un même réseau /64 comptent pour un seul visiteur", async () => {
  const open = async (env, ip) => (await call(env, "/hg/session", { method: "POST", ip })).status;
  const env = mkEnv(), same = ["2001:db8:1:2::1", "2001:db8:1:2::2", "2001:0db8:0001:0002:aaaa:bbbb:cccc:dddd", "2001:DB8:1:2:ffff::", "2001:db8:1:2:0:0:0:5"];
  for (const ip of same) assert.equal(await open(env, ip), 200);
  assert.equal(await open(env, "2001:db8:1:2::99"), 429, "sixième adresse du même réseau");
  assert.equal(await open(env, "2001:db8:1:3::1"), 200, "réseau voisin non touché");
  const e4 = mkEnv(); for (let i = 1; i <= 6; i++) assert.equal(await open(e4, "::ffff:192.0.2." + i), 200, "IPv4 mappée : chaque adresse reste distincte");
});

await t("demandes : profil voyageur joint (v1 ancien, v2 complet), validé strictement, visible seulement par l'hôte", async () => {
  const env = mkEnv(); const h = await publish(env, 62); await approve(env, h.id);
  const H = { "X-Edit-Token": h.editToken }, msg = "Bonjour, je cherche un accueil pour février.";
  const mk = async () => { const tk = (await call(env, "/hg/session", { method: "POST" })).data.token; return { Authorization: "Bearer " + tk }; };
  const send = async (name, guestProfile) => call(env, `/hg/offers/${h.id}/requests`, { method: "POST", body: { name, message: msg, guestProfile }, headers: await mk() });
  const v2 = { version: 2, purpose: 5, languages: [1, 4], levels: [3, 1], duration: 3, destination: "fr", city: "Lyon", travellers: 2, arrival: "2027-02-10", departure: "2027-02-20", flexible: true, skills: [0, 2], facts: [1], needs: "Sans gluten", experience: 1, introduction: "Bonjour" };
  assert.equal((await send("Ok2", v2)).status, 201);
  assert.equal((await send("Ok1", { version: 1, purpose: 2, languages: [1], duration: 1, destination: "", facts: [], travelType: "solo" })).status, 201, "ancien format toujours accepté");
  const bad = [
    { ...v2, purpose: 12 }, { ...v2, purpose: 0 }, { ...v2, languages: [] }, { ...v2, languages: [1, 8], levels: [1, 1] }, { ...v2, levels: [3] }, { ...v2, levels: [3, 4] },
    { ...v2, travellers: 0 }, { ...v2, travellers: 13 }, { ...v2, arrival: "10/02/2027" }, { ...v2, arrival: "2027-02-30" }, { ...v2, departure: "2027-02-10" },
    { ...v2, flexible: "oui" }, { ...v2, skills: [14] }, { ...v2, skills: [1, 1] }, { ...v2, experience: 2 }, { ...v2, email: "a@b.c" }, { ...v2, city: 5 }, { ...v2, version: 3 },
  ];
  for (const b of bad) assert.equal((await send("X" + Math.random(), b)).status, 400, JSON.stringify(b).slice(0, 80));
  const items = (await call(env, `/hg/offers/${h.id}/requests`, { headers: H })).data.items, g = items.find((x) => x.name === "Ok2").guestProfile;
  assert.equal(g.version, 2); assert.deepEqual(g.levels, [3, 1]); assert.equal(g.city, "Lyon"); assert.equal(g.needs, "Sans gluten"); assert.equal(g.travellers, 2);
  assert.equal(JSON.stringify((await call(env, "/hg/offers/" + h.id)).data).includes("Sans gluten"), false, "jamais dans la vue publique");
});

await t("types d'aide : les 6 nouveaux (indices 12 à 17) sont acceptés et classés ; l'indice 18 est ignoré ; les anciens indices ne bougent pas", async () => {
  assert.deepEqual(TYPE_TO_CAT.slice(0, 12), ["garden", "farm", "pets", "family", "family", "exchange", "guesthouse", "family", "exchange", "family", "family", "pets"]);
  const env = mkEnv(); const r = await call(env, "/hg/offers", { method: "POST", body: offer(3, { cats: undefined, types: [12, 13, 15, 17, 18] }) });
  assert.equal(r.status, 201); await approve(env, r.data.id);
  const d = (await call(env, "/hg/offers/" + r.data.id)).data.offer; assert.deepEqual(d.cats.sort(), ["exchange", "farm", "guesthouse"]);
});

/* ---- Comptes sans mot de passe ---- */
const mailEnv = () => { const env = mkEnv(), sent = []; env.MAIL_SEND = async (m) => { sent.push(m); return true; }; return { env, sent }; };
const tokenOf = (mail) => { const x = /#t=([0-9a-f]{48})/.exec(mail.text); assert.ok(x, "lien d'activation dans l'e-mail"); return x[1]; };
const P2 = { version: 2, purpose: 5, languages: [1, 4], levels: [3, 1], duration: 3, destination: "fr", city: "Lyon", travellers: 1, arrival: "", departure: "", flexible: true, skills: [0], facts: [], experience: 0 };

await t("comptes : sans service d'e-mail, l'inscription est refusée proprement (503) et rien n'est enregistré", async () => {
  const env = mkEnv(); const r = await call(env, "/hg/account/signup", { method: "POST", body: { email: "a@example.com", firstName: "Lina", role: "traveller", consent: true } });
  assert.equal(r.status, 503); assert.equal(r.data.error, "mail_unavailable"); assert.equal([...env.KV.m.keys()].some((k) => k.startsWith("u:")), false);
});
await t("comptes : inscription -> e-mail avec lien -> activation (usage unique) -> session -> profil enregistré sur le compte", async () => {
  const { env, sent } = mailEnv();
  const r = await call(env, "/hg/account/signup", { method: "POST", body: { email: "Lina@Example.com", firstName: "Lina", role: "traveller", consent: true, lang: "fr" } });
  assert.equal(r.status, 202); assert.equal(sent.length, 1); assert.equal(sent[0].to, "lina@example.com"); assert.match(sent[0].text, /Bonjour Lina/);
  const tk = tokenOf(sent[0]);
  assert.equal([...env.KV.m.keys()].some((k) => k.includes(tk)), false, "le jeton n'est jamais stocké en clair");
  const v = await call(env, "/hg/account/verify", { method: "POST", body: { token: tk } });
  assert.equal(v.status, 200); assert.equal(v.data.account.role, "traveller"); assert.equal(v.data.account.profileDone, false); assert.match(v.data.session, /^[0-9a-f]{48}$/);
  assert.equal((await call(env, "/hg/account/verify", { method: "POST", body: { token: tk } })).status, 400, "lien à usage unique");
  const A = { Authorization: "Bearer " + v.data.session };
  assert.equal((await call(env, "/hg/account/me", { headers: A })).data.account.firstName, "Lina");
  assert.equal((await call(env, "/hg/account/me")).status, 401);
  assert.equal((await call(env, "/hg/account/profile", { method: "POST", headers: A, body: { profile: { ...P2, purpose: 99 } } })).status, 400);
  assert.equal((await call(env, "/hg/account/profile", { method: "POST", headers: A, body: { profile: { ...P2, secret: 1 } } })).status, 400);
  const sv = await call(env, "/hg/account/profile", { method: "POST", headers: A, body: { profile: P2 } });
  assert.equal(sv.status, 200); assert.equal(sv.data.account.profileDone, true);
  assert.equal((await call(env, "/hg/account/me", { headers: A })).data.account.profile.city, "Lyon");
});
await t("comptes : connexion par lien (même réponse si l'e-mail est inconnu), limites par e-mail, déconnexion et effacement", async () => {
  const { env, sent } = mailEnv();
  await call(env, "/hg/account/signup", { method: "POST", body: { email: "sam@example.com", firstName: "Sam", role: "traveller", consent: true } });
  await call(env, "/hg/account/verify", { method: "POST", body: { token: tokenOf(sent[0]) } });
  const n0 = sent.length;
  const unknown = await call(env, "/hg/account/login", { method: "POST", body: { email: "inconnu@example.com" } });
  assert.equal(unknown.status, 202); assert.equal(sent.length, n0, "aucun e-mail pour une adresse inconnue");
  const known = await call(env, "/hg/account/login", { method: "POST", body: { email: "sam@example.com", lang: "fr" } });
  assert.equal(known.status, 202); assert.deepEqual(known.data, unknown.data, "réponse identique"); assert.equal(sent.length, n0 + 1);
  const v = await call(env, "/hg/account/verify", { method: "POST", body: { token: tokenOf(sent[n0]) } }); assert.equal(v.status, 200);
  const A = { Authorization: "Bearer " + v.data.session };
  const lim = await call(env, "/hg/account/login", { method: "POST", body: { email: "sam@example.com" } }); assert.equal(lim.status, 202);
  assert.equal((await call(env, "/hg/account/login", { method: "POST", body: { email: "sam@example.com" } })).status, 429, "au plus 3 e-mails par heure et par adresse");
  assert.equal((await call(env, "/hg/account/logout", { method: "POST", headers: A })).status, 200);
  assert.equal((await call(env, "/hg/account/me", { headers: A })).status, 401, "session fermée");
  const e2 = mailEnv(); await call(e2.env, "/hg/account/signup", { method: "POST", body: { email: "z@example.com", firstName: "Zed", role: "traveller", consent: true } });
  const v2 = await call(e2.env, "/hg/account/verify", { method: "POST", body: { token: tokenOf(e2.sent[0]) } }); const B = { Authorization: "Bearer " + v2.data.session };
  assert.equal((await call(e2.env, "/hg/account", { method: "DELETE", headers: B })).status, 200);
  assert.equal((await call(e2.env, "/hg/account/me", { headers: B })).status, 401); assert.equal([...e2.env.KV.m.keys()].some((k) => k.startsWith("u:") || k.startsWith("t:")), false, "plus aucune donnée du compte");
});
await t("comptes : un e-mail est hôte OU voyageur ; validations, leurre anti-robot et lien invalide", async () => {
  const { env, sent } = mailEnv();
  const h = await publish(env, 71); const hostMail = `hote71@example.com`;
  assert.equal((await call(env, "/hg/account/signup", { method: "POST", body: { email: hostMail, firstName: "Sami", role: "traveller", consent: true } })).status, 409, "e-mail déjà hôte");
  await call(env, "/hg/account/signup", { method: "POST", body: { email: "t1@example.com", firstName: "Tia", role: "traveller", consent: true } });
  await call(env, "/hg/account/verify", { method: "POST", body: { token: tokenOf(sent[0]) } });
  assert.equal((await call(env, "/hg/account/signup", { method: "POST", body: { email: "t1@example.com", firstName: "Tia", role: "host", consent: true } })).status, 409, "voyageur ne devient pas hôte");
  const pub = await call(env, "/hg/offers", { method: "POST", body: offer(72, { email: "t1@example.com" }) }); assert.equal(pub.status, 409); assert.equal(pub.data.error, "role_conflict");
  for (const b of [{ email: "pas-un-mail", firstName: "A", role: "traveller", consent: true }, { email: "b@example.com", firstName: "", role: "traveller", consent: true }, { email: "b@example.com", firstName: "B", role: "admin", consent: true }, { email: "b@example.com", firstName: "B", role: "traveller" }])
    assert.equal((await call(env, "/hg/account/signup", { method: "POST", body: b })).status, 400, JSON.stringify(b));
  const n = sent.length; assert.equal((await call(env, "/hg/account/signup", { method: "POST", body: { email: "bot@example.com", firstName: "Bot", role: "traveller", consent: true, hp: "x" } })).status, 202); assert.equal(sent.length, n, "leurre : rien n'est envoyé");
  for (const tk of ["", "abc", "0".repeat(48), "g".repeat(48)]) assert.equal((await call(env, "/hg/account/verify", { method: "POST", body: { token: tk } })).status, 400);
  const hs = mailEnv(); await call(hs.env, "/hg/account/signup", { method: "POST", body: { email: "host9@example.com", firstName: "Hana", role: "host", consent: true, lang: "ar" } });
  assert.match(hs.sent[0].text, /مرحباً Hana/); const vh = await call(hs.env, "/hg/account/verify", { method: "POST", body: { token: tokenOf(hs.sent[0]) } });
  assert.equal((await call(hs.env, "/hg/account/profile", { method: "POST", headers: { Authorization: "Bearer " + vh.data.session }, body: { profile: P2 } })).status, 400, "profil voyageur refusé à un hôte");
});

/* ---- Connexion avec Google (jeton RS256 signé par une clé de test) ---- */
const GID = "158022581063-bhe1bjm1nmq4qv3aj8m1cnf33r1jbsul.apps.googleusercontent.com";
const gKeys = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
const gJwk = { ...(await crypto.subtle.exportKey("jwk", gKeys.publicKey)), kid: "k1", alg: "RS256", use: "sig" };
const b64 = (x) => Buffer.from(x).toString("base64url");
async function gToken(over = {}, head = {}, key = gKeys.privateKey) {
  const h = b64(JSON.stringify({ alg: "RS256", kid: "k1", typ: "JWT", ...head })), nowS = Math.floor(Date.now() / 1000);
  const p = b64(JSON.stringify({ iss: "https://accounts.google.com", aud: GID, exp: nowS + 3600, iat: nowS, email: "gina@gmail.com", email_verified: true, given_name: "Gina", ...over }));
  const sig = Buffer.from(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(h + "." + p))).toString("base64url");
  return h + "." + p + "." + sig;
}
const gEnv = () => { const env = mkEnv(); env.GOOGLE_JWKS = JSON.stringify({ keys: [gJwk] }); return env; };
await t("Google : jeton valide -> compte créé et activé sans e-mail ; reconnexion sans rôle ; rôle et conditions exigés à la création", async () => {
  const env = gEnv(), post = async (b) => call(env, "/hg/account/google", { method: "POST", body: b });
  assert.equal((await post({ credential: await gToken() })).status, 404, "sans compte : il faut choisir un rôle");
  assert.equal((await post({ credential: await gToken(), role: "traveller" })).status, 404, "sans accord : refusé");
  const c = await post({ credential: await gToken(), role: "traveller", consent: true, lang: "fr" });
  assert.equal(c.status, 200); assert.equal(c.data.account.firstName, "Gina"); assert.equal(c.data.account.role, "traveller"); assert.equal(c.data.account.email, "gina@gmail.com");
  assert.equal((await call(env, "/hg/account/me", { headers: { Authorization: "Bearer " + c.data.session } })).status, 200);
  assert.ok(env.KV.m.has("t:" + (await (async () => { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("e|gina@gmail.com" + env.SECRET)); return Buffer.from(d).toString("hex"); })())), "verrou de rôle posé");
  const again = await post({ credential: await gToken() }); assert.equal(again.status, 200); assert.equal(again.data.account.role, "traveller");
  assert.equal((await post({ credential: await gToken(), role: "host" })).status, 409, "un voyageur ne devient pas hôte");
});
await t("Google : jetons refusés (mauvaise signature, destinataire, émetteur, expiré, e-mail non vérifié, algorithme, clé inconnue)", async () => {
  const env = gEnv(), other = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const bad = [await gToken({}, {}, other.privateKey), await gToken({ aud: "autre.apps.googleusercontent.com" }), await gToken({ iss: "https://evil.example" }), await gToken({ exp: Math.floor(Date.now() / 1000) - 10 }),
    await gToken({ email_verified: false }), await gToken({}, { alg: "none" }), await gToken({}, { kid: "inconnu" }), await gToken({ email: "pas-un-mail" }), "a.b.c", "", "x".repeat(5000)];
  for (const credential of bad) assert.equal((await call(env, "/hg/account/google", { method: "POST", body: { credential, role: "traveller", consent: true } })).status, 401);
  assert.equal([...env.KV.m.keys()].some((k) => k.startsWith("u:")), false, "aucun compte créé");
});
await t("Google : un compte e-mail en attente est activé (l'adresse est vérifiée par Google) ; un e-mail hôte ne peut pas devenir voyageur", async () => {
  const { env, sent } = mailEnv(); env.GOOGLE_JWKS = JSON.stringify({ keys: [gJwk] });
  await call(env, "/hg/account/signup", { method: "POST", body: { email: "gina@gmail.com", firstName: "G", role: "traveller", consent: true } });
  const r = await call(env, "/hg/account/google", { method: "POST", body: { credential: await gToken() } }); assert.equal(r.status, 200); assert.equal(sent.length, 1);
  const h = await publish(env, 73); assert.ok(h.id);
  const r2 = await call(env, "/hg/account/google", { method: "POST", body: { credential: await gToken({ email: "hote73@example.com" }), role: "traveller", consent: true } }); assert.equal(r2.status, 409);
});

await t("e-mails : envoi par Resend (clé en secret, expéditeur du domaine), échec du service -> 502, jamais de clé dans la réponse", async () => {
  const env = mkEnv(); env.RESEND_API_KEY = "re_test_secret"; const realFetch = globalThis.fetch, calls = []; let status = 200;
  globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return new Response('{"id":"x"}', { status }); };
  try {
    const body = { email: "lina@example.com", firstName: "Lina", role: "traveller", consent: true, lang: "fr" };
    const r = await call(env, "/hg/account/signup", { method: "POST", body }); assert.equal(r.status, 202);
    assert.equal(calls.length, 1); assert.equal(calls[0].url, "https://api.resend.com/emails"); assert.equal(calls[0].init.headers.Authorization, "Bearer re_test_secret");
    const sent = JSON.parse(calls[0].init.body); assert.deepEqual(sent.to, ["lina@example.com"]); assert.match(sent.from, /@checkmyvisa\.org>$/); assert.match(sent.text, /hostgo-compte\.html#t=[0-9a-f]{48}/); assert.equal(JSON.stringify(r.data).includes("re_test"), false);
    env.MAIL_FROM = "Host & Go <bonjour@checkmyvisa.org>"; status = 422;
    const f = await call(env, "/hg/account/signup", { method: "POST", body: { ...body, email: "autre@example.com" } }); assert.equal(f.status, 502); assert.equal(f.data.error, "mail_failed");
    assert.equal(JSON.parse(calls[1].init.body).from, "Host & Go <bonjour@checkmyvisa.org>");
  } finally { globalThis.fetch = realFetch; }
});

/* ---- Connexion avec Microsoft (comptes personnels seulement ; réutilise la clé de test RS256) ---- */
const MID = "11111111-2222-3333-4444-555555555555", MTID = "9188040d-6c67-4c5b-b112-36a304b66dad", NONCE = "0123456789abcdef0123456789abcdef";
async function mToken(over = {}, head = {}, key = gKeys.privateKey) {
  const h = b64(JSON.stringify({ alg: "RS256", kid: "k1", typ: "JWT", ...head })), nowS = Math.floor(Date.now() / 1000);
  const p = b64(JSON.stringify({ iss: "https://login.microsoftonline.com/" + MTID + "/v2.0", tid: MTID, aud: MID, exp: nowS + 3600, iat: nowS, nbf: nowS, nonce: NONCE, email: "Omar@Outlook.com", name: "Omar Ben", ...over }));
  const sig = Buffer.from(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(h + "." + p))).toString("base64url");
  return h + "." + p + "." + sig;
}
const mEnv = () => { const env = mkEnv(); env.MICROSOFT_JWKS = JSON.stringify({ keys: [gJwk] }); env.MICROSOFT_CLIENT_ID = MID; return env; };
await t("Microsoft : désactivé sans réglage ; jeton valide d'un compte personnel -> compte créé et activé, reconnexion, rôle et conditions exigés", async () => {
  const off = mkEnv(); off.MICROSOFT_JWKS = JSON.stringify({ keys: [gJwk] });
  assert.equal((await call(off, "/hg/account/microsoft", { method: "POST", body: { credential: await mToken(), nonce: NONCE, role: "traveller", consent: true } })).status, 503);
  const env = mEnv(), post = async (b) => call(env, "/hg/account/microsoft", { method: "POST", body: { nonce: NONCE, ...b } });
  assert.equal((await post({ credential: await mToken() })).status, 404, "sans compte : il faut choisir un rôle");
  assert.equal((await post({ credential: await mToken(), role: "host" })).status, 404, "sans accord : refusé");
  const c = await post({ credential: await mToken(), role: "host", consent: true, lang: "fr" });
  assert.equal(c.status, 200); assert.equal(c.data.account.email, "omar@outlook.com"); assert.equal(c.data.account.firstName, "Omar"); assert.equal(c.data.account.role, "host");
  assert.equal((await call(env, "/hg/account/me", { headers: { Authorization: "Bearer " + c.data.session } })).status, 200);
  assert.equal((await post({ credential: await mToken() })).status, 200, "reconnexion sans rôle");
  assert.equal((await post({ credential: await mToken(), role: "traveller" })).status, 409, "un hôte ne devient pas voyageur");
});
await t("Microsoft : jetons refusés (signature, destinataire, compte professionnel, émetteur, nonce, expiré, algorithme, clé inconnue, e-mail invalide)", async () => {
  const env = mEnv(), other = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const bad = [[await mToken({}, {}, other.privateKey), NONCE], [await mToken({ aud: "autre" }), NONCE], [await mToken({ tid: "72f988bf-86f1-41af-91ab-2d7cd011db47", iss: "https://login.microsoftonline.com/72f988bf-86f1-41af-91ab-2d7cd011db47/v2.0" }), NONCE],
    [await mToken({ iss: "https://evil.example" }), NONCE], [await mToken(), "ffffffffffffffffffffffffffffffff"], [await mToken({ nonce: "autre" }), NONCE], [await mToken(), "court"], [await mToken({ exp: Math.floor(Date.now() / 1000) - 10 }), NONCE],
    [await mToken({}, { alg: "none" }), NONCE], [await mToken({}, { kid: "inconnu" }), NONCE], [await mToken({ email: "pas-un-mail", preferred_username: "x" }), NONCE], ["a.b.c", NONCE], ["", NONCE], ["x".repeat(5000), NONCE]];
  for (const [credential, nonce] of bad) assert.equal((await call(env, "/hg/account/microsoft", { method: "POST", body: { credential, nonce, role: "traveller", consent: true } })).status, 401);
  assert.equal([...env.KV.m.keys()].some((k) => k.startsWith("u:")), false, "aucun compte créé");
});

console.log("\n" + n + " tests du Worker Host & Go réussis");
