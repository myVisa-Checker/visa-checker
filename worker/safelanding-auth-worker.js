/* SafeLanding — comptes voyageurs (Worker Cloudflare « safelanding-auth »).

   Parcours : inscription (e-mail + mot de passe, ou Google) → e-mail de validation → lien cliqué → compte activé
   + e-mail de confirmation → connexion.

   Déploiement : voir worker/README-safelanding.md.
   Route (même origine que le site, pour un cookie de session first-party) :
     checkmyvisa.org/api/sl/*  et  www.checkmyvisa.org/api/sl/*
   Liaisons :
     DB                (D1, base « safelanding », schéma : worker/safelanding-schema.sql)
     RESEND_API_KEY    (secret) clé API Resend pour l'envoi des e-mails
     TURNSTILE_SECRET  (secret, facultatif) : si présent, Turnstile est exigé à l'inscription et à la connexion
     GOOGLE_CLIENT_ID  (variable) identifiant client OAuth Google ; vide = connexion Google refusée
     MAIL_FROM         (variable) ex. « CheckMyVisa SafeLanding <noreply@checkmyvisa.org> »
     SITE_URL          (variable) ex. « https://checkmyvisa.org »
     ALLOWED_ORIGIN    (variable) origines autorisées, séparées par des virgules

   Routes :
     POST /api/sl/register  {email, password, name?, lang?, terms, turnstile?}
     POST /api/sl/verify    {token}
     POST /api/sl/resend    {email, lang?}
     POST /api/sl/login     {email, password, turnstile?}
     POST /api/sl/google    {credential, lang?}
     POST /api/sl/logout
     GET  /api/sl/me

   Sécurité : mots de passe PBKDF2-SHA256 (100 000 itérations, sel aléatoire) ; jetons et sessions stockés en empreinte
   SHA-256 ; cookie __Host- HttpOnly Secure SameSite=Lax ; contrôle de l'origine sur chaque POST ; limites anti-abus par
   adresse IP et par e-mail ; réponses identiques que l'adresse existe ou non (pas de découverte des comptes). */

const LANGS = ["fr", "en", "es", "pt", "de", "ar", "zh"];
const COOKIE = "__Host-sl_s";
const SESSION_TTL = 30 * 24 * 3600;      // 30 jours
const VERIFY_TTL = 24 * 3600;            // 24 heures
const UNVERIFIED_TTL = 7 * 24 * 3600;    // comptes jamais activés supprimés après 7 jours
const PBKDF2_ITER = 100000;              // maximum accepté par Web Crypto sur Cloudflare Workers
const MIN_PW = 8, MAX_PW = 128;
const enc = new TextEncoder();
const now = () => Math.floor(Date.now() / 1000);

