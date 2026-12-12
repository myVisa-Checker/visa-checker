/* Ausbildung : Worker « visa-employers » — espace entreprise (inscription, profil, vérification par l'équipe).
   DÉPLOYÉ le 06/12/2026 (/emp/health vérifié) : les pages Ausbildung l'appellent car EMP_CONFIG.apiEnabled est vrai (ausbildung-entreprise-config.js).
   Configuration : worker/wrangler.employers.toml (liaison KV « KV » dédiée).

   Réglages (Cloudflare > Worker > Settings) :
     SECRET          (Secret)  longue phrase au hasard : hache les clés d'accès, les e-mails et les adresses IP
     ADMIN_KEY       (Secret)  clé de l'équipe pour vérifier les entreprises
     ALLOWED_ORIGIN  (Texte, optionnel)  adresses autorisées séparées par des virgules ; défaut : checkmyvisa.org et www

   Accès sans mot de passe : à l'inscription, une clé d'accès de 48 caractères est affichée UNE seule fois ; seul son hachage est gardé.
   Une entreprise inscrite est « pending » (en cours de vérification) jusqu'à la décision de l'équipe : rien n'est public à ce stade.
   Toute modification du nom, de l'immatriculation, du site ou de l'e-mail repasse l'entreprise en vérification.
   Gratuit pour les candidats : ce Worker ne contient aucune route de paiement ni de mise en relation payante.

   Routes (préfixe /emp) :
     GET    /emp/health
     POST   /emp/companies            inscription {sid, consent, company…, contact…} -> {id, accessKey, status}
                                      `sid` (identifiant de demande) rend l'envoi idempotent : relance ou double clic = même compte, même clé
     POST   /emp/google               {credential, consent?, name?} connexion ou inscription entreprise avec Google (jeton vérifié ici) -> {accessKey, created} ; 404 no_account sans consent
     POST   /emp/cand/google          {credential, consent?} idem pour un candidat
     GET    /emp/me                   (Bearer clé) profil et statut de vérification
     PATCH  /emp/me                   (Bearer clé) modifier le profil
     DELETE /emp/me                   (Bearer clé) supprimer le compte et ses données
     GET    /emp/admin/queue?status=  (X-Admin-Key) pending|approved|rejected|suspended, avec indices de vérification ; 10 clés fausses => blocage 15 min
     POST   /emp/admin/companies/:id/(approve|reject|suspend)  (X-Admin-Key) {note}
     GET    /emp/me/offers            (Bearer clé) offres de l'entreprise
     POST   /emp/me/offers            (Bearer clé) publier une offre — entreprise vérifiée uniquement (403 not_verified)
     PATCH|DELETE /emp/me/offers/:id  (Bearer clé) modifier, fermer ({status:"closed"}) / rouvrir, supprimer
     GET    /emp/offers?occupation=&page=   offres publiques : publiées, entreprise vérifiée, début pas encore passé
     GET    /emp/offers/:id           détail public d'une offre (avec la fiche publique de l'entreprise, sans e-mail du contact)
     GET    /emp/admin/offers?status= (X-Admin-Key) published|closed|hidden
     POST   /emp/admin/offers/:id/(hide|restore)  (X-Admin-Key) {note}
   Compte candidat et candidatures (étape 3) — gratuit pour le candidat :
     POST   /emp/candidates           inscription {sid, consent, firstName, lastName, email, country, nationality, german, occupations, about, cvUrl} -> {id, accessKey}
     GET|PATCH|DELETE /emp/cand/me    (Bearer clé candidat) profil ; DELETE efface aussi toutes ses candidatures
                                      PATCH : 30 par heure ; champs facultatifs du CV : mainOccupation (parmi occupations), cvLang (fr|de|en), edu[].recog|recogRef|recogDate
     GET    /emp/cand/me/applications (Bearer clé candidat) ses candidatures avec l'historique des étapes ; cvInfo = version du CV envoyé
     GET|POST /emp/cand/me/cv-versions       5 dernières versions du profil (POST : en ajoute une seulement si le CV a changé) ; POST .../:id/restore (sans effet sur les candidatures)
     POST   /emp/cand/me/applications {offerId, message}   une seule candidature par offre ; offre publique uniquement
     POST   /emp/cand/me/applications/:id/withdraw
     GET    /emp/me/applications?offer=   (Bearer clé entreprise) candidatures reçues, avec le CV du candidat (sans photo ; e-mail, téléphone et adresse dès l'entretien)
     GET    /emp/me/applications/:id/photo (Bearer clé entreprise) photo du CV de cette candidature {ok, photo}
     PATCH  /emp/me/applications/:id      (Bearer clé entreprise) {status: received|interview|contract|visa|arrived|rejected}
   Messagerie KOVA (facultative, inactive tant que KOVA_API_URL / KOVA_HMAC_KEY_ID / KOVA_HMAC_SECRET ne sont pas réglés) :
     GET    /emp/cand/me/applications/:id/messenger   (Bearer clé candidat)    -> {ok, url} lien d'invitation à usage unique
     GET    /emp/me/applications/:id/messenger        (Bearer clé entreprise)  -> {ok, url}
   Ouverte UNIQUEMENT quand l'entreprise a accepté la candidature (statut interview, contract ou visa) ; fermée si refusée, retirée,
   arrivée, ou si l'un des comptes est supprimé. Chaque liste de candidatures porte `messenger: true|false`.
   Le profil d'un candidat n'est visible que par les entreprises auxquelles il a lui-même envoyé une candidature.
   Les candidatures refusées ou retirées sont effacées RETAIN.closedApps jours après leur dernière mise à jour.
   Indemnité : contrôlée contre la rémunération minimale légale (§ 17 BBiG, MIN_PAY) pour les métiers en alternance ;
   une entreprise liée par une convention collective (Tarifvertrag) peut être en dessous si elle le déclare (tariff: true).
   Tâche planifiée : scheduled() efface chaque nuit les comptes refusés depuis plus de RETAIN.rejected jours. */

const DEFAULT_ORIGINS = "https://checkmyvisa.org,https://www.checkmyvisa.org";
/* Les 14 métiers du catalogue (ausbildung/data/occupations.json) : un test vérifie que la liste reste identique. */
const OCCUPATIONS = ["pflegefachkraft", "medizinische_fachangestellte", "fachinformatiker", "kfz_mechatroniker", "elektroniker_betrieb", "elektroniker_energie_gebaeude", "industriemechaniker", "anlagenmechaniker_shk", "lagerlogistik", "berufskraftfahrer", "hotelfach", "koch", "baecker", "verkaeufer"];
/* Durée de formation en mois (catalogue) : le nombre d'années d'indemnité demandé en découle. */
const DURATION = { pflegefachkraft: 36, medizinische_fachangestellte: 36, fachinformatiker: 36, kfz_mechatroniker: 42, elektroniker_betrieb: 42, elektroniker_energie_gebaeude: 42, industriemechaniker: 42, anlagenmechaniker_shk: 42, lagerlogistik: 36, berufskraftfahrer: 36, hotelfach: 36, koch: 36, baecker: 36, verkaeufer: 24 };
/* Rémunération minimale mensuelle brute (§ 17 BBiG) par année de début et année de formation. Sources : BIBB et BBiMindVergFBek 2027.
   Pour une année de début non encore publiée, le dernier barème connu s'applique comme plancher. La formation en soins infirmiers relève d'une autre loi (PflBG). */
const MIN_PAY = { 2026: [724, 854, 977, 1014], 2027: [764, 902, 1031, 1070] };
const NO_MIN_PAY = ["pflegefachkraft"];
const GERMAN = ["A2", "B1", "B2", "C1"];
const MAX_OFFERS = 30;
const LEGAL = ["gmbh", "ug", "ag", "ek", "gbr", "kg", "ohg", "gmbh_co_kg", "eg", "public", "other"];
const CHAMBERS = ["ihk", "hwk", "medical", "none", "other"];
const SUPPORT = ["housing", "language", "visa", "travel", "mentor"];
const STATUSES = ["pending", "approved", "rejected", "suspended"];
const FREEMAIL = ["gmail.com", "googlemail.com", "yahoo.com", "yahoo.de", "yahoo.fr", "hotmail.com", "hotmail.de", "hotmail.fr", "outlook.com", "outlook.de", "live.com", "live.de", "gmx.de", "gmx.net", "gmx.com", "web.de", "t-online.de", "icloud.com", "me.com", "aol.com", "protonmail.com", "proton.me", "mail.de", "freenet.de"];
const RETAIN = { rejected: 30, closedApps: 180 };
const APP_STATUSES = ["received", "interview", "contract", "visa", "arrived", "rejected", "withdrawn"];
const CAND_GERMAN = ["none", "A1", "A2", "B1", "B2", "C1", "C2"];
const MAX_ACTIVE_APPS = 20;
const MAX_BODY = 12000;
const MAX_BODY_PROFILE = 70000; /* mise à jour du profil : CV complet et photo (JPEG redimensionnée, 60 000 caractères au plus) */
const LIMO = { desc: 1500, req: 800, city: 80 };
const LIM = { sid: /^emp-[0-9a-f]{16}$/, name: 120, reg: 40, court: 80, street: 120, zip: /^\d{5}$/, city: 80, url: 200, sector: 80, first: 60, last: 60, role: 80, email: 254, note: 300, about: 600 };

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (t) => hex(await crypto.subtle.digest("SHA-256", enc.encode(t)));
const now = () => Date.now();

function origins(env) { return String(env.ALLOWED_ORIGIN || DEFAULT_ORIGINS).split(",").map((s) => s.trim()).filter(Boolean); }
function cors(req, env) {
  const o = req.headers.get("Origin") || "", list = origins(env);
  return { "Access-Control-Allow-Origin": list.includes(o) ? o : list[0], "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Admin-Key", "Access-Control-Max-Age": "86400", Vary: "Origin" };
}
const json = (req, env, data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...cors(req, env) } });
const fail = (req, env, status, error, extra = {}) => json(req, env, { ok: false, error, ...extra }, status);

