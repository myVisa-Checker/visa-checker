# Host & Go — reconstruction de prévisualisation

Cette branche contient une reconstruction indépendante destinée à être testée avant toute intégration à la plateforme existante.

## Périmètre de la préversion
- Accueil et navigation responsive.
- Espaces hôte et voyageur.
- Profils et consentement Guest Preview.
- Découverte, recherche et filtres d'annonces.
- Création et gestion d'annonces.
- Demandes envoyées et reçues avec acceptation/refus.
- Messagerie déverrouillée après acceptation.
- Stockage local de démonstration, export JSON et réinitialisation.

## Limites explicites
Cette préversion ne constitue pas encore un service de production : pas d'authentification serveur, de base de données distante, de synchronisation multi-appareils, de paiement, de stockage photo distant ou de notifications. Les données locales ne sont pas transmises au Worker.

Kova est volontairement exclu et reste l'étape finale du projet.

Aucun déploiement n'est déclenché depuis cette branche.