/* ---------- utilitaires ---------- */
function b64u(buf) {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = ""; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64u(s) {
  const t = String(s).replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(t + "=".repeat((4 - (t.length % 4)) % 4));
  const out = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const randomToken = () => b64u(crypto.getRandomValues(new Uint8Array(32)));
async function sha256(s) { return b64u(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
function sameBytes(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
async function pbkdf2(pw, salt, iter) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256));
}
export async function hashPassword(pw) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return "pbkdf2$" + PBKDF2_ITER + "$" + b64u(salt) + "$" + b64u(await pbkdf2(pw, salt, PBKDF2_ITER));
}
export async function verifyPassword(pw, stored) {
  const p = String(stored || "").split("$");
  if (p.length !== 4 || p[0] !== "pbkdf2") return false;
  const iter = parseInt(p[1], 10); if (!(iter > 0 && iter <= PBKDF2_ITER)) return false;
  return sameBytes(await pbkdf2(pw, fromB64u(p[2]), iter), fromB64u(p[3]));
}
/* Empreinte factice : une connexion avec une adresse inconnue prend le même temps qu'avec une adresse connue. */
const DUMMY_HASH = "pbkdf2$100000$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

function cleanEmail(v) {
  const e = String(v || "").trim().toLowerCase();
  if (e.length < 6 || e.length > 254) return "";
  return /^[^\s@<>()[\]\\,;:"]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(e) ? e : "";
}
function cleanName(v) { return String(v || "").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 80); }
function cleanLang(v) { const l = String(v || "").slice(0, 2).toLowerCase(); return LANGS.includes(l) ? l : "fr"; }
function passwordOk(pw) { return typeof pw === "string" && pw.length >= MIN_PW && pw.length <= MAX_PW && !/^(.)\1*$/.test(pw); }
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function origins(env) { return String(env.ALLOWED_ORIGIN || "https://checkmyvisa.org,https://www.checkmyvisa.org").split(",").map((s) => s.trim()).filter(Boolean); }
function json(status, body, extra) {
  const h = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  if (extra) for (const [k, v] of Object.entries(extra)) h.append(k, v);
  return new Response(JSON.stringify(body), { status, headers: h });
}
const fail = (status, error, extra) => json(status, { ok: false, error }, extra);
function getCookie(req, name) {
  const c = req.headers.get("Cookie") || "";
  for (const part of c.split(/;\s*/)) { const i = part.indexOf("="); if (i > 0 && part.slice(0, i) === name) return part.slice(i + 1); }
  return "";
}
const sessionCookie = (token) => COOKIE + "=" + token + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + SESSION_TTL;
const clearCookie = () => COOKIE + "=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";

async function readBody(req) {
  if (!/^application\/json\b/i.test(req.headers.get("Content-Type") || "")) return null;
  const t = await req.text(); if (t.length > 8192) return null;
  try { const o = JSON.parse(t || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : null; } catch (e) { return null; }
}

/* ---------- limites anti-abus (table sl_rate) ---------- */
async function hit(env, key, max, windowSec) {
  const t = now();
  const row = await env.DB.prepare(
    "INSERT INTO sl_rate (k, n, reset) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET " +
    "n = CASE WHEN reset < ?3 THEN 1 ELSE n + 1 END, reset = CASE WHEN reset < ?3 THEN ?2 ELSE reset END RETURNING n"
  ).bind(await sha256(key), t + windowSec, t).first();
  return !row || row.n <= max;
}
const ipOf = (req) => req.headers.get("CF-Connecting-IP") || "0.0.0.0";

/* ---------- Turnstile (facultatif) ---------- */
async function turnstileOk(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true;
  if (!token || typeof token !== "string" || token.length > 2048) return false;
  const form = new FormData(); form.append("secret", env.TURNSTILE_SECRET); form.append("response", token); form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = await r.json(); return !!(j && j.success);
  } catch (e) { return false; }
}

/* ---------- e-mails (Resend), 7 langues ---------- */
const MAIL = {
  fr: {
    hello: (n) => n ? "Bonjour " + n + "," : "Bonjour,",
    verify: ["Confirmez votre adresse e-mail – SafeLanding", "Merci d'avoir créé votre compte SafeLanding sur CheckMyVisa. Pour activer votre compte, confirmez votre adresse e-mail :", "Confirmer mon adresse", "Ce lien est valable 24 heures et ne peut servir qu'une seule fois. Si vous n'êtes pas à l'origine de cette demande, ignorez ce message : aucun compte ne sera activé."],
    confirmed: ["Votre compte SafeLanding est activé", "Votre adresse e-mail est confirmée et votre compte SafeLanding est activé. Vous pouvez maintenant vous connecter :", "Se connecter", "Si vous n'êtes pas à l'origine de cette inscription, écrivez-nous à support@checkmyvisa.org."],
    exists: ["Tentative d'inscription avec votre adresse – SafeLanding", "Quelqu'un (peut-être vous) a essayé de créer un compte SafeLanding avec cette adresse, mais un compte existe déjà. Pour y accéder, connectez-vous :", "Se connecter", "Si ce n'est pas vous, ignorez ce message : votre compte n'a pas été modifié."],
    foot: "CheckMyVisa · SafeLanding – e-mail automatique, merci de ne pas y répondre.",
  },
  en: {
    hello: (n) => n ? "Hello " + n + "," : "Hello,",
    verify: ["Confirm your email address – SafeLanding", "Thank you for creating your SafeLanding account on CheckMyVisa. To activate your account, please confirm your email address:", "Confirm my address", "This link is valid for 24 hours and can only be used once. If you did not request this, ignore this message: no account will be activated."],
    confirmed: ["Your SafeLanding account is active", "Your email address is confirmed and your SafeLanding account is now active. You can sign in:", "Sign in", "If you did not create this account, write to us at support@checkmyvisa.org."],
    exists: ["Sign-up attempt with your address – SafeLanding", "Someone (perhaps you) tried to create a SafeLanding account with this address, but an account already exists. To access it, sign in:", "Sign in", "If this was not you, ignore this message: your account has not been changed."],
    foot: "CheckMyVisa · SafeLanding – automatic email, please do not reply.",
  },
  es: {
    hello: (n) => n ? "Hola, " + n + ":" : "Hola:",
    verify: ["Confirme su dirección de correo electrónico – SafeLanding", "Gracias por crear su cuenta SafeLanding en CheckMyVisa. Para activar su cuenta, confirme su dirección de correo electrónico:", "Confirmar mi dirección", "Este enlace es válido durante 24 horas y solo puede usarse una vez. Si usted no ha hecho esta solicitud, ignore este mensaje: no se activará ninguna cuenta."],
    confirmed: ["Su cuenta SafeLanding está activada", "Su dirección de correo electrónico está confirmada y su cuenta SafeLanding está activada. Ya puede iniciar sesión:", "Iniciar sesión", "Si usted no ha creado esta cuenta, escríbanos a support@checkmyvisa.org."],
    exists: ["Intento de registro con su dirección – SafeLanding", "Alguien (quizá usted) ha intentado crear una cuenta SafeLanding con esta dirección, pero ya existe una cuenta. Para acceder a ella, inicie sesión:", "Iniciar sesión", "Si no ha sido usted, ignore este mensaje: su cuenta no ha sido modificada."],
    foot: "CheckMyVisa · SafeLanding – correo automático, por favor no responda.",
  },
  pt: {
    hello: (n) => n ? "Olá, " + n + "," : "Olá,",
    verify: ["Confirme o seu endereço de e-mail – SafeLanding", "Obrigado por criar a sua conta SafeLanding no CheckMyVisa. Para ativar a sua conta, confirme o seu endereço de e-mail:", "Confirmar o meu endereço", "Esta ligação é válida durante 24 horas e só pode ser utilizada uma vez. Se não fez este pedido, ignore esta mensagem: nenhuma conta será ativada."],
    confirmed: ["A sua conta SafeLanding está ativada", "O seu endereço de e-mail está confirmado e a sua conta SafeLanding está ativada. Já pode iniciar sessão:", "Iniciar sessão", "Se não criou esta conta, escreva-nos para support@checkmyvisa.org."],
    exists: ["Tentativa de registo com o seu endereço – SafeLanding", "Alguém (talvez você) tentou criar uma conta SafeLanding com este endereço, mas já existe uma conta. Para lhe aceder, inicie sessão:", "Iniciar sessão", "Se não foi você, ignore esta mensagem: a sua conta não foi alterada."],
    foot: "CheckMyVisa · SafeLanding – e-mail automático, por favor não responda.",
  },
  de: {
    hello: (n) => n ? "Hallo " + n + "," : "Hallo,",
    verify: ["Bestätigen Sie Ihre E-Mail-Adresse – SafeLanding", "Vielen Dank, dass Sie ein SafeLanding-Konto bei CheckMyVisa erstellt haben. Um Ihr Konto zu aktivieren, bestätigen Sie bitte Ihre E-Mail-Adresse:", "Adresse bestätigen", "Dieser Link ist 24 Stunden gültig und kann nur einmal verwendet werden. Wenn Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese Nachricht: Es wird kein Konto aktiviert."],
    confirmed: ["Ihr SafeLanding-Konto ist aktiviert", "Ihre E-Mail-Adresse ist bestätigt und Ihr SafeLanding-Konto ist aktiviert. Sie können sich jetzt anmelden:", "Anmelden", "Wenn Sie dieses Konto nicht erstellt haben, schreiben Sie uns an support@checkmyvisa.org."],
    exists: ["Registrierungsversuch mit Ihrer Adresse – SafeLanding", "Jemand (vielleicht Sie) hat versucht, mit dieser Adresse ein SafeLanding-Konto zu erstellen, aber es besteht bereits ein Konto. Um darauf zuzugreifen, melden Sie sich an:", "Anmelden", "Wenn Sie das nicht waren, ignorieren Sie diese Nachricht: Ihr Konto wurde nicht verändert."],
    foot: "CheckMyVisa · SafeLanding – automatische E-Mail, bitte nicht antworten.",
  },
  ar: {
    hello: (n) => n ? "مرحبًا " + n + "،" : "مرحبًا،",
    verify: ["أكّد عنوان بريدك الإلكتروني – SafeLanding", "شكرًا لإنشائك حساب SafeLanding على CheckMyVisa. لتفعيل حسابك، يُرجى تأكيد عنوان بريدك الإلكتروني:", "تأكيد عنواني", "هذا الرابط صالح لمدة 24 ساعة ولا يمكن استخدامه إلا مرة واحدة. إذا لم تكن صاحب هذا الطلب، فتجاهل هذه الرسالة: لن يُفعَّل أي حساب."],
    confirmed: ["تم تفعيل حسابك في SafeLanding", "تم تأكيد عنوان بريدك الإلكتروني وتفعيل حسابك في SafeLanding. يمكنك الآن تسجيل الدخول:", "تسجيل الدخول", "إذا لم تكن أنت من أنشأ هذا الحساب، فراسلنا على support@checkmyvisa.org."],
    exists: ["محاولة تسجيل بعنوانك – SafeLanding", "حاول شخص ما (ربما أنت) إنشاء حساب SafeLanding بهذا العنوان، لكن يوجد حساب بالفعل. للوصول إليه، سجّل الدخول:", "تسجيل الدخول", "إذا لم تكن أنت، فتجاهل هذه الرسالة: لم يتم تغيير حسابك."],
    foot: "CheckMyVisa · SafeLanding – رسالة آلية، يُرجى عدم الرد عليها.",
  },
  zh: {
    hello: (n) => n ? n + "，您好：" : "您好：",
    verify: ["请确认您的电子邮箱地址 – SafeLanding", "感谢您在 CheckMyVisa 上创建 SafeLanding 账户。请确认您的电子邮箱地址以激活账户：", "确认我的邮箱", "此链接 24 小时内有效，且只能使用一次。如果这不是您本人的操作，请忽略此邮件：不会激活任何账户。"],
    confirmed: ["您的 SafeLanding 账户已激活", "您的电子邮箱地址已确认，SafeLanding 账户已激活。现在即可登录：", "登录", "如果您没有创建此账户，请写信至 support@checkmyvisa.org。"],
    exists: ["有人尝试用您的邮箱注册 – SafeLanding", "有人（可能是您本人）尝试用此邮箱地址创建 SafeLanding 账户，但该账户已存在。如需访问，请登录：", "登录", "如果这不是您本人的操作，请忽略此邮件：您的账户未作任何更改。"],
    foot: "CheckMyVisa · SafeLanding – 自动发送的邮件，请勿回复。",
  },
};

export function buildMail(kind, lang, name, link) {
  const L = MAIL[cleanLang(lang)], t = L[kind], rtl = lang === "ar";
  const n = cleanName(name);
  const text = [L.hello(n), "", t[1], link, "", t[3], "", "— " + L.foot].join("\n");
  const dir = rtl ? "rtl" : "ltr", align = rtl ? "right" : "left";
  const html =
    '<!doctype html><html lang="' + lang + '" dir="' + dir + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(t[0]) + "</title></head>" +
    '<body style="margin:0;padding:0;background:#f4f8ff;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#0b1f4b">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8ff;padding:24px 12px"><tr><td align="center">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;border:1px solid #d6e2f7">' +
    '<tr><td style="background:#0b1f4b;border-radius:16px 16px 0 0;padding:20px 28px;color:#ffffff;font-size:15px;font-weight:700;letter-spacing:.3px;text-align:' + align + '">CheckMyVisa · SafeLanding</td></tr>' +
    '<tr><td style="padding:28px;text-align:' + align + ';font-size:16px;line-height:1.55">' +
    '<p style="margin:0 0 14px">' + esc(L.hello(n)) + "</p>" +
    '<p style="margin:0 0 22px">' + esc(t[1]) + "</p>" +
    '<p style="margin:0 0 22px;text-align:center"><a href="' + esc(link) + '" style="display:inline-block;background:#1d4ed8;color:#ffffff;text-decoration:none;font-weight:700;padding:13px 26px;border-radius:12px">' + esc(t[2]) + "</a></p>" +
    '<p style="margin:0 0 6px;font-size:13px;color:#4a5f86;word-break:break-all;direction:ltr;text-align:' + align + '">' + esc(link) + "</p>" +
    '<p style="margin:18px 0 0;font-size:14px;color:#4a5f86">' + esc(t[3]) + "</p>" +
    "</td></tr>" +
    '<tr><td style="padding:16px 28px;border-top:1px solid #d6e2f7;font-size:12px;color:#4a5f86;text-align:' + align + '">' + esc(L.foot) + "</td></tr>" +
    "</table></td></tr></table></body></html>";
  return { subject: t[0], html, text };
}

async function sendMail(env, to, kind, lang, name, link) {
  if (!env.RESEND_API_KEY) { console.error("safelanding: RESEND_API_KEY manquant, e-mail non envoyé (" + kind + ")"); return false; }
  const m = buildMail(kind, lang, name, link);
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM || "CheckMyVisa SafeLanding <noreply@checkmyvisa.org>", to: [to], subject: m.subject, html: m.html, text: m.text }),
    });
    if (!r.ok) console.error("safelanding: Resend " + r.status + " (" + kind + ")");
    return r.ok;
  } catch (e) { console.error("safelanding: Resend injoignable (" + kind + ")"); return false; }
}
const site = (env) => String(env.SITE_URL || "https://checkmyvisa.org").replace(/\/+$/, "");
const loginLink = (env, lang) => site(env) + "/safelanding/connexion.html?lang=" + lang;

