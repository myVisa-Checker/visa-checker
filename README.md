# CheckMyVisa

Application web statique (PWA) multilingue pour préparer les dossiers de voyage et consulter des informations indicatives sur les visas. Le dépôt contient également un Worker Cloudflare séparé pour les contrôles d'éligibilité et de validité du passeport.

Site public : https://checkmyvisa.org

## Déploiement Cloudflare

### 1. Site web — Cloudflare Pages

Depuis la racine du dépôt :

```bash
npx wrangler pages deploy . --project-name visa-checker
```

Le fichier racine `wrangler.toml` est la configuration Pages (`pages_build_output_dir = "."`). Le dossier racine contient le site statique existant.

### 2. API d'éligibilité — Cloudflare Worker

URL de production configurée dans le frontend : `https://visa-proxy.rabehfly.workers.dev`.

**Attention :** la commande ci-dessous déploie le Worker `visa-rules`, pas `visa-proxy` : elle ne met donc pas à jour l'URL utilisée par le site. Pour y publier de nouvelles règles, modifiez `worker/visa-rules-worker.js`, lancez `node tools/sync-rules.mjs`, puis collez `worker/visa-proxy-worker.js` dans Cloudflare (« Edit code » du Worker `visa-proxy`). Ce script ne recopie que les données (version, nationalités, destinations), pas la logique.

Depuis la racine du dépôt :

```bash
npx wrangler deploy --config worker/wrangler.rules.toml
```

Le Worker utilise `worker/visa-rules-worker.js`. Sa configuration est isolée dans `worker/wrangler.rules.toml` afin de ne pas confondre le déploiement Pages, le Worker d'éligibilité et le Worker `visa-proxy` (dont `worker/wrangler.toml` ne doit pas être déployé avec Wrangler : voir le commentaire de ce fichier).

Routes :
- `GET /health` — état du service.
- `GET /v1/rules` — nationalités, destinations et paramètres de contrôle connus.
- `POST /v1/check` — évaluation indicative d'une combinaison nationalité/destination et de dates/validité du passeport.

Exemple de corps JSON :

```json
{
  "nationality": "TN",
  "destination": "SCHENGEN",
  "departureDate": "2027-06-01",
  "returnDate": "2027-06-14",
  "passportIssueDate": "2024-01-01",
  "passportExpiry": "2027-12-31",
  "blankPages": 2
}
```

**Limites importantes :** le jeu de règles intégré est volontairement restreint à TN/MA/DZ et à SCHENGEN/FR. Les destinations absentes retournent `unknown`, jamais une exemption inventée. Les résultats sont informatifs, non décisionnels, et ne remplacent pas les autorités consulaires. Le Worker ne demande ni ne stocke de numéro de passeport ou d'image de document. L'interface principale est connectée à l'API de production `https://visa-proxy.rabehfly.workers.dev` : elle charge `GET /v1/rules` et envoie les contrôles à `POST /v1/check`. Le formulaire apparaît dans l'étape Profil et demande uniquement la nationalité, les dates du voyage, les dates du passeport et le nombre de pages vierges (aucun numéro ni scan de passeport). Le moteur actuellement intégré couvre les passeports TN/MA/DZ et les destinations Schengen/France ; les autres destinations restent explicitement hors périmètre.

## Tests

Aucune dépendance externe. Avec Node.js 18 ou plus récent :

```bash
node tests/run.mjs
```

Le script vérifie la syntaxe des scripts existants, les fichiers et JSON référencés, plusieurs contrôles de sécurité, la cohérence PWA, les contenus e-Visa et les réponses principales du Worker d'éligibilité.

GitHub Actions conserve uniquement le déclenchement manuel (`workflow_dispatch`) ; aucun test automatique n'est lancé à chaque push.

## Structure

- `index.html` + `visa-app.js` : application principale.
- `joury.html`, `aicha.html` + scripts associés : assistants.
- `partenaires.html` + `partner-form.js` : espace partenaires.
- `ausbildung/` : module Ausbildung Career Matcher (questionnaire d'orientation, catalogue, moteur, tests).
- `sw.js`, `visa-pwa.js`, `manifest.json` : PWA.
- `worker/visa-rules-worker.js` : API indicative d'éligibilité et contrôles passeport.
- `worker/visa-proxy-worker.js`, `worker/visa-chat-worker.js` : Workers existants pour les fonctions proxy et assistants.
- `worker/wrangler.rules.toml` : configuration de déploiement du Worker `visa-rules` (API d'éligibilité seule).
- `worker/wrangler.toml` : description du Worker `visa-proxy` (ne pas déployer avec Wrangler).
- `wrangler.toml` : configuration Cloudflare Pages à la racine.
- `tests/` : tests de régression.

## Données personnelles et sécurité

Ne jamais ajouter de clés API, secrets, numéros de passeport ou scans de documents dans le dépôt. Les règles sont indicatives et doivent être vérifiées auprès de sources officielles avant tout voyage.
