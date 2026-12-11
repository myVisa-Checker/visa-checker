/* Host & Go : Worker « visa-hostgo » — offres d'accueil (publication, consultation filtrée, signalement, modération, accès gratuit / déblocage).
   NON DÉPLOYÉ : le formulaire hôte ne l'appelle que si HG_CONFIG.apiEnabled est vrai (faux par défaut). Configuration : worker/wrangler.hostgo.toml (liaison KV « KV » dédiée).

   Réglages (Cloudflare > Worker > Settings) :
     SECRET          (Secret)  longue phrase au hasard : hache les adresses IP, les jetons et les e-mails
     ADMIN_KEY       (Secret)  clé de modération et de fabrication des codes de déblocage
     ALLOWED_ORIGIN  (Texte, optionnel)  adresses autorisées séparées par des virgules ; défaut : checkmyvisa.org et www
   Liaison KV : nom de variable  KV
   Liaison R2 (facultative, recommandée pour les photos) : nom de variable  PHOTOS ; sans elle, les photos restent dans KV (2 Mo max chacune).

   Limites réelles de KV (à connaître) : pas d'écriture atomique ni de « créer si absent », cohérence à terme (jusqu'à ~60 s entre sites).
   L'idempotence repose donc sur des identifiants déterministes (même demande => même offre, aucun doublon même en cas de relance ou de double clic)
   et sur un verrou d'e-mail relu après écriture : deux demandes DIFFÉRENTES du même e-mail déposées à la même seconde depuis deux sites peuvent,
   très rarement, coexister ; la modération les voit (même e-mail) et peut en retirer une. Le jeton de gestion expire 30 jours après la création.

   Routes (préfixe /hg) :
     GET  /hg/health
     POST /hg/offers                     publier une offre (en attente de modération) -> {id, editToken, status}. Identifiant de demande `sid` obligatoire :
                                         l'offre et le jeton en sont dérivés (nouvel essai après coupure = même offre, jamais de doublon)
     POST /hg/account/signup             {email, firstName, role: traveller|host, consent, lang} -> e-mail d'activation (202) ; /login {email} -> lien de connexion (202, même réponse si inconnu) ; /verify {token} -> {session, account} ; GET /me ; POST /profile {profile v2} ; POST /logout ; DELETE /hg/account ; POST /google {credential, role?, consent?} ; POST /microsoft {credential, nonce, role?, consent?} (comptes personnels seulement) (réglages : RESEND_API_KEY [secret] + MAIL_FROM [texte, facultatif], ou MAIL_WEBHOOK + MAIL_SECRET ; SITE_URL, GOOGLE_CLIENT_ID et MICROSOFT_CLIENT_ID facultatifs)
     POST /hg/travellers                 inscrire un voyageur {email, consent} : un e-mail est hôte OU voyageur, jamais les deux (409 role_conflict)
     POST|DELETE /hg/offers/:id/photos[/:n]   (X-Edit-Token) photos : corps binaire jpeg/png/webp, vérifié par signature et structure, métadonnées retirées
     GET  /hg/offers/:id/photos/:n       photo d'une offre approuvée
     GET  /hg/offers?country=&cat=&maxStay=&lang=&trav=&page=   offres approuvées (résumés, sans coordonnées)
     GET  /hg/offers/:id                 détail public d'une offre approuvée (sans e-mail, adresse ni note privée)
     PATCH|DELETE /hg/offers/:id         gérer son offre (en-tête X-Edit-Token) ; toute modification repasse en modération
     POST /hg/offers/:id/report          signaler une offre {reason, note} (3 signalements distincts => masquée)
     POST /hg/session                    jeton visiteur (3 coordonnées gratuites)
     POST /hg/offers/:id/contact         (Bearer) coordonnées de l'hôte : gratuites dans le quota, sinon 402 « unlock_required »
     POST /hg/unlock {code}              (Bearer) active l'accès illimité avec un code à usage unique
     GET  /hg/admin/queue?status=        (X-Admin-Key) file de modération (pending|approved|hidden|rejected|removed|reported) + compteurs ; 10 clés fausses => blocage 15 min
     POST /hg/admin/offers/:id/(approve|reject|hide|remove)   (X-Admin-Key) {note}
     POST /hg/admin/codes {n, days}      (X-Admin-Key) fabrique des codes de déblocage (affichés une seule fois)
     POST /hg/admin/purge                (X-Admin-Key) applique tout de suite les durées de conservation (RETAIN) -> {scrubbed, deleted}
   Demandes et messagerie KOVA (facultative, inactive sans KOVA_API_URL / KOVA_HMAC_KEY_ID / KOVA_HMAC_SECRET) :
     POST /hg/offers/:id/requests        (Bearer visiteur) {name, message, mc?} (mc = code de compatibilité « hm1… », facultatif, joint seulement si le voyageur le choisit) demande d'accueil -> {id, status:"pending"} ; une seule par visiteur et par offre
     GET  /hg/requests/:rid              (Bearer visiteur) état de SA demande {status, messenger}
     GET  /hg/offers/:id/requests        (X-Edit-Token) demandes reçues par l'hôte
     PATCH /hg/offers/:id/requests/:rid  (X-Edit-Token) {status: accepted|declined|closed}
     GET  /hg/requests/:rid/messenger    (Bearer visiteur) | GET /hg/offers/:id/requests/:rid/messenger (X-Edit-Token) -> {url} lien à usage unique
   La messagerie s'ouvre UNIQUEMENT quand l'hôte a accepté la demande ; elle se ferme s'il la refuse ou la clôt, ou si l'offre est supprimée ou masquée.
   Tâche planifiée : scheduled() applique RETAIN chaque nuit (cron déclaré dans wrangler.hostgo.toml).
   Le paiement en ligne (Konnect / Flouci) n'est PAS branché : un futur paiement créera simplement des codes ou activera l'accès. */

const DEFAULT_ORIGINS = "https://checkmyvisa.org,https://www.checkmyvisa.org";
/* Codes ISO 3166-1 alpha-2 des pays et territoires habités (même liste que hostgo-countries.js) ; « other » reste accepté pour les anciennes offres. */
const COUNTRIES = "ad ae af ag ai al am ao ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bw by bz ca cc cd cf cg ch ci ck cl cm cn co cr cu cv cw cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gt gu gw gy hk hn hr ht hu id ie il im in iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tg th tj tk tl tm tn to tr tt tv tw tz ua ug us uy uz va vc ve vg vi vn vu wf ws ye yt za zm zw".split(" ").concat(["other"]);
const CATS = ["family", "farm", "garden", "guesthouse", "exchange", "pets"];
/* Les 18 types d'aide du formulaire -> les 6 catégories validées (les 12 premiers sont historiques : on ajoute à la fin, jamais de réindexation) */
const TYPE_TO_CAT = ["garden", "farm", "pets", "family", "family", "exchange", "guesthouse", "family", "exchange", "family", "family", "pets", "exchange", "farm", "family", "guesthouse", "exchange", "farm"];
const REASONS = ["spam", "fake", "unsafe", "inappropriate", "scam", "other"];
const STATUSES = ["pending", "approved", "rejected", "hidden", "removed"];
const MAX_PHOTO = 2 * 1024 * 1024, MAX_PHOTOS = 6, MAX_PHOTOS_TOTAL = 5 * 1024 * 1024, MAX_PIXELS = 40e6, MAX_BODY = 20000, PAGE_SIZE = 20, SCAN_MAX = 5, REPORT_HIDE_AT = 3, FREE_CONTACTS = 3, TOKEN_DAYS = 30;
const LIM = { sid: /^hg-[0-9a-f]{16}$/, name: 60, city: 80, addr: 160, zip: 12, pv: 300, email: 254, long: 700, mid: 500, note: 300 };
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (t) => hex(await crypto.subtle.digest("SHA-256", enc.encode(t)));
const rnd = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const now = () => Date.now();

function origins(env) { return String(env.ALLOWED_ORIGIN || DEFAULT_ORIGINS).split(",").map((s) => s.trim()).filter(Boolean); }
function cors(req, env) {
  const o = req.headers.get("Origin"), h = { "Vary": "Origin", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" };
  if (o && origins(env).includes(o)) { h["Access-Control-Allow-Origin"] = o; h["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-Edit-Token, X-Admin-Key"; h["Access-Control-Allow-Methods"] = "GET, POST, PATCH, DELETE, OPTIONS"; h["Access-Control-Max-Age"] = "600"; }
  return h;
}
const json = (req, env, data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(req, env), ...extra } });
const fail = (req, env, status, error) => json(req, env, { ok: false, error }, status);

