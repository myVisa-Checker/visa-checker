/* Tests du Worker « safelanding-auth » (comptes voyageurs).
   Base D1 simulée avec node:sqlite (même SQL que Cloudflare D1), Resend et Google simulés par un faux fetch. */
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import worker, { buildMail, cleanup, hashPassword, verifyPassword } from "../../worker/safelanding-auth-worker.js";

const SCHEMA = readFileSync(new URL("../../worker/safelanding-schema.sql", import.meta.url), "utf8");
const ORIGIN = "https://checkmyvisa.org";

/* ---------- D1 simulée ---------- */
class Stmt {
  constructor(db, sql, args = []) { this.db = db; this.sql = sql; this.args = args; }
  bind(...a) { return new Stmt(this.db, this.sql, a); }
  async first() { return this.db.prepare(this.sql).get(...this.args) ?? null; }
  async run() { this.db.prepare(this.sql).run(...this.args); return { success: true }; }
  async all() { return { results: this.db.prepare(this.sql).all(...this.args) }; }
}
function makeD1() {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON;"); db.exec(SCHEMA);
  return {
    raw: db,
    prepare: (sql) => new Stmt(db, sql),
    async batch(list) {
      db.exec("BEGIN");
      try { for (const s of list) db.prepare(s.sql).run(...s.args); db.exec("COMMIT"); } catch (e) { db.exec("ROLLBACK"); throw e; }
      return list.map(() => ({ success: true }));
    },
  };
}

/* ---------- Google simulé : paire de clés RSA de test ---------- */
const CLIENT_ID = "test-client.apps.googleusercontent.com";
const gkeys = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
const gjwk = { ...(await crypto.subtle.exportKey("jwk", gkeys.publicKey)), kid: "k1" };
const b64u = (s) => Buffer.from(s).toString("base64url");
async function googleJwt(claims) {
  const t = Math.floor(Date.now() / 1000);
  const h = b64u(JSON.stringify({ alg: "RS256", kid: "k1", typ: "JWT" }));
  const p = b64u(JSON.stringify({ iss: "https://accounts.google.com", aud: CLIENT_ID, iat: t, exp: t + 3600, email_verified: true, ...claims }));
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", gkeys.privateKey, new TextEncoder().encode(h + "." + p));
  return h + "." + p + "." + Buffer.from(sig).toString("base64url");
}

/* ---------- faux fetch (Resend + certificats Google) ---------- */
let mails = [];
globalThis.fetch = async (url, init) => {
  const u = String(url);
  if (u === "https://api.resend.com/emails") { mails.push(JSON.parse(init.body)); return new Response("{}", { status: 200 }); }
  if (u === "https://www.googleapis.com/oauth2/v3/certs") return new Response(JSON.stringify({ keys: [gjwk] }), { status: 200 });
  throw new Error("réseau inattendu : " + u);
};

