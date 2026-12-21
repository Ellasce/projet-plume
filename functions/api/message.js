/*
 * Projet Plume — messages envoyés depuis la page Contact (Cloudflare Pages Functions, GPL-3.0-or-later)
 *
 * POST /api/message   (JSON depuis l'application, ou formulaire classique sans JavaScript)
 *   champs : sujet, texte, contact (facultatif), site (piège à robots : doit rester vide)
 *
 * Le message est rangé dans la table « messages ». Aucune adresse IP n'est enregistrée.
 * Lecture : python -I outils/stats.py messages
 */
const SUJETS = { avis: "Avis", erreur: "Erreur dans un exercice", idee: "Idée ou suggestion", autre: "Autre" };
const MAX_PAR_HEURE = 30; // au-delà, on refuse (protection contre les envois en masse)

function reponse(request, formulaire, ok, statut, texte) {
  if (formulaire) return Response.redirect(new URL(ok ? "/contact/merci" : "/contact/erreur", request.url).toString(), 303);
  return new Response(JSON.stringify({ ok, message: texte || "" }), { status: statut, headers: { "Content-Type": "application/json; charset=utf-8" } });
}

export async function onRequestPost({ request, env }) {
  const type = request.headers.get("Content-Type") || "";
  const formulaire = !type.includes("application/json");
  if (Number(request.headers.get("Content-Length") || 0) > 20000) return reponse(request, formulaire, false, 413, "Message trop long.");

  let d = {};
  try {
    if (formulaire) { const f = await request.formData(); for (const [k, v] of f) d[k] = String(v); }
    else d = await request.json();
  } catch (e) { return reponse(request, formulaire, false, 400, "Message illisible."); }

  // Piège à robots : un humain ne voit pas ce champ et le laisse vide. On fait comme si tout allait bien.
  if (d.site) return reponse(request, formulaire, true, 200);

  const sujet = SUJETS[d.sujet] ? d.sujet : "autre";
  const texte = String(d.texte || "").trim().slice(0, 5000);
  const contact = String(d.contact || "").trim().slice(0, 200);
  const page = String(d.page || "").trim().slice(0, 200);
  if (texte.length < 5) return reponse(request, formulaire, false, 400, "Le message est vide ou trop court.");

  const recents = await env.DB.prepare("SELECT COUNT(*) AS n FROM messages WHERE quand >= datetime('now', '-1 hour')").first();
  if (recents && recents.n >= MAX_PAR_HEURE) return reponse(request, formulaire, false, 429, "Trop de messages en ce moment : réessayez plus tard, ou écrivez par courriel.");

  await env.DB.prepare("INSERT INTO messages (quand, sujet, texte, contact, page) VALUES (datetime('now'), ?1, ?2, ?3, ?4)")
    .bind(sujet, texte, contact || null, page || null).run();
  return reponse(request, formulaire, true, 200);
}
