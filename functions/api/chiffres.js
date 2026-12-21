/*
 * Projet Plume — chiffres publics d'utilisation (Cloudflare Pages Functions, GPL-3.0-or-later)
 *
 * GET /api/chiffres → totaux anonymes (exercices faits, séries) pour la page « Le site en chiffres ».
 */
function jourParis(decalage) {
  return new Date(Date.now() - (decalage || 0) * 86400000).toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
}

export async function onRequestGet({ env }) {
  const somme = "SELECT COALESCE(SUM(sessions), 0) AS series, COALESCE(SUM(finies), 0) AS finies, COALESCE(SUM(reponses), 0) AS reponses, COALESCE(SUM(justes), 0) AS justes FROM stats WHERE cle LIKE 'mode:%'";
  const [jour, semaine, mois, total, regles, jours, debut] = await env.DB.batch([
    env.DB.prepare(somme + " AND jour = ?1").bind(jourParis(0)),
    env.DB.prepare(somme + " AND jour >= ?1").bind(jourParis(6)),
    env.DB.prepare(somme + " AND jour >= ?1").bind(jourParis(29)),
    env.DB.prepare(somme),
    env.DB.prepare("SELECT substr(cle, 7) AS id, SUM(reponses) AS reponses, SUM(justes) AS justes FROM stats WHERE cle LIKE 'regle:%' AND jour >= ?1 GROUP BY cle ORDER BY reponses DESC LIMIT 15").bind(jourParis(29)),
    env.DB.prepare("SELECT jour, SUM(reponses) AS reponses FROM stats WHERE cle LIKE 'mode:%' AND jour >= ?1 GROUP BY jour ORDER BY jour").bind(jourParis(29)),
    env.DB.prepare("SELECT MIN(jour) AS debut FROM stats"),
  ]);
  const corps = {
    aujourdhui: jour.results[0], semaine: semaine.results[0], mois: mois.results[0], total: total.results[0],
    regles: regles.results, jours: jours.results, depuis: debut.results[0] && debut.results[0].debut,
  };
  return new Response(JSON.stringify(corps), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=600" },
  });
}