let env, ipN = 0;
beforeEach(() => {
  mails = [];
  env = { DB: makeD1(), RESEND_API_KEY: "re_test", GOOGLE_CLIENT_ID: CLIENT_ID, SITE_URL: "https://checkmyvisa.org", ALLOWED_ORIGIN: ORIGIN + ",https://www.checkmyvisa.org" };
  ipN++;
});
function call(path, body, opts = {}) {
  const headers = { "CF-Connecting-IP": opts.ip || "10.0." + ipN + ".1" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (opts.origin !== null) headers.Origin = opts.origin || ORIGIN;
  if (opts.cookie) headers.Cookie = opts.cookie;
  return worker.fetch(new Request("https://checkmyvisa.org" + path, { method: opts.method || (body === undefined && !opts.post ? "GET" : "POST"), headers, body: body === undefined ? undefined : JSON.stringify(body) }), env);
}
const cookieOf = (r) => (r.headers.get("Set-Cookie") || "").split(";")[0];
const tokenOf = (mail) => /#t=([A-Za-z0-9_-]+)/.exec(mail.text)[1];
const user = (email) => env.DB.raw.prepare("SELECT * FROM sl_users WHERE email = ?").get(email);
const REG = { email: "Voyageur@Example.com", password: "motdepasse-sur", name: "Amel", lang: "fr", terms: true };

test("mot de passe : hachage PBKDF2 vérifiable, jamais en clair", async () => {
  const h = await hashPassword("secret-123");
  assert.match(h, /^pbkdf2\$100000\$[A-Za-z0-9_-]{22}\$[A-Za-z0-9_-]{43}$/);
  assert.ok(await verifyPassword("secret-123", h));
  assert.ok(!(await verifyPassword("secret-124", h)));
  assert.notEqual(h, await hashPassword("secret-123"), "sel aléatoire");
});

test("parcours complet : inscription → e-mail de validation → activation → e-mail de confirmation → connexion → espace → déconnexion", async () => {
  let r = await call("/api/sl/register", REG);
  assert.equal(r.status, 200);
  const u0 = user("voyageur@example.com");
  assert.equal(u0.verified, 0); assert.equal(u0.name, "Amel"); assert.ok(!u0.pw.includes("motdepasse"));
  assert.equal(mails.length, 1);
  assert.equal(mails[0].to[0], "voyageur@example.com");
  assert.match(mails[0].subject, /Confirmez votre adresse/);
  assert.match(mails[0].text, /https:\/\/checkmyvisa\.org\/safelanding\/verification\.html\?lang=fr#t=/);

  r = await call("/api/sl/login", { email: REG.email, password: REG.password });
  assert.equal(r.status, 403); assert.equal((await r.json()).error, "unverified");

  r = await call("/api/sl/verify", { token: tokenOf(mails[0]) });
  assert.equal(r.status, 200);
  assert.equal(user("voyageur@example.com").verified, 1);
  assert.equal(mails.length, 2); assert.match(mails[1].subject, /est activé/);
  assert.match(mails[1].text, /\/safelanding\/connexion\.html\?lang=fr/);

  r = await call("/api/sl/verify", { token: tokenOf(mails[0]) });
  assert.equal((await r.json()).error, "invalid_token", "lien à usage unique");

  r = await call("/api/sl/login", { email: REG.email, password: "mauvais-mdp" });
  assert.equal(r.status, 401); assert.equal((await r.json()).error, "bad_credentials");

  r = await call("/api/sl/login", { email: REG.email, password: REG.password });
  assert.equal(r.status, 200);
  const sc = r.headers.get("Set-Cookie");
  assert.match(sc, /^__Host-sl_s=[A-Za-z0-9_-]{43}; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000$/);
  const cookie = cookieOf(r);
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM sl_sessions WHERE hash = ?").get(cookie.split("=")[1]).n, 0, "session stockée en empreinte seulement");

  r = await call("/api/sl/me", undefined, { cookie });
  const me = await r.json();
  assert.equal(r.status, 200);
  assert.deepEqual({ email: me.user.email, name: me.user.name, password: me.user.password, google: me.user.google }, { email: "voyageur@example.com", name: "Amel", password: true, google: false });
  assert.equal(r.headers.get("Cache-Control"), "no-store");

  r = await call("/api/sl/logout", undefined, { cookie, post: true });
  assert.equal(r.status, 200); assert.match(r.headers.get("Set-Cookie"), /Max-Age=0/);
  r = await call("/api/sl/me", undefined, { cookie });
  assert.equal(r.status, 401);
});

test("inscription avec une adresse déjà active : même réponse, e-mail d'avertissement, mot de passe inchangé", async () => {
  await call("/api/sl/register", REG);
  await call("/api/sl/verify", { token: tokenOf(mails[0]) });
  mails = [];
  const r = await call("/api/sl/register", { ...REG, password: "autre-mot-de-passe" });
  assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: true });
  assert.equal(mails.length, 1); assert.match(mails[0].subject, /Tentative d'inscription/);
  assert.equal((await call("/api/sl/login", { email: REG.email, password: REG.password })).status, 200);
  assert.equal((await call("/api/sl/login", { email: REG.email, password: "autre-mot-de-passe" })).status, 401);
});

test("nouvelle inscription d'un compte jamais activé : nouveau mot de passe, ancien lien annulé", async () => {
  await call("/api/sl/register", REG);
  const first = tokenOf(mails[0]);
  await call("/api/sl/register", { ...REG, password: "nouveau-mdp-1" });
  assert.equal(mails.length, 2);
  assert.equal((await (await call("/api/sl/verify", { token: first })).json()).error, "invalid_token");
  assert.equal((await call("/api/sl/verify", { token: tokenOf(mails[1]) })).status, 200);
  assert.equal((await call("/api/sl/login", { email: REG.email, password: "nouveau-mdp-1" })).status, 200);
});

test("renvoi de l'e-mail de validation : nouveau lien, limité à 3 envois par heure", async () => {
  await call("/api/sl/register", REG);
  for (let i = 0; i < 4; i++) assert.equal((await call("/api/sl/resend", { email: REG.email, lang: "de" })).status, 200);
  assert.equal(mails.length, 3, "3 e-mails au plus par heure et par adresse");
  assert.match(mails[1].subject, /Bestätigen Sie/);
  const r = await call("/api/sl/resend", { email: "inconnu@example.com" });
  assert.equal(r.status, 200, "réponse identique pour une adresse inconnue");
});

test("lien expiré : erreur dédiée", async () => {
  await call("/api/sl/register", REG);
  env.DB.raw.exec("UPDATE sl_tokens SET expires_at = 1");
  assert.equal((await (await call("/api/sl/verify", { token: tokenOf(mails[0]) })).json()).error, "expired_token");
});

test("contrôles d'entrée : e-mail, mot de passe, conditions, origine, format", async () => {
  const err = async (body, opts) => (await (await call("/api/sl/register", body, opts)).json()).error;
  assert.equal(await err({ ...REG, email: "pas-un-email" }), "invalid_email");
  assert.equal(await err({ ...REG, password: "court" }), "weak_password");
  assert.equal(await err({ ...REG, password: "aaaaaaaaaa" }), "weak_password");
  assert.equal(await err({ ...REG, terms: false }), "terms");
  assert.equal(await err(REG, { origin: "https://evil.example" }), "origin");
  assert.equal(await err(REG, { origin: null }), "origin");
  const r = await worker.fetch(new Request("https://checkmyvisa.org/api/sl/register", { method: "POST", headers: { Origin: ORIGIN, "Content-Type": "text/plain" }, body: "x" }), env);
  assert.equal((await r.json()).error, "bad_request");
  assert.equal(mails.length, 0);
});

test("connexion : adresse inconnue = même erreur qu'un mauvais mot de passe", async () => {
  const r = await call("/api/sl/login", { email: "personne@example.com", password: "nimporte-quoi" });
  assert.equal(r.status, 401); assert.equal((await r.json()).error, "bad_credentials");
});

test("limites anti-abus : inscriptions et connexions par adresse IP", async () => {
  for (let i = 0; i < 10; i++) assert.equal((await call("/api/sl/register", { ...REG, email: "u" + i + "@example.com" }, { ip: "1.2.3.4" })).status, 200);
  assert.equal((await call("/api/sl/register", { ...REG, email: "u99@example.com" }, { ip: "1.2.3.4" })).status, 429);
  for (let i = 0; i < 10; i++) await call("/api/sl/login", { email: "cible@example.com", password: "essai-" + i }, { ip: "5.6.7." + i });
  assert.equal((await call("/api/sl/login", { email: "cible@example.com", password: "essai-x" }, { ip: "9.9.9.9" })).status, 429, "10 essais par adresse e-mail et par 15 min");
});

test("Turnstile exigé quand le secret est configuré", async () => {
  env.TURNSTILE_SECRET = "secret";
  const prev = globalThis.fetch;
  globalThis.fetch = async (url, init) => String(url).includes("turnstile") ? new Response(JSON.stringify({ success: init.body.get("response") === "bon" })) : prev(url, init);
  try {
    assert.equal((await (await call("/api/sl/register", REG)).json()).error, "captcha");
    assert.equal((await call("/api/sl/register", { ...REG, turnstile: "bon" })).status, 200);
  } finally { globalThis.fetch = prev; }
});

test("Google : nouveau compte activé directement, e-mail de confirmation, session ouverte", async () => {
  const r = await call("/api/sl/google", { credential: await googleJwt({ sub: "g-1", email: "Sara@Gmail.com", name: "Sara B." }), lang: "ar" });
  assert.equal(r.status, 200); assert.equal((await r.json()).created, true);
  const u = user("sara@gmail.com");
  assert.equal(u.verified, 1); assert.equal(u.pw, null); assert.equal(u.google_sub, "g-1");
  assert.equal(mails.length, 1); assert.match(mails[0].subject, /تم تفعيل/); assert.match(mails[0].html, /dir="rtl"/);
  const me = await (await call("/api/sl/me", undefined, { cookie: cookieOf(r) })).json();
  assert.equal(me.user.google, true);
  const again = await call("/api/sl/google", { credential: await googleJwt({ sub: "g-1", email: "sara@gmail.com" }) });
  assert.equal((await again.json()).created, false); assert.equal(mails.length, 1, "pas de second e-mail");
});

test("Google : jetons refusés (mauvaise audience, expiré, e-mail non vérifié, signature falsifiée, Google non configuré)", async () => {
  const bad = async (cred) => (await (await call("/api/sl/google", { credential: cred })).json()).error;
  assert.equal(await bad(await googleJwt({ sub: "x", email: "a@b.co", aud: "autre" })), "google_failed");
  assert.equal(await bad(await googleJwt({ sub: "x", email: "a@b.co", exp: 1000 })), "google_failed");
  assert.equal(await bad(await googleJwt({ sub: "x", email: "a@b.co", email_verified: false })), "google_failed");
  const t = (await googleJwt({ sub: "x", email: "a@b.co" })).split(".");
  t[1] = Buffer.from(JSON.stringify({ iss: "https://accounts.google.com", aud: CLIENT_ID, exp: 9e9, sub: "x", email: "pirate@b.co", email_verified: true })).toString("base64url");
  assert.equal(await bad(t.join(".")), "google_failed");
  env.GOOGLE_CLIENT_ID = "";
  assert.equal(await bad(await googleJwt({ sub: "x", email: "a@b.co" })), "google_disabled");
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM sl_users").get().n, 0);
});

test("Google sur un compte jamais activé : compte activé, mot de passe d'un éventuel tiers effacé", async () => {
  await call("/api/sl/register", REG);
  mails = [];
  const r = await call("/api/sl/google", { credential: await googleJwt({ sub: "g-2", email: "voyageur@example.com", name: "Autre" }) });
  assert.equal(r.status, 200);
  const u = user("voyageur@example.com");
  assert.equal(u.verified, 1); assert.equal(u.pw, null); assert.equal(u.google_sub, "g-2"); assert.equal(u.name, "Amel");
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM sl_tokens").get().n, 0);
  assert.equal((await call("/api/sl/login", { email: REG.email, password: REG.password })).status, 401);
});

test("Google sur un compte déjà actif : liaison sans changer le mot de passe", async () => {
  await call("/api/sl/register", REG);
  await call("/api/sl/verify", { token: tokenOf(mails[0]) });
  await call("/api/sl/google", { credential: await googleJwt({ sub: "g-3", email: "voyageur@example.com" }) });
  assert.equal(user("voyageur@example.com").google_sub, "g-3");
  assert.equal((await call("/api/sl/login", { email: REG.email, password: REG.password })).status, 200);
});

test("nettoyage quotidien : comptes jamais activés après 7 jours, jetons et sessions expirés", async () => {
  await call("/api/sl/register", REG);
  await call("/api/sl/register", { ...REG, email: "actif@example.com" });
  await call("/api/sl/verify", { token: tokenOf(mails[1]) });
  env.DB.raw.exec("UPDATE sl_users SET created_at = created_at - 8 * 86400");
  await cleanup(env);
  assert.equal(user("voyageur@example.com"), undefined);
  assert.ok(user("actif@example.com"));
  assert.equal(env.DB.raw.prepare("SELECT COUNT(*) AS n FROM sl_tokens").get().n, 0);
});

test("e-mails : 7 langues complètes, arabe en RTL, nom échappé", () => {
  for (const l of ["fr", "en", "es", "pt", "de", "ar", "zh"]) for (const k of ["verify", "confirmed", "exists"]) {
    const m = buildMail(k, l, "<b>X</b>", "https://checkmyvisa.org/x");
    assert.ok(m.subject && m.text.includes("https://checkmyvisa.org/x") && m.html.includes('lang="' + l + '"'), l + " " + k);
    assert.ok(!m.html.includes("<b>X</b>"), "nom échappé");
    assert.equal(/dir="rtl"/.test(m.html), l === "ar");
  }
});

test("routes : méthode et chemin inconnus, base absente", async () => {
  assert.equal((await call("/api/sl/inconnu", {})).status, 404);
  assert.equal((await call("/api/sl/register", undefined, { method: "GET" })).status, 405);
  env.DB = undefined;
  assert.equal((await call("/api/sl/me")).status, 503);
});
