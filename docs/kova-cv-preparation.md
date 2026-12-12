# Kova : CV joint à la candidature (lot K) — état : BLOQUÉ, architecture préparée et désactivée

## Décision de RT
Le CV peut accompagner la candidature dès son envoi, **sans ouvrir prématurément la messagerie Kova**. Rien ne doit être développé sur les pièces jointes tant que le contrat réel de l'API Kova n'est pas disponible : seule une architecture compatible, **désactivée par défaut**, est préparée.

## Ce qui est en place (Worker `visa-employers`)
- `kovaCvOn(env)` : vrai seulement si le réglage `KOVA_CV_ATTACH` vaut `"1"` (absent = désactivé).
- `kovaPackage(application)` : définit **ce qui serait transmis** : le CV figé de la candidature (`a.cv`), version, date, langue, empreinte, présence d'une photo. **Sans e-mail, téléphone, adresse ni photo** (ils ne sortent qu'à partir de l'entretien, étape `interview`).
- `kovaAttachCv(env, application)` : appelée après la création d'une candidature. Retourne `{sent:false, reason}` : `disabled` (défaut), `kova_not_configured`, ou `contract_missing` (réglage activé mais contrat inconnu). **Aucun appel réseau, aucune route, aucun stockage.**
- Tests (`tests/employer-worker.test.mjs`, « lot K ») : le paquet ne contient aucune coordonnée ; aucun appel réseau, même avec le réglage activé.

## Ce qui manque (à fournir par RT / l'équipe Kova avant tout développement)
1. Endpoint et méthode pour attacher un document à un accord (`agreementId`), ou format du paquet (JSON direct, fichier, URL signée).
2. Format du document attendu (JSON structuré, PDF généré côté serveur, autre) et types de contenu acceptés.
3. Taille maximale, nombre de pièces, durée de conservation côté Kova, règles de suppression/RGPD.
4. Signature : mêmes en-têtes HMAC (`x-kova-key-id`, `x-kova-timestamp`, `x-kova-nonce`, `x-kova-signature`) ou non ; chaîne signée pour une requête avec fichier.
5. Idempotence (une candidature = un envoi), codes d'erreur et comportement si l'accord n'existe pas encore (la messagerie n'est ouverte qu'à l'entretien).
6. Qui peut lire la pièce côté Kova avant l'ouverture de la messagerie.
7. Décision de produit : le CV part-il avec la candidature (déjà visible côté entreprise dans CheckMyVisa) ou seulement à l'étape entretien ?

## Quand le contrat sera fourni
Écrire le corps de `kovaAttachCv` (après le contrôle `contract_missing`), ajouter un test avec un faux serveur Kova, activer `KOVA_CV_ATTACH=1` seulement après validation. Ne rien deviner du format.
