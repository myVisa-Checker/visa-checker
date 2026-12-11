-- SafeLanding : comptes voyageurs (base Cloudflare D1 « safelanding »).
-- À exécuter une fois dans Cloudflare : Workers & Pages > D1 > safelanding > Console (coller tout le fichier, puis Execute).
-- Rien n'est stocké en clair : mots de passe hachés (PBKDF2-SHA256), jetons et sessions stockés sous forme d'empreinte SHA-256.

CREATE TABLE IF NOT EXISTS sl_users (
  id          TEXT PRIMARY KEY,               -- identifiant aléatoire (UUID)
  email       TEXT NOT NULL UNIQUE,           -- adresse e-mail en minuscules
  name        TEXT NOT NULL DEFAULT '',       -- nom affiché (facultatif)
  pw          TEXT,                           -- « pbkdf2$itérations$sel$empreinte », NULL pour un compte Google seul
  google_sub  TEXT UNIQUE,                    -- identifiant Google du compte lié, NULL sinon
  verified    INTEGER NOT NULL DEFAULT 0,     -- 1 quand l'adresse e-mail est confirmée (compte activé)
  lang        TEXT NOT NULL DEFAULT 'fr',     -- langue des e-mails : fr, en, es, pt, de, ar, zh
  created_at  INTEGER NOT NULL,               -- secondes depuis 1970 (UTC)
  verified_at INTEGER
);

CREATE TABLE IF NOT EXISTS sl_tokens (
  hash       TEXT PRIMARY KEY,                -- empreinte SHA-256 du jeton envoyé par e-mail
  user_id    TEXT NOT NULL REFERENCES sl_users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL,                   -- « verify » : validation de l'adresse e-mail
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sl_tokens_user ON sl_tokens(user_id, kind);

CREATE TABLE IF NOT EXISTS sl_sessions (
  hash       TEXT PRIMARY KEY,                -- empreinte SHA-256 du cookie de session
  user_id    TEXT NOT NULL REFERENCES sl_users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sl_sessions_user ON sl_sessions(user_id);

CREATE TABLE IF NOT EXISTS sl_rate (
  k     TEXT PRIMARY KEY,                     -- compteur anti-abus (empreinte d'adresse IP ou d'e-mail)
  n     INTEGER NOT NULL,
  reset INTEGER NOT NULL
);
