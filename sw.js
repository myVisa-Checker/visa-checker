/* CheckMyVisa – cache limité au shell et aux assets statiques.
   Aucune API, donnée utilisateur ou requête POST n'est mise en cache. */
const VERSION = "2026.12.12.3000"; /*@version*/
const SHELL = "vc-shell-" + VERSION;
const PRECACHE = [
  "./",
  "index.html",
  "view-dossier.html",
  "view-joury.html",
  "view-recours.html",
  "view-entretien.html",
  "vc-shared.js",
  "view-dossier-app.js",
  "view-joury-app.js",
  "view-entretien-app.js",
  "i18n/view-common.js",
  "i18n/view-dossier.js",
  "i18n/view-joury.js",
  "i18n/view-entretien.js",
  "shortcuts.js",
  "shortcuts.css",
  "i18n/pt/404.js",
  "i18n/pt/a-propos.js",
  "i18n/pt/ausbildung-candidat-espace.js",
  "i18n/pt/ausbildung-candidat.js",
  "i18n/pt/ausbildung-entreprise.js",
  "i18n/pt/ausbildung-offres.js",
  "i18n/pt/ausbildung-radar.js",
  "i18n/pt/common.js",
  "i18n/pt/conditions.js",
  "i18n/pt/confidentialite.js",
  "i18n/pt/contact.js",
  "i18n/pt/cookies.js",
  "i18n/pt/faq.js",
  "i18n/pt/guide-arnaques-visa.js",
  "i18n/pt/guide-arrivee-allemagne.js",
  "i18n/pt/guide-assurance-voyage.js",
  "i18n/pt/guide-ausbildung.js",
  "i18n/pt/guide-besoin-visa.js",
  "i18n/pt/guide-entretien-consulaire.js",
  "i18n/pt/guide-justificatifs-professionnels.js",
  "i18n/pt/guide-lettre-invitation.js",
  "i18n/pt/guide-lettre-motivation.js",
  "i18n/pt/guide-moyens-financiers.js",
  "i18n/pt/guide-passeport.js",
  "i18n/pt/guide-photo-biometrique.js",
  "i18n/pt/guide-quand-deposer.js",
  "i18n/pt/guide-refus-visa.js",
  "i18n/pt/guide-reservation-vol-hotel.js",
  "i18n/pt/guide-traduction-legalisation.js",
  "i18n/pt/guide-visa-affaires.js",
  "i18n/pt/guide-visa-etudiant.js",
  "i18n/pt/guide-visa-transit.js",
  "i18n/pt/guide-visa.js",
  "i18n/pt/guide-visite-familiale.js",
  "i18n/pt/guide-voyage-enfants.js",
  "i18n/pt/mentions-legales.js",
  "i18n/pt/view-common.js",
  "i18n/pt/view-dossier.js",
  "i18n/pt/view-entretien.js",
  "i18n/pt/view-joury.js",
  "i18n/pt/visa-app.js",
  "i18n/zh/visa-app.js",
  "i18n/zh/404.js",
  "i18n/zh/a-propos.js",
  "i18n/zh/ausbildung-candidat-espace.js",
  "i18n/zh/ausbildung-candidat.js",
  "i18n/zh/ausbildung-entreprise.js",
  "i18n/zh/ausbildung-offres.js",
  "i18n/zh/ausbildung-radar.js",
  "i18n/zh/common.js",
  "i18n/zh/conditions.js",
  "i18n/zh/confidentialite.js",
  "i18n/zh/contact.js",
  "i18n/zh/cookies.js",
  "i18n/zh/faq.js",
  "i18n/zh/guide-arnaques-visa.js",
  "i18n/zh/guide-arrivee-allemagne.js",
  "i18n/zh/guide-assurance-voyage.js",
  "i18n/zh/guide-ausbildung.js",
  "i18n/zh/guide-besoin-visa.js",
  "i18n/zh/guide-entretien-consulaire.js",
  "i18n/zh/guide-justificatifs-professionnels.js",
  "i18n/zh/guide-lettre-invitation.js",
  "i18n/zh/guide-lettre-motivation.js",
  "i18n/zh/guide-moyens-financiers.js",
  "i18n/zh/guide-passeport.js",
  "i18n/zh/guide-photo-biometrique.js",
  "i18n/zh/guide-quand-deposer.js",
  "i18n/zh/guide-refus-visa.js",
  "i18n/zh/guide-reservation-vol-hotel.js",
  "i18n/zh/guide-traduction-legalisation.js",
  "i18n/zh/guide-visa-affaires.js",
  "i18n/zh/guide-visa-etudiant.js",
  "i18n/zh/guide-visa-transit.js",
  "i18n/zh/guide-visa.js",
  "i18n/zh/guide-visite-familiale.js",
  "i18n/zh/guide-voyage-enfants.js",
  "i18n/zh/mentions-legales.js",
  "i18n/zh/view-common.js",
  "i18n/zh/view-dossier.js",
  "i18n/zh/view-entretien.js",
  "i18n/zh/view-joury.js",
  "i18n/de/visa-app.js",
  "i18n/de/404.js",
  "i18n/de/a-propos.js",
  "i18n/de/ausbildung-entreprise.js",
  "i18n/de/conditions.js",
  "i18n/de/confidentialite.js",
  "i18n/de/contact.js",
  "i18n/de/cookies.js",
  "i18n/de/faq.js",
  "i18n/de/guide-arnaques-visa.js",
  "i18n/de/guide-arrivee-allemagne.js",
  "i18n/de/guide-assurance-voyage.js",
  "i18n/de/guide-ausbildung.js",
  "i18n/de/guide-besoin-visa.js",
  "i18n/de/guide-entretien-consulaire.js",
  "i18n/de/guide-justificatifs-professionnels.js",
  "i18n/de/guide-lettre-invitation.js",
  "i18n/de/guide-lettre-motivation.js",
  "i18n/de/guide-moyens-financiers.js",
  "i18n/de/guide-passeport.js",
  "i18n/de/guide-photo-biometrique.js",
  "i18n/de/guide-quand-deposer.js",
  "i18n/de/guide-refus-visa.js",
  "i18n/de/guide-reservation-vol-hotel.js",
  "i18n/de/guide-traduction-legalisation.js",
  "i18n/de/guide-visa-affaires.js",
  "i18n/de/guide-visa-etudiant.js",
  "i18n/de/guide-visa-transit.js",
  "i18n/de/guide-visa.js",
  "i18n/de/guide-visite-familiale.js",
  "i18n/de/guide-voyage-enfants.js",
  "i18n/de/mentions-legales.js",
  "i18n/de/view-common.js",
  "i18n/de/view-dossier.js",
  "i18n/de/view-entretien.js",
  "i18n/de/view-joury.js",
  "i18n/de/ausbildung-offres.js",
  "i18n/de/ausbildung-radar.js",
  "i18n/de/common.js",
  "i18n/de/ausbildung-candidat.js",
  "i18n/de/ausbildung-candidat-espace.js",
  "i18n/en/ausbildung-entreprise.js",
  "i18n/en/ausbildung-offres.js",
  "i18n/en/ausbildung-radar.js",
  "i18n/en/ausbildung-candidat.js",
  "i18n/en/ausbildung-candidat-espace.js",
  "i18n/ar/ausbildung-entreprise.js",
  "i18n/ar/ausbildung-offres.js",
  "i18n/ar/ausbildung-radar.js",
  "i18n/ar/ausbildung-candidat.js",
  "i18n/ar/ausbildung-candidat-espace.js",
  "i18n/es/view-common.js",
  "i18n/es/view-dossier.js",
  "i18n/es/view-joury.js",
  "i18n/es/view-entretien.js",
  "i18n/es/view-common.js",
  "i18n/es/view-dossier.js",
  "i18n/es/view-joury.js",
  "i18n/es/view-entretien.js",
  "vc.css",
  "visa-app.min.js",
  "visa-matrix.json",
  "flight-hold.js",
  "turnstile.js",
  "flight-hold.css",
  "visa-pwa.js",
  "avatar3d.js",
  "pay.js",
  "joury.html",
  "aicha.html",
  "images/aicha-avatar.webp",
  "images/kova-bandeau-v2.webp",
  "images/kova-bandeau-v2-600.webp",
  "images/kova-poster-480.webp",
  "images/kova-poster-960.webp",
  "images/joury-avatar.webp",
  "images/saden-avatar.webp",
  "images/ausbildung-v3-600.webp",
  "images/aus-hero.webp",
  "images/aus-step1.webp",
  "images/aus-step2.webp",
  "images/aus-step3.webp",
  "images/aus-step4.webp",
  "images/first90-card-v2-600.webp",
  "images/safelanding-card-v2-600.webp",
  "images/hostgo-card-v2-600.webp",
  "joury.css",
  "joury.js",
  "redact.js",
  "nav.css",
  "site.css",
  "manifest.json",
  "flags/de.png",
  "flags/es.png",
  "flags/fr.png",
  "flags/it.png",
  "flags/ma.png",
  "flags/pt.png",
  "flags/tn.png",
  "hostgo-teaser.css",
  "lang-menu.js",
  "site-i18n.js",
  "lang-first.js",
  "lang-first.css",
  "i18n/common.js",
  "i18n/404.js",
  "i18n/es/common.js",
  "i18n/es/404.js",
  "brand.css",
  "harmonie.css",
  "404.html",
  "icons/icon-192.png",
  "images/kova-logo-64.png",
  "images/kova-apercu-640.webp",
  "images/kova-apercu-1200.webp",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "vols.html",
  "vols.js",
  "vols.css",
  "hotels.html",
  "hotels.js",
  "hotels.css",
  "contact.js",
  "partenaires.html",
  "guide-visa.html",
  "guide-besoin-visa.html",
  "guide-refus-visa.html",
  "guide-arnaques-visa.html",
  "guide-moyens-financiers.html",
  "guide-assurance-voyage.html",
  "guide-entretien-consulaire.html",
  "guide-reservation-vol-hotel.html",
  "guide-photo-biometrique.html",
  "guide-quand-deposer.html",
  "guide-lettre-motivation.html",
  "guide-lettre-invitation.html",
  "guide-justificatifs-professionnels.html",
  "guide-visa-etudiant.html",
  "guide-ausbildung.html",
  "guide-arrivee-allemagne.html",
  "guide-visite-familiale.html",
  "guide-visa-affaires.html",
  "guide-traduction-legalisation.html",
  "guide-passeport.html",
  "guide-visa-transit.html",
  "guide-voyage-enfants.html",
  "a-propos.html",
  "faq.html",
  "contact.html",
  "conditions.html",
  "mentions-legales.html",
  "cookies.html",
  "hostgo.html",
  "passerelle.html",
  "passerelle.css",
  "hostgo.js",
  "hostgo.css",
  "hostgo-hote.html",
  "hostgo-hote.css",
  "hostgo-hote.js",
  "hostgo-config.js",
  "hostgo-draft.js",
  "hostgo-map.js",
  "hostgo-match.js",
  "hostgo-countries.js",
  "hostgo-compte.html",
  "hostgo-compte.css",
  "hostgo-compte.js",
  "hostgo-voyageur.html",
  "hostgo-offres.html",
  "hostgo-demandes.html",
  "hostgo-messagerie.js",
  "hostgo-offres.css",
  "hostgo-offres.js",
  "hostgo-voyageur.css",
  "hostgo-voyageur.js",
  "ausbildung-allemagne.html",
  "ausbildung-allemagne.css",
  "ausbildung-allemagne.js",
  "ausbildung-parcours.js",
  "ausbildung-candidat.html",
  "ausbildung-entreprise.html",
  "ausbildung-entreprise.js",
  "ausbildung-entreprise-match.js",
  "ausbildung-cv-labels.js",
  "ausbildung-candidat-match.js",
  "ausbildung-candidat-lettre.js",
  "ausbildung-google.js",
  "ausbildung-entreprise.css",
  "ausbildung-entreprise-config.js",
  "ausbildung-offres.html",
  "ausbildung-offres.js",
  "ausbildung-candidat-espace.html",
  "ausbildung-candidat-espace.js",
  "back.js",
  "totop.js",
  "update-notice.js",
  "update-notice.css",
  "ausbildung-candidat.js",
  "ausbildung-radar.html",
  "ausbildung-radar.js",
  "ausbildung-radar.css",
  "ausbildung-dark.css",
  "site-dark.css",
  "app-dark.css",
  "hostgo-dark.css",
  "inline-dark.css",
  "site-theme.js",
  "ausbildung-pays.css",
  "ausbildung-pays-data.js",
  "ausbildung/",
  "ausbildung/ausbildung.css",
  "ausbildung/career-matcher.js",
  "ausbildung/app.js",
  "ausbildung/data/occupations.json",
  "ausbildung/i18n.js",
  "ausbildung/fiche.js",
  "ausbildung/sw-register.js",
  "i18n/guide-ausbildung.js",
  "i18n/guide-arrivee-allemagne.js",
  "i18n/es/a-propos.js",
  "i18n/es/ausbildung-candidat-espace.js",
  "i18n/es/ausbildung-candidat.js",
  "i18n/es/ausbildung-entreprise.js",
  "i18n/es/ausbildung-offres.js",
  "i18n/es/ausbildung-radar.js",
  "i18n/es/conditions.js",
  "i18n/es/confidentialite.js",
  "i18n/es/contact.js",
  "i18n/es/cookies.js",
  "i18n/es/faq.js",
  "i18n/es/guide-arnaques-visa.js",
  "i18n/es/guide-arrivee-allemagne.js",
  "i18n/es/guide-assurance-voyage.js",
  "i18n/es/guide-ausbildung.js",
  "i18n/es/guide-besoin-visa.js",
  "i18n/es/guide-entretien-consulaire.js",
  "i18n/es/guide-justificatifs-professionnels.js",
  "i18n/es/guide-lettre-invitation.js",
  "i18n/es/guide-lettre-motivation.js",
  "i18n/es/guide-moyens-financiers.js",
  "i18n/es/guide-passeport.js",
  "i18n/es/guide-photo-biometrique.js",
  "i18n/es/guide-quand-deposer.js",
  "i18n/es/guide-refus-visa.js",
  "i18n/es/guide-reservation-vol-hotel.js",
  "i18n/es/guide-traduction-legalisation.js",
  "i18n/es/guide-visa-affaires.js",
  "i18n/es/guide-visa-etudiant.js",
  "i18n/es/guide-visa-transit.js",
  "i18n/es/guide-visa.js",
  "i18n/es/guide-visite-familiale.js",
  "i18n/es/guide-voyage-enfants.js",
  "i18n/es/mentions-legales.js",
  "confidentialite.html",
  "partner-form.css",
  "partner-form.js",
  "partner-i18n.js",
  "i18n/a-propos.js",
  "i18n/faq.js",
  "i18n/guide-visa.js",
  "i18n/guide-besoin-visa.js",
  "i18n/guide-refus-visa.js",
  "i18n/guide-arnaques-visa.js",
  "i18n/guide-moyens-financiers.js",
  "i18n/guide-assurance-voyage.js",
  "i18n/guide-entretien-consulaire.js",
  "i18n/guide-reservation-vol-hotel.js",
  "i18n/guide-photo-biometrique.js",
  "i18n/guide-quand-deposer.js",
  "i18n/guide-lettre-motivation.js",
  "i18n/guide-lettre-invitation.js",
  "i18n/guide-justificatifs-professionnels.js",
  "i18n/guide-visa-etudiant.js",
  "i18n/guide-visite-familiale.js",
  "i18n/guide-visa-affaires.js",
  "i18n/guide-traduction-legalisation.js",
  "i18n/guide-passeport.js",
  "i18n/guide-visa-transit.js",
  "i18n/guide-voyage-enfants.js",
  "i18n/contact.js",
  "i18n/mentions-legales.js",
  "i18n/cookies.js",
  "i18n/conditions.js",
  "i18n/confidentialite.js"
];

