"""Garde-fou des tests navigateur Host & Go : AUCUN test ne doit atteindre le vrai Worker de production.
Importé en premier par chaque test : chaque contexte reçoit (1) une configuration de départ « API désactivée, adresse fictive »
(un test qui veut l'API la fixe lui-même, après), (2) un blocage qui FAIT ÉCHOUER bruyamment toute requête vers les vrais Workers
(hostgo.rabehfly.workers.dev, visa-chat.rabehfly.workers.dev) qui n'aurait pas été interceptée par le test."""
import sys
from playwright.sync_api import Browser

REAL = ["**/hostgo.rabehfly.workers.dev/**"]
HITS = []
_orig = Browser.new_context

def _guarded(self, *a, **k):
    ctx = _orig(self, *a, **k)
    ctx.add_init_script("window.HG_CONFIG={apiEnabled:false,api:'https://hostgo.rabehfly.workers.dev/hg'}")
    def deny(route):
        HITS.append(route.request.url); route.abort()
    for pat in REAL:
        ctx.route(pat, deny)   # enregistré en premier : les routes propres au test, ajoutées après, passent avant
    return ctx

Browser.new_context = _guarded

def check():
    if HITS:
        print("ÉCHEC : le test a tenté d'atteindre le Worker de production :", HITS[:3]); sys.exit(1)
