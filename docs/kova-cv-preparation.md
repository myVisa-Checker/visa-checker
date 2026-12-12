# Kova et le CV (lot K) — limitation volontaire de l'intégration

**Décision de RT (12/12/2026, voie 2) :** aucun envoi automatique du CV vers Kova. L'architecture de Kova est conservée telle quelle : pas de modification de son code, pas de nouvelle route, pas de déploiement Kova.

## Ce que fait le produit
1. **À la candidature**, l'entreprise voit le CV figé de la candidature **dans CheckMyVisa** (langue choisie par le candidat, photo à la demande). E-mail, téléphone et adresse restent masqués jusqu'à l'étape entretien.
2. **À l'entretien**, la messagerie Kova s'ouvre (invitation signée existante). Le candidat peut alors **joindre lui-même son PDF** dans la conversation (les PDF sont acceptés par Kova, 25 Mo maximum).
3. Le CV n'est **jamais** envoyé automatiquement vers Kova. Les textes affichés au candidat le disent explicitement.

## Pourquoi (contrat Kova lu dans le code fourni, archive « Kova-corrige.zip »)
- Voie signée (HMAC) pour CheckMyVisa : uniquement `POST /v1/integrations/checkmyvisa/invitations` et `POST /v1/integrations/checkmyvisa/agreements/:id/close`.
- Pièces jointes : routes de **session utilisateur** (`POST /v1/conversations/:id/attachments`, `POST /v1/attachments/:id/complete`, `GET /v1/attachments/:id/url`), dans une conversation, par un participant connecté. Aucune route signée pour qu'un Worker dépose un fichier.
- La conversation n'existe qu'à partir de l'invitation, donc à l'étape entretien.

## Ce qui reste dans le Worker (inerte, non supprimé)
- `kovaPackage(candidature)` : descriptif du CV figé **sans** e-mail, téléphone, adresse ni photo (testé).
- `kovaAttachCv(env, candidature)` : désactivé par défaut (`KOVA_CV_ATTACH` absent) ; même activé, retourne `{sent:false, reason:"not_supported_by_kova"}`. Aucun appel réseau, aucune route (testé avec `fetch` interdit).
- Ils ne créent aucun envoi ni aucun lien ; ils servent seulement de point d'extension si Kova ajoute un jour une route signée pour les pièces jointes.

## Si Kova évolue un jour
Il faudrait une route signée côté Kova (dépôt d'un fichier dans une conversation, idempotence, signature, taille, conservation) **et** trancher la question produit : la conversation n'existant qu'à l'entretien, un CV « à la candidature » exigerait de la créer plus tôt, ce qui contredit la décision actuelle. Rien de cela n'est développé.

## Vérifications faites
- Test Worker : la candidature est visible de l'entreprise avec le CV (sans coordonnées), `messenger:false` à l'étape « reçue ».
- Test Worker : le paquet ne contient aucune coordonnée ; aucun appel réseau, même réglage activé.
- Textes : « Envoyez-le à une entreprise par Kova, par e-mail… » (qui suggérait un envoi via Kova) et « L'entreprise vous répondra par e-mail » (faux depuis le masquage de l'e-mail) remplacés en 7 langues.
