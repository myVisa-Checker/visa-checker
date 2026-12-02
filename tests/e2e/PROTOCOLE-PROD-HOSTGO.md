# Host & Go — test manuel en production (à faire sur PC, avec accord explicite)

Les tests automatiques (tests/e2e/*.e2e.py) tournent sur un Worker local avec KV en mémoire ; `_guard.py` interdit toute requête vers la production.
Ce protocole vérifie ce que le local ne peut pas voir : le vrai Worker, les secrets, le mail d'alerte.

Pré-requis : ADMIN_KEY (Cloudflare > hostgo > Variables et secrets, jamais dans un chat), accès à la boîte hostandgo@checkmyvisa.org.

1. Hôte : hostgo-hote.html → publier UNE offre clairement marquée « TEST – à supprimer » (e-mail à vous).
2. Alerte : un e-mail « [Host & Go … » arrive sur hostandgo@ (sinon : scénario Make utilise `to` ? Email Routing actif ?).
3. Admin : hostgo-admin.html → saisir la clé → l'offre est listée → la retirer (motif « test »).
4. Voyageur : hostgo-voyageur.html avec un autre e-mail → inscription acceptée ; l'offre retirée n'apparaît plus.
5. Même e-mail côté hôte et voyageur : refus clair.
6. Nettoyage : l'offre et l'inscription de test sont supprimées/retirées en admin.
7. Contact (après collage du nouveau visa-chat) : envoyer le formulaire une fois, il doit partir.
Ne pas saisir de vraies données personnelles de tiers. Pas de rafale de requêtes (limites de débit actives).