/* ---------- Lecture et contrôle des champs ---------- */
const str = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "");
/* E-mail : lettres, chiffres et . _ + ' - seulement (pas de ? & = % # / : ils permettraient de préremplir l'objet ou le texte d'un lien mailto:) */
const emailOk = (e) => e.length <= LIM.email && /^[\p{L}\p{N}._+'-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)*\.\p{L}{2,}$/u.test(e);
/* Verrou des mauvaises clés d'accès : le compteur (rl:<nom>:<ip>) était incrémenté mais jamais testé ; seuil large car plusieurs personnes peuvent partager une adresse IP mobile */
const BAD_KEY_MAX = 50;
/* Compte créé par e-mail et mot de passe puis jamais confirmé par Google : la 1re connexion Google (adresse vérifiée par Google) reprend la main. Mot de passe et anciennes clés sont effacés, pour qu'un tiers qui aurait inscrit cette adresse avant son propriétaire n'y garde aucun accès. */
async function googleClaim(env, x, prefix) {
  if (x.verified) return;
  x.verified = true; delete x.pw;
  for (const s of x.sessions || []) await env.KV.delete(prefix + s);
  if (x.kh) await env.KV.delete(prefix + x.kh);
  x.sessions = []; x.kh = "";
}
async function keyLocked(env, name, ip) { return (parseInt((await env.KV.get("rl:" + name + ":" + ip)) || "0", 10) || 0) >= BAD_KEY_MAX; }
function urlOk(u) { try { const x = new URL(u); return (x.protocol === "https:" || x.protocol === "http:") && /\./.test(x.hostname) && u.length <= LIM.url; } catch (e) { return false; } }
const host = (u) => { try { return new URL(u).hostname.toLowerCase().replace(/^www\./, ""); } catch (e) { return ""; } };
const pick = (a, allowed, max) => (Array.isArray(a) ? [...new Set(a.filter((x) => allowed.includes(x)))].slice(0, max) : []);

/* Renvoie {data} ou {error:"champ"} ; `partial` = modification (seuls les champs envoyés sont contrôlés). */
function readCompany(b, partial) {
  const o = {}, has = (k) => !partial || b[k] !== undefined;
  if (has("name")) { o.name = str(b.name, LIM.name); if (o.name.length < 2) return { error: "name" }; }
  /* À l'inscription, seuls le nom, le contact, l'e-mail et le mot de passe sont demandés : le reste se complète ensuite dans l'espace (vide admis seulement à la création). */
  const late = (k) => !partial && (b[k] === undefined || b[k] === "" || (Array.isArray(b[k]) && !b[k].length));
  if (has("legal")) { if (late("legal")) o.legal = ""; else { if (!LEGAL.includes(b.legal)) return { error: "legal" }; o.legal = b.legal; } }
  if (has("register")) { o.register = str(b.register, LIM.reg).toUpperCase(); if (o.register && !/^(HRA|HRB|GNR|PR|VR)\s?\d{1,7}(\s?[A-Z]{1,3})?$/.test(o.register)) return { error: "register" }; }
  if (has("court")) o.court = str(b.court, LIM.court);
  if (has("chamber")) { if (late("chamber")) o.chamber = ""; else { if (!CHAMBERS.includes(b.chamber)) return { error: "chamber" }; o.chamber = b.chamber; } }
  if (has("street")) { o.street = str(b.street, LIM.street); if (!(late("street") && !o.street) && o.street.length < 3) return { error: "street" }; }
  if (has("zip")) { o.zip = str(b.zip, 5); if (!(late("zip") && !o.zip) && !LIM.zip.test(o.zip)) return { error: "zip" }; }
  if (has("city")) { o.city = str(b.city, LIM.city); if (!(late("city") && !o.city) && o.city.length < 2) return { error: "city" }; }
  if (has("website")) { o.website = str(b.website, LIM.url); if (!(late("website") && !o.website) && !urlOk(o.website)) return { error: "website" }; }
  if (has("sector")) o.sector = str(b.sector, LIM.sector);
  if (has("about")) o.about = str(b.about, LIM.about);
  if (has("occupations")) { o.occupations = pick(b.occupations, OCCUPATIONS, OCCUPATIONS.length); if (!o.occupations.length && !late("occupations")) return { error: "occupations" }; }
  if (has("support")) o.support = pick(b.support, SUPPORT, SUPPORT.length);
  if (has("firstName")) { o.firstName = str(b.firstName, LIM.first); if (o.firstName.length < 1) return { error: "firstName" }; }
  if (has("lastName")) { o.lastName = str(b.lastName, LIM.last); if (o.lastName.length < 1) return { error: "lastName" }; }
  if (has("role")) o.role = str(b.role, LIM.role);
  if (has("email")) { o.email = str(b.email, LIM.email).toLowerCase(); if (!emailOk(o.email)) return { error: "email" }; }
  return { data: o };
}
/* Indices pour l'équipe : l'e-mail est-il sur le domaine du site ? Messagerie gratuite ? Immatriculation fournie ? */
function checks(c) {
  const d = (c.email || "").split("@")[1] || "", h = host(c.website || "");
  return { emailMatchesWebsite: !!d && !!h && (d === h || d.endsWith("." + h) || h.endsWith("." + d)), freeMail: FREEMAIL.includes(d), hasRegister: !!c.register };
}
const CRITICAL = ["name", "register", "court", "website", "email"];

/* ---------- Stockage ---------- */
const meta = (c) => ({ s: c.status, t: c.createdAt });
const save = (env, c) => env.KV.put("c:" + c.id, JSON.stringify(c), { metadata: meta(c) });
async function load(env, id) { if (!/^[0-9a-f]{20}$/.test(id)) return null; const raw = await env.KV.get("c:" + id); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
const keyHash = (env, k) => sha256("k|" + k + (env.SECRET || ""));
const emailHash = (env, e) => sha256("e|" + e + (env.SECRET || ""));
const ipOf = async (req, env) => (await sha256((req.headers.get("CF-Connecting-IP") || "0") + "|" + (env.SECRET || ""))).slice(0, 16);
async function limit(env, key, max, windowSec) {
  const k = "rl:" + key, n = parseInt((await env.KV.get(k)) || "0", 10) || 0;
  if (n >= max) return false; await env.KV.put(k, String(n + 1), { expirationTtl: Math.max(60, windowSec) }); return true;
}
async function readJson(req, max = MAX_BODY) {
  const len = parseInt(req.headers.get("Content-Length") || "0", 10); if (len > max) return { tooBig: true };
  const text = await req.text(); if (text.length > max) return { tooBig: true };
  try { const b = JSON.parse(text || "{}"); return b && typeof b === "object" && !Array.isArray(b) ? { body: b } : { bad: true }; } catch (e) { return { bad: true }; }
}
async function isAdmin(req, env) {
  const key = req.headers.get("X-Admin-Key") || ""; if (!env.ADMIN_KEY || !key) return false;
  return (await sha256("a|" + key)) === (await sha256("a|" + env.ADMIN_KEY));
}
const bearer = (req) => { const m = /^Bearer ([0-9a-f]{48})$/.exec(req.headers.get("Authorization") || ""); return m ? m[1] : ""; };
async function me(req, env) {
  const k = bearer(req); if (!k) return null;
  const id = await env.KV.get("k:" + (await keyHash(env, k))); return id ? load(env, id) : null;
}
/* Vue renvoyée à l'entreprise : jamais les hachages internes ni les notes de l'équipe. */
function ownView(c) { const { kh, eh, notes, pw, sessions, ...rest } = c; return { ...rest, decision: c.status === "rejected" || c.status === "suspended" ? (notes || []).slice(-1)[0]?.note || "" : "" }; }

async function scan(env) {
  const out = []; let cursor; let n = 0;
  do { const r = await env.KV.list({ prefix: "c:", cursor, limit: 1000 }); out.push(...r.keys); cursor = r.list_complete ? null : r.cursor; n++; } while (cursor && n < 20);
  return out;
}
async function remove(env, c) { await env.KV.delete("c:" + c.id); await env.KV.delete("k:" + c.kh); for (const x of c.sessions || []) await env.KV.delete("k:" + x); if (c.eh) await env.KV.delete("e:" + c.eh); }
async function purge(env) {
  let deleted = 0; const limitTs = now() - RETAIN.rejected * 86400000;
  for (const k of await scan(env)) { if (k.metadata && k.metadata.s === "rejected") { const c = await load(env, k.name.slice(2)); if (c && (c.updatedAt || c.createdAt) < limitTs) { await remove(env, c); deleted++; } } }
  return { deleted };
}


/* ---------- Offres de formation ---------- */
function minPay(start) { const y = +String(start).slice(0, 4), ys = Object.keys(MIN_PAY).map(Number).sort(); return MIN_PAY[Math.min(Math.max(y, ys[0]), ys[ys.length - 1])]; }
const monthNow = () => new Date().toISOString().slice(0, 7);
function readOffer(b, c, partial, prev) {
  const o = {}, has = (k) => !partial || b[k] !== undefined;
  if (has("occupation")) { if (!OCCUPATIONS.includes(b.occupation) || !(c.occupations || []).includes(b.occupation)) return { error: "occupation" }; o.occupation = b.occupation; }
  if (has("start")) { const st = str(b.start, 7); if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(st) || st < monthNow() || st > String(new Date().getUTCFullYear() + 3) + "-12") return { error: "start" }; o.start = st; }
  if (has("places")) { if (!Number.isInteger(b.places) || b.places < 1 || b.places > 50) return { error: "places" }; o.places = b.places; }
  if (has("german")) { if (!GERMAN.includes(b.german)) return { error: "german" }; o.german = b.german; }
  if (has("city")) { o.city = str(b.city, LIMO.city); if (o.city.length < 2) return { error: "city" }; }
  if (has("tariff")) o.tariff = b.tariff === true;
  if (has("pay")) { if (!Array.isArray(b.pay) || !b.pay.every((x) => Number.isInteger(x) && x >= 0 && x <= 5000)) return { error: "pay" }; o.pay = b.pay; }
  if (has("description")) { o.description = str(b.description, LIMO.desc); if (o.description.length < 30) return { error: "description" }; }
  if (has("requirements")) o.requirements = str(b.requirements, LIMO.req);
  if (has("applyUrl")) { o.applyUrl = str(b.applyUrl, LIM.url); if (o.applyUrl && !(urlOk(o.applyUrl) && /^https:/.test(o.applyUrl))) return { error: "applyUrl" }; }
  if (has("applyEmail")) { o.applyEmail = str(b.applyEmail, LIM.email).toLowerCase(); if (o.applyEmail && !emailOk(o.applyEmail)) return { error: "applyEmail" }; }
  /* Contrôles d'ensemble sur l'offre telle qu'elle sera enregistrée */
  const m = { ...(prev || {}), ...o };
  const years = Math.ceil((DURATION[m.occupation] || 36) / 12);
  if (!Array.isArray(m.pay) || m.pay.length !== years) return { error: "pay" };
  for (let i = 1; i < m.pay.length; i++) if (m.pay[i] < m.pay[i - 1]) return { error: "pay_order" };
  if (!NO_MIN_PAY.includes(m.occupation) && !m.tariff) { const mp = minPay(m.start); if (m.pay.some((x, i) => x < mp[Math.min(i, 3)])) return { error: "pay_min", min: mp.slice(0, years) }; }
  return { data: o };
}
const offerMeta = (f) => ({ s: f.status, c: f.companyId, o: f.occupation, st: f.start });
const saveOffer = (env, f) => env.KV.put("f:" + f.id, JSON.stringify(f), { metadata: offerMeta(f) });
async function loadOffer(env, id) { if (!/^[0-9a-f]{20}$/.test(id)) return null; const raw = await env.KV.get("f:" + id); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
async function scanOffers(env, filter) {
  const out = []; let cursor; let n = 0;
  do { const r = await env.KV.list({ prefix: "f:", cursor, limit: 1000 }); for (const k of r.keys) if (!filter || (k.metadata && filter(k.metadata))) out.push(k); cursor = r.list_complete ? null : r.cursor; n++; } while (cursor && n < 20);
  return out;
}
/* Fiche publique de l'entreprise : jamais l'e-mail ni le nom du contact. */
const publicCompany = (c) => ({ name: c.name, city: c.city, website: c.website, chamber: c.chamber, sector: c.sector || "", about: c.about || "", support: c.support || [], verifiedAt: c.verifiedAt || null });
const publicOffer = (f, c) => { const { notes, companyId, ...rest } = f; return { ...rest, company: publicCompany(c) }; };
async function removeOffersOf(env, companyId) { for (const k of await scanOffers(env, (m) => m.c === companyId)) await env.KV.delete(k.name); }

/* ---------- Compte candidat et candidatures ---------- */
/* Coordonnées dans un texte libre : e-mail, ou numéro de téléphone (au moins 9 chiffres, séparateurs simples) ; une suite d'années (2019-2021-2022) n'en est pas un.
   Avant l'étape d'entretien, les échanges passent par Kova : on ne laisse pas passer les coordonnées par un texte libre. */
function hasContact(t) {
  t = String(t || ""); /* les gardes évitent un coût quadratique des expressions sur les textes longs sans @ ni [at] */
  if ((t.includes("@") && /[^\s@]@[^\s@]+\.[a-z]{2,}/i.test(t)) || (/\[at\]|\(at\)/i.test(t) && /[\w.-]\s*(?:\[at\]|\(at\))\s*[\w-]/i.test(t))) return true;
  const m = t.match(/\+?\(?\d(?:[ .\-/()]?\d){8,}/g) || [];
  return m.some((x) => !x.replace(/[^\d]+/g, " ").trim().split(" ").every((g) => /^(19|20)\d{2}$/.test(g)));
}
function readCandidate(b, partial, lenient) {
  const o = {}, has = (k) => !partial || b[k] !== undefined;
  const free = (v, max, field) => { const t = str(v, max); return !lenient && hasContact(t) ? { err: field } : { t }; };
  if (has("firstName")) { o.firstName = str(b.firstName, LIM.first); if (!o.firstName) return { error: "firstName" }; if (!lenient && hasContact(o.firstName)) return { error: "firstName", code: "contact_in_text" }; }
  if (has("lastName")) { o.lastName = str(b.lastName, LIM.last); if (!o.lastName) return { error: "lastName" }; if (!lenient && hasContact(o.lastName)) return { error: "lastName", code: "contact_in_text" }; }
  if (has("email")) { o.email = str(b.email, LIM.email).toLowerCase(); if (!emailOk(o.email)) return { error: "email" }; }
  /* Pays, nationalité et niveau d'allemand : facultatifs à l'inscription, à compléter ensuite dans l'espace */
  if (has("country")) { o.country = String(b.country == null ? "" : b.country).trim().toUpperCase(); if (o.country && !/^[A-Z]{2}$/.test(o.country)) return { error: "country" }; }
  if (has("nationality")) { o.nationality = String(b.nationality == null ? "" : b.nationality).trim().toUpperCase(); if (o.nationality && !/^[A-Z]{2}$/.test(o.nationality)) return { error: "nationality" }; }
  if (has("german")) { const g = b.german == null ? "" : b.german; if (g !== "" && !CAND_GERMAN.includes(g)) return { error: "german" }; o.german = g; }
  if (has("occupations")) o.occupations = pick(b.occupations, OCCUPATIONS, OCCUPATIONS.length);
  /* Métier principal (parmi les métiers choisis ; les autres sont secondaires) et langue du CV : facultatifs */
  if (has("mainOccupation")) { const m = b.mainOccupation == null ? "" : b.mainOccupation; if (m !== "" && !OCCUPATIONS.includes(m)) return { error: "mainOccupation" }; o.mainOccupation = m; }
  if (has("cvLang")) { const l = b.cvLang == null ? "" : b.cvLang; if (!["", "fr", "de", "en"].includes(l)) return { error: "cvLang" }; o.cvLang = l; }
  if (has("about")) { const f = free(b.about, 1000, "about"); if (f.err) return { error: f.err, code: "contact_in_text" }; o.about = f.t; }
  if (has("cvUrl")) { o.cvUrl = str(b.cvUrl, LIM.url); if (o.cvUrl && !(urlOk(o.cvUrl) && /^https:/.test(o.cvUrl))) return { error: "cvUrl" }; if (!lenient && o.cvUrl && (/[\w.+-]+(?:@|%40)[\w-]+\.[a-z]{2,}|mailto:|tel:/i.test(o.cvUrl) || /[?&#](?:e-?mail|mail|tel|phone|mobile|whatsapp)=/i.test(o.cvUrl))) return { error: "cvUrl", code: "contact_in_text" }; }
  /* CV complet (tout est facultatif) */
  if (has("birthDate")) { const d = str(b.birthDate, 10), y = +d.slice(0, 4); if (d && !(/^\d{4}-\d{2}-\d{2}$/.test(d) && y >= 1940 && y <= new Date().getUTCFullYear() - 14 && !isNaN(Date.parse(d)))) return { error: "birthDate" }; o.birthDate = d; }
  if (has("city")) { o.city = str(b.city, 80); if (!lenient && hasContact(o.city)) return { error: "city", code: "contact_in_text" }; }
  if (has("birthPlace")) { o.birthPlace = str(b.birthPlace, 80); if (!lenient && hasContact(o.birthPlace)) return { error: "birthPlace", code: "contact_in_text" }; }
  if (has("address")) o.address = str(b.address, 120);
  if (has("interests")) { const f = free(b.interests, 200, "interests"); if (f.err) return { error: f.err, code: "contact_in_text" }; o.interests = f.t; }
  if (has("certStatus")) { const c = b.certStatus == null ? "" : b.certStatus; if (!["", "todo", "progress", "recognised"].includes(c)) return { error: "certStatus" }; o.certStatus = c; }
  if (has("phone")) { const p = str(b.phone, 30); if (p && !/^\+?[0-9 ()./-]{6,30}$/.test(p)) return { error: "phone" }; o.phone = p; }
  if (has("availability")) { const a = str(b.availability, 7); if (a && !/^\d{4}-(0[1-9]|1[0-2])$/.test(a)) return { error: "availability" }; o.availability = a; }
  if (has("license")) { const l = b.license == null ? "" : b.license; if (!["", "no", "B", "other"].includes(l)) return { error: "license" }; o.license = l; }
  if (has("skills")) { const f = free(b.skills, 300, "skills"); if (f.err) return { error: f.err, code: "contact_in_text" }; o.skills = f.t; }
  if (has("photo")) { const ph = typeof b.photo === "string" ? b.photo : ""; if (ph && !(ph.length <= 60000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(ph))) return { error: "photo" }; o.photo = ph; }
  if (has("langs")) o.langs = rows(b.langs, 6, (r) => { const l = str(r.l, 30), v = CV_LVL.includes(r.v) ? r.v : ""; return l && v ? { l, v } : null; });
  if (has("edu")) o.edu = rows(b.edu, 5, (r) => { const t = str(r.t, 100); if (!t) return null; const d = { t, s: str(r.s, 100), p: str(r.p, 40) }; /* reconnaissance du diplôme : facultative, ajoutée seulement si fournie */ if (EDU_RECOG.includes(r.recog) && r.recog) d.recog = r.recog; const rr = str(r.recogRef, 80); if (rr) d.recogRef = rr; const rd = str(r.recogDate, 7); if (/^\d{4}-(0[1-9]|1[0-2])$/.test(rd)) d.recogDate = rd; return d; });
  if (has("exp")) o.exp = rows(b.exp, 5, (r) => { const t = str(r.r, 100); return t ? { r: t, o: str(r.o, 100), p: str(r.p, 40), d: str(r.d, 300) } : null; });
  if (!lenient && has("exp") && o.exp.some((e) => hasContact(e.d) || hasContact(e.r) || hasContact(e.o) || hasContact(e.p))) return { error: "exp", code: "contact_in_text" };
  if (!lenient && has("edu") && o.edu.some((e) => [e.t, e.s, e.p, e.recogRef].some((x) => x && hasContact(x)))) return { error: "edu", code: "contact_in_text" };
  if (!lenient && has("langs") && o.langs.some((x) => hasContact(x.l))) return { error: "langs", code: "contact_in_text" };
  return { data: o };
}
const EDU_RECOG = ["", "todo", "progress", "recognised", "notneeded"];
const CV_LVL = ["native", "A1", "A2", "B1", "B2", "C1", "C2"];
const rows = (a, max, f) => (Array.isArray(a) ? a.slice(0, max).map((r) => (r && typeof r === "object" ? f(r) : null)).filter(Boolean) : []);
/* Mot de passe candidat : PBKDF2-SHA256 (100 000 itérations, sel aléatoire), jamais stocké en clair. */
const b64 = (u) => btoa(String.fromCharCode(...u)), unb64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
async function pwHash(pw, salt) { const k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]); return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, k, 256)); }
async function pwMake(pw) { const salt = crypto.getRandomValues(new Uint8Array(16)); return { s: b64(salt), h: b64(await pwHash(pw, salt)) }; }
async function pwCheck(pw, rec) {
  const a = await pwHash(pw, rec ? unb64(rec.s) : new Uint8Array(16)); if (!rec) return false;
  const b = unb64(rec.h); let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0;
}
const pwOk = (p) => typeof p === "string" && p.length >= 8 && p.length <= 128;
/* ---------- Connexion avec Google : le jeton (JWT RS256) est vérifié ici avec les clés publiques de Google ; aucun code secret n'est utilisé ---------- */
const GOOGLE_CLIENT_ID = "158022581063-bhe1bjm1nmq4qv3aj8m1cnf33r1jbsul.apps.googleusercontent.com";   /* identifiant public (réglage GOOGLE_CLIENT_ID pour le remplacer) */
const b64u = (t) => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(t.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const b64uText = (t) => new TextDecoder().decode(b64u(t));
/* Clés publiques de Google (JWKS), gardées 1 h en KV ; env.GOOGLE_JWKS permet de les injecter pour les tests. */
async function googleKeys(env, refresh) {
  if (env.GOOGLE_JWKS) { try { return JSON.parse(env.GOOGLE_JWKS).keys; } catch (e) { return null; } }
  if (!refresh) { const hit = await env.KV.get("gk:jwks"); if (hit) { try { return JSON.parse(hit).keys; } catch (e) { /* on retélécharge */ } } }
  try {
    const r = await fetch("https://www.googleapis.com/oauth2/v3/certs"); if (!r.ok) return null;
    const j = await r.json(); if (!j || !Array.isArray(j.keys)) return null;
    await env.KV.put("gk:jwks", JSON.stringify({ keys: j.keys }), { expirationTtl: 3600 }); return j.keys;
  } catch (e) { return null; }
}
/* -> { email, given, family } ou null (signature, émetteur, destinataire, date et e-mail vérifié contrôlés) */
async function readGoogleToken(env, credential) {
  const cred = String(credential || ""), parts = cred.split("."); if (cred.length > 4096 || parts.length !== 3) return null;
  let head, pay; try { head = JSON.parse(b64uText(parts[0])); pay = JSON.parse(b64uText(parts[1])); } catch (e) { return null; }
  if (!head || head.alg !== "RS256" || typeof head.kid !== "string" || !pay || typeof pay !== "object") return null;
  let jwk = null;
  for (const refresh of [false, true]) { const keys = await googleKeys(env, refresh); jwk = keys && keys.find((k) => k.kid === head.kid && k.kty === "RSA"); if (jwk || env.GOOGLE_JWKS) break; }
  if (!jwk) return null;
  try {
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64u(parts[2]), enc.encode(parts[0] + "." + parts[1])))) return null;
  } catch (e) { return null; }
  const t = Math.floor(now() / 1000);
  if (pay.aud !== (env.GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID) || !["https://accounts.google.com", "accounts.google.com"].includes(pay.iss) || !(pay.exp > t) || (pay.iat && pay.iat > t + 300)) return null;
  if ((pay.email_verified !== true && pay.email_verified !== "true") || typeof pay.email !== "string") return null;
  const email = pay.email.trim().toLowerCase(); if (!emailOk(email)) return null;
  const local = email.split("@")[0];
  return { email, given: str(pay.given_name || pay.name || local, LIM.first), family: str(pay.family_name || "", LIM.last) || "-" };
}
const candKeyHash = (env, k) => sha256("ck|" + k + (env.SECRET || ""));
async function loadCand(env, id) { if (!/^[0-9a-f]{20}$/.test(id)) return null; const raw = await env.KV.get("u:" + id); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
const saveCand = (env, u) => env.KV.put("u:" + u.id, JSON.stringify(u));
async function candMe(req, env) { const k = bearer(req); if (!k) return null; const id = await env.KV.get("ck:" + (await candKeyHash(env, k))); return id ? loadCand(env, id) : null; }
const candView = (u) => { const { kh, eh, pw, sessions, ...rest } = u; return rest; };
/* Profil transmis à une entreprise qui a reçu la candidature */
const CONTACT_OPEN = ["interview", "contract", "visa", "arrived"]; /* étapes où les coordonnées (e-mail, téléphone, adresse) sont transmises ; avant, tout passe par la messagerie Kova */
/* Étapes autorisées : on ne saute pas l'entretien (sinon une entreprise débloquerait les coordonnées sans entretien) ; « refusé » et « arrivé » sont finales */
const NEXT_STATUS = { received: ["interview", "rejected"], interview: ["contract", "rejected"], contract: ["visa", "rejected"], visa: ["arrived", "rejected"], arrived: [], rejected: [] };
const CV_FIELDS = ["firstName", "lastName", "country", "nationality", "german", "about", "cvUrl", "birthDate", "birthPlace", "city", "interests", "certStatus", "langs", "edu", "exp", "skills", "license", "availability", "occupations", "mainOccupation", "cvLang"];
/* Contenu du CV vu par l'entreprise : le CV figé à l'envoi (a.cv) s'il existe, sinon le profil en direct (anciennes candidatures).
   Téléphone et adresse viennent toujours du profil actuel et seulement aux étapes de CONTACT_OPEN ; jamais dans le CV figé. */
const candForEmployer = (u, a) => {
  if (!u) return null;
  const s = a && a.cv && a.cv.d ? a.cv.d : u, open = !!(a && CONTACT_OPEN.includes(a.status));
  return { firstName: s.firstName, lastName: s.lastName, email: open ? u.email : "", country: s.country, nationality: s.nationality, german: s.german, about: s.about || "", cvUrl: s.cvUrl || "", birthDate: s.birthDate || "", birthPlace: s.birthPlace || "", city: s.city || "", interests: s.interests || "", certStatus: s.certStatus || "", langs: s.langs || [], edu: s.edu || [], exp: s.exp || [], skills: s.skills || "", license: s.license || "", availability: s.availability || "", occupations: s.occupations || [], mainOccupation: s.mainOccupation || "", cvLang: s.cvLang || "",
    photo: "", hasPhoto: s === u ? !!u.photo : !!(a.cv && a.cv.photoRef), cvAt: s === u ? 0 : a.cv.at, phone: open ? u.phone || "" : "", address: open ? u.address || "" : "" };
};
/* ---- CV figé par candidature, versions du profil (5 au plus) et photos : stockage borné ----
   Clés : cv:<candidat> = versions ; ph:<candidat>:<empreinte> = photo (une seule copie, référencée par les versions et les candidatures). */
const MAX_CV_VERSIONS = 5;
const phKey = (cid, ref) => "ph:" + cid + ":" + ref;
async function cvCapture(env, u) {
  const d = {}; for (const k of CV_FIELDS) if (u[k] !== undefined) d[k] = u[k];
  let photoRef = ""; if (u.photo) { photoRef = (await sha256("ph|" + u.photo)).slice(0, 16); if (!(await env.KV.get(phKey(u.id, photoRef)))) await env.KV.put(phKey(u.id, photoRef), u.photo); }
  return { d, photoRef, hash: (await sha256("cv|" + JSON.stringify(d) + "|" + photoRef)).slice(0, 16) };
}
async function loadVersions(env, id) { const raw = await env.KV.get("cv:" + id); try { const o = raw ? JSON.parse(raw) : null; return o && Array.isArray(o.items) ? o.items : []; } catch (e) { return []; } }
/* Supprime les photos que ni une version ni une candidature de ce candidat ne référence */
async function gcPhotos(env, cid) {
  const keep = new Set(); for (const it of await loadVersions(env, cid)) if (it.photoRef) keep.add(it.photoRef);
  for (const k of await scanApps(env, (x) => x.u === cid)) { const a = await loadApp(env, k.name.slice(2)); if (a && a.cv && a.cv.photoRef) keep.add(a.cv.photoRef); }
  let cursor; do { const r = await env.KV.list({ prefix: "ph:" + cid + ":", cursor }); for (const k of r.keys) if (!keep.has(k.name.split(":")[2])) await env.KV.delete(k.name); cursor = r.list_complete ? null : r.cursor; } while (cursor);
}
/* Enregistre le profil comme nouvelle version, seulement s'il a changé depuis la dernière */
async function addVersion(env, u) {
  const cap = await cvCapture(env, u), items = await loadVersions(env, u.id);
  if (items[0] && items[0].hash === cap.hash) return { created: false, id: cap.hash };
  const next = [{ id: cap.hash, at: now(), hash: cap.hash, photoRef: cap.photoRef, d: cap.d }, ...items.filter((x) => x.id !== cap.hash)].slice(0, MAX_CV_VERSIONS);
  await env.KV.put("cv:" + u.id, JSON.stringify({ items: next })); await gcPhotos(env, u.id);
  return { created: true, id: cap.hash };
}
async function removeCvData(env, cid) { await env.KV.delete("cv:" + cid); let cursor; do { const r = await env.KV.list({ prefix: "ph:" + cid + ":", cursor }); for (const k of r.keys) await env.KV.delete(k.name); cursor = r.list_complete ? null : r.cursor; } while (cursor); }
async function candForApp(env, a) { const u = await loadCand(env, a.candidateId); return u ? candForEmployer(u, a) : null; }
/* Photo d'une candidature, servie à part (les listes restent légères) : celle du CV figé, sinon celle du profil pour les anciennes candidatures */
async function photoForApp(env, a) {
  if (a.cv) return a.cv.photoRef ? (await env.KV.get(phKey(a.candidateId, a.cv.photoRef))) || "" : "";
  const u = await loadCand(env, a.candidateId); return (u && u.photo) || "";
}
const appMeta = (a) => ({ s: a.status, c: a.companyId, u: a.candidateId, f: a.offerId, t: a.updatedAt });
const saveApp = (env, a) => env.KV.put("a:" + a.id, JSON.stringify(a), { metadata: appMeta(a) });
/* ---- Messagerie KOVA (candidat <-> entreprise), ouverte seulement après acceptation par l'entreprise ---- */
const MSG_STATUSES = ["interview", "contract", "visa"];
const kovaOn = (env) => !!(env.KOVA_API_URL && env.KOVA_HMAC_KEY_ID && env.KOVA_HMAC_SECRET);
const msgOpen = (env, a) => kovaOn(env) && MSG_STATUSES.includes(a.status);
async function hmacHex(secret, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
/* Appel signé vers KOVA (même chaîne signée que integrations/cloudflare-worker/src/hmac.ts) */
async function kovaCall(env, path, payload) {
  const body = payload === undefined ? "" : JSON.stringify(payload), ts = String(Math.floor(now() / 1000));
  const n = new Uint8Array(16); crypto.getRandomValues(n); const nonce = hex(n);
  const sig = await hmacHex(env.KOVA_HMAC_SECRET, ["KOVA-HMAC-SHA256", ts, nonce, "POST", path, await sha256(body)].join("\n"));
  const res = await fetch(new URL(path, env.KOVA_API_URL).toString(), {
    method: "POST", body: body || undefined, signal: AbortSignal.timeout(10000),
    headers: { "content-type": "application/json", "x-kova-key-id": env.KOVA_HMAC_KEY_ID, "x-kova-timestamp": ts, "x-kova-nonce": nonce, "x-kova-signature": sig },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error("kova_" + res.status);
  return data;
}
const kovaId = (a) => "ausb-" + a.id;
/* ---- CV et Kova : LIMITATION VOLONTAIRE (décision de RT, 12/12/2026). L'API Kova (voie signée pour CheckMyVisa) n'offre que « invitations » et « close » ;
   les pièces jointes passent par des routes de session utilisateur, dans une conversation qui n'existe qu'à l'étape entretien. Il n'y a donc AUCUN envoi automatique
   du CV vers Kova : l'entreprise voit le CV figé dans CheckMyVisa dès la candidature, et le candidat joint lui-même son PDF dans Kova à l'entretien.
   Ci-dessous, seulement un descriptif inerte (kovaPackage, sans coordonnées) et un point d'extension désactivé : aucun appel réseau, aucune route. */
const kovaCvOn = (env) => env.KOVA_CV_ATTACH === "1"; /* absent = désactivé */
function kovaPackage(a) {
  if (!a || !a.cv) return null;
  const d = a.cv.d || {}, safe = {}; for (const k of CV_FIELDS) if (k in d && !["email", "phone", "address", "photo"].includes(k)) safe[k] = d[k];
  return { v: 1, agreementId: kovaId(a), applicationId: a.id, cvHash: a.cv.hash, cvAt: a.cv.at, cvLang: d.cvLang || "", hasPhoto: !!a.cv.photoRef, cv: safe };
}
async function kovaAttachCv(env, a) {
  if (!kovaCvOn(env)) return { sent: false, reason: "disabled" };
  if (!kovaOn(env)) return { sent: false, reason: "kova_not_configured" };
  return { sent: false, reason: "not_supported_by_kova" }; /* volontaire : Kova n'a pas de route signée pour les pièces jointes ; rien n'est envoyé */
}
/* Ferme la conversation (refus, retrait, arrivée, suppression de compte) ; sans effet si elle n'a jamais été ouverte */
async function kovaClose(env, a) {
  if (!kovaOn(env) || !a || !a.kova) return;
  try { await kovaCall(env, "/v1/integrations/checkmyvisa/agreements/" + encodeURIComponent(kovaId(a)) + "/close"); } catch (e) { /* meilleur effort : le lien expire de toute façon */ }
  await env.KV.delete("kl:" + a.id + ":candidate"); await env.KV.delete("kl:" + a.id + ":company");
}
/* Lien d'invitation pour UNE personne. KOVA exige les deux rôles à chaque appel et révoque les liens non utilisés :
   on garde donc l'autre lien à usage unique en KV (1 h au plus) pour ne pas le révoquer avant qu'il serve. */
async function kovaLink(env, a, role, cand, comp, lang) {
  const stored = await env.KV.get("kl:" + a.id + ":" + role);
  if (stored) { await env.KV.delete("kl:" + a.id + ":" + role); return stored; }
  const other = role === "candidate" ? "company" : "candidate";
  const initial = (cand.lastName || "").trim().slice(0, 1);
  const r = await kovaCall(env, "/v1/integrations/checkmyvisa/invitations", {
    agreementId: kovaId(a), module: "ausbildung", ttlHours: 72,
    participants: [
      { externalUserId: "cand:" + cand.id, displayName: (String(cand.firstName || "").trim().slice(0, 40) + (initial ? " " + initial + "." : "")) || "Candidat", role: "candidate", locale: role === "candidate" ? lang : "en" },
      { externalUserId: "comp:" + comp.id, displayName: String(comp.name || "Entreprise").slice(0, 60), role: "company", locale: role === "company" ? lang : "de" },
    ],
  });
  const links = {}; for (const i of (r && r.invitations) || []) links[i.externalUserId] = i.url;
  const mine = links[(role === "candidate" ? "cand:" : "comp:") + (role === "candidate" ? cand.id : comp.id)], theirs = links[(other === "candidate" ? "cand:" : "comp:") + (other === "candidate" ? cand.id : comp.id)];
  if (!mine) throw new Error("kova_no_link");
  if (theirs) await env.KV.put("kl:" + a.id + ":" + other, theirs, { expirationTtl: 3600 });
  if (!a.kova) { a.kova = true; await saveApp(env, a); }
  return mine;
}
const safeLang = (u) => { const l = u.searchParams.get("lang") || ""; return /^[a-z]{2}(-[A-Z]{2})?$/.test(l) ? l : "en"; };
async function messengerRoute(req, env, a, role, lang) {
  if (!msgOpen(env, a)) return fail(req, env, 403, "messenger_closed");
  const [cand, comp] = await Promise.all([loadCand(env, a.candidateId), load(env, a.companyId)]);
  if (!cand || !comp) return fail(req, env, 404, "not_found");
  try { return json(req, env, { ok: true, url: await kovaLink(env, a, role, cand, comp, lang) }); }
  catch (e) { return fail(req, env, 502, "messenger_unavailable"); }
}
async function loadApp(env, id) { if (!/^[0-9a-f]{20}$/.test(id)) return null; const raw = await env.KV.get("a:" + id); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
async function scanApps(env, filter) {
  const out = []; let cursor; let n = 0;
  do { const r = await env.KV.list({ prefix: "a:", cursor, limit: 1000 }); for (const k of r.keys) if (!filter || (k.metadata && filter(k.metadata))) out.push(k); cursor = r.list_complete ? null : r.cursor; n++; } while (cursor && n < 20);
  return out;
}
function step(a, status, by) { a.status = status; a.updatedAt = now(); (a.history = a.history || []).push({ ts: now(), status, by }); a.history = a.history.slice(-30); }
async function purgeApps(env) {
  let deleted = 0; const lim = now() - RETAIN.closedApps * 86400000, cids = new Set();
  for (const k of await scanApps(env, (x) => (x.s === "rejected" || x.s === "withdrawn") && x.t < lim)) { await env.KV.delete(k.name); deleted++; if (k.metadata && k.metadata.u) cids.add(k.metadata.u); }
  for (const x of cids) await gcPhotos(env, x);
  return { deleted };
}

async function handleCandidates(req, env, path, m, ip, url) {
  let r;
  if (path === "/emp/candidates" && m === "POST") {
    if (!(await limit(env, "creg:" + ip, 5, 3600))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const b = r.body; if (b.consent !== true) return fail(req, env, 400, "consent");
    if (typeof b.sid !== "string" || !/^cand-[0-9a-f]{16}$/.test(b.sid)) return fail(req, env, 400, "sid");
    const v = readCandidate({ occupations: [], about: "", cvUrl: "", ...b }, false); if (v.error) return fail(req, env, 400, v.code || "invalid", { field: v.error });
    if (!pwOk(b.password)) return fail(req, env, 400, "invalid", { field: "password" });
    /* La clé d'accès est aléatoire (jamais déduite du sid). Une relance de la même demande (double clic) doit présenter le même e-mail et le même mot de passe ; elle reçoit alors une nouvelle clé valable. */
    const id = (await sha256("uid|" + b.sid + (env.SECRET || ""))).slice(0, 20);
    const eh = await sha256("ue|" + v.data.email + (env.SECRET || "")), existing = await loadCand(env, id);
    if (existing) {
      if (existing.eh !== eh || !(await pwCheck(b.password, existing.pw))) return fail(req, env, 409, "email_taken");
      const k = hex(crypto.getRandomValues(new Uint8Array(24))), kh2 = await candKeyHash(env, k);
      existing.sessions = [...(existing.sessions || []), kh2]; while (existing.sessions.length > 5) await env.KV.delete("ck:" + existing.sessions.shift());
      await env.KV.put("ck:" + kh2, id); existing.updatedAt = now(); await saveCand(env, existing);
      return json(req, env, { ok: true, id, accessKey: k });
    }
    const taken = await env.KV.get("ue:" + eh);
    if (taken && taken !== id) return fail(req, env, 409, "email_taken");
    const accessKey = hex(crypto.getRandomValues(new Uint8Array(24))), kh = await candKeyHash(env, accessKey);
    await env.KV.put("ue:" + eh, id); await saveCand(env, { id, createdAt: now(), updatedAt: now(), kh, eh, pw: await pwMake(b.password), ...v.data }); await env.KV.put("ck:" + kh, id);
    return json(req, env, { ok: true, id, accessKey }, 201);
  }
  if (path === "/emp/cand/login" && m === "POST") {
    if (!(await limit(env, "clog:" + ip, 20, 900))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const email = str(r.body.email, LIM.email).toLowerCase(), password = typeof r.body.password === "string" ? r.body.password.slice(0, 128) : "";
    if (!emailOk(email) || !password) return fail(req, env, 401, "login");
    const eh = await sha256("ue|" + email + (env.SECRET || ""));
    if (!(await limit(env, "clogm:" + eh, 10, 900))) return fail(req, env, 429, "rate");
    const uid = await env.KV.get("ue:" + eh), u = uid ? await loadCand(env, uid) : null;
    if (!(await pwCheck(password, u && u.pw)) || !u) return fail(req, env, 401, "login");
    const accessKey = hex(crypto.getRandomValues(new Uint8Array(24))), kh = await candKeyHash(env, accessKey);
    u.sessions = [...(u.sessions || []), kh]; while (u.sessions.length > 5) await env.KV.delete("ck:" + u.sessions.shift());
    await env.KV.put("ck:" + kh, u.id); u.updatedAt = now(); await saveCand(env, u);
    return json(req, env, { ok: true, accessKey });
  }
  if (path === "/emp/cand/google" && m === "POST") {
    if (!(await limit(env, "cgoo:" + ip, 20, 900))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const g = await readGoogleToken(env, r.body.credential); if (!g) return fail(req, env, 401, "google_invalid");
    const eh = await sha256("ue|" + g.email + (env.SECRET || "")), uid = await env.KV.get("ue:" + eh);
    let u = uid ? await loadCand(env, uid) : null;
    if (!u) {
      if (r.body.consent !== true) return fail(req, env, 404, "no_account");
      if (!(await limit(env, "creg:" + ip, 5, 3600))) return fail(req, env, 429, "rate");
      const v = readCandidate({ occupations: [], about: "", cvUrl: "", firstName: g.given, lastName: g.family, email: g.email, country: "", nationality: "", german: "" }, false); if (v.error) return fail(req, env, 400, "invalid", { field: v.error });
      u = { id: hex(crypto.getRandomValues(new Uint8Array(10))), createdAt: now(), updatedAt: now(), eh, sessions: [], verified: true, ...v.data };
      await env.KV.put("ue:" + eh, u.id);
    } else await googleClaim(env, u, "ck:");
    const accessKey = hex(crypto.getRandomValues(new Uint8Array(24))), kh = await candKeyHash(env, accessKey);
    u.sessions = [...(u.sessions || []), kh]; while (u.sessions.length > 5) await env.KV.delete("ck:" + u.sessions.shift());
    await env.KV.put("ck:" + kh, u.id); u.updatedAt = now(); await saveCand(env, u);
    return json(req, env, { ok: true, accessKey, created: !uid });
  }
  const cvr = /^\/emp\/cand\/me\/cv-versions(?:\/([0-9a-f]{16})\/(restore))?$/.exec(path);
  if (cvr) {
    if (!(await limit(env, "cme:" + ip, 120, 900))) return fail(req, env, 429, "rate");
    if (await keyLocked(env, "cmebad", ip)) return fail(req, env, 429, "locked");
    const u = await candMe(req, env); if (!u) { await limit(env, "cmebad:" + ip, BAD_KEY_MAX, 900); return fail(req, env, 401, "key"); }
    if (!cvr[1] && m === "GET") return json(req, env, { ok: true, items: (await loadVersions(env, u.id)).map((x) => ({ id: x.id, at: x.at, lang: (x.d && x.d.cvLang) || "", photo: !!x.photoRef, occupations: (x.d && x.d.occupations) || [] })), max: MAX_CV_VERSIONS });
    if (!cvr[1] && m === "POST") {
      if (!(await limit(env, "cvv:" + u.id, 20, 3600))) return fail(req, env, 429, "rate");
      const r = await addVersion(env, u); return json(req, env, { ok: true, ...r }, r.created ? 201 : 200);
    }
    if (cvr[1] && m === "POST") {
      if (!(await limit(env, "cvv:" + u.id, 20, 3600))) return fail(req, env, 429, "rate");
      const it = (await loadVersions(env, u.id)).find((x) => x.id === cvr[1]); if (!it) return fail(req, env, 404, "not_found");
      const photo = it.photoRef ? (await env.KV.get(phKey(u.id, it.photoRef))) || "" : "";
      await addVersion(env, u); /* le profil actuel est gardé avant d'être remplacé */
      const d = { ...it.d, photo }; delete d.firstName; delete d.lastName; /* l'identité n'est pas restaurée */
      const v = readCandidate(d, true, true); if (v.error) return fail(req, env, 409, "version_invalid", { field: v.error });
      for (const k of CV_FIELDS) if (k !== "firstName" && k !== "lastName") u[k] = k in v.data ? v.data[k] : (Array.isArray(u[k]) ? [] : "");
      u.photo = v.data.photo || ""; if (u.mainOccupation && !(u.occupations || []).includes(u.mainOccupation)) u.mainOccupation = "";
      u.updatedAt = now(); await saveCand(env, u); return json(req, env, { ok: true, candidate: candView(u) });
    }
    return fail(req, env, 405, "method");
  }
  const ca = /^\/emp\/cand\/me(?:\/applications(?:\/([0-9a-f]{20})\/(withdraw|messenger))?)?$/.exec(path);
  if (ca) {
    if (!(await limit(env, "cme:" + ip, 120, 900))) return fail(req, env, 429, "rate");
    if (await keyLocked(env, "cmebad", ip)) return fail(req, env, 429, "locked");
    const u = await candMe(req, env); if (!u) { await limit(env, "cmebad:" + ip, BAD_KEY_MAX, 900); return fail(req, env, 401, "key"); }
    if (path === "/emp/cand/me") {
      if (m === "GET") return json(req, env, { ok: true, candidate: candView(u) });
      if (m === "DELETE") {
        for (const k of await scanApps(env, (x) => x.u === u.id)) { await kovaClose(env, await loadApp(env, k.name.slice(2))); await env.KV.delete(k.name); }
        for (const x of u.sessions || []) await env.KV.delete("ck:" + x);
        await removeCvData(env, u.id);
        await env.KV.delete("u:" + u.id); await env.KV.delete("ck:" + u.kh); await env.KV.delete("ue:" + u.eh);
        return json(req, env, { ok: true, deleted: true });
      }
      if (m === "PATCH") {
        r = await readJson(req, MAX_BODY_PROFILE); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
        const v = readCandidate(r.body, true); if (v.error) return fail(req, env, 400, v.code || "invalid", { field: v.error });
        /* Contrôles avant tout effet : limite de débit, puis métier principal demandé = parmi les métiers (envoyés ou déjà enregistrés) */
        if (!(await limit(env, "cpatch:" + u.id, 30, 3600))) return fail(req, env, 429, "rate");
        if (v.data.mainOccupation && !(v.data.occupations || u.occupations || []).includes(v.data.mainOccupation)) return fail(req, env, 400, "invalid", { field: "mainOccupation" });
        if (v.data.email && v.data.email !== u.email) {
          const eh = await sha256("ue|" + v.data.email + (env.SECRET || "")), taken = await env.KV.get("ue:" + eh);
          if (taken && taken !== u.id) return fail(req, env, 409, "email_taken");
          await env.KV.delete("ue:" + u.eh); await env.KV.put("ue:" + eh, u.id); u.eh = eh;
        }
        Object.assign(u, v.data);
        if (u.mainOccupation && !(u.occupations || []).includes(u.mainOccupation)) u.mainOccupation = ""; /* liste réduite : le principal retiré s'efface */
        u.updatedAt = now(); await saveCand(env, u); return json(req, env, { ok: true, candidate: candView(u) });
      }
      return fail(req, env, 405, "method");
    }
    if (!ca[1] && m === "GET") {
      const items = []; for (const k of await scanApps(env, (x) => x.u === u.id)) { const a = await loadApp(env, k.name.slice(2)); if (a) { const { candidateId, companyId, kova, cv, ...rest } = a; items.push({ ...rest, cvInfo: cv ? { v: cv.v, at: cv.at, lang: (cv.d && cv.d.cvLang) || "" } : null, messenger: msgOpen(env, a) }); } }
      items.sort((x, y) => y.createdAt - x.createdAt); return json(req, env, { ok: true, items });
    }
    if (!ca[1] && m === "POST") {
      if (!(await limit(env, "apply:" + u.id, 30, 86400))) return fail(req, env, 429, "rate");
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
      const f = await loadOffer(env, String(r.body.offerId || ""));
      const c = f ? await load(env, f.companyId) : null;
      if (!f || f.status !== "published" || f.start < monthNow() || !c || c.status !== "approved") return fail(req, env, 404, "offer_unavailable");
      const message = str(r.body.message, 2000); if (message.length < 50) return fail(req, env, 400, "invalid", { field: "message" });
      if (hasContact(message)) return fail(req, env, 400, "contact_in_text", { field: "message" });
      const mine = await scanApps(env, (x) => x.u === u.id);
      if (mine.some((k) => k.metadata.f === f.id && k.metadata.s !== "withdrawn")) return fail(req, env, 409, "already_applied");
      if (mine.filter((k) => !["rejected", "withdrawn", "arrived"].includes(k.metadata.s)).length >= MAX_ACTIVE_APPS) return fail(req, env, 409, "too_many");
      const id = (await sha256("a|" + u.id + "|" + f.id + "|" + now())).slice(0, 20);
      await addVersion(env, u); const cap = await cvCapture(env, u); /* le CV envoyé est figé : une modification ou restauration ultérieure du profil ne le change pas */
      const a = { id, candidateId: u.id, companyId: c.id, offerId: f.id, createdAt: now(), message, history: [], cv: { v: 1, at: now(), hash: cap.hash, photoRef: cap.photoRef, d: cap.d },
        offer: { occupation: f.occupation, city: f.city, start: f.start, companyName: c.name, website: c.website } };
      step(a, "received", "candidate"); await saveApp(env, a); await kovaAttachCv(env, a);
      const { candidateId, companyId, kova, cv, ...out } = a; return json(req, env, { ok: true, application: { ...out, cvInfo: { v: cv.v, at: cv.at, lang: cv.d.cvLang || "" }, messenger: false } }, 201);
    }
    if (ca[2] === "withdraw" && m === "POST") {
      const a = await loadApp(env, ca[1]); if (!a || a.candidateId !== u.id) return fail(req, env, 404, "not_found");
      if (["withdrawn", "arrived", "rejected"].includes(a.status)) return fail(req, env, 409, "closed");
      step(a, "withdrawn", "candidate"); await saveApp(env, a); await kovaClose(env, a); return json(req, env, { ok: true, status: a.status });
    }
    if (ca[2] === "messenger" && m === "GET") {
      if (!(await limit(env, "kv:" + u.id, 30, 3600))) return fail(req, env, 429, "rate");
      const a = await loadApp(env, ca[1]); if (!a || a.candidateId !== u.id) return fail(req, env, 404, "not_found");
      return messengerRoute(req, env, a, "candidate", safeLang(url));
    }
    return fail(req, env, 405, "method");
  }
  /* Candidatures reçues par l'entreprise */
  const ea = /^\/emp\/me\/applications(?:\/([0-9a-f]{20})(\/messenger|\/photo)?)?$/.exec(path);
  if (ea) {
    if (!(await limit(env, "me:" + ip, 120, 900))) return fail(req, env, 429, "rate");
    if (await keyLocked(env, "mebad", ip)) return fail(req, env, 429, "locked");
    const c = await me(req, env); if (!c) { await limit(env, "mebad:" + ip, BAD_KEY_MAX, 900); return fail(req, env, 401, "key"); }
    if (!ea[1] && m === "GET") {
      const of = url.searchParams.get("offer") || "";
      const items = [];
      for (const k of await scanApps(env, (x) => x.c === c.id && x.s !== "withdrawn" && (!of || x.f === of))) {
        const a = await loadApp(env, k.name.slice(2)); if (!a) continue;
        const { candidateId, companyId, kova, cv, ...rest } = a; items.push({ ...rest, messenger: msgOpen(env, a), candidate: await candForApp(env, a) });
      }
      items.sort((x, y) => y.createdAt - x.createdAt); return json(req, env, { ok: true, items: items.filter((x) => x.candidate) });
    }
    if (ea[2] === "/photo" && m === "GET") {
      if (!(await limit(env, "ph:" + c.id, 300, 900))) return fail(req, env, 429, "rate");
      const a = await loadApp(env, ea[1]); if (!a || a.companyId !== c.id || a.status === "withdrawn") return fail(req, env, 404, "not_found");
      const photo = await photoForApp(env, a); return photo ? json(req, env, { ok: true, photo }) : fail(req, env, 404, "no_photo");
    }
    if (ea[2] === "/messenger" && m === "GET") {
      if (!(await limit(env, "kv:" + c.id, 30, 3600))) return fail(req, env, 429, "rate");
      const a = await loadApp(env, ea[1]); if (!a || a.companyId !== c.id || a.status === "withdrawn") return fail(req, env, 404, "not_found");
      return messengerRoute(req, env, a, "company", safeLang(url));
    }
    if (ea[1] && !ea[2] && m === "PATCH") {
      const a = await loadApp(env, ea[1]); if (!a || a.companyId !== c.id || a.status === "withdrawn") return fail(req, env, 404, "not_found");
      r = await readJson(req); const st = r.body && r.body.status;
      if (!APP_STATUSES.includes(st) || st === "withdrawn") return fail(req, env, 400, "bad_status");
      if (st !== a.status && !(NEXT_STATUS[a.status] || []).includes(st)) return fail(req, env, 409, "bad_transition");
      if (st !== a.status) { step(a, st, "company"); await saveApp(env, a); if (!MSG_STATUSES.includes(st)) await kovaClose(env, a); }
      return json(req, env, { ok: true, status: a.status, messenger: msgOpen(env, a) });
    }
    return fail(req, env, 405, "method");
  }
  return null;
}

async function handle(req, env) {
  const url = new URL(req.url), path = url.pathname.replace(/\/+$/, ""), m = req.method;
  if (m === "OPTIONS") return new Response(null, { status: 204, headers: cors(req, env) });
  const o = req.headers.get("Origin"); if (o && m !== "GET" && !origins(env).includes(o)) return fail(req, env, 403, "origin");
  if (!path.startsWith("/emp")) return fail(req, env, 404, "not_found");
  if (path === "/emp/health" && m === "GET") return json(req, env, { ok: true, service: "visa-employers" });
  if (!env.KV || !env.SECRET) return fail(req, env, 503, "not_configured");
  const ip = await ipOf(req, env);
  let r;

  /* ----- Équipe : vérification des entreprises ----- */
  if (path.startsWith("/emp/admin/")) {
    if (!(await limit(env, "adm:" + ip, 60, 900))) return fail(req, env, 429, "rate");
    if ((parseInt((await env.KV.get("rl:admbad:" + ip)) || "0", 10) || 0) >= 10) return fail(req, env, 429, "locked");
    if (!(await isAdmin(req, env))) { await limit(env, "admbad:" + ip, 10, 900); return fail(req, env, 401, "admin"); }
    if (path === "/emp/admin/queue" && m === "GET") {
      const st = url.searchParams.get("status") || "pending"; if (!STATUSES.includes(st)) return fail(req, env, 400, "bad_status");
      const all = await scan(env), counts = {}; for (const k of all) if (k.metadata) counts[k.metadata.s] = (counts[k.metadata.s] || 0) + 1;
      const ids = all.filter((k) => k.metadata && k.metadata.s === st).sort((a, b) => a.metadata.t - b.metadata.t).slice(0, 100);
      const items = []; for (const k of ids) { const c = await load(env, k.name.slice(2)); if (c) { const { kh, eh, pw, sessions, ...rest } = c; items.push({ ...rest, checks: checks(c) }); } }
      return json(req, env, { ok: true, items, counts });
    }
    const a = /^\/emp\/admin\/companies\/([0-9a-f]{20})\/(approve|reject|suspend)$/.exec(path);
    if (a && m === "POST") {
      const c = await load(env, a[1]); if (!c) return fail(req, env, 404, "not_found");
      r = await readJson(req); const note = str(r.body && r.body.note, LIM.note);
      if (a[2] !== "approve" && !note) return fail(req, env, 400, "note_required");
      c.status = { approve: "approved", reject: "rejected", suspend: "suspended" }[a[2]]; c.updatedAt = now();
      if (a[2] === "approve") c.verifiedAt = now();
      (c.notes = c.notes || []).push({ ts: now(), action: a[2], note }); c.notes = c.notes.slice(-20);
      await save(env, c); return json(req, env, { ok: true, id: c.id, status: c.status });
    }
    if (path === "/emp/admin/offers" && m === "GET") {
      const st = url.searchParams.get("status") || "published"; if (!["published", "closed", "hidden"].includes(st)) return fail(req, env, 400, "bad_status");
      const items = []; for (const k of (await scanOffers(env, (x) => x.s === st)).slice(0, 200)) { const f = await loadOffer(env, k.name.slice(2)); if (f) { const c = await load(env, f.companyId); items.push({ ...f, companyName: c ? c.name : "?", companyStatus: c ? c.status : "deleted" }); } }
      items.sort((a, b) => b.createdAt - a.createdAt); return json(req, env, { ok: true, items });
    }
    const ao = /^\/emp\/admin\/offers\/([0-9a-f]{20})\/(hide|restore)$/.exec(path);
    if (ao && m === "POST") {
      const f = await loadOffer(env, ao[1]); if (!f) return fail(req, env, 404, "not_found");
      r = await readJson(req); const note = str(r.body && r.body.note, LIM.note);
      if (ao[2] === "hide" && !note) return fail(req, env, 400, "note_required");
      f.status = ao[2] === "hide" ? "hidden" : "published"; f.updatedAt = now();
      (f.notes = f.notes || []).push({ ts: now(), action: ao[2], note }); f.notes = f.notes.slice(-20);
      await saveOffer(env, f); return json(req, env, { ok: true, id: f.id, status: f.status });
    }
    return fail(req, env, 404, "not_found");
  }

  /* ----- Inscription ----- */
  if (path === "/emp/companies" && m === "POST") {
    if (!(await limit(env, "reg:" + ip, 5, 3600))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const b = r.body;
    if (b.consent !== true) return fail(req, env, 400, "consent");
    if (typeof b.sid !== "string" || !LIM.sid.test(b.sid)) return fail(req, env, 400, "sid");
    const v = readCompany(b, false); if (v.error) return fail(req, env, 400, "invalid", { field: v.error });
    if (!pwOk(b.password)) return fail(req, env, 400, "invalid", { field: "password" });
    /* L'identifiant est dérivé de la demande, la clé d'accès est aléatoire. Une relance (double clic) doit présenter le même e-mail et le même mot de passe : même compte, nouvelle clé valable. */
    const id = (await sha256("id|" + b.sid + (env.SECRET || ""))).slice(0, 20);
    const eh = await emailHash(env, v.data.email), existing = await load(env, id);
    if (existing) {
      if (existing.eh !== eh || !(await pwCheck(b.password, existing.pw))) return fail(req, env, 409, "email_taken");
      const k = hex(crypto.getRandomValues(new Uint8Array(24))), kh2 = await keyHash(env, k);
      existing.sessions = [...(existing.sessions || []), kh2]; while (existing.sessions.length > 5) await env.KV.delete("k:" + existing.sessions.shift());
      await env.KV.put("k:" + kh2, id); existing.updatedAt = now(); await save(env, existing);
      return json(req, env, { ok: true, id, accessKey: k, status: existing.status }, 200);
    }
    const taken = await env.KV.get("e:" + eh);
    if (taken && taken !== id) return fail(req, env, 409, "email_taken");
    const accessKey = hex(crypto.getRandomValues(new Uint8Array(24))), kh = await keyHash(env, accessKey);
    const c = { id, status: "pending", createdAt: now(), updatedAt: now(), kh, eh, pw: await pwMake(b.password), register: "", court: "", sector: "", about: "", role: "", support: [], ...v.data };
    await env.KV.put("e:" + eh, id); await save(env, c); await env.KV.put("k:" + kh, id);
    return json(req, env, { ok: true, id, accessKey, status: c.status }, 201);
  }

  /* ----- Entreprise : connexion ou inscription avec Google (adresse vérifiée par Google). L'inscription demande le nom de l'entreprise et l'acceptation des conditions. ----- */
  if (path === "/emp/google" && m === "POST") {
    if (!(await limit(env, "cgoo2:" + ip, 20, 900))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const g = await readGoogleToken(env, r.body.credential); if (!g) return fail(req, env, 401, "google_invalid");
    const eh = await emailHash(env, g.email), cid = await env.KV.get("e:" + eh);
    let c = cid ? await load(env, cid) : null;
    if (!c) {
      if (r.body.consent !== true) return fail(req, env, 404, "no_account");
      if (!(await limit(env, "reg:" + ip, 5, 3600))) return fail(req, env, 429, "rate");
      const v = readCompany({ name: r.body.name, firstName: g.given, lastName: g.family, email: g.email }, false); if (v.error) return fail(req, env, 400, "invalid", { field: v.error });
      c = { id: hex(crypto.getRandomValues(new Uint8Array(10))), status: "pending", createdAt: now(), updatedAt: now(), eh, sessions: [], verified: true, register: "", court: "", sector: "", about: "", role: "", support: [], ...v.data };
      await env.KV.put("e:" + eh, c.id);
    } else await googleClaim(env, c, "k:");
    const accessKey = hex(crypto.getRandomValues(new Uint8Array(24))), kh = await keyHash(env, accessKey);
    c.sessions = [...(c.sessions || []), kh]; while (c.sessions.length > 5) await env.KV.delete("k:" + c.sessions.shift());
    await env.KV.put("k:" + kh, c.id); c.updatedAt = now(); await save(env, c);
    return json(req, env, { ok: true, accessKey, created: !cid });
  }

  /* ----- Connexion de l'entreprise par e-mail et mot de passe ----- */
  if (path === "/emp/login" && m === "POST") {
    if (!(await limit(env, "clogin:" + ip, 20, 900))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const email = str(r.body.email, LIM.email).toLowerCase(), password = typeof r.body.password === "string" ? r.body.password.slice(0, 128) : "";
    if (!emailOk(email) || !password) return fail(req, env, 401, "login");
    const eh = await emailHash(env, email);
    if (!(await limit(env, "cloginm:" + eh, 10, 900))) return fail(req, env, 429, "rate");
    const cid = await env.KV.get("e:" + eh), c = cid ? await load(env, cid) : null;
    if (!(await pwCheck(password, c && c.pw)) || !c) return fail(req, env, 401, "login");
    const accessKey = hex(crypto.getRandomValues(new Uint8Array(24))), kh = await keyHash(env, accessKey);
    c.sessions = [...(c.sessions || []), kh]; while (c.sessions.length > 5) await env.KV.delete("k:" + c.sessions.shift());
    await env.KV.put("k:" + kh, c.id); c.updatedAt = now(); await save(env, c);
    return json(req, env, { ok: true, accessKey });
  }

  /* ----- Espace de l'entreprise (clé d'accès) ----- */
  if (path === "/emp/me") {
    if (!(await limit(env, "me:" + ip, 120, 900))) return fail(req, env, 429, "rate");
    if (await keyLocked(env, "mebad", ip)) return fail(req, env, 429, "locked");
    const c = await me(req, env);
    if (!c) { await limit(env, "mebad:" + ip, BAD_KEY_MAX, 900); return fail(req, env, 401, "key"); }
    if (m === "GET") return json(req, env, { ok: true, company: ownView(c) });
    if (m === "DELETE") { await removeOffersOf(env, c.id); const cids = new Set(); for (const k of await scanApps(env, (x) => x.c === c.id)) { await kovaClose(env, await loadApp(env, k.name.slice(2))); await env.KV.delete(k.name); if (k.metadata && k.metadata.u) cids.add(k.metadata.u); } for (const x of cids) await gcPhotos(env, x); await remove(env, c); return json(req, env, { ok: true, deleted: true }); }
    if (m === "PATCH") {
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
      const v = readCompany(r.body, true); if (v.error) return fail(req, env, 400, "invalid", { field: v.error });
      if (v.data.email && v.data.email !== c.email) {
        const eh = await emailHash(env, v.data.email), taken = await env.KV.get("e:" + eh);
        if (taken && taken !== c.id) return fail(req, env, 409, "email_taken");
        await env.KV.delete("e:" + c.eh); await env.KV.put("e:" + eh, c.id); c.eh = eh;
      }
      const recheck = CRITICAL.some((k) => v.data[k] !== undefined && v.data[k] !== c[k]);
      Object.assign(c, v.data); c.updatedAt = now();
      if (recheck && c.status !== "suspended") { c.status = "pending"; delete c.verifiedAt; }
      await save(env, c); return json(req, env, { ok: true, company: ownView(c), recheck });
    }
    return fail(req, env, 405, "method");
  }

  /* ----- Offres de l'entreprise (clé d'accès) ----- */
  const mo = /^\/emp\/me\/offers(?:\/([0-9a-f]{20}))?$/.exec(path);
  if (mo) {
    if (!(await limit(env, "me:" + ip, 120, 900))) return fail(req, env, 429, "rate");
    if (await keyLocked(env, "mebad", ip)) return fail(req, env, 429, "locked");
    const c = await me(req, env); if (!c) { await limit(env, "mebad:" + ip, BAD_KEY_MAX, 900); return fail(req, env, 401, "key"); }
    if (!mo[1] && m === "GET") {
      const items = []; for (const k of await scanOffers(env, (x) => x.c === c.id)) { const f = await loadOffer(env, k.name.slice(2)); if (f) { const { notes, ...rest } = f; items.push({ ...rest, decision: f.status === "hidden" ? (notes || []).slice(-1)[0]?.note || "" : "" }); } }
      items.sort((a, b) => b.createdAt - a.createdAt); return json(req, env, { ok: true, items, companyStatus: c.status });
    }
    if (!mo[1] && m === "POST") {
      if (c.status !== "approved") return fail(req, env, 403, "not_verified");
      if (!(c.legal && c.chamber && c.street && c.zip && c.city && c.website && (c.occupations || []).length)) return fail(req, env, 403, "company_incomplete");
      if (!(await limit(env, "offer:" + c.id, 20, 86400))) return fail(req, env, 429, "rate");
      if ((await scanOffers(env, (x) => x.c === c.id)).length >= MAX_OFFERS) return fail(req, env, 409, "too_many");
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
      const b = { city: c.city, requirements: "", applyUrl: "", applyEmail: "", tariff: false, ...r.body };
      const v = readOffer(b, c, false); if (v.error) return fail(req, env, 400, "invalid", { field: v.error, min: v.min });
      const id = (await sha256("f|" + c.id + "|" + now() + "|" + Math.random())).slice(0, 20);
      const f = { id, companyId: c.id, status: "published", createdAt: now(), updatedAt: now(), ...v.data };
      await saveOffer(env, f); return json(req, env, { ok: true, offer: f }, 201);
    }
    if (mo[1]) {
      const f = await loadOffer(env, mo[1]); if (!f || f.companyId !== c.id) return fail(req, env, 404, "not_found");
      if (m === "DELETE") { await env.KV.delete("f:" + f.id); return json(req, env, { ok: true, deleted: true }); }
      if (m === "PATCH") {
        r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
        const { status, ...rest } = r.body;
        if (status !== undefined) { if (f.status === "hidden") return fail(req, env, 409, "hidden"); if (!["published", "closed"].includes(status)) return fail(req, env, 400, "bad_status"); }
        if (Object.keys(rest).length) { const v = readOffer(rest, c, true, f); if (v.error) return fail(req, env, 400, "invalid", { field: v.error, min: v.min }); Object.assign(f, v.data); }
        if (status !== undefined) f.status = status;
        f.updatedAt = now(); await saveOffer(env, f); const { notes, ...out } = f; return json(req, env, { ok: true, offer: out });
      }
    }
    return fail(req, env, 405, "method");
  }

  /* ----- Candidats et candidatures ----- */
  const cr = await handleCandidates(req, env, path, m, ip, url); if (cr) return cr;

  /* ----- Offres publiques ----- */
  const po = /^\/emp\/offers(?:\/([0-9a-f]{20}))?$/.exec(path);
  if (po && m === "GET") {
    if (!(await limit(env, "pub:" + ip, 300, 900))) return fail(req, env, 429, "rate");
    const cache = {}, company = async (id) => (id in cache ? cache[id] : (cache[id] = await load(env, id)));
    const visible = async (f) => { if (!f || f.status !== "published" || f.start < monthNow()) return null; const c = await company(f.companyId); return c && c.status === "approved" ? c : null; };
    if (po[1]) { const f = await loadOffer(env, po[1]), c = await visible(f); return c ? json(req, env, { ok: true, offer: publicOffer(f, c) }) : fail(req, env, 404, "not_found"); }
    const occ = url.searchParams.get("occupation") || ""; if (occ && !OCCUPATIONS.includes(occ)) return fail(req, env, 400, "bad_occupation");
    const page = Math.max(1, Math.min(50, parseInt(url.searchParams.get("page") || "1", 10) || 1)), size = 20;
    const keys = (await scanOffers(env, (x) => x.s === "published" && x.st >= monthNow() && (!occ || x.o === occ))).sort((a, b) => (a.metadata.st < b.metadata.st ? -1 : a.metadata.st > b.metadata.st ? 1 : 0));
    const items = []; for (const k of keys) { const f = await loadOffer(env, k.name.slice(2)), c = await visible(f); if (c) items.push(publicOffer(f, c)); }
    return json(req, env, { ok: true, items: items.slice((page - 1) * size, page * size), total: items.length, page });
  }
  return fail(req, env, 404, "not_found");
}

export default {
  async fetch(req, env) {
    try { return await handle(req, env); } catch (e) { return new Response(JSON.stringify({ ok: false, error: "server" }), { status: 500, headers: { "Content-Type": "application/json", ...cors(req, env) } }); }
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(Promise.all([purge(env), purgeApps(env)]).then((r) => console.log("employers purge", JSON.stringify(r)))); }
};
export { kovaPackage, kovaAttachCv, OCCUPATIONS, DURATION, MIN_PAY, LEGAL, CHAMBERS, SUPPORT, checks, readCompany, minPay };