/* Nouveau lien de validation (les anciens sont annulés), envoyé au plus 3 fois par heure et par adresse. */
async function sendVerify(env, user, lang) {
  if (!(await hit(env, "mail:" + user.email, 3, 3600))) return;
  const token = randomToken();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sl_tokens WHERE user_id = ?1 AND kind = 'verify'").bind(user.id),
    env.DB.prepare("INSERT INTO sl_tokens (hash, user_id, kind, expires_at) VALUES (?1, ?2, 'verify', ?3)").bind(await sha256(token), user.id, now() + VERIFY_TTL),
  ]);
  await sendMail(env, user.email, "verify", lang, user.name, site(env) + "/safelanding/verification.html?lang=" + lang + "#t=" + token);
}

async function createSession(env, userId) {
  const token = randomToken(), t = now();
  await env.DB.prepare("INSERT INTO sl_sessions (hash, user_id, created_at, expires_at) VALUES (?1, ?2, ?3, ?4)").bind(await sha256(token), userId, t, t + SESSION_TTL).run();
  return token;
}
async function sessionUser(env, req) {
  const token = getCookie(req, COOKIE); if (!token || token.length > 100) return null;
  return env.DB.prepare("SELECT u.* FROM sl_sessions s JOIN sl_users u ON u.id = s.user_id WHERE s.hash = ?1 AND s.expires_at > ?2").bind(await sha256(token), now()).first();
}
const userByEmail = (env, email) => env.DB.prepare("SELECT * FROM sl_users WHERE email = ?1").bind(email).first();