/* ---------- Validation : tout est borné, typé et filtré ; rien n'est copié tel quel ---------- */
const str = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max) : "");
const int = (v, min, max) => (Number.isInteger(v) && v >= min && v <= max ? v : null);
const intList = (a, max, len) => { const o = []; if (Array.isArray(a)) for (const x of a) { const n = int(x, 0, max); if (n !== null && !o.includes(n) && o.length < len) o.push(n); } return o.sort((p, q) => p - q); };
const emailOk = (e) => e.length <= LIM.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function cleanCal(c) {
  const out = {}; if (!c || typeof c !== "object") return out;
  for (const y of Object.keys(c)) { const yy = int(+y, 2000, 2200); if (yy === null || !c[y] || typeof c[y] !== "object") continue; for (const m of Object.keys(c[y])) { const mm = int(+m, 0, 11), st = int(c[y][m], 1, 3); if (mm !== null && st !== null) (out[yy] = out[yy] || {})[mm] = st; } }
  return out;
}
/* Corps d'une offre -> { offer } ou { error }. partial = vrai pour PATCH (seuls les champs présents sont contrôlés). */
function readOffer(b, partial) {
  if (!b || typeof b !== "object" || Array.isArray(b)) return { error: "bad_body" };
  const o = {}, has = (k) => b[k] !== undefined;
  if (!partial || has("email")) { o.email = str(b.email, LIM.email).toLowerCase(); if (!emailOk(o.email)) return { error: "bad_email" }; }
  if (!partial || has("firstName")) { o.firstName = str(b.firstName, LIM.name); if (!o.firstName) return { error: "bad_name" }; }
  if (!partial || has("city")) { o.city = str(b.city, LIM.city); if (!o.city) return { error: "bad_city" }; }
  if (!partial || has("country")) { o.country = String(b.country || "").toLowerCase(); if (!COUNTRIES.includes(o.country)) return { error: "bad_country" }; }
  if (!partial || has("addr")) { o.addr = str(b.addr, LIM.addr); if (o.addr.length < 5) return { error: "bad_address" }; }
  if (has("zip")) o.zip = str(b.zip, LIM.zip);
  if (has("pv")) o.pv = str(b.pv, LIM.pv);
  /* Position de l'épingle (carte OpenStreetMap de l'inscription) : facultative, vue par la modération seulement, effacée par la purge. */
  if (has("geo")) {
    const g = b.geo, lat = g && Number(g.lat), lon = g && Number(g.lon);
    if (g === null || g === "") o.geo = null;
    else if (Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 85 && Math.abs(lon) <= 180) o.geo = { lat: Math.round(lat * 1e6) / 1e6, lon: Math.round(lon * 1e6) / 1e6 };
    else return { error: "bad_geo" };
  }
  if (!partial || has("cats") || has("types")) {
    let cats = Array.isArray(b.cats) ? [...new Set(b.cats.filter((c) => CATS.includes(c)))] : [];
    if (!cats.length && Array.isArray(b.types)) cats = [...new Set(intList(b.types, 17, 18).map((i) => TYPE_TO_CAT[i]))];
    if (!cats.length) return { error: "bad_categories" }; o.cats = cats;
  }
  if (has("types")) o.types = intList(b.types, 17, 18);
  for (const [k, max] of [["hours", 2], ["days", 2], ["stay", 5]]) if (!partial || has(k)) { const n = b[k] === undefined ? 0 : int(b[k], 0, max); if (n === null) return { error: "bad_" + k }; o[k] = n; }
  if (has("langs")) o.langs = (Array.isArray(b.langs) ? b.langs.slice(0, 10) : []).map((r) => (Array.isArray(r) && int(r[0], 0, 9) !== null && int(r[1], 0, 3) !== null ? [r[0], r[1]] : null)).filter(Boolean);
  if (has("lxOn")) o.lxOn = b.lxOn === true;
  if (has("amen")) o.amen = intList(b.amen, 3, 4);
  if (has("trav")) o.trav = intList(b.trav, 3, 4);
  if (has("cal")) o.cal = cleanCal(b.cal);
  if (!partial || has("texts")) {
    const t = b.texts && typeof b.texts === "object" ? b.texts : {}; o.texts = {};
    for (const [k, max, req] of [["place", LIM.long, 1], ["stay", LIM.mid, 1], ["help", LIM.long, 1], ["culture", LIM.mid, 1], ["intro", LIM.long, 1], ["info", LIM.mid, 0]]) {
      const v = str(t[k], max); if (req && v.length < 20) return { error: "bad_text_" + k }; if (v) o.texts[k] = v;
    }
  }
  return { offer: o };
}
/* ---------- Photos : le type réel est lu dans le fichier (signature + structure), jamais déduit de l'extension ni de l'en-tête ---------- */
const cat8 = (parts) => { let n = 0; for (const p of parts) n += p.length; const o = new Uint8Array(n); let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o; };
const u32 = (b, i) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
const ascii = (b, i, n) => String.fromCharCode(...b.subarray(i, i + n));
const JPEG_DROP = new Set([0xE1, 0xE3, 0xE4, 0xE5, 0xE6, 0xE7, 0xE8, 0xE9, 0xEA, 0xEB, 0xEC, 0xED, 0xEF, 0xFE]);   /* EXIF/XMP, IPTC, commentaires… ; on garde JFIF (E0), profil ICC (E2) et Adobe (EE) */
function parseJpeg(b) {
  if (b.length < 4 || b[0] !== 0xFF || b[1] !== 0xD8 || b[2] !== 0xFF) return null;
  const out = [b.subarray(0, 2)]; let i = 2, w = 0, h = 0, sof = false;
  while (i < b.length) {
    if (b[i] !== 0xFF) return null; while (i < b.length && b[i] === 0xFF) i++; const mk = b[i++];
    if (mk === 0xD9) return null;                                   /* fin d'image avant les données : fichier invalide */
    if (mk === 0x01 || (mk >= 0xD0 && mk <= 0xD7)) { out.push(Uint8Array.of(0xFF, mk)); continue; }
    if (i + 2 > b.length) return null; const len = (b[i] << 8) | b[i + 1]; if (len < 2 || i + len > b.length) return null;
    if (mk >= 0xC0 && mk <= 0xCF && mk !== 0xC4 && mk !== 0xC8 && mk !== 0xCC) { if (len < 8) return null; h = (b[i + 3] << 8) | b[i + 4]; w = (b[i + 5] << 8) | b[i + 6]; sof = true; }
    if (mk === 0xDA) {                                              /* début des données : le reste doit finir par EOI (rien après : pas de fichier « polyglotte ») */
      const rest = b.subarray(i - 2); if (!sof || rest[rest.length - 2] !== 0xFF || rest[rest.length - 1] !== 0xD9) return null;
      out.push(rest); return { w, h, bytes: cat8(out) };
    }
    if (!JPEG_DROP.has(mk)) out.push(b.subarray(i - 2, i + len)); i += len;
  }
  return null;
}
const PNG_DROP = new Set(["tEXt", "iTXt", "zTXt", "eXIf", "tIME"]);
function parsePng(b) {
  const sig = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]; if (b.length < 45 || sig.some((v, k) => b[k] !== v)) return null;
  const out = [b.subarray(0, 8)]; let i = 8, w = 0, h = 0, idat = false, iend = false, first = true;
  while (i + 12 <= b.length) {
    const len = u32(b, i), type = ascii(b, i + 4, 4); if (len > b.length || i + 12 + len > b.length || !/^[A-Za-z]{4}$/.test(type)) return null;
    if (first) { if (type !== "IHDR" || len !== 13) return null; w = u32(b, i + 8); h = u32(b, i + 12); first = false; }
    if (type === "IDAT") idat = true;
    if (!PNG_DROP.has(type)) out.push(b.subarray(i, i + 12 + len));
    i += 12 + len; if (type === "IEND") { iend = true; break; }
  }
  if (!iend || !idat || i !== b.length || !w || !h) return null; return { w, h, bytes: cat8(out) };
}
function parseWebp(b) {
  if (b.length < 20 || ascii(b, 0, 4) !== "RIFF" || ascii(b, 8, 4) !== "WEBP") return null;
  const size = (b[4] | (b[5] << 8) | (b[6] << 16) | (b[7] << 24)) >>> 0; if (size + 8 !== b.length && size + 9 !== b.length) return null;
  const le = (i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | ((b[i + 3] << 24) >>> 0); const out = []; let i = 12, w = 0, h = 0, first = true;
  while (i + 8 <= b.length) {
    const t = ascii(b, i, 4), len = le(i + 4) >>> 0, end = i + 8 + len; if (end > b.length) return null;
    if (first) {
      if (!["VP8 ", "VP8L", "VP8X"].includes(t)) return null; first = false;
      if (t === "VP8X") { if (len < 10) return null; w = 1 + (b[i + 12] | (b[i + 13] << 8) | (b[i + 14] << 16)); h = 1 + (b[i + 15] | (b[i + 16] << 8) | (b[i + 17] << 16)); }
      else if (t === "VP8L") { if (len < 5 || b[i + 8] !== 0x2F) return null; w = 1 + (b[i + 9] | ((b[i + 10] & 0x3F) << 8)); h = 1 + ((b[i + 10] >> 6) | (b[i + 11] << 2) | ((b[i + 12] & 0x0F) << 10)); }
      else { if (len < 10 || b[i + 11] !== 0x9D || b[i + 12] !== 0x01 || b[i + 13] !== 0x2A) return null; w = (b[i + 14] | (b[i + 15] << 8)) & 0x3FFF; h = (b[i + 16] | (b[i + 17] << 8)) & 0x3FFF; }
    }
    if (t !== "EXIF" && t !== "XMP ") { const c = b.slice(i, Math.min(end + (len & 1), b.length)); if (t === "VP8X") c[8] &= ~0x0C; out.push(c); }
    i = end + (len & 1);
  }
  if (first || !w || !h) return null; const body = cat8(out), res = new Uint8Array(12 + body.length); res.set(b.subarray(0, 4), 0);
  const total = 4 + body.length; res[4] = total & 255; res[5] = (total >> 8) & 255; res[6] = (total >> 16) & 255; res[7] = (total >>> 24) & 255; res.set(b.subarray(8, 12), 8); res.set(body, 12);
  return { w, h, bytes: res };
}
/* -> { type, mime, w, h, bytes } (métadonnées retirées) ou { error } */
function inspectImage(b) {
  let type = null, r = null;
  if (b.length >= 3 && b[0] === 0xFF && b[1] === 0xD8) { type = "jpeg"; r = parseJpeg(b); }
  else if (b.length >= 8 && b[0] === 0x89 && ascii(b, 1, 3) === "PNG") { type = "png"; r = parsePng(b); }
  else if (b.length >= 12 && ascii(b, 0, 4) === "RIFF" && ascii(b, 8, 4) === "WEBP") { type = "webp"; r = parseWebp(b); }
  if (!type) return { error: "unsupported_type" };
  if (!r) return { error: "corrupt_image" };
  if (r.w * r.h > MAX_PIXELS) return { error: "image_too_large" };
  return { type, mime: "image/" + type, w: r.w, h: r.h, bytes: r.bytes };
}

function publicView(o, full) {
  const v = { id: o.id, country: o.country, city: o.city, cats: o.cats, hours: o.hours, days: o.days, stay: o.stay, langs: o.langs || [], lxOn: !!o.lxOn, amen: o.amen || [], trav: o.trav || [], firstName: o.firstName, date: new Date(o.createdAt).toISOString().slice(0, 10) };
  const ph = o.photos || []; v.photoCount = ph.length;
  if (full) { v.cal = o.cal || {}; v.texts = o.texts; v.photos = ph.map((p) => ({ n: p.n, c: p.c })); } else { v.excerpt = (o.texts && o.texts.place || "").slice(0, 140); v.cover = ph.length ? ph[0].n : null; }
  return v;
}
const meta = (o) => ({ s: o.status, r: (o.reports || []).length, c: o.country, k: o.cats, st: o.stay, l: (o.langs || []).map((r) => r[0]), tv: o.trav || [], ts: o.createdAt, u: o.updatedAt || o.createdAt, e: String(o.emailHash || "").slice(0, 10) });
/* Durées de conservation (jours) — appliquées chaque nuit par la tâche planifiée (cron) et à la demande par POST /hg/admin/purge.
   pending  : demande jamais modérée -> données personnelles effacées, statut « removed »
   rejected : offre refusée -> données personnelles effacées, statut « removed »
   removed  : trace de modération (sans données personnelles) supprimée définitivement
   traveller: inscription voyageur (empreinte de l'e-mail seulement) expirée automatiquement par KV */
const RETAIN = { pending: 180, rejected: 30, removed: 365, traveller: 730 };
/* Photos : R2 si le binding PHOTOS existe (recommandé en production : pas de limite de métadonnées, moins cher), sinon KV. */
const phPut = (env, key, bytes, md) => env.PHOTOS ? env.PHOTOS.put(key, bytes) : env.KV.put(key, bytes, { metadata: md });
const phGet = async (env, key) => { if (env.PHOTOS) { const x = await env.PHOTOS.get(key); return x ? x.arrayBuffer() : null; } return env.KV.get(key, "arrayBuffer"); };
const phDel = (env, key) => env.PHOTOS ? env.PHOTOS.delete(key) : env.KV.delete(key);
/* Jeton de gestion : valable TOKEN_DAYS jours après la création de l'offre (sert à envoyer les photos juste après la publication). */
const tokenOk = async (env, off, tok) => !!off && /^[0-9a-f]{48}$/.test(tok) && now() - off.createdAt < TOKEN_DAYS * 86400000 && (await sha256(tok + (env.SECRET || ""))) === off.tk;
const saveOffer = (env, o) => env.KV.put("o:" + o.id, JSON.stringify(o), { metadata: meta(o) });
async function loadOffer(env, id) { if (!/^[0-9a-f]{20}$/.test(id)) return null; const raw = await env.KV.get("o:" + id); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }

/* ---------- Limites, identité, accès ---------- */
const emailHashOf = async (env, email) => sha256("e|" + email + (env.SECRET || ""));
/* Un abonné IPv6 dispose d'un réseau /64 entier : les limites comptent par réseau, sinon il suffit de changer d'adresse pour les contourner. */
function netOf(ip) {
  if (!ip.includes(":")) return ip;
  if (ip.includes(".")) return ip.slice(ip.lastIndexOf(":") + 1);   /* IPv4 mappée (::ffff:a.b.c.d) */
  const [h, t] = ip.split("::"), head = h ? h.split(":") : [], tail = t ? t.split(":") : [];
  const all = t === undefined ? head : head.concat(Array(Math.max(0, 8 - head.length - tail.length)).fill("0"), tail);
  return all.slice(0, 4).map((x) => (parseInt(x, 16) || 0).toString(16)).join(":");
}
const ipOf = async (req, env) => (await sha256(netOf(req.headers.get("CF-Connecting-IP") || "0") + "|" + (env.SECRET || ""))).slice(0, 16);
async function limit(env, key, max, windowSec) {
  const k = "rl:" + key, n = parseInt((await env.KV.get(k)) || "0", 10) || 0;
  if (n >= max) return false; await env.KV.put(k, String(n + 1), { expirationTtl: Math.max(60, windowSec) }); return true;
}
async function readJson(req) {
  const len = parseInt(req.headers.get("Content-Length") || "0", 10); if (len > MAX_BODY) return { tooBig: true };
  const text = await req.text(); if (text.length > MAX_BODY) return { tooBig: true };
  try { return { body: JSON.parse(text || "{}") }; } catch (e) { return { bad: true }; }
}
async function isAdmin(req, env) {
  const key = req.headers.get("X-Admin-Key") || ""; if (!env.ADMIN_KEY || !key) return false;
  return (await sha256("a|" + key)) === (await sha256("a|" + env.ADMIN_KEY));
}
const bearer = (req) => { const m = /^Bearer ([0-9a-f]{48})$/.exec(req.headers.get("Authorization") || ""); return m ? m[1] : ""; };
const visitorKey = async (env, token) => "v:" + (await sha256(token + (env.SECRET || ""))).slice(0, 64);

/* ---- Demandes d'accueil + messagerie KOVA (hôte <-> voyageur), ouverte seulement après acceptation par l'hôte ---- */
const kovaOn = (env) => !!(env.KOVA_API_URL && env.KOVA_HMAC_KEY_ID && env.KOVA_HMAC_SECRET);
const reqOpen = (env, q, off) => kovaOn(env) && q.status === "accepted" && !!off && off.status === "approved";
async function hmacHex(secret, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
async function kovaCall(env, path, payload) {
  const body = payload === undefined ? "" : JSON.stringify(payload), ts = String(Math.floor(now() / 1000)), nonce = rnd(16);
  const sig = await hmacHex(env.KOVA_HMAC_SECRET, ["KOVA-HMAC-SHA256", ts, nonce, "POST", path, await sha256(body)].join("\n"));
  const res = await fetch(new URL(path, env.KOVA_API_URL).toString(), {
    method: "POST", body: body || undefined, signal: AbortSignal.timeout(10000),
    headers: { "content-type": "application/json", "x-kova-key-id": env.KOVA_HMAC_KEY_ID, "x-kova-timestamp": ts, "x-kova-nonce": nonce, "x-kova-signature": sig },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error("kova_" + res.status);
  return data;
}
const kovaAgreement = (q) => "hg-" + q.id;
const saveReq = (env, q) => env.KV.put("q:" + q.id, JSON.stringify(q), { metadata: { o: q.offerId, s: q.status }, expirationTtl: 120 * 86400 });
async function loadReq(env, id) { if (!/^[0-9a-f]{20}$/.test(id)) return null; const raw = await env.KV.get("q:" + id); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
async function reqsOf(env, offerId) {
  const out = []; let cursor;
  do { const r = await env.KV.list({ prefix: "q:", cursor, limit: 1000 }); for (const k of r.keys) if (k.metadata && k.metadata.o === offerId) out.push(k.name.slice(2)); cursor = r.list_complete ? null : r.cursor; } while (cursor);
  return out;
}
async function kovaCloseReq(env, q) {
  if (!kovaOn(env) || !q || !q.kova) return;
  try { await kovaCall(env, "/v1/integrations/checkmyvisa/agreements/" + encodeURIComponent(kovaAgreement(q)) + "/close"); } catch (e) { /* meilleur effort : le lien expire de toute façon */ }
  await env.KV.delete("kl:" + q.id + ":host"); await env.KV.delete("kl:" + q.id + ":traveler");
}
async function closeRequestsOf(env, offerId) {
  for (const id of await reqsOf(env, offerId)) { const q = await loadReq(env, id); if (q && q.status !== "closed") { await kovaCloseReq(env, q); q.status = "closed"; q.updatedAt = now(); await saveReq(env, q); } }
}
/* KOVA exige les deux rôles à chaque appel et révoque les liens non utilisés : l'autre lien (à usage unique) reste 1 h en KV pour ne pas être révoqué avant d'avoir servi. */
async function kovaReqLink(env, q, off, role, lang) {
  const stored = await env.KV.get("kl:" + q.id + ":" + role);
  if (stored) { await env.KV.delete("kl:" + q.id + ":" + role); return stored; }
  const hostId = "host:" + off.id, travId = "trav:" + q.vk.slice(2, 26);
  const r = await kovaCall(env, "/v1/integrations/checkmyvisa/invitations", {
    agreementId: kovaAgreement(q), module: "host_go", ttlHours: 72,
    participants: [
      { externalUserId: hostId, displayName: String(off.firstName || "Hôte").slice(0, 40), role: "host", locale: role === "host" ? lang : "en" },
      { externalUserId: travId, displayName: String(q.name || "Voyageur").slice(0, 40), role: "traveler", locale: role === "traveler" ? lang : "en" },
    ],
  });
  const links = {}; for (const i of (r && r.invitations) || []) links[i.externalUserId] = i.url;
  const mine = links[role === "host" ? hostId : travId], theirs = links[role === "host" ? travId : hostId];
  if (!mine) throw new Error("kova_no_link");
  if (theirs) await env.KV.put("kl:" + q.id + ":" + (role === "host" ? "traveler" : "host"), theirs, { expirationTtl: 3600 });
  if (!q.kova) { q.kova = true; await saveReq(env, q); }
  return mine;
}
const safeLang = (u) => { const l = u.searchParams.get("lang") || ""; return /^[a-z]{2}(-[A-Z]{2})?$/.test(l) ? l : "en"; };
async function reqMessenger(req, env, url, q, off, role) {
  if (!reqOpen(env, q, off)) return fail(req, env, 403, "messenger_closed");
  try { return json(req, env, { ok: true, url: await kovaReqLink(env, q, off, role, safeLang(url)) }); } catch (e) { return fail(req, env, 502, "messenger_unavailable"); }
}
const reqView = (env, q, off) => ({ id: q.id, name: q.name, message: q.message, mc: q.mc || "", guestProfile: q.guestProfile || null, status: q.status, createdAt: q.createdAt, messenger: reqOpen(env, q, off) });

/* Profil voyageur complet (v2) : niveaux de langue, voyageurs, dates, compétences, besoins, expérience. Tout est déclaratif, rien n'est vérifié. -> { profile } ou { error } */
function readGuestV2(p) {
  if (!p || typeof p !== "object" || Array.isArray(p) || p.version !== 2) return { error: "bad_guest_profile" };
  const list = (value, max, limit) => {
    if (!Array.isArray(value) || value.length > limit) return null;
    const out = [];
    for (const item of value) { const n = int(item, 0, max); if (n === null || out.includes(n)) return null; out.push(n); }
    return out;
  };
  const day = (v) => (v === "" ? "" : typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v + "T00:00:00Z")) ? v : null);
  const purpose = int(p.purpose, 1, 11), duration = int(p.duration, 0, 5), travellers = int(p.travellers, 1, 12), experience = int(p.experience, 0, 1);
  const languages = list(p.languages, 7, 8), facts = list(p.facts, 3, 4), skills = list(p.skills, 13, 14);
  const levels = Array.isArray(p.levels) && languages && p.levels.length === languages.length && p.levels.every((n) => int(n, 0, 3) !== null) ? p.levels.slice() : null;
  const destination = p.destination === "" ? "" : (typeof p.destination === "string" && /^[a-z]{2}$/i.test(p.destination) ? p.destination.toLowerCase() : null);
  const arrival = day(p.arrival), departure = day(p.departure);
  const bad = purpose === null || duration === null || travellers === null || experience === null || !languages || !languages.length || !levels || !facts || !skills || destination === null ||
    arrival === null || departure === null || (arrival && departure && departure <= arrival) || typeof p.flexible !== "boolean" ||
    (p.city !== undefined && typeof p.city !== "string") || (p.needs !== undefined && typeof p.needs !== "string") || (p.introduction !== undefined && typeof p.introduction !== "string") ||
    Object.keys(p).some((k) => !["version", "purpose", "languages", "levels", "duration", "destination", "city", "travellers", "arrival", "departure", "flexible", "skills", "facts", "needs", "experience", "introduction"].includes(k));
  if (bad) return { error: "bad_guest_profile" };
  const city = str(p.city, 80), needs = str(p.needs, 200), introduction = str(p.introduction, 400);
  return { profile: { version: 2, purpose, languages, levels, duration, destination, ...(city ? { city } : {}), travellers, arrival, departure, flexible: p.flexible, skills, facts, ...(needs ? { needs } : {}), experience, ...(introduction ? { introduction } : {}) } };
}

/* ---------- Connexion avec Google : le jeton (JWT RS256) est vérifié ici avec les clés publiques de Google ; aucun code secret n'est nécessaire ---------- */
const GOOGLE_CLIENT_ID = "158022581063-bhe1bjm1nmq4qv3aj8m1cnf33r1jbsul.apps.googleusercontent.com";   /* identifiant public (réglage GOOGLE_CLIENT_ID pour le remplacer) */
const b64u = (t) => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(t.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const b64uText = (t) => new TextDecoder().decode(b64u(t));
/* Clés publiques des fournisseurs (JWKS), gardées 1 h en KV ; env.GOOGLE_JWKS / env.MICROSOFT_JWKS permettent de les injecter pour les tests. */
const JWKS = { google: { url: "https://www.googleapis.com/oauth2/v3/certs", cache: "gk:jwks", inj: "GOOGLE_JWKS" }, microsoft: { url: "https://login.microsoftonline.com/consumers/discovery/v2.0/keys", cache: "mk:jwks", inj: "MICROSOFT_JWKS" } };
async function jwksOf(env, kind, refresh) {
  const c = JWKS[kind];
  if (env[c.inj]) { try { return JSON.parse(env[c.inj]).keys; } catch (e) { return null; } }
  if (!refresh) { const hit = await env.KV.get(c.cache); if (hit) { try { return JSON.parse(hit).keys; } catch (e) { /* on retélécharge */ } } }
  try {
    const r = await fetch(c.url); if (!r.ok) return null;
    const j = await r.json(); if (!j || !Array.isArray(j.keys)) return null;
    await env.KV.put(c.cache, JSON.stringify({ keys: j.keys }), { expirationTtl: 3600 }); return j.keys;
  } catch (e) { return null; }
}
/* Signature RS256 d'un jeton d'identité -> contenu (payload) ou null ; les revendications (émetteur, destinataire, date…) sont contrôlées par l'appelant. */
async function verifyJwt(env, kind, credential) {
  const cred = String(credential || ""), parts = cred.split("."); if (cred.length > 4096 || parts.length !== 3) return null;
  let head, pay; try { head = JSON.parse(b64uText(parts[0])); pay = JSON.parse(b64uText(parts[1])); } catch (e) { return null; }
  if (!head || head.alg !== "RS256" || typeof head.kid !== "string" || !pay || typeof pay !== "object") return null;
  let jwk = null;
  for (const refresh of [false, true]) { const keys = await jwksOf(env, kind, refresh); jwk = keys && keys.find((k) => k.kid === head.kid && k.kty === "RSA"); if (jwk || env[JWKS[kind].inj]) break; }
  if (!jwk) return null;
  try {
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64u(parts[2]), enc.encode(parts[0] + "." + parts[1])))) return null;
  } catch (e) { return null; }
  return pay;
}
/* -> { email, name } ou null (signature, émetteur, destinataire, date et e-mail vérifié contrôlés) */
async function readGoogleToken(env, credential) {
  const pay = await verifyJwt(env, "google", credential); if (!pay) return null;
  const t = Math.floor(now() / 1000);
  if (pay.aud !== (env.GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID) || !["https://accounts.google.com", "accounts.google.com"].includes(pay.iss) || !(pay.exp > t) || (pay.iat && pay.iat > t + 300)) return null;
  if ((pay.email_verified !== true && pay.email_verified !== "true") || typeof pay.email !== "string") return null;
  const email = pay.email.trim().toLowerCase(); if (!emailOk(email)) return null;
  return { email, name: str(pay.given_name || pay.name || "", LIM.name) };
}
/* Connexion avec Microsoft : SEULEMENT les comptes personnels (Outlook, Hotmail, Live), dont l'adresse est vérifiée par Microsoft. Les comptes professionnels sont refusés : leur adresse n'est pas garantie. */
const MS_PERSONAL_TENANT = "9188040d-6c67-4c5b-b112-36a304b66dad";
async function readMicrosoftToken(env, credential, nonce) {
  if (!env.MICROSOFT_CLIENT_ID || !/^[0-9a-f]{32}$/.test(String(nonce || ""))) return null;
  const pay = await verifyJwt(env, "microsoft", credential); if (!pay) return null;
  const t = Math.floor(now() / 1000);
  if (pay.aud !== env.MICROSOFT_CLIENT_ID || pay.tid !== MS_PERSONAL_TENANT || pay.iss !== "https://login.microsoftonline.com/" + MS_PERSONAL_TENANT + "/v2.0" || pay.nonce !== nonce || !(pay.exp > t) || (pay.nbf && pay.nbf > t + 300) || (pay.iat && pay.iat > t + 300)) return null;
  const raw = typeof pay.email === "string" ? pay.email : (typeof pay.preferred_username === "string" ? pay.preferred_username : "");
  const email = raw.trim().toLowerCase(); if (!emailOk(email)) return null;
  return { email, name: str(String(pay.name || "").split(" ")[0] || "", LIM.name) };
}

/* ---------- Comptes sans mot de passe : inscription, activation et connexion par lien envoyé par e-mail ---------- */
const ACCT = { activateMin: 24 * 60, loginMin: 15, sessionDays: 30, recordDays: 400, pendingDays: 7, roles: ["traveller", "host"], langs: ["fr", "en", "ar", "es", "pt", "de", "zh"] };
/* Textes des e-mails : {n} = prénom, {l} = lien, {d} = durée de validité. Le lien est à usage unique et ne contient aucune donnée personnelle. */
const MAILS = {
  fr: { activate: ["Activez votre compte Host & Go", "Bonjour {n},\n\nPour activer votre compte Host & Go, ouvrez ce lien (valable {d}, à usage unique) :\n{l}\n\nSi vous n’êtes pas à l’origine de cette demande, ignorez ce message : rien ne sera activé.\n\nHost & Go"], login: ["Votre lien de connexion Host & Go", "Bonjour {n},\n\nPour vous connecter, ouvrez ce lien (valable {d}, à usage unique) :\n{l}\n\nSi vous n’avez rien demandé, ignorez ce message.\n\nHost & Go"], d: { activate: "24 h", login: "15 minutes" } },
  en: { activate: ["Activate your Host & Go account", "Hello {n},\n\nTo activate your Host & Go account, open this link (valid for {d}, single use):\n{l}\n\nIf you did not make this request, ignore this message: nothing will be activated.\n\nHost & Go"], login: ["Your Host & Go sign-in link", "Hello {n},\n\nTo sign in, open this link (valid for {d}, single use):\n{l}\n\nIf you did not ask for it, ignore this message.\n\nHost & Go"], d: { activate: "24 hours", login: "15 minutes" } },
  ar: { activate: ["فعّل حسابك في Host & Go", "مرحباً {n}،\n\nلتفعيل حسابك في Host & Go افتح هذا الرابط (صالح لمدة {d}، يُستعمل مرة واحدة):\n{l}\n\nإن لم تكن أنت صاحب هذا الطلب فتجاهل هذه الرسالة: لن يتم تفعيل أي شيء.\n\nHost & Go"], login: ["رابط الدخول إلى Host & Go", "مرحباً {n}،\n\nللدخول افتح هذا الرابط (صالح لمدة {d}، يُستعمل مرة واحدة):\n{l}\n\nإن لم تطلب ذلك فتجاهل هذه الرسالة.\n\nHost & Go"], d: { activate: "24 ساعة", login: "15 دقيقة" } },
  es: { activate: ["Active su cuenta de Host & Go", "Hola {n}:\n\nPara activar su cuenta de Host & Go, abra este enlace (válido durante {d}, de un solo uso):\n{l}\n\nSi usted no ha hecho esta solicitud, ignore este mensaje: no se activará nada.\n\nHost & Go"], login: ["Su enlace de acceso a Host & Go", "Hola {n}:\n\nPara iniciar sesión, abra este enlace (válido durante {d}, de un solo uso):\n{l}\n\nSi no lo ha solicitado, ignore este mensaje.\n\nHost & Go"], d: { activate: "24 horas", login: "15 minutos" } },
  pt: { activate: ["Ative a sua conta Host & Go", "Olá {n},\n\nPara ativar a sua conta Host & Go, abra esta ligação (válida durante {d}, de utilização única):\n{l}\n\nSe não fez este pedido, ignore esta mensagem: nada será ativado.\n\nHost & Go"], login: ["A sua ligação de acesso ao Host & Go", "Olá {n},\n\nPara iniciar sessão, abra esta ligação (válida durante {d}, de utilização única):\n{l}\n\nSe não fez este pedido, ignore esta mensagem.\n\nHost & Go"], d: { activate: "24 horas", login: "15 minutos" } },
  de: { activate: ["Aktivieren Sie Ihr Host-&-Go-Konto", "Guten Tag {n},\n\num Ihr Host-&-Go-Konto zu aktivieren, öffnen Sie diesen Link (gültig für {d}, nur einmal verwendbar):\n{l}\n\nWenn Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese Nachricht: Es wird nichts aktiviert.\n\nHost & Go"], login: ["Ihr Anmeldelink für Host & Go", "Guten Tag {n},\n\nzum Anmelden öffnen Sie diesen Link (gültig für {d}, nur einmal verwendbar):\n{l}\n\nWenn Sie ihn nicht angefordert haben, ignorieren Sie diese Nachricht.\n\nHost & Go"], d: { activate: "24 Stunden", login: "15 Minuten" } },
  zh: { activate: ["激活你的 Host & Go 账户", "你好 {n}：\n\n请打开此链接以激活你的 Host & Go 账户（{d}内有效，仅限使用一次）：\n{l}\n\n如果这不是你本人的操作，请忽略此邮件，账户不会被激活。\n\nHost & Go"], login: ["你的 Host & Go 登录链接", "你好 {n}：\n\n请打开此链接登录（{d}内有效，仅限使用一次）：\n{l}\n\n如果不是你本人请求的，请忽略此邮件。\n\nHost & Go"], d: { activate: "24 小时", login: "15 分钟" } },
};
const mailOn = (env) => typeof env.MAIL_SEND === "function" || !!env.RESEND_API_KEY || !!env.MAIL_WEBHOOK;
/* Envoi par un service externe : Resend (RESEND_API_KEY, expéditeur MAIL_FROM sur un domaine vérifié) ou, à défaut, un webhook (MAIL_WEBHOOK, secret MAIL_SECRET). Le Worker ne garde aucun accès à une boîte e-mail. */
async function sendMail(env, msg) {
  try {
    if (typeof env.MAIL_SEND === "function") return !!(await env.MAIL_SEND(msg));
    if (env.RESEND_API_KEY) {
      const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + env.RESEND_API_KEY }, body: JSON.stringify({ from: env.MAIL_FROM || "Host & Go <no-reply@checkmyvisa.org>", to: [msg.to], subject: msg.subject, text: msg.text }) });
      return r.ok;
    }
    if (!env.MAIL_WEBHOOK) return false;
    const r = await fetch(env.MAIL_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json", ...(env.MAIL_SECRET ? { Authorization: "Bearer " + env.MAIL_SECRET } : {}) }, body: JSON.stringify({ to: msg.to, subject: msg.subject, text: msg.text, data: { kind: "hostgo-account" } }) });
    return r.ok;
  } catch (e) { return false; }
}
const loadUser = async (env, h) => { try { const raw = await env.KV.get("u:" + h); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } };
const saveUser = (env, h, u) => env.KV.put("u:" + h, JSON.stringify(u), { expirationTtl: (u.status === "active" ? ACCT.recordDays : ACCT.pendingDays) * 86400 });
const tokKey = async (env, prefix, token) => prefix + (await sha256(prefix + token + (env.SECRET || "")));
/* Lien à usage unique : seul son haché est conservé ; il est dans le fragment (#t=) pour ne jamais apparaître dans les journaux d'un serveur. */
async function sendLink(env, h, kind, user) {
  const token = rnd(24), minutes = kind === "activate" ? ACCT.activateMin : ACCT.loginMin, t = MAILS[user.lang] || MAILS.fr;
  await env.KV.put(await tokKey(env, "ml:", token), JSON.stringify({ h, kind, ts: now() }), { expirationTtl: minutes * 60 });
  const link = String(env.SITE_URL || "https://checkmyvisa.org").replace(/\/$/, "") + "/hostgo-compte.html#t=" + token;
  const [subject, body] = t[kind];
  return sendMail(env, { to: user.email, subject, text: body.replace("{n}", user.firstName).replace("{d}", t.d[kind]).replace("{l}", link) });
}
async function sessionUser(req, env) {
  const tk = bearer(req); if (!tk) return null;
  const raw = await env.KV.get(await tokKey(env, "as:", tk)); if (!raw) return null;
  try { const s = JSON.parse(raw), u = await loadUser(env, s.h); return u && u.status === "active" ? { h: s.h, u, tk } : null; } catch (e) { return null; }
}
const publicUser = (u) => ({ role: u.role, firstName: u.firstName, email: u.email, lang: u.lang, createdAt: u.createdAt, profile: u.profile || null, profileDone: !!u.profile });

