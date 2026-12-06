/* Configuration Host & Go. Worker « hostgo » déployé et vérifié le 30/11/2026 (/hg/health) : les offres passent par l'API et la modération (hostgo-admin.html). Remettre apiEnabled à false pour revenir à l'envoi par e-mail. */
window.HG_CONFIG = window.HG_CONFIG || { apiEnabled: true, api: "https://hostgo.rabehfly.workers.dev/hg", messenger: false };
/* messenger : passer à true UNIQUEMENT quand le Worker hostgo a ses réglages Kova (KOVA_API_URL, KOVA_HMAC_KEY_ID, KOVA_HMAC_SECRET) et que Kova est en ligne. */
