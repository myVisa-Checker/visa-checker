# SafeLanding : mise en service des comptes voyageurs

Parcours : le voyageur clique sur la vitrine SafeLanding de l'accueil, puis crée un compte (e-mail et mot de passe, ou Google).
Il reçoit un e-mail de validation et clique sur le lien. Son compte est alors activé et il reçoit un e-mail de confirmation.
Il peut ensuite se connecter.

| Élément | Fichier |
|---|---|
| Pages (7 langues) | `safelanding/index.html`, `inscription.html`, `connexion.html`, `verification.html`, `espace.html` |
| Script, styles, textes, réglages | `safelanding/auth.js`, `auth.css`, `i18n.js`, `config.js` |
| Worker « safelanding-auth » | `worker/safelanding-auth-worker.js` |
| Base D1 « safelanding » | `worker/safelanding-schema.sql` |
| Configuration Wrangler (référence) | `worker/wrangler.safelanding.toml` |
| Tests (17) | `safelanding/tests/auth-worker.test.js` (`cd safelanding && npm test`) |

Tant que les étapes ci-dessous ne sont pas faites, les pages s'affichent, mais l'inscription répond « service momentanément indisponible ».

## 1. Resend (envoi des e-mails)
1. Créez un compte sur resend.com (offre gratuite : 3 000 e-mails par mois, 100 par jour).
2. Dans **Domains**, cliquez sur **Add domain**, saisissez `checkmyvisa.org` et choisissez la région Europe.
3. Ajoutez dans Cloudflare (**DNS > Records**) les enregistrements que Resend affiche : DKIM `resend._domainkey`, ainsi que MX et SPF sur le sous-domaine `send`.
   Ils ne touchent ni à l'enregistrement SPF principal (`-all`), ni au DMARC, ni aux e-mails Zoho.
4. Une fois le domaine « Verified », ouvrez **API Keys**, cliquez sur **Create API key** avec la permission **Sending access** et copiez la clé (elle commence par `re_`).

## 2. Base D1 (déjà faite le 11 décembre 2026)
1. Dans Cloudflare, ouvrez **Workers & Pages > D1 > Create database**, nommez la base `safelanding` et créez-la.
2. Ouvrez la base, puis l'onglet **Console**. Collez tout le contenu de `worker/safelanding-schema.sql` et exécutez.

## 3. Worker
1. Dans **Workers & Pages > Create > Worker**, nommez le Worker `safelanding-auth`, puis cliquez sur **Deploy**.
2. Ouvrez **Edit code**, collez tout le contenu de `worker/safelanding-auth-worker.js`, puis cliquez sur **Deploy**.
3. Dans **Settings > Bindings**, ajoutez une base **D1 database** avec le nom de variable `DB` et la base `safelanding`.
4. Dans **Settings > Variables and Secrets** :
   - `RESEND_API_KEY` (type Secret) : la clé Resend ;
   - `SITE_URL` (Text) : `https://checkmyvisa.org` ;
   - `ALLOWED_ORIGIN` (Text) : `https://checkmyvisa.org,https://www.checkmyvisa.org` ;
   - `MAIL_FROM` (Text) : `CheckMyVisa SafeLanding <noreply@checkmyvisa.org>` ;
   - `GOOGLE_CLIENT_ID` (Text) : vide pour l'instant (voir l'étape 5).
5. Dans **Settings > Domains & Routes**, cliquez sur **Add > Route** et ajoutez deux routes sur la zone `checkmyvisa.org` :
   `checkmyvisa.org/api/sl/*` et `www.checkmyvisa.org/api/sl/*`.
6. Dans **Settings > Trigger Events**, ajoutez un **Cron Trigger** `37 3 * * *` pour le nettoyage quotidien.

Pour vérifier : `https://checkmyvisa.org/api/sl/me` doit afficher `{"ok":false,"error":"no_session"}`.

## 4. Test
Créez un compte sur `https://checkmyvisa.org/safelanding/`, cliquez sur le lien reçu par e-mail, vérifiez que l'e-mail de confirmation arrive, puis connectez-vous.

## 5. Google (facultatif, à activer quand vous le souhaitez)
1. Dans Google Cloud Console, ouvrez **APIs & Services > Credentials > Create credentials > OAuth client ID**, de type **Web application**.
2. Dans **Authorized JavaScript origins**, ajoutez `https://checkmyvisa.org` et `https://www.checkmyvisa.org`. Aucune adresse de redirection n'est nécessaire.
3. Copiez l'identifiant client (il se termine par `.apps.googleusercontent.com`) à deux endroits :
   - dans la variable `GOOGLE_CLIENT_ID` du Worker ;
   - dans `googleClientId` du fichier `safelanding/config.js` (modification du site, à publier).
   Le bouton « Continuer avec Google » apparaît alors sur l'accueil SafeLanding, sur l'inscription et sur la connexion.
4. Dans l'écran de consentement OAuth, renseignez le nom « CheckMyVisa », l'e-mail support@checkmyvisa.org et les liens vers les conditions et la politique de confidentialité.

## 6. Turnstile (facultatif)
Pour l'activer, ajoutez le secret `TURNSTILE_SECRET` au Worker et la clé publique dans `turnstileSiteKey` du fichier `safelanding/config.js`, toujours les deux en même temps.
Si un seul des deux est renseigné, l'inscription et la connexion échouent.

## Sécurité (résumé)
- **Mots de passe** : hachés avec PBKDF2-SHA256 (100 000 itérations, sel aléatoire), jamais en clair.
- **Liens de validation** : valables 24 heures et à usage unique. Le jeton figure après `#` dans l'adresse, si bien qu'il n'est jamais envoyé aux serveurs ni enregistré dans les journaux.
- **Session** : cookie `__Host-sl_s` HttpOnly, Secure, SameSite=Lax, valable 30 jours. Seule son empreinte SHA-256 est stockée.
- **Contrôle d'origine et limites** : l'origine est contrôlée sur chaque requête POST. Des limites s'appliquent par adresse IP et par adresse e-mail, avec au plus 3 e-mails par heure et par adresse.
- **Comptes protégés** : les réponses sont identiques, que l'adresse ait un compte ou non. Un compte jamais activé est supprimé au bout de 7 jours.
- **Google** : le jeton est vérifié par sa signature RS256, son audience, son émetteur, sa date d'expiration et un e-mail vérifié. Si un compte jamais activé est repris par Google, son mot de passe éventuel est effacé, ce qui empêche quelqu'un de pré-créer un compte au nom d'une autre personne.