/* Connexion par un fournisseur d'identité (Google, Microsoft) : identité déjà vérifiée par le fournisseur -> compte actif et session. */
async function socialSignIn(req, env, b, g) {
  const h = await emailHashOf(env, g.email), role = String(b.role || ""), lang = ACCT.langs.includes(b.lang) ? b.lang : "fr";
  let u = await loadUser(env, h);
  if (!u) {                                        /* première connexion : il faut le rôle choisi et l'accord sur les conditions */
    if (!ACCT.roles.includes(role) || b.consent !== true) return fail(req, env, 404, "no_account");
    if ((role === "traveller" && (await env.KV.get("e:" + h))) || (role === "host" && (await env.KV.get("t:" + h)))) return fail(req, env, 409, "role_conflict");
    u = { email: g.email, firstName: g.name || str(g.email.split("@")[0], LIM.name), role, lang, status: "pending", createdAt: now(), consentAt: now() };
  } else if (ACCT.roles.includes(role) && role !== u.role) return fail(req, env, 409, "role_conflict");
  if (u.status !== "active") { u.status = "active"; u.activatedAt = now(); if (u.role === "traveller") await env.KV.put("t:" + h, String(now()), { expirationTtl: RETAIN.traveller * 86400 }); }   /* le fournisseur a déjà vérifié l'adresse */
  await saveUser(env, h, u);
  const session = rnd(24); await env.KV.put(await tokKey(env, "as:", session), JSON.stringify({ h, ts: now() }), { expirationTtl: ACCT.sessionDays * 86400 });
  return json(req, env, { ok: true, session, account: publicUser(u) });
}

