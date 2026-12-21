#!/usr/bin/env python3
"""
Projet Plume — petit serveur local pour tester le site construit.

    python -I outils/servir.py [port]        (8000 par défaut)

Sert le dossier publication/ comme le fait Cloudflare Pages :
  /regles/a-a           → regles/a-a.html
  vue de l'application  → index.html (règles « 200 » de _redirects)
  adresse inconnue      → 404.html, avec le code 404
  en-têtes              → ceux de _headers
Lancer d'abord « python -I outils/construire.py ».
"""
import http.server
import os
import re
import sys

DOSSIER = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "publication")


def lire_reecritures():
    """Règles « /motif /cible 200 » de _redirects, en expressions régulières."""
    regles = []
    chemin = os.path.join(DOSSIER, "_redirects")
    if os.path.isfile(chemin):
        for ligne in open(chemin, encoding="utf-8"):
            morceaux = ligne.split()
            if len(morceaux) == 3 and morceaux[2] == "200":
                motif = re.escape(morceaux[0]).replace(r"\*", ".*")
                motif = re.sub(r":[a-z]+", "[^/]+", motif)
                regles.append((re.compile("^" + motif + "$"), morceaux[1]))
    return regles


def lire_entetes():
    """En-têtes de la section « /* » de _headers."""
    entetes = []
    chemin = os.path.join(DOSSIER, "_headers")
    if os.path.isfile(chemin):
        for ligne in open(chemin, encoding="utf-8"):
            if ligne.startswith("  ") and ":" in ligne:
                nom, valeur = ligne.strip().split(":", 1)
                entetes.append((nom, valeur.strip()))
    return entetes


class Serveur(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DOSSIER, **kwargs)

    def send_head(self):
        chemin = self.path.split("?", 1)[0].split("#", 1)[0]
        local = self.translate_path(chemin)
        if os.path.isfile(local) or os.path.isfile(os.path.join(local, "index.html")):
            return super().send_head()
        if os.path.isfile(local.rstrip("/\\") + ".html"):
            self.path = chemin.rstrip("/") + ".html"
            return super().send_head()
        for motif, cible in lire_reecritures():
            if motif.match(chemin):
                self.path = cible
                return super().send_head()
        # Adresse inconnue : la page 404, avec le bon code.
        page = os.path.join(DOSSIER, "404.html")
        f = open(page, "rb")
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(os.path.getsize(page)))
        self.end_headers()
        return f

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        for nom, valeur in lire_entetes():
            if nom.lower() != "strict-transport-security":  # sans objet en http://localhost
                self.send_header(nom, valeur)
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print("Projet Plume : http://localhost:%d  (dossier publication/)" % port)
    http.server.ThreadingHTTPServer(("", port), Serveur).serve_forever()
