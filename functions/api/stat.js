/*
 * Projet Plume — compteur anonyme d'exercices (Cloudflare Pages Functions, GPL-3.0-or-later)
 *
 * POST /api/stat   corps JSON : { mode, fini, regles: { "<id règle>": [réponses, justes], … } }
 *
 * Rien n'identifie le visiteur : ni cookie, ni identifiant, ni adresse IP enregistrée.
 * On additionne seulement des nombres, par jour et par règle (table « stats »).
 */
const MODES = ["regle", "avance", "revisions", "erreurs", "test", "dictee", "bilan", "categorie", "sous"];
const ID = /^[a-z0-9-]{1,40}$/;

function jourParis() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" }); // AAAA-MM-JJ
}

export async function onRequestPost({ request, env }) {
  const brut = await request.text();
  if (brut.length > 4000) return new Response(null, { status: 413 });
  let d;
  try { d = JSON.parse(brut); } catch (e) { return new Response(null, { status: 400 }); }
  if (!d || MODES.indexOf(d.mode) === -1 || typeof d.regles !== "object" || !d.regles) return new Response(null, { status: 400 });

  const lignes = [];
  let total = 0, justesTotal = 0;
  for (const [id, v] of Object.entries(d.regles).slice(0, 60)) {
    if (!ID.test(id) || !Array.isArray(v)) continue;
    const n = Math.floor(Number(v[0])), j = Math.floor(Number(v[1]));
    if (!(n >= 1 && n <= 100 && j >= 0 && j <= n)) continue;
    lignes.push(["regle:" + id, n, j]);
    total += n; justesTotal += j;
  }
  if (!lignes.length) return new Response(null, { status: 204 });

  const jour = jourParis();
  const fini = d.fini ? 1 : 0;
  const sql = "INSERT INTO stats (jour, cle, sessions, finies, reponses, justes) VALUES (?1, ?2, 1, ?3, ?4, ?5) "
    + "ON CONFLICT (jour, cle) DO UPDATE SET sessions = sessions + 1, finies = finies + ?3, reponses = reponses + ?4, justes = justes + ?5";
  const requetes = lignes.map(([cle, n, j]) => env.DB.prepare(sql).bind(jour, cle, fini, n, j));
  requetes.push(env.DB.prepare(sql).bind(jour, "mode:" + d.mode, fini, total, justesTotal));
  await env.DB.batch(requetes);
  return new Response(null, { status: 204 });
}