/* Grandes images (versions 1200 px, photos Host & Go, bannières vols et hôtels) :
   elles ne sont PAS téléchargées à l'installation (installation plus légère sur mobile et connexion lente).
   Elles sont mises en cache automatiquement dès qu'elles sont affichées (staleWhileRevalidate ci-dessous),
   puis restent disponibles hors ligne. Toutes les pages, scripts, styles et traductions restent préchargés. Liste tenue à jour pour référence et pour les tests. */
const LAZY = [
  "images/hostgo-card-v2-1200.webp",
  "images/hero-vols.jpg",
  "images/hero-hotels.jpg",
  "images/ausbildung-v3-1200.webp",
  "images/first90-card-v2-1200.webp",
  "images/safelanding-card-v2-1200.webp",
  "images/hostgo/hero.webp",
  "images/hostgo/hero-v4-480.webp",
  "images/hostgo/hero-v4-841.webp",
  "images/hostgo/hero-v4-1199.webp",
  "images/hostgo/voyageur.webp",
  "images/hostgo/hote.webp",
  "images/hostgo/hote-hero.webp",
  "images/hostgo/theme-culture.webp",
  "images/hostgo/theme-benevolat.webp",
  "images/hostgo/theme-ong.webp",
  "images/hostgo/theme-ferme.webp",
  "images/hostgo/theme-hotes.webp",
  "images/hostgo/theme-echange.webp",
  "images/hostgo/theme-animaux.webp",
  "images/hostgo/twinhosts.webp",
  "images/hostgo/passerelle.webp",
  "images/hostgo/culturebridge.webp",
  "images/hostgo/guestpreview.webp",
  "images/hostgo/hostmatch.webp",
  "images/hostgo/messages.webp",
];

