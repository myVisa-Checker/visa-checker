/* SafeLanding — réglages publics des pages de compte (aucun secret ici).
   api              : adresse du Worker « safelanding-auth » (même domaine que le site).
   googleClientId   : identifiant client OAuth Google (public). Vide = bouton Google masqué.
   turnstileSiteKey : clé publique Cloudflare Turnstile. Vide = pas de vérification anti-robot côté page.
                      Ne la remplir qu'en même temps que le secret TURNSTILE_SECRET du Worker. */
window.SL_CONFIG = {
  api: "/api/sl",
  googleClientId: "418135835172-kogorsk3964frdu2lehrauadl7fk6bh9.apps.googleusercontent.com",
  turnstileSiteKey: ""
};
