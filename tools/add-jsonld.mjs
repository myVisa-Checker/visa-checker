/* Ajoute (ou remplace) le bloc de données structurées JSON-LD dans l'en-tête des pages : accueil (Organization + WebSite), FAQ (FAQPage), guides (Article + fil d'Ariane).
   Les textes sont lus dans la page elle-même : rien n'est inventé. Relançable sans doublon : node tools/add-jsonld.mjs
   Un bloc JSON-LD est une donnée, pas un script exécutable : la politique de sécurité (script-src 'self') ne le bloque pas. */
import fs from "node:fs";
const SITE = "https://checkmyvisa.org";
const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " ", "&apos;": "'" };
const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&[#a-z0-9]+;/gi, (e) => ENT[e] || (/^&#(\d+);$/.test(e) ? String.fromCharCode(+e.slice(2, -1)) : e)).replace(/\s+/g, " ").trim();
const meta = (s, n) => { const m = new RegExp('<meta name="' + n + '" content="([^"]*)"').exec(s); return m ? text(m[1]) : ""; };
const canon = (s) => (/<link rel="canonical" href="([^"]+)"/.exec(s) || [])[1] || "";
const org = { "@type": "Organization", "@id": SITE + "/#org", name: "CheckMyVisa", url: SITE + "/", logo: SITE + "/icons/icon-192.png", email: "contact@checkmyvisa.org" };
const crumbs = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: x[1] })) });
const block = (graph) => '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") + "</script>\n";
function put(file, graph) {
  let s = fs.readFileSync(file, "utf8");
  s = s.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, "");
  if (!s.includes("</head>")) throw new Error("pas de </head> : " + file);
  s = s.replace("</head>", block(graph) + "</head>");
  fs.writeFileSync(file, s); console.log("JSON-LD", file);
}
/* accueil */
put("index.html", [org, { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "CheckMyVisa", inLanguage: "fr", publisher: { "@id": SITE + "/#org" } }]);
/* FAQ : chaque <h2> est une question, le <p> suivant sa réponse */
{
  const s = fs.readFileSync("faq.html", "utf8"), qa = [], re = /<h2>([\s\S]*?)<\/h2>\s*((?:<p>[\s\S]*?<\/p>\s*)+)/g; let m;
  while ((m = re.exec(s))) qa.push({ "@type": "Question", name: text(m[1]).replace(/^\d+\.\s*/, ""), acceptedAnswer: { "@type": "Answer", text: text(m[2]) } });
  if (qa.length < 5) throw new Error("FAQ : questions non trouvées");
  put("faq.html", [{ "@type": "FAQPage", url: canon(s), inLanguage: "fr", mainEntity: qa }, crumbs([["Accueil", SITE + "/"], ["FAQ", canon(s)]])]);
}
/* guides */
for (const f of fs.readdirSync(".").filter((x) => /^guide-.*\.html$/.test(x))) {
  const s = fs.readFileSync(f, "utf8"), h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(s);
  if (!h1) { console.log("sans h1, ignoré :", f); continue; }
  const url = canon(s), name = text(h1[1]);
  put(f, [{ "@type": "Article", headline: name.slice(0, 110), description: meta(s, "description"), url, mainEntityOfPage: url, inLanguage: "fr", author: { "@id": SITE + "/#org" }, publisher: org },
    crumbs(f === "guide-visa.html" ? [["Accueil", SITE + "/"], [name, url]] : [["Accueil", SITE + "/"], ["Guide du dossier de visa", SITE + "/guide-visa.html"], [name, url]])]);
}