async function handle(req, env) {
  const url = new URL(req.url), path = url.pathname.replace(/\/+$/, ""), m = req.method;
  if (m === "OPTIONS") return new Response(null, { status: 204, headers: cors(req, env) });
  const o = req.headers.get("Origin"); if (o && m !== "GET" && !origins(env).includes(o)) return fail(req, env, 403, "origin");
  if (!path.startsWith("/hg")) return fail(req, env, 404, "not_found");
  if (path === "/hg/health" && m === "GET") return json(req, env, { ok: true, service: "visa-hostgo" });
  if (!env.KV || !env.SECRET) return fail(req, env, 503, "not_configured");
  const ip = await ipOf(req, env);
  let r;

  /* ----- Administration ----- */
  if (path.startsWith("/hg/admin/")) {
    if (!(await limit(env, "adm:" + ip, 60, 900))) return fail(req, env, 429, "rate");
    if ((parseInt((await env.KV.get("rl:admbad:" + ip)) || "0", 10) || 0) >= 10) return fail(req, env, 429, "locked");
    if (!(await isAdmin(req, env))) { await limit(env, "admbad:" + ip, 10, 900); return fail(req, env, 401, "admin"); }
    if (path === "/hg/admin/queue" && m === "GET") {
      const st = url.searchParams.get("status") || "pending"; if (!STATUSES.includes(st) && st !== "reported") return fail(req, env, 400, "bad_status");
      const all = await scan(env), ids = all.filter((k) => k.metadata && (st === "reported" ? k.metadata.r > 0 && k.metadata.s !== "removed" && k.metadata.s !== "rejected" : k.metadata.s === st)).sort((a, b) => a.metadata.ts - b.metadata.ts).slice(0, 50);
      const items = []; for (const k of ids) { const x = await loadOffer(env, k.name.slice(2)); if (x) { const { tk, emailHash, ...rest } = x; items.push(rest); } }
      const counts = {}, byMail = {}; for (const k of all) { const d = k.metadata; if (!d) continue; counts[d.s] = (counts[d.s] || 0) + 1; if (d.r > 0 && d.s !== "removed" && d.s !== "rejected") counts.reported = (counts.reported || 0) + 1; if (d.e && d.s !== "removed") byMail[d.e] = (byMail[d.e] || 0) + 1; }
      /* Doublons possibles (même e-mail, deux demandes simultanées depuis deux sites : limite connue de KV) : signalés à la modération. */
      for (const it of items) { const e = String(ids.find((k) => k.name === "o:" + it.id)?.metadata?.e || ""); if (e && byMail[e] > 1) it.dupEmail = true; }
      counts.duplicates = Object.values(byMail).filter((v) => v > 1).length;
      return json(req, env, { ok: true, items, counts, truncated: !!all.truncated });
    }
    if (path === "/hg/admin/purge" && m === "POST") return json(req, env, { ok: true, ...(await purge(env)) });
    if (path === "/hg/admin/codes" && m === "POST") {
      r = await readJson(req); if (!r.body) return fail(req, env, 400, "bad_body");
      const n = int(r.body.n, 1, 50), days = int(r.body.days, 1, 365); if (n === null || days === null) return fail(req, env, 400, "bad_params");
      const codes = []; for (let i = 0; i < n; i++) { const c = rnd(6).toUpperCase(); codes.push(c); await env.KV.put("c:" + (await sha256(c + (env.SECRET || ""))), JSON.stringify({ days, createdAt: now() })); }
      return json(req, env, { ok: true, codes, days });
    }
    const ap = /^\/hg\/admin\/offers\/([0-9a-f]{20})\/photos\/([0-9])$/.exec(path);
    if (ap && m === "GET") { const off = await loadOffer(env, ap[1]); if (!off) return fail(req, env, 404, "not_found"); return photoResponse(req, env, off, +ap[2], "private, no-store"); }
    const a = /^\/hg\/admin\/offers\/([0-9a-f]{20})\/(approve|reject|hide|remove)$/.exec(path);
    if (a && m === "POST") {
      const off = await loadOffer(env, a[1]); if (!off) return fail(req, env, 404, "not_found");
      if (off.status === "removed") return fail(req, env, 409, "already_removed");
      r = await readJson(req); const note = str(r.body && r.body.note, LIM.note);
      off.status = { approve: "approved", reject: "rejected", hide: "hidden", remove: "removed" }[a[2]]; off.updatedAt = now();
      if (off.status !== "approved") await closeRequestsOf(env, off.id);
      (off.notes = off.notes || []).push({ ts: now(), action: a[2], note }); off.notes = off.notes.slice(-20);
      if (a[2] === "approve") { off.reports = []; }
      if (a[2] === "remove") { await purgePhotos(env, off); scrub(off); }
      await saveOffer(env, off); if (a[2] === "remove") await env.KV.delete("e:" + off.emailHash);
      return json(req, env, { ok: true, id: off.id, status: off.status });
    }
    return fail(req, env, 404, "not_found");
  }

  /* ----- Publication ----- */
  if (path === "/hg/offers" && m === "POST") {
    if (!(await limit(env, "pub:" + ip, 5, 3600))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const b = r.body; if (b.hp) return json(req, env, { ok: true, id: "0".repeat(20), status: "pending" });   /* leurre anti-robot : succès factice, rien n'est enregistré */
    if (!LIM.sid.test(String(b.sid || ""))) return fail(req, env, 400, "bad_sid");
    if (b.consent !== true) return fail(req, env, 400, "consent_required");
    const id = (await sha256("o|" + b.sid + (env.SECRET || ""))).slice(0, 20), token = (await sha256("tk|" + b.sid + (env.SECRET || ""))).slice(0, 48);
    const ex = await loadOffer(env, id);
    if (ex) {                                                       /* nouvel essai (réponse perdue, double envoi) : on renvoie la même offre, sans rien écrire */
      if (ex.status === "removed") return fail(req, env, 409, "sid_used");
      const em = str(b.email, LIM.email).toLowerCase();
      if (!em || (await emailHashOf(env, em)) !== ex.emailHash) return fail(req, env, 409, "sid_used");
      return json(req, env, { ok: true, id, editToken: now() - ex.createdAt < TOKEN_DAYS * 86400000 ? token : undefined, status: ex.status, duplicate: true });
    }
    const parsed = readOffer(b, false); if (parsed.error) return fail(req, env, 400, parsed.error);
    const emailHash = await emailHashOf(env, parsed.offer.email);
    if (await env.KV.get("t:" + emailHash)) return fail(req, env, 409, "role_conflict");
    const taken = await env.KV.get("e:" + emailHash); if (taken && taken !== id) return fail(req, env, 409, "already_registered");
    const off = { ...parsed.offer, id, sid: b.sid, emailHash, tk: await sha256(token + (env.SECRET || "")), status: "pending", createdAt: now(), updatedAt: now(), reports: [], photos: [], lang: ["fr", "en", "ar"].includes(b.lang) ? b.lang : "fr" };
    off.hours = off.hours || 0; off.days = off.days || 0; off.stay = off.stay || 0;
    await env.KV.put("e:" + emailHash, id);
    /* KV n'offre pas d'écriture atomique : si une autre demande du même e-mail a écrit le verrou entre-temps, on relit et le perdant s'efface (meilleur effort, voir en-tête). */
    if ((await env.KV.get("e:" + emailHash)) !== id) return fail(req, env, 409, "already_registered");
    await saveOffer(env, off);
    return json(req, env, { ok: true, id, editToken: token, status: "pending" }, 201);
  }

  /* ----- Consultation ----- */
  if (path === "/hg/offers" && m === "GET") {
    const q = url.searchParams, f = {
      country: q.get("country"), cat: q.get("cat"), maxStay: q.get("maxStay") === null || q.get("maxStay") === "" ? null : +q.get("maxStay"),
      lang: q.get("lang") === null || q.get("lang") === "" ? null : +q.get("lang"), trav: q.get("trav") === null || q.get("trav") === "" ? null : +q.get("trav"), page: Math.max(0, parseInt(q.get("page") || "0", 10) || 0)
    };
    if (f.country && !COUNTRIES.includes(f.country)) return fail(req, env, 400, "bad_country");
    if (f.cat && !CATS.includes(f.cat)) return fail(req, env, 400, "bad_cat");
    if ((f.maxStay !== null && int(f.maxStay, 0, 5) === null) || (f.lang !== null && int(f.lang, 0, 9) === null) || (f.trav !== null && int(f.trav, 0, 3) === null)) return fail(req, env, 400, "bad_filter");
    const rows = (await scan(env)).filter((k) => { const d = k.metadata; return d && d.s === "approved" && (!f.country || d.c === f.country) && (!f.cat || (d.k || []).includes(f.cat)) && (f.maxStay === null || d.st <= f.maxStay) && (f.lang === null || (d.l || []).includes(f.lang)) && (f.trav === null || (d.tv || []).includes(f.trav)); })
      .sort((a, b) => b.metadata.ts - a.metadata.ts);
    const slice = rows.slice(f.page * PAGE_SIZE, f.page * PAGE_SIZE + PAGE_SIZE), items = [];
    for (const k of slice) { const x = await loadOffer(env, k.name.slice(2)); if (x && x.status === "approved") items.push(publicView(x, false)); }
    return json(req, env, { ok: true, items, total: rows.length, page: f.page, pageSize: PAGE_SIZE }, 200, { "Cache-Control": "public, max-age=60" });
  }
  let a = /^\/hg\/offers\/([0-9a-f]{20})$/.exec(path);
  if (a && m === "GET") { const off = await loadOffer(env, a[1]); if (!off || off.status !== "approved") return fail(req, env, 404, "not_found"); return json(req, env, { ok: true, offer: publicView(off, true) }, 200, { "Cache-Control": "public, max-age=60" }); }

  /* ----- Inscription voyageur : un e-mail ne peut pas être à la fois hôte et voyageur ----- */
  if (path === "/hg/travellers" && m === "POST") {
    if (!(await limit(env, "trv:" + ip, 10, 3600))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body || typeof r.body !== "object") return fail(req, env, 400, "bad_body");
    if (r.body.hp) return json(req, env, { ok: true });
    const em = str(r.body.email, LIM.email).toLowerCase(); if (!emailOk(em)) return fail(req, env, 400, "bad_email"); if (r.body.consent !== true) return fail(req, env, 400, "consent_required");
    const h = await emailHashOf(env, em); if (await env.KV.get("e:" + h)) return fail(req, env, 409, "role_conflict");
    await env.KV.put("t:" + h, String(now()), { expirationTtl: RETAIN.traveller * 86400 }); return json(req, env, { ok: true });
  }

  /* ----- Comptes : inscription, activation, connexion par lien, profil ----- */
  if (path.startsWith("/hg/account")) {
    if (!mailOn(env) && (path === "/hg/account/signup" || path === "/hg/account/login")) return fail(req, env, 503, "mail_unavailable");
    if (path === "/hg/account/signup" && m === "POST") {
      if (!(await limit(env, "acs:" + ip, 10, 3600))) return fail(req, env, 429, "rate");
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body || typeof r.body !== "object" || Array.isArray(r.body)) return fail(req, env, 400, "bad_body");
      const b = r.body; if (b.hp) return json(req, env, { ok: true }, 202);   /* leurre anti-robot */
      const email = str(b.email, LIM.email).toLowerCase(), firstName = str(b.firstName, LIM.name), role = String(b.role || ""), lang = ACCT.langs.includes(b.lang) ? b.lang : "fr";
      if (!emailOk(email)) return fail(req, env, 400, "bad_email"); if (!firstName) return fail(req, env, 400, "bad_name"); if (!ACCT.roles.includes(role)) return fail(req, env, 400, "bad_role"); if (b.consent !== true) return fail(req, env, 400, "consent_required");
      const h = await emailHashOf(env, email);
      if (!(await limit(env, "acm:" + h, 3, 3600))) return fail(req, env, 429, "rate");
      /* un e-mail est hôte OU voyageur, jamais les deux */
      if ((role === "traveller" && (await env.KV.get("e:" + h))) || (role === "host" && (await env.KV.get("t:" + h)))) return fail(req, env, 409, "role_conflict");
      const ex = await loadUser(env, h);
      if (ex && ex.role !== role) return fail(req, env, 409, "role_conflict");
      let user = ex;
      if (!ex) { user = { email, firstName, role, lang, status: "pending", createdAt: now(), consentAt: now() }; await saveUser(env, h, user); }
      else if (ex.status === "pending") { user = { ...ex, firstName, lang }; await saveUser(env, h, user); }
      /* compte déjà actif : on envoie un lien de connexion, la réponse reste la même (on ne révèle rien) */
      if (!(await sendLink(env, h, user.status === "active" ? "login" : "activate", user))) return fail(req, env, 502, "mail_failed");
      return json(req, env, { ok: true }, 202);
    }
    if (path === "/hg/account/login" && m === "POST") {
      if (!(await limit(env, "acl:" + ip, 20, 3600))) return fail(req, env, 429, "rate");
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body || typeof r.body !== "object" || Array.isArray(r.body)) return fail(req, env, 400, "bad_body");
      const b = r.body; if (b.hp) return json(req, env, { ok: true }, 202);
      const email = str(b.email, LIM.email).toLowerCase(); if (!emailOk(email)) return fail(req, env, 400, "bad_email");
      const h = await emailHashOf(env, email);
      if (!(await limit(env, "acm:" + h, 3, 3600))) return fail(req, env, 429, "rate");
      const u = await loadUser(env, h);
      if (u) await sendLink(env, h, u.status === "active" ? "login" : "activate", u);
      return json(req, env, { ok: true }, 202);      /* même réponse que l'e-mail existe ou non */
    }
    if (path === "/hg/account/verify" && m === "POST") {
      if (!(await limit(env, "acv:" + ip, 30, 3600))) return fail(req, env, 429, "rate");
      r = await readJson(req); if (!r.body || typeof r.body !== "object") return fail(req, env, 400, "bad_body");
      const token = String(r.body.token || ""); if (!/^[0-9a-f]{48}$/.test(token)) return fail(req, env, 400, "invalid_link");
      const key = await tokKey(env, "ml:", token), raw = await env.KV.get(key); if (!raw) return fail(req, env, 400, "invalid_link");
      await env.KV.delete(key);                       /* usage unique */
      let rec; try { rec = JSON.parse(raw); } catch (e) { return fail(req, env, 400, "invalid_link"); }
      const u = await loadUser(env, rec.h); if (!u) return fail(req, env, 400, "invalid_link");
      if (u.status !== "active") { u.status = "active"; u.activatedAt = now(); if (u.role === "traveller") await env.KV.put("t:" + rec.h, String(now()), { expirationTtl: RETAIN.traveller * 86400 }); }
      await saveUser(env, rec.h, u);                   /* prolonge la conservation à chaque connexion */
      const session = rnd(24); await env.KV.put(await tokKey(env, "as:", session), JSON.stringify({ h: rec.h, ts: now() }), { expirationTtl: ACCT.sessionDays * 86400 });
      return json(req, env, { ok: true, session, account: publicUser(u) });
    }
    if ((path === "/hg/account/google" || path === "/hg/account/microsoft") && m === "POST") {
      const ms = path.endsWith("microsoft");
      if (ms && !env.MICROSOFT_CLIENT_ID) return fail(req, env, 503, "microsoft_off");
      if (!(await limit(env, (ms ? "acm2:" : "acg:") + ip, 30, 3600))) return fail(req, env, 429, "rate");
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body || typeof r.body !== "object" || Array.isArray(r.body)) return fail(req, env, 400, "bad_body");
      const b = r.body, g = ms ? await readMicrosoftToken(env, b.credential, b.nonce) : await readGoogleToken(env, b.credential); if (!g) return fail(req, env, 401, ms ? "microsoft_invalid" : "google_invalid");
      return socialSignIn(req, env, b, g);
    }
    if (path === "/hg/account/me" && m === "GET") {
      const s = await sessionUser(req, env); if (!s) return fail(req, env, 401, "unauthorized");
      return json(req, env, { ok: true, account: publicUser(s.u) });
    }
    if (path === "/hg/account/profile" && m === "POST") {
      const s = await sessionUser(req, env); if (!s) return fail(req, env, 401, "unauthorized");
      if (s.u.role !== "traveller") return fail(req, env, 400, "wrong_role");
      if (!(await limit(env, "acp:" + s.h, 60, 3600))) return fail(req, env, 429, "rate");
      r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
      const g = readGuestV2(r.body.profile); if (g.error) return fail(req, env, 400, "bad_profile");
      s.u.profile = { ...g.profile, updatedAt: now() }; await saveUser(env, s.h, s.u);
      return json(req, env, { ok: true, account: publicUser(s.u) });
    }
    if (path === "/hg/account/logout" && m === "POST") {
      const s = await sessionUser(req, env); if (s) await env.KV.delete(await tokKey(env, "as:", s.tk));
      return json(req, env, { ok: true });
    }
    if (path === "/hg/account" && m === "DELETE") {   /* droit à l'effacement : le compte, son profil et le verrou de rôle disparaissent ; les offres d'un hôte se retirent avec son code de gestion */
      const s = await sessionUser(req, env); if (!s) return fail(req, env, 401, "unauthorized");
      await env.KV.delete("u:" + s.h); await env.KV.delete("t:" + s.h); await env.KV.delete(await tokKey(env, "as:", s.tk));
      return json(req, env, { ok: true });
    }
    return fail(req, env, 404, "not_found");
  }

  /* ----- Photos ----- */
  let pa = /^\/hg\/offers\/([0-9a-f]{20})\/photos(?:\/([0-9]))?$/.exec(path);
  if (pa && m === "GET" && pa[2] !== undefined) {
    const off = await loadOffer(env, pa[1]); if (!off || off.status !== "approved") return fail(req, env, 404, "not_found");
    return photoResponse(req, env, off, +pa[2], "public, max-age=300");
  }
  if (pa && (m === "POST" || m === "DELETE")) {
    if (!(await limit(env, "ph:" + ip, 120, 3600))) return fail(req, env, 429, "rate");
    const off = await loadOffer(env, pa[1]), tok = req.headers.get("X-Edit-Token") || "";
    if (!off || off.status === "removed" || off.status === "rejected" || !(await tokenOk(env, off, tok))) return fail(req, env, 404, "not_found");
    off.photos = off.photos || [];
    if (m === "DELETE") {
      if (pa[2] === undefined) return fail(req, env, 400, "bad_photo"); const n = +pa[2], k = off.photos.findIndex((p) => p.n === n); if (k < 0) return fail(req, env, 404, "not_found");
      off.photos.splice(k, 1); await phDel(env, "p:" + off.id + ":" + n); if (off.status !== "pending") off.status = "pending"; off.updatedAt = now(); await saveOffer(env, off); return json(req, env, { ok: true, photos: off.photos.length });
    }
    if (pa[2] !== undefined) return fail(req, env, 404, "not_found");
    const len = parseInt(req.headers.get("Content-Length") || "", 10);
    if (!Number.isFinite(len)) return fail(req, env, 411, "length_required"); if (len > MAX_PHOTO) return fail(req, env, 413, "photo_too_large"); if (len < 1) return fail(req, env, 400, "empty_photo");
    const buf = new Uint8Array(await req.arrayBuffer()); if (buf.length > MAX_PHOTO) return fail(req, env, 413, "photo_too_large");
    const info = inspectImage(buf); if (info.error) return fail(req, env, info.error === "image_too_large" ? 413 : info.error === "unsupported_type" ? 415 : 400, info.error);
    const declared = (req.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase(); if (declared !== info.mime) return fail(req, env, 415, "type_mismatch");
    const hash = hex(await crypto.subtle.digest("SHA-256", info.bytes)).slice(0, 32);
    const dup = off.photos.find((p) => p.h === hash); if (dup) return json(req, env, { ok: true, n: dup.n, duplicate: true, photos: off.photos.length });
    if (off.photos.length >= MAX_PHOTOS) return fail(req, env, 409, "too_many_photos");
    if (off.photos.reduce((t, p) => t + p.s, 0) + info.bytes.length > MAX_PHOTOS_TOTAL) return fail(req, env, 413, "photos_total_too_large");
    let n = 0; while (off.photos.some((p) => p.n === n)) n++;
    const c = Math.max(0, Math.min(9, parseInt(url.searchParams.get("cat") || "0", 10) || 0));
    await phPut(env, "p:" + off.id + ":" + n, info.bytes, { t: info.type, s: info.bytes.length });
    off.photos.push({ n, t: info.type, s: info.bytes.length, c, h: hash }); off.photos.sort((x, y) => x.n - y.n);
    if (off.status !== "pending") off.status = "pending"; off.updatedAt = now(); await saveOffer(env, off);
    return json(req, env, { ok: true, n, photos: off.photos.length }, 201);
  }

  /* ----- Gestion par l'hôte ----- */
  if (a && (m === "PATCH" || m === "DELETE")) {
    if (!(await limit(env, "own:" + ip, 30, 3600))) return fail(req, env, 429, "rate");
    const off = await loadOffer(env, a[1]), tok = req.headers.get("X-Edit-Token") || "";
    if (!off || off.status === "removed" || !(await tokenOk(env, off, tok))) return fail(req, env, 404, "not_found");
    if (m === "DELETE") { off.status = "removed"; off.updatedAt = now(); await closeRequestsOf(env, off.id); await purgePhotos(env, off); scrub(off); await saveOffer(env, off); await env.KV.delete("e:" + off.emailHash); return json(req, env, { ok: true, status: "removed" }); }
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    if (r.body.email !== undefined || r.body.sid !== undefined) return fail(req, env, 400, "immutable_field");
    const parsed = readOffer(r.body, true); if (parsed.error) return fail(req, env, 400, parsed.error);
    Object.assign(off, parsed.offer); off.status = "pending"; off.updatedAt = now(); await saveOffer(env, off);
    return json(req, env, { ok: true, status: "pending" });
  }

  /* ----- Signalement ----- */
  a = /^\/hg\/offers\/([0-9a-f]{20})\/report$/.exec(path);
  if (a && m === "POST") {
    if (!(await limit(env, "rep:" + ip, 10, 3600))) return fail(req, env, 429, "rate");
    r = await readJson(req); if (!r.body) return fail(req, env, 400, "bad_body");
    const reason = String(r.body.reason || ""); if (!REASONS.includes(reason)) return fail(req, env, 400, "bad_reason");
    const off = await loadOffer(env, a[1]); if (!off || off.status === "removed" || off.status === "rejected") return fail(req, env, 404, "not_found");
    const dk = "rd:" + off.id + ":" + ip; if (await env.KV.get(dk)) return json(req, env, { ok: true, duplicate: true });
    await env.KV.put(dk, "1", { expirationTtl: 30 * 86400 });
    off.reports = (off.reports || []).slice(-19); off.reports.push({ ts: now(), reason, note: str(r.body.note, LIM.note) });
    let hidden = false; if (off.status === "approved" && off.reports.length >= REPORT_HIDE_AT) { off.status = "hidden"; hidden = true; }
    off.updatedAt = now(); await saveOffer(env, off);
    return json(req, env, { ok: true, hidden });
  }

  /* ----- Accès : session gratuite, coordonnées, déblocage ----- */
  if (path === "/hg/session" && m === "POST") {
    if (!(await limit(env, "ses:" + ip, 5, 86400))) return fail(req, env, 429, "rate");
    const token = rnd(24); await env.KV.put(await visitorKey(env, token), JSON.stringify({ free: FREE_CONTACTS, revealed: [], until: 0, createdAt: now() }), { expirationTtl: 400 * 86400 });
    return json(req, env, { ok: true, token, freeContacts: FREE_CONTACTS });
  }
  if (path === "/hg/unlock" && m === "POST") {
    const token = bearer(req); if (!token) return fail(req, env, 401, "session");
    if (!(await limit(env, "unl:" + ip, 10, 3600))) return fail(req, env, 429, "rate");
    const vk = await visitorKey(env, token), raw = await env.KV.get(vk); if (!raw) return fail(req, env, 401, "session");
    r = await readJson(req); const code = String((r.body && r.body.code) || "").toUpperCase(); if (!/^[0-9A-F]{12}$/.test(code)) return fail(req, env, 400, "bad_code");
    const ck = "c:" + (await sha256(code + (env.SECRET || ""))), c = await env.KV.get(ck); if (!c) return fail(req, env, 404, "invalid_code");
    const info = JSON.parse(c), v = JSON.parse(raw); await env.KV.delete(ck);
    v.until = Math.max(v.until || 0, now()) + info.days * 86400000; await env.KV.put(vk, JSON.stringify(v), { expirationTtl: 400 * 86400 });
    return json(req, env, { ok: true, until: new Date(v.until).toISOString() });
  }
  a = /^\/hg\/offers\/([0-9a-f]{20})\/contact$/.exec(path);
  if (a && m === "POST") {
    const token = bearer(req); if (!token) return fail(req, env, 401, "session");
    if (!(await limit(env, "ct:" + ip, 60, 3600))) return fail(req, env, 429, "rate");
    const vk = await visitorKey(env, token), raw = await env.KV.get(vk); if (!raw) return fail(req, env, 401, "session");
    const off = await loadOffer(env, a[1]); if (!off || off.status !== "approved") return fail(req, env, 404, "not_found");
    const v = JSON.parse(raw), unlocked = (v.until || 0) > now(), already = v.revealed.includes(off.id);
    if (!unlocked && !already) {
      if (v.free <= 0) return json(req, env, { ok: false, error: "unlock_required", freeContacts: 0 }, 402);
      v.free -= 1; v.revealed.push(off.id); await env.KV.put(vk, JSON.stringify(v), { expirationTtl: 400 * 86400 });
    }
    return json(req, env, { ok: true, contact: { firstName: off.firstName, email: off.email }, freeContacts: unlocked ? null : v.free });
  }
  /* ----- Demandes d'accueil (voyageur -> hôte) et messagerie KOVA ----- */
  a = /^\/hg\/offers\/([0-9a-f]{20})\/requests$/.exec(path);
  if (a && m === "POST") {
    const token = bearer(req); if (!token) return fail(req, env, 401, "session");
    if (!(await limit(env, "rq:" + ip, 20, 3600))) return fail(req, env, 429, "rate");
    const vk = await visitorKey(env, token); if (!(await env.KV.get(vk))) return fail(req, env, 401, "session");
    const off = await loadOffer(env, a[1]); if (!off || off.status !== "approved") return fail(req, env, 404, "not_found");
    r = await readJson(req); if (r.tooBig) return fail(req, env, 413, "too_big"); if (!r.body) return fail(req, env, 400, "bad_body");
    const name = str(r.body.name, 40), message = str(r.body.message, 1000);
    let guestProfile = null;
    if (r.body.guestProfile !== undefined) {
      const p = r.body.guestProfile;
      if (!p || typeof p !== "object" || Array.isArray(p) || (p.version !== 1 && p.version !== 2)) return fail(req, env, 400, "bad_guest_profile");
      if (p.version === 2) {
        const g = readGuestV2(p); if (g.error) return fail(req, env, 400, "bad_guest_profile");
        guestProfile = g.profile;
      } else {
      const purpose = int(p.purpose, 1, 6), duration = int(p.duration, 0, 5);
      const pickList = (value, max, limit) => {
        if (!Array.isArray(value) || value.length > limit) return null;
        const out = [];
        for (const item of value) { const n = int(item, 0, max); if (n === null || out.includes(n)) return null; out.push(n); }
        return out;
      };
      const languages = pickList(p.languages, 6, 7), facts = pickList(p.facts, 3, 4);
      const destination = p.destination === "" ? "" : (typeof p.destination === "string" && p.destination.length === 2 ? p.destination.toLowerCase() : null);
      const introduction = str(p.introduction, 400);
      if (purpose === null || duration === null || !languages || !languages.length || !facts ||
          (destination === null || (destination && !/^[a-z]{2}$/.test(destination))) ||
          !["solo", "couple"].includes(p.travelType) ||
          Object.keys(p).some((k) => !["version", "purpose", "languages", "duration", "destination", "facts", "travelType", "introduction"].includes(k))) {
        return fail(req, env, 400, "bad_guest_profile");
      }
      guestProfile = { version: 1, purpose, languages, duration, destination, facts, travelType: p.travelType, ...(introduction ? { introduction } : {}) };
      }
    }
    /* Code de compatibilité (objectif, langues, durée, habitudes, pays souhaité) : facultatif, sans nom ni e-mail ; une valeur invalide est simplement ignorée. */
    const mcRaw = typeof r.body.mc === "string" ? r.body.mc.trim() : "", mc = mcRaw.length <= 80 && /^hm[12](\.[pldfcv][-a-z0-9,]*)+$/.test(mcRaw) ? mcRaw : "";
    if (!name) return fail(req, env, 400, "invalid"); if (message.length < 20) return fail(req, env, 400, "invalid");
    const id = (await sha256("q|" + vk + "|" + off.id)).slice(0, 20), ex = await loadReq(env, id);
    if (ex && ex.status !== "closed") return json(req, env, { ok: true, id, status: ex.status, duplicate: true });
    if (ex) return fail(req, env, 409, "closed");
    const q = { id, offerId: off.id, vk, name, message, ...(mc ? { mc } : {}), ...(guestProfile ? { guestProfile } : {}), status: "pending", createdAt: now(), updatedAt: now() };
    await saveReq(env, q); return json(req, env, { ok: true, id, status: "pending" }, 201);
  }
  if (a && m === "GET") {
    const off = await loadOffer(env, a[1]), tok = req.headers.get("X-Edit-Token") || "";
    if (!off || off.status === "removed" || !(await tokenOk(env, off, tok))) return fail(req, env, 404, "not_found");
    const items = []; for (const id of await reqsOf(env, off.id)) { const q = await loadReq(env, id); if (q && q.status !== "closed") items.push(reqView(env, q, off)); }
    items.sort((x, y) => y.createdAt - x.createdAt); return json(req, env, { ok: true, items });
  }
  a = /^\/hg\/offers\/([0-9a-f]{20})\/requests\/([0-9a-f]{20})(\/messenger)?$/.exec(path);
  if (a) {
    const off = await loadOffer(env, a[1]), tok = req.headers.get("X-Edit-Token") || "";
    if (!off || off.status === "removed" || !(await tokenOk(env, off, tok))) return fail(req, env, 404, "not_found");
    const q = await loadReq(env, a[2]); if (!q || q.offerId !== off.id) return fail(req, env, 404, "not_found");
    if (a[3] && m === "GET") { if (!(await limit(env, "kv:" + off.id, 30, 3600))) return fail(req, env, 429, "rate"); return reqMessenger(req, env, url, q, off, "host"); }
    if (!a[3] && m === "PATCH") {
      r = await readJson(req); const st = r.body && r.body.status;
      if (!["accepted", "declined", "closed"].includes(st)) return fail(req, env, 400, "bad_status");
      if (off.status !== "approved" && st === "accepted") return fail(req, env, 409, "offer_unavailable");
      if (q.status === "closed" || (q.status === "declined" && st === "accepted")) return fail(req, env, 409, "closed");
      if (st !== q.status) { q.status = st; q.updatedAt = now(); await saveReq(env, q); if (st !== "accepted") await kovaCloseReq(env, q); }
      return json(req, env, { ok: true, status: q.status, messenger: reqOpen(env, q, off) });
    }
    return fail(req, env, 405, "method");
  }
  a = /^\/hg\/requests\/([0-9a-f]{20})(\/messenger)?$/.exec(path);
  if (a && m === "GET") {
    const token = bearer(req); if (!token) return fail(req, env, 401, "session");
    if (!(await limit(env, "rq:" + ip, 120, 3600))) return fail(req, env, 429, "rate");
    const vk = await visitorKey(env, token), q = await loadReq(env, a[1]); if (!q || q.vk !== vk) return fail(req, env, 404, "not_found");
    const off = await loadOffer(env, q.offerId);
    if (a[2]) { if (!(await limit(env, "kv:" + q.id, 30, 3600))) return fail(req, env, 429, "rate"); return reqMessenger(req, env, url, q, off, "traveler"); }
    return json(req, env, { ok: true, status: q.status, messenger: reqOpen(env, q, off) });
  }
  return fail(req, env, 404, "not_found");
}

