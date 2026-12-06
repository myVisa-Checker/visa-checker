// Les réponses IA du Worker visa-chat sont affichées en texte simple : plus d'astérisques. Lancé par tests/run.mjs.
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const src = await readFile(new URL("../worker/visa-chat-worker.js", import.meta.url), "utf8");
const stripStars = new Function(src.match(/^const stripStars = .*$/m)[0] + "\nreturn stripStars;")();
assert.equal(stripStars("*Si votre demande ne concerne pas un refus, merci.*"), "Si votre demande ne concerne pas un refus, merci.");
assert.equal(stripStars("**Motif** : *a* et ***b***"), "Motif : a et b");
assert.equal(stripStars("* **Passeport** valide\n  * photo"), "• Passeport valide\n• photo");
assert.equal(stripStars("- tiret\n2 * 3 = 6"), "- tiret\n2 * 3 = 6");
console.log("astérisques : OK");
