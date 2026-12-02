/* Fabrique visa-app.min.js, la version minifiée de visa-app.js chargée par l'accueil.
   visa-app.js reste LA source à modifier. Après chaque modification : node tools/build-min.mjs, puis node bump-version.mjs.
   Le premier commentaire du fichier minifié porte l'empreinte de la source : les tests refusent un fichier périmé.
   Outil : esbuild (variable ESBUILD, sinon /opt/npm-tools/node_modules/.bin/esbuild, sinon « esbuild » du PATH). Les noms globaux ne sont pas renommés (scripts classiques). */
import fs from "node:fs";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const ES = process.env.ESBUILD || (fs.existsSync("/opt/npm-tools/node_modules/.bin/esbuild") ? "/opt/npm-tools/node_modules/.bin/esbuild" : "esbuild");
const src = fs.readFileSync("visa-app.js"), sum = crypto.createHash("sha256").update(src).digest("hex").slice(0, 16);
const out = execFileSync(ES, ["visa-app.js", "--minify", "--target=es2018", "--legal-comments=none", "--charset=utf8"], { maxBuffer: 64 << 20 }).toString();
fs.writeFileSync("visa-app.min.js", "/* visa-app.js sha256:" + sum + " */\n" + out);
console.log("visa-app.min.js :", src.length, "->", out.length, "octets (empreinte " + sum + ")");