async function photoResponse(req, env, off, n, cache) {
  const p = (off.photos || []).find((x) => x.n === n); if (!p) return fail(req, env, 404, "not_found");
  const data = await phGet(env, "p:" + off.id + ":" + n); if (!data) return fail(req, env, 404, "not_found");
  return new Response(data, { status: 200, headers: { ...cors(req, env), "Content-Type": "image/" + p.t, "Cache-Control": cache, "Content-Disposition": "inline", "Content-Security-Policy": "default-src 'none'; sandbox", "Cross-Origin-Resource-Policy": "cross-origin" } });
}

/* Liste toutes les offres (clé + métadonnées) : suffisant pour quelques milliers d'offres ; au-delà, passer à D1. */
async function scan(env) {
  const out = []; let cursor;
  for (let i = 0; i < SCAN_MAX; i++) {
    const r = await env.KV.list({ prefix: "o:", cursor, limit: 1000 }); out.push(...r.keys);
    if (r.list_complete || !r.cursor) return out;
    cursor = r.cursor;
  }
  /* Plus de SCAN_MAX × 1000 offres : la liste est incomplète. Signalé à la modération (truncated) et dans les journaux : passer à D1. */
  out.truncated = true; console.log("hostgo scan truncated", out.length);
  return out;
}
/* Purge selon RETAIN : idempotente, ne touche que les offres dont la dernière modification dépasse la durée. */
async function purge(env) {
  const res = { scrubbed: 0, deleted: 0 }, t = now(), day = 86400000;
  for (const k of await scan(env)) {
    const d = k.metadata; if (!d) continue;
    const age = t - (d.u || d.ts || t);
    if ((d.s === "pending" && age > RETAIN.pending * day) || (d.s === "rejected" && age > RETAIN.rejected * day)) {
      const off = await loadOffer(env, k.name.slice(2)); if (!off) continue;
      await purgePhotos(env, off); scrub(off); off.status = "removed"; off.updatedAt = t;
      (off.notes = off.notes || []).push({ ts: t, action: "auto-purge", note: "" }); off.notes = off.notes.slice(-20);
      await saveOffer(env, off); await env.KV.delete("e:" + off.emailHash); res.scrubbed++;
    } else if (d.s === "removed" && age > RETAIN.removed * day) {
      await env.KV.delete(k.name); res.deleted++;
    }
  }
  return res;
}
/* Retrait : les données personnelles sont effacées, seule la trace de modération reste. */
function scrub(o) { for (const k of ["email", "addr", "zip", "pv", "geo"]) delete o[k]; o.firstName = ""; o.texts = {}; o.photos = []; }
async function purgePhotos(env, o) { for (const p of o.photos || []) await phDel(env, "p:" + o.id + ":" + p.n); }

export default {
  async fetch(req, env) {
    try { return await handle(req, env); } catch (e) { return new Response(JSON.stringify({ ok: false, error: "server" }), { status: 500, headers: { "Content-Type": "application/json", ...cors(req, env) } }); }
  },
  /* Tâche planifiée (cron, voir wrangler.hostgo.toml) : applique les durées de conservation chaque nuit. */
  async scheduled(event, env, ctx) { ctx.waitUntil(purge(env).then((r) => console.log("hostgo purge", JSON.stringify(r)))); }
};
export { COUNTRIES, CATS, TYPE_TO_CAT, inspectImage };
