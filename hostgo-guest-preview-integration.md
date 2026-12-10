# Guest Preview — contrat d’intégration (Host & Go)

## État constaté sur `main`

- `hostgo-voyageur.js` collecte déjà : objectif, langues, durée, destination, habitudes, présentation libre et formule Solo/Couple.
- À la fin de l’inscription, `/hg/travellers` ne reçoit que l’e-mail et le consentement. Le profil complet n’est pas conservé par cette route.
- `hostgo-messagerie.js` envoie actuellement à `POST /hg/offers/:id/requests` uniquement `name`, `message` et, si le voyageur le coche, `mc` (code HostMatch).
- `worker/hostgo-worker.js` valide et enregistre uniquement `name`, `message` et `mc` dans une demande. `reqView()` doit également être adapté pour renvoyer le profil à l’hôte.
- La page hôte `hostgo-demandes.html` affiche actuellement le prénom, le message, le score HostMatch et le statut.
- Kova est déjà conditionné à l’état accepté et à la réponse serveur `messenger`. Cette règle ne doit pas être modifiée.

## Contrat proposé — version 1

Le profil est facultatif à chaque demande. Aucun profil détaillé n’est transmis sans action explicite du voyageur.

Ajout au corps de `POST /hg/offers/:id/requests` :

```json
{
  "name": "Prénom",
  "message": "Message personnel de 20 à 1000 caractères",
  "mc": "hm1…",
  "guestProfile": {
    "version": 1,
    "purpose": "cultural | language | exchange | family | study | other",
    "languages": ["ar", "fr", "en"],
    "duration": "undecided | under_week | 1_2_weeks | 2_4_weeks | 1_3_months | over_3_months",
    "destination": "TN",
    "travelType": "solo | pair",
    "habits": ["smoker", "with_pet", "remote_work", "with_children"],
    "introduction": "Présentation facultative, 400 caractères maximum"
  }
}
```

Les valeurs doivent être des codes stables indépendants de la langue de l’interface. Le serveur doit valider chaque enum, limiter les tableaux et longueurs, supprimer les caractères de contrôle et rejeter les structures inattendues. Le serveur ne doit jamais accepter d’e-mail, de téléphone, d’adresse ou de coordonnées dans `guestProfile`.

## Affichage côté hôte

- Afficher les champs reçus avec `textContent`, jamais avec `innerHTML`.
- Montrer la présentation, l’objectif, les langues, la durée, la destination, le type de voyage et les habitudes déclarées.
- Ne pas inventer de score à partir de champs absents.
- Garder le profil privé des autres visiteurs et des autres hôtes.
- Les coordonnées personnelles et les photos privées ne font pas partie de cette version.
- Si `guestProfile` est absent ou invalide, afficher la demande actuelle sans erreur.

## Consentement et stockage côté voyageur

- Ajouter une case non cochée par défaut dans le formulaire de demande : « Joindre mon aperçu invité à cette demande ».
- Le voyageur peut envoyer une demande sans joindre son profil.
- Conserver localement uniquement le profil nécessaire, avec durée de vie limitée et action pour l’effacer. Ne pas stocker l’e-mail dans cet objet.
- Ne pas mettre la présentation libre dans le code HostMatch : `mc` reste un code de compatibilité non identifiant et facultatif.
- Afficher clairement que le profil sera visible par l’hôte de l’offre ciblée.

## Sécurité et cycle de vie

- L’API doit vérifier la session visiteur comme aujourd’hui, appliquer une limite de taille stricte au corps JSON et persister le profil dans l’objet de demande.
- Seul le jeton de gestion de l’offre peut récupérer les demandes et leur profil.
- Le voyageur peut consulter le statut de sa propre demande, mais pas le profil ni les demandes d’autres visiteurs.
- Le profil suit la même durée de conservation que la demande ; il est supprimé lors de la purge de la demande.
- Le statut `accepted` reste la seule condition d’ouverture de Kova, confirmée côté Worker. Refus ou clôture ferme Kova.
- Ne pas activer `HG_CONFIG.messenger` dans le cadre de cette intégration.

## Conditions avant intégration active

1. Vérifier que le code de `worker/hostgo-worker.js` correspond bien au Worker actuellement déployé sur `hostgo.rabehfly.workers.dev`. Le commentaire d’en-tête du fichier dans le dépôt indique « NON DÉPLOYÉ », alors que `hostgo-config.js` active l’API : cette divergence doit être levée avant toute modification du contrat en production.
2. Adapter ensemble la validation et la sauvegarde de la demande, `reqView()`, le formulaire voyageur et l’affichage hôte.
3. Tester : profil absent, profil valide, champs trop longs, valeurs invalides, injection HTML, demande dupliquée, accès avec mauvais jeton, refus, acceptation et clôture.
4. Ne déployer le Worker qu’après validation explicite.

Ce document décrit le contrat attendu ; il ne prétend pas que le profil Guest Preview est déjà transmis ou enregistré par le serveur.
