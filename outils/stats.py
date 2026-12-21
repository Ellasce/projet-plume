#!/usr/bin/env python3
"""
Projet Plume — lire les chiffres d'utilisation et les messages reçus (base D1 « plume » chez Cloudflare).

    python -I outils/stats.py              chiffres : exercices faits, séries, règles les plus travaillées
    python -I outils/stats.py messages     messages non lus de la page Contact (puis marqués comme lus)
    python -I outils/stats.py tous         tous les messages, lus ou non

Il faut être connecté à Cloudflare (« npx wrangler login », une seule fois par ordinateur).
"""
import io
import json
import os
import subprocess
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NPX = "npx.cmd" if os.name == "nt" else "npx"
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")


def requete(sql):
    r = subprocess.run([NPX, "wrangler", "d1", "execute", "plume", "--remote", "--json", "--command", sql],
                       cwd=RACINE, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        sys.exit("Lecture impossible :\n" + (r.stderr or r.stdout)[-800:])
    return json.loads(r.stdout)[0]["results"]


def titres_regles():
    chemin = os.path.join(RACINE, "contenu", "regles")
    titres = {}
    for f in os.listdir(chemin):
        if f.endswith(".md"):
            titres[f[:-3]] = io.open(os.path.join(chemin, f), encoding="utf-8").readline().lstrip("# ").strip()
    return titres


def chiffres():
    somme = ("SELECT COALESCE(SUM(sessions),0) AS s, COALESCE(SUM(finies),0) AS f, COALESCE(SUM(reponses),0) AS r, "
             "COALESCE(SUM(justes),0) AS j FROM stats WHERE cle LIKE 'mode:%'")
    print("\nExercices faits (anonymes)\n")
    print("  %-20s %10s %10s %10s" % ("", "réponses", "séries", "finies"))
    for nom, filtre in [("Aujourd'hui", " AND jour = date('now')"), ("7 derniers jours", " AND jour >= date('now','-6 days')"),
                        ("30 derniers jours", " AND jour >= date('now','-29 days')"), ("Depuis le début", "")]:
        t = requete(somme + filtre)[0]
        print("  %-20s %10d %10d %10d" % (nom, t["r"], t["s"], t["f"]))

    print("\nPar jour (14 derniers jours)\n")
    for l in requete("SELECT jour, SUM(reponses) AS r, SUM(sessions) AS s FROM stats WHERE cle LIKE 'mode:%' "
                     "AND jour >= date('now','-13 days') GROUP BY jour ORDER BY jour"):
        print("  %s  %6d réponses  %4d séries" % (l["jour"], l["r"], l["s"]))

    print("\nRègles les plus travaillées (30 derniers jours)\n")
    titres = titres_regles()
    for l in requete("SELECT substr(cle,7) AS id, SUM(reponses) AS r, SUM(justes) AS j FROM stats WHERE cle LIKE 'regle:%' "
                     "AND jour >= date('now','-29 days') GROUP BY cle ORDER BY r DESC LIMIT 20"):
        print("  %6d réponses  %3d %% justes  %s" % (l["r"], round(100 * l["j"] / max(1, l["r"])), titres.get(l["id"], l["id"])))

    print("\nTypes de séries (30 derniers jours)\n")
    for l in requete("SELECT substr(cle,6) AS m, SUM(sessions) AS s, SUM(finies) AS f FROM stats WHERE cle LIKE 'mode:%' "
                     "AND jour >= date('now','-29 days') GROUP BY cle ORDER BY s DESC"):
        print("  %-12s %5d séries, dont %d finies" % (l["m"], l["s"], l["f"]))
    n = requete("SELECT COUNT(*) AS n FROM messages WHERE lu = 0")[0]["n"]
    print("\nMessages non lus : %d%s\n" % (n, "  →  double-cliquez sur « Lire les messages.bat »" if n else ""))


def messages(tous):
    lignes = requete("SELECT id, quand, sujet, texte, contact, page, lu FROM messages"
                     + ("" if tous else " WHERE lu = 0") + " ORDER BY id")
    if not lignes:
        print("Aucun message" + ("." if tous else " non lu."))
        return
    for m in lignes:
        print("-" * 70)
        print("n° %d · %s UTC · %s%s" % (m["id"], m["quand"], m["sujet"], "" if m["lu"] else " · NOUVEAU"))
        if m["contact"]:
            print("De : " + m["contact"])
        if m["page"]:
            print("Exercice : " + m["page"])
        print()
        print(m["texte"])
    print("-" * 70)
    if not tous:
        requete("UPDATE messages SET lu = 1 WHERE id <= %d AND lu = 0" % max(m["id"] for m in lignes))
        print("%d message(s) marqué(s) comme lu(s)." % len(lignes))


if __name__ == "__main__":
    choix = sys.argv[1] if len(sys.argv) > 1 else ""
    if choix == "messages":
        messages(False)
    elif choix == "tous":
        messages(True)
    else:
        chiffres()