/* Fichiers sans lesquels l'application ne démarre pas : si l'un manque, l'installation échoue
   et l'ancienne version reste en place (au lieu d'installer un cache incomplet). */
const CRITICAL = ["index.html", "vc.css", "visa-app.min.js", "visa-pwa.js", "vc-shared.js", "manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    const ok = await Promise.all(PRECACHE.map((asset) =>
      cache.add(new Request(asset, { cache: "reload" })).then(() => true, () => false)
    ));
    const missing = PRECACHE.filter((asset, i) => !ok[i] && CRITICAL.includes(asset));
    if (missing.length) throw new Error("Précache critique manquant : " + missing.join(", "));
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("vc-shell-") && key !== SHELL) await caches.delete(key);
      if (key.startsWith("vc-runtime-")) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

function offlineResponse(json) {
  return json
    ? new Response(JSON.stringify({ error: "offline", message: "Service indisponible hors ligne." }), {
        status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
      })
    : new Response("CheckMyVisa est hors ligne. Reconnectez-vous puis réessayez.", {
        status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
}

/* Pages : réseau d'abord (le visiteur voit toujours la dernière version),
   copie en cache seulement si le réseau échoue (hors ligne). */
async function networkFirst(request) {
  const cache = await caches.open(SHELL);
  try {
    const response = await fetch(request, { cache: "no-cache" });
    if (response && response.ok && response.type !== "opaque") {
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const home = await cache.match("./") || await cache.match("index.html");
    if (home) return home;
    return offlineResponse(false);
  }
}

/* Styles et scripts : version réseau (requête conditionnelle, 304 le plus souvent) si elle arrive en moins de 3 s,
   sinon la copie en cache (connexion lente ou hors ligne). La réponse réseau tardive met quand même le cache à jour. */
async function networkFirstAsset(request) {
  const cache = await caches.open(SHELL);
  const net = fetch(request, { cache: "no-cache" }).then(async (response) => {
    if (response && response.ok && response.type !== "opaque") await cache.put(request, response.clone());
    return response;
  });
  const cached = cache.match(request);
  try {
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000, null));
    const r = await Promise.race([net.catch(() => null), timeout]);
    if (r && r.ok) return r;
    const c = await cached; if (c) return c;
    return (await net.catch(() => null)) || offlineResponse(false);
  } catch {
    return (await cached) || offlineResponse(false);
  }
}

/* Fichiers statiques : réponse immédiate depuis le cache, mise à jour en arrière-plan.
   Un oubli d'incrément de VERSION ne bloque donc plus les visiteurs sur d'anciens fichiers. */
async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(SHELL);
  const cached = await cache.match(request);
  const update = fetch(request, { cache: "no-cache" }).then(async (response) => {
    if (response && response.ok && response.type !== "opaque") {
      await cache.put(request, response.clone());
    }
    return response;
  }).catch(() => null);
  if (cached) {
    event.waitUntil(update);
    return cached;
  }
  return (await update) || offlineResponse(false);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Les POST ne sont jamais interceptés. Les API sont toujours réseau direct et no-store.
  if (request.method !== "GET") return;
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(fetch(request, { cache: "no-store" }).catch(() => offlineResponse(true)));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/version.json")) {
    event.respondWith(fetch(request, { cache: "no-store" }).catch(() => offlineResponse(false)));
    return;
  }

  const isNavigation = request.mode === "navigate";
  const path = url.pathname;
  // Catalogue des métiers Ausbildung : donnée statique publique (aucune donnée utilisateur), disponible hors ligne.
  const isAusbildungData = /\/ausbildung\/data\/[a-z0-9_-]+\.json$/i.test(path);
  const isShellPage = isNavigation || isAusbildungData || /\.(?:html|css|js|mjs|png|jpe?g|webp|svg|ico|woff2?|ttf|otf|manifest)$/i.test(path);
  if (!isShellPage) return;
  // Styles et scripts : réseau d'abord (délai court), sinon cache. Sans cela, une page de contenu ouverte juste après une mise à jour
  // s'affichait avec les anciens styles/scripts (cache) et n'avait pas de bannière « Nouvelle version » pour le signaler.
  const isCode = /\.(?:css|js|mjs)$/i.test(path);
  event.respondWith(isNavigation ? networkFirst(request) : isCode ? networkFirstAsset(request) : staleWhileRevalidate(request, event));
});