/* ---------- Google Identity Services : vérification du jeton d'identité (JWT RS256) ---------- */
let jwksCache = { at: 0, keys: [] };
async function googleKeys() {
  if (jwksCache.keys.length && Date.now() - jwksCache.at < 3600e3) return jwksCache.keys;
  const r = await fetch("https://www.googleapis.com/oauth2/v3/certs", { cf: { cacheTtl: 3600, cacheEverything: true } });
  if (!r.ok) throw new Error("jwks");
  const j = await r.json(); jwksCache = { at: Date.now(), keys: Array.isArray(j.keys) ? j.keys : [] };
  return jwksCache.keys;
}
export async function verifyGoogleToken(credential, clientId, keys) {
  if (!clientId || typeof credential !== "string" || credential.length > 4096) return null;
  const parts = credential.split("."); if (parts.length !== 3) return null;
  let header, payload;
  try { header = JSON.parse(new TextDecoder().decode(fromB64u(parts[0]))); payload = JSON.parse(new TextDecoder().decode(fromB64u(parts[1]))); } catch (e) { return null; }
  if (!header || header.alg !== "RS256" || !header.kid) return null;
  const jwk = (keys || []).find((k) => k.kid === header.kid && k.kty === "RSA"); if (!jwk) return null;
  const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, fromB64u(parts[2]), enc.encode(parts[0] + "." + parts[1]));
  if (!ok) return null;
  const t = now();
  if (!["accounts.google.com", "https://accounts.google.com"].includes(payload.iss)) return null;
  if (payload.aud !== clientId) return null;
  if (!(payload.exp > t - 60) || (payload.iat && payload.iat > t + 300)) return null;
  if (!(payload.email_verified === true || payload.email_verified === "true")) return null;
  const email = cleanEmail(payload.email); if (!email || !payload.sub) return null;
  return { sub: String(payload.sub), email, name: cleanName(payload.name || "") };
}

/* ---------- routes ---------- */
async function route(req, env, path) {
  const ip = ipOf(req);

  if (path === "/api/sl/me" && req.method === "GET") {
    const u = await sessionUser(env, req);
    if (!u) return fail(401, "no_session");
    return json(200, { ok: true, user: { email: u.email, name: u.name, lang: u.lang, password: !!u.pw, google: !!u.google_sub, createdAt: u.created_at } });
  }
  if (req.method !== "POST") return fail(405, "method");
  const origin = req.headers.get("Origin") || "";
  if (!origins(env).includes(origin)) return fail(403, "origin");

  if (path === "/api/sl/logout") {
    const token = getCookie(req, COOKIE);
    if (token && token.length <= 100) await env.DB.prepare("DELETE FROM sl_sessions WHERE hash = ?1").bind(await sha256(token)).run();
    return json(200, { ok: true }, { "Set-Cookie": clearCookie() });
  }

  const b = await readBody(req);
  if (!b) return fail(400, "bad_request");

  if (path === "/api/sl/register") {
    if (!(await hit(env, "reg:" + ip, 10, 3600))) return fail(429, "rate_limited");
    const email = cleanEmail(b.email), lang = cleanLang(b.lang), name = cleanName(b.name);
    if (!email) return fail(400, "invalid_email");
    if (!passwordOk(b.password)) return fail(400, "weak_password");
    if (b.terms !== true) return fail(400, "terms");
    if (!(await turnstileOk(env, b.turnstile, ip))) return fail(400, "captcha");
    const pw = await hashPassword(b.password);
    let u = await userByEmail(env, email);
    if (!u) {
      u = { id: crypto.randomUUID(), email, name, lang };
      await env.DB.prepare("INSERT INTO sl_users (id, email, name, pw, verified, lang, created_at) VALUES (?1, ?2, ?3, ?4, 0, ?5, ?6)").bind(u.id, email, name, pw, lang, now()).run();
      await sendVerify(env, u, lang);
    } else if (!u.verified) {
      /* Compte jamais activé : le nouveau mot de passe remplace l'ancien (seul le propriétaire de la boîte peut activer). */
      await env.DB.prepare("UPDATE sl_users SET pw = ?1, name = ?2, lang = ?3 WHERE id = ?4").bind(pw, name || u.name, lang, u.id).run();
      await sendVerify(env, { ...u, name: name || u.name }, lang);
    } else if (await hit(env, "mail:" + email, 3, 3600)) {
      await sendMail(env, email, "exists", lang, u.name, loginLink(env, lang));
    }
    return json(200, { ok: true });
  }

  if (path === "/api/sl/verify") {
    if (!(await hit(env, "ver:" + ip, 30, 3600))) return fail(429, "rate_limited");
    const token = typeof b.token === "string" && b.token.length <= 100 ? b.token : "";
    if (!token) return fail(400, "invalid_token");
    const row = await env.DB.prepare("SELECT t.expires_at AS exp, u.* FROM sl_tokens t JOIN sl_users u ON u.id = t.user_id WHERE t.hash = ?1 AND t.kind = 'verify'").bind(await sha256(token)).first();
    if (!row) return fail(400, "invalid_token");
    if (row.exp < now()) return fail(400, "expired_token");
    await env.DB.batch([
      env.DB.prepare("UPDATE sl_users SET verified = 1, verified_at = ?1 WHERE id = ?2").bind(now(), row.id),
      env.DB.prepare("DELETE FROM sl_tokens WHERE user_id = ?1 AND kind = 'verify'").bind(row.id),
    ]);
    await sendMail(env, row.email, "confirmed", row.lang, row.name, loginLink(env, row.lang));
    return json(200, { ok: true, email: row.email });
  }

  if (path === "/api/sl/resend") {
    if (!(await hit(env, "res:" + ip, 10, 3600))) return fail(429, "rate_limited");
    const email = cleanEmail(b.email);
    if (!email) return fail(400, "invalid_email");
    const u = await userByEmail(env, email);
    if (u && !u.verified && u.pw) await sendVerify(env, u, b.lang ? cleanLang(b.lang) : u.lang);
    return json(200, { ok: true });
  }

  if (path === "/api/sl/login") {
    const email = cleanEmail(b.email);
    if (!(await hit(env, "log:" + ip, 20, 900)) || (email && !(await hit(env, "loge:" + email, 10, 900)))) return fail(429, "rate_limited");
    if (!email || typeof b.password !== "string" || b.password.length > MAX_PW) return fail(401, "bad_credentials");
    if (!(await turnstileOk(env, b.turnstile, ip))) return fail(400, "captcha");
    const u = await userByEmail(env, email);
    const ok = await verifyPassword(b.password, u && u.pw ? u.pw : DUMMY_HASH);
    if (!u || !u.pw || !ok) return fail(401, "bad_credentials");
    if (!u.verified) return fail(403, "unverified");
    const token = await createSession(env, u.id);
    return json(200, { ok: true }, { "Set-Cookie": sessionCookie(token) });
  }

  if (path === "/api/sl/google") {
    if (!(await hit(env, "goo:" + ip, 30, 3600))) return fail(429, "rate_limited");
    if (!env.GOOGLE_CLIENT_ID) return fail(503, "google_disabled");
    let g = null;
    try { g = await verifyGoogleToken(b.credential, env.GOOGLE_CLIENT_ID, await googleKeys()); } catch (e) { g = null; }
    if (!g) return fail(401, "google_failed");
    const lang = cleanLang(b.lang);
    let u = await env.DB.prepare("SELECT * FROM sl_users WHERE google_sub = ?1").bind(g.sub).first();
    let created = false;
    if (!u) {
      const byEmail = await userByEmail(env, g.email);
      if (byEmail && byEmail.verified) {
        await env.DB.prepare("UPDATE sl_users SET google_sub = ?1 WHERE id = ?2").bind(g.sub, byEmail.id).run();
        u = byEmail;
      } else if (byEmail) {
        /* Compte jamais activé : Google prouve la propriété de l'adresse. Le mot de passe éventuellement choisi par un tiers
           est effacé (protection contre la pré-création d'un compte au nom d'autrui). */
        await env.DB.batch([
          env.DB.prepare("UPDATE sl_users SET google_sub = ?1, verified = 1, verified_at = ?2, pw = NULL, name = CASE WHEN name = '' THEN ?3 ELSE name END WHERE id = ?4").bind(g.sub, now(), g.name, byEmail.id),
          env.DB.prepare("DELETE FROM sl_tokens WHERE user_id = ?1").bind(byEmail.id),
        ]);
        u = { ...byEmail, name: byEmail.name || g.name };
        created = true;
      } else {
        u = { id: crypto.randomUUID(), email: g.email, name: g.name, lang };
        await env.DB.prepare("INSERT INTO sl_users (id, email, name, pw, google_sub, verified, lang, created_at, verified_at) VALUES (?1, ?2, ?3, NULL, ?4, 1, ?5, ?6, ?6)").bind(u.id, g.email, g.name, g.sub, lang, now()).run();
        created = true;
      }
      if (created) await sendMail(env, g.email, "confirmed", lang, u.name, loginLink(env, lang));
    }
    const token = await createSession(env, u.id);
    return json(200, { ok: true, created }, { "Set-Cookie": sessionCookie(token) });
  }

  return fail(404, "not_found");
}

/* Nettoyage quotidien : jetons et sessions expirés, compteurs périmés, comptes jamais activés depuis 7 jours. */
export async function cleanup(env) {
  const t = now();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sl_tokens WHERE expires_at < ?1").bind(t),
    env.DB.prepare("DELETE FROM sl_sessions WHERE expires_at < ?1").bind(t),
    env.DB.prepare("DELETE FROM sl_rate WHERE reset < ?1").bind(t),
    env.DB.prepare("DELETE FROM sl_users WHERE verified = 0 AND created_at < ?1").bind(t - UNVERIFIED_TTL),
  ]);
}

export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname.replace(/\/+$/, "");
    if (!path.startsWith("/api/sl/")) return fail(404, "not_found");
    if (!env.DB) return fail(503, "not_configured");
    try { return await route(req, env, path); }
    catch (e) { console.error("safelanding: erreur", e && e.message); return fail(500, "server"); }
  },
  async scheduled(_event, env, ctx) { if (env.DB) ctx.waitUntil(cleanup(env)); },
};
