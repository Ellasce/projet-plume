#!/usr/bin/env node
/*
 * Projet Plume — génère le site statique dans publication/ (GPL-3.0-or-later)
 *
 *     node outils/generer_site.js        (appelé par outils/construire.py)
 *
 * Pourquoi un script maison plutôt qu'un outil de « prerendering » (Astro, Vite…) ?
 * Le site n'a ni framework ni étape de compilation : les règles sont déjà des
 * données (contenu/genere/regles.js). Il suffit d'écrire, pour chaque page, un
 * fichier HTML contenant le texte (titre, description, <h1>, fiche). Les moteurs
 * de recherche lisent ce HTML sans exécuter de JavaScript ; chez le visiteur,
 * js/app.js remplace ensuite ce contenu par la version interactive.
 *
 * Produit : une page .html par adresse, sitemap.xml, robots.txt, _redirects,
 * et la copie des fichiers du site (css, js, img, contenu).
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const racine = path.join(__dirname, "..");
const sortie = path.join(racine, "publication");
const lire = (f) => fs.readFileSync(path.join(racine, f), "utf8");
const { esc, rendreFicheVisuelle } = require("../js/fiche.js");

const site = JSON.parse(lire("outils/site.json"));
const contexte = { window: {} };
vm.createContext(contexte);
["contenu/genere/regles.js", "contenu/genere/fle.js", "contenu/structure.js", "contenu/pages.js"].forEach((f) => vm.runInContext(lire(f), contexte, { filename: f }));
const REGLES = contexte.window.PLUME_REGLES;
const STRUCTURE = contexte.window.PLUME_STRUCTURE;
const PAGES = contexte.window.PLUME_PAGES;
const FLE = contexte.window.PLUME_FLE; // leçons « Apprendre le français », à part des règles
const parId = Object.fromEntries(REGLES.map((r) => [r.id, r]));
const NIVEAUX = Object.fromEntries(STRUCTURE.niveaux.map((n) => [n.id, n.titre]));

// Place de chaque règle (catégorie, sous-catégorie) et règles liées
const place = {};
STRUCTURE.categories.forEach((cat) => cat.sous.forEach((sous) => sous.regles.forEach((id) => { place[id] = { cat, sous }; })));
const liees = {};
Object.entries(STRUCTURE.liens || {}).forEach(([a, autres]) => autres.forEach((b) => {
  (liees[a] = liees[a] || new Set()).add(b);
  (liees[b] = liees[b] || new Set()).add(a);
}));

const gabarit = lire("gabarit.html");
const pages = []; // { chemin, indexable }

// Les navigateurs gardent les styles et les scripts plusieurs heures. Leur adresse porte donc une
// empreinte de leur contenu (« /js/app.js?v=1a2b3c4d ») : modifiés, ils sont rechargés tout de suite.
const empreintes = {};
function avecEmpreintes(html) {
  return html.replace(/(<script src|<link rel="stylesheet" href)="(\/[^"?]+)"/g, (_, debut, adresse) => {
    empreintes[adresse] = empreintes[adresse]
      || crypto.createHash("sha256").update(fs.readFileSync(path.join(racine, adresse))).digest("hex").slice(0, 8);
    return debut + '="' + adresse + "?v=" + empreintes[adresse] + '"';
  });
}

function ecrire(fichier, contenu) {
  if (fichier.endsWith(".html")) contenu = avecEmpreintes(contenu);
  const cible = path.join(sortie, fichier);
  fs.mkdirSync(path.dirname(cible), { recursive: true });
  fs.writeFileSync(cible, contenu);
}

function page({ chemin, titre, description, contenu, canonique, indexable = true }) {
  const html = gabarit
    .replace(/\{\{TITRE\}\}/g, esc(titre))
    .replace(/\{\{DESCRIPTION\}\}/g, esc(description))
    .replace(/\{\{CANONIQUE\}\}/g, site.url + (canonique || chemin))
    .replace("{{ROBOTS}}", indexable ? "index, follow" : "noindex, follow")
    .replace(/\{\{IMAGE\}\}/g, site.url + "/img/og.png")
    .replace("{{GITHUB}}", site.github ? ' · <a href="' + esc(site.github) + '" rel="noopener">Code source sur GitHub</a>' : "")
    .replace("{{CONTENU}}", contenu);
  ecrire(chemin === "/" ? "index.html" : chemin.slice(1) + ".html", html);
  if (indexable && !canonique) pages.push(chemin);
}

const lienRegle = (r) => '<li><a href="/regles/' + r.id + '">' + esc(r.titre) + "</a> — " + esc(r.resume) + "</li>";
const reglesDe = (cat) => cat.sous.flatMap((s) => s.regles.map((id) => parId[id]).filter(Boolean));
const pluriel = (n, mot) => n + " " + mot + (n > 1 ? "s" : "");

function listeThemes() {
  return '<ul class="liste-themes">' + STRUCTURE.categories.map((cat) =>
    '<li><a href="/cours/' + cat.id + '"><strong>' + esc(cat.titre) + "</strong></a> — " + esc(cat.description)
    + " (" + pluriel(reglesDe(cat).length, "règle") + ")</li>").join("") + "</ul>";
}

// --- Accueil ---
const nbExos = REGLES.reduce((n, r) => n + r.exercices.length, 0);
page({
  chemin: "/",
  titre: PAGES.accueil.titre,
  description: PAGES.accueil.description,
  contenu: '<section class="accueil">' + PAGES.accueil.html + PAGES.accueil.suite
    + "<p><strong>" + REGLES.length + " règles et " + nbExos + " exercices</strong>, du collège au niveau adulte.</p>"
    + '<p><a class="bouton principal" href="/cours">Voir les cours</a> <a class="bouton" href="/regles">Toutes les règles</a> <a class="bouton" href="/projet">Découvrir le projet</a></p>'
    + "<h2>Les thèmes</h2>" + listeThemes() + "</section>",
});

// --- Cours ---
page({
  chemin: "/cours",
  titre: "Cours d'orthographe, de grammaire et de conjugaison — La Plume de Diderot",
  description: "Tous les cours du Projet Plume par thème : homophones, accords, conjugaison, bien écrire. Fiches claires et exercices gratuits.",
  contenu: '<section class="cours"><h1>Cours</h1><p>Choisissez un thème. Chaque règle a une fiche et des exercices corrigés.</p>' + listeThemes() + "</section>",
});
STRUCTURE.categories.forEach((cat) => {
  page({
    chemin: "/cours/" + cat.id,
    titre: cat.titre + " : règles et exercices — La Plume de Diderot",
    description: cat.description + " " + pluriel(reglesDe(cat).length, "règle") + " avec fiches et exercices gratuits.",
    contenu: '<section class="categorie"><nav class="ariane"><a href="/cours">Cours</a> › ' + esc(cat.titre) + "</nav><h1>" + esc(cat.titre) + "</h1><p>" + esc(cat.description) + "</p>"
      + cat.sous.map((s) => "<h2>" + esc(s.titre) + "</h2><ul>" + s.regles.map((id) => parId[id]).filter(Boolean).map(lienRegle).join("") + "</ul>").join("") + "</section>",
  });
});

// --- Règles ---
page({
  chemin: "/regles",
  titre: "Toutes les règles d'orthographe et de grammaire — La Plume de Diderot",
  description: "Les " + REGLES.length + " fiches de règles du Projet Plume, classées par thème, à consulter librement.",
  contenu: '<section class="regles-index"><h1>Règles</h1><p>Toutes les fiches, à consulter librement.</p>'
    + STRUCTURE.categories.map((cat) => "<h2>" + esc(cat.titre) + "</h2>" + cat.sous.map((s) =>
      "<h3>" + esc(s.titre) + "</h3><ul>" + s.regles.map((id) => parId[id]).filter(Boolean).map(lienRegle).join("") + "</ul>").join("")).join("") + "</section>",
});
// Mention affichée seulement si un relecteur humain a posé un ✔ sur les exercices.
function mentionRelue(r) {
  const valide = (e) => e.statut === "valide";
  const socle = r.exercices.filter((e) => !e.avance);
  if (!(socle.length ? socle : r.exercices).every(valide)) return "";
  return '<div class="tags"><span class="tag relue">✔ ' + (r.exercices.every(valide) ? "Exercices relus" : "Exercices essentiels relus") + "</span></div>";
}
REGLES.forEach((r) => {
  const p = place[r.id];
  if (!p) return;
  const voisines = [...(liees[r.id] || [])].map((id) => parId[id]).filter(Boolean);
  const contenu = '<article class="fiche"><nav class="ariane"><a href="/cours">Cours</a> › <a href="/cours/' + p.cat.id + '">' + esc(p.cat.titre) + "</a> › " + esc(p.sous.titre) + "</nav>"
    + mentionRelue(r) + "<h1>" + esc(r.titre) + "</h1>"
    + '<p class="chapeau">' + esc(r.resume) + (NIVEAUX[r.niveau] ? " Niveau : " + esc(NIVEAUX[r.niveau].toLowerCase()) + "." : "") + "</p>"
    + '<div class="ligne-boutons fiche-action"><a class="bouton principal" href="/session/' + r.id + '" rel="nofollow">S\'entraîner sur cette règle</a></div>'
    + '<div class="fiche-texte">' + rendreFicheVisuelle(r.fiche, r.cartes) + "</div>"
    + '<p><a class="bouton principal" href="/session/' + r.id + '" rel="nofollow">S\'entraîner : ' + pluriel(r.exercices.length, "exercice") + "</a></p>"
    + (voisines.length ? "<h2>Règles liées</h2><ul>" + voisines.map(lienRegle).join("") + "</ul>" : "")
    + "</article>";
  const meta = {
    titre: r.titre + " : règle et exercices — La Plume de Diderot",
    description: (r.resume + " Fiche claire et " + pluriel(r.exercices.length, "exercice") + " corrigés, gratuits et sans inscription.").slice(0, 300),
    contenu,
  };
  page({ chemin: "/regles/" + r.id, ...meta });
  // Même fiche dans l'onglet Cours : l'adresse de référence reste /regles/…
  page({ chemin: "/regle/" + r.id, canonique: "/regles/" + r.id, ...meta });
});

// --- Apprendre le français (FLE) : /fle, puis une page par leçon (« fle-etre » → /fle/etre) ---
const leconParId = Object.fromEntries(FLE.map((r) => [r.id, r]));
const adresseLecon = (r) => "/fle/" + r.id.replace(/^fle-/, "");
const niveauxFle = STRUCTURE.fle.niveaux.filter((n) => n.lecons.length);
page({ chemin: "/fle", titre: PAGES.fle.titre + " : leçons pour débutants — La Plume de Diderot", description: PAGES.fle.description,
  contenu: '<section class="fle">' + PAGES.fle.html + niveauxFle.map((n) => "<h2>Les leçons " + esc(n.titre) + "</h2><ol>"
    + n.lecons.map((id) => leconParId[id]).map((r) => '<li><a href="' + adresseLecon(r) + '">' + esc(r.titre) + "</a> — " + esc(r.resume) + "</li>").join("") + "</ol>").join("")
    + PAGES.fle.suite + "</section>" });
niveauxFle.forEach((n) => n.lecons.map((id) => leconParId[id]).forEach((r) => {
  const suites = (STRUCTURE.fle.suites[r.id] || []).map((id) => parId[id]).filter(Boolean);
  page({
    chemin: adresseLecon(r),
    titre: r.titre + " : leçon de français " + n.titre + " — La Plume de Diderot",
    description: r.resume + " Leçon simple et " + pluriel(r.exercices.length, "exercice") + " corrigés, gratuits et sans inscription.",
    contenu: '<article class="fiche"><nav class="ariane"><a href="/fle">' + esc(PAGES.fle.titre) + "</a> › Niveau " + esc(n.titre) + "</nav>"
      + mentionRelue(r) + "<h1>" + esc(r.titre) + '</h1><p class="chapeau">' + esc(r.resume) + "</p>"
      + '<div class="fiche-texte">' + rendreFicheVisuelle(r.fiche, r.cartes) + "</div>"
      + '<p><a class="bouton principal" href="/session/' + r.id + '" rel="nofollow">Faire les exercices</a></p>'
      + (suites.length ? "<h2>Pour continuer</h2><ul>" + suites.map(lienRegle).join("") + "</ul>" : "") + "</article>",
  });
}));

// --- Pages de présentation ---
page({ chemin: "/projet", titre: PAGES.projet.titre + " — le savoir libre, pour tous", description: PAGES.projet.description,
  contenu: '<article class="fiche page-projet">' + PAGES.projet.html + "</article>" });
page({ chemin: "/contact", titre: PAGES.contact.titre + " — La Plume de Diderot", description: PAGES.contact.description,
  contenu: '<article class="fiche page-contact">' + PAGES.contact.html + "</article>" });
page({ chemin: "/contact/merci", titre: PAGES.merci.titre + " — La Plume de Diderot", description: PAGES.merci.description, indexable: false,
  contenu: '<article class="fiche">' + PAGES.merci.html + "</article>" });
page({ chemin: "/contact/erreur", titre: PAGES.erreurEnvoi.titre + " — La Plume de Diderot", description: PAGES.erreurEnvoi.description, indexable: false,
  contenu: '<article class="fiche">' + PAGES.erreurEnvoi.html + "</article>" });
page({ chemin: "/chiffres", titre: PAGES.chiffres.titre + " — La Plume de Diderot", description: PAGES.chiffres.description,
  contenu: '<article class="fiche page-chiffres">' + PAGES.chiffres.html + "</article>" });
page({ chemin: "/progres", titre: PAGES.progression.titre + " — La Plume de Diderot", description: PAGES.progression.description, indexable: false,
  contenu: '<section class="progres"><h1>Ma progression</h1>' + PAGES.progression.html + "</section>" });

// --- Fichiers du site ---
function copier(src, dest = src) {
  const de = path.join(racine, src), vers = path.join(sortie, dest);
  fs.mkdirSync(path.dirname(vers), { recursive: true });
  fs.cpSync(de, vers, { recursive: true });
}
["css", "js", "img", "polices", "contenu/genere", "contenu/structure.js", "contenu/pages.js", "sw.js", "manifest.webmanifest", "COPYING"].forEach((f) => copier(f));
copier("img/favicon.ico", "favicon.ico"); // Google et les navigateurs le cherchent à la racine

const aujourdhui = new Date().toISOString().slice(0, 10);
ecrire("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + pages.map((c) => "  <url><loc>" + site.url + (c === "/" ? "/" : c) + "</loc><lastmod>" + aujourdhui + "</lastmod></url>").join("\n") + "\n</urlset>\n");
ecrire("robots.txt", ["User-agent: *", "Disallow: /session/", "Disallow: /relecture", "Disallow: /revisions", "Disallow: /erreurs", "Disallow: /test", "Disallow: /dictee", "Disallow: /bilan", "",
  "Sitemap: " + site.url + "/sitemap.xml", ""].join("\n"));
// Les vues de l'application sans fichier HTML (sessions d'exercices…) reçoivent l'accueil ;
// l'application affiche ensuite la bonne vue. Toute autre adresse inconnue reçoit 404.html.
const VUES_APPLI = ["/session/*", "/regle/:id/plus-loin", "/fle/:id/plus-loin", "/reviser", "/relecture", "/relecture/*", "/revisions",
  "/erreurs", "/test", "/dictee", "/bilan", "/apropos"];
ecrire("_redirects", VUES_APPLI.map((v) => v + " / 200").join("\n") + "\n");

// Page « introuvable » : le gabarit sans les scripts de l'application (sinon elle afficherait l'accueil).
ecrire("404.html", gabarit
  .replace(/\{\{TITRE\}\}/g, "Page introuvable — La Plume de Diderot")
  .replace(/\{\{DESCRIPTION\}\}/g, "Cette page n'existe pas.")
  .replace(/\{\{CANONIQUE\}\}/g, site.url + "/")
  .replace("{{ROBOTS}}", "noindex, nofollow")
  .replace(/\{\{IMAGE\}\}/g, site.url + "/img/og.png")
  .replace("{{GITHUB}}", site.github ? ' · <a href="' + esc(site.github) + '" rel="noopener">Code source sur GitHub</a>' : "")
  .replace("{{CONTENU}}", '<section class="fiche"><h1>Page introuvable</h1><p>Cette adresse ne correspond à aucune page du site.</p>'
    + '<p><a class="bouton principal" href="/">Retour à l\'accueil</a> <a class="bouton" href="/regles">Toutes les règles</a></p></section>')
  .replace(/\s*<!-- Règles assemblées[\s\S]*?<script src="\/js\/app.js"><\/script>/, ""));

// En-têtes de sécurité, lus par Cloudflare Pages.
// - HSTS : le navigateur n'utilise plus que HTTPS ;
// - CSP : seuls les scripts, styles et images du site lui-même sont autorisés, plus la mesure
//   d'audience de Cloudflare (Web Analytics, sans cookie : static.cloudflareinsights.com)
//   (style-src-attr : la jauge de progression règle sa largeur par un attribut style) ;
// - le site ne peut pas être affiché dans le cadre d'un autre site ;
// - caméra, micro, localisation… sont refusés (le site n'en a pas besoin).
ecrire("_headers", [
  "/*",
  "  Strict-Transport-Security: max-age=31536000; includeSubDomains",
  "  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://cloudflareinsights.com; manifest-src 'self'; worker-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
  "  X-Frame-Options: DENY",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: strict-origin-when-cross-origin",
  "  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=()",
  "  Cross-Origin-Opener-Policy: same-origin",
  "",
].join("\n"));

// security.txt (RFC 9116) : où signaler une faille. La date d'expiration est repoussée à chaque construction.
const expire = new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().slice(0, 10) + "T00:00:00Z";
ecrire(".well-known/security.txt", [
  "Contact: mailto:" + (site.contact || "projet-plume@proton.me"),
  "Expires: " + expire,
  "Preferred-Languages: fr, en",
  "Canonical: " + site.url + "/.well-known/security.txt",
  "",
].join("\n"));

console.log(pages.length + " pages indexables (" + (pages.length + REGLES.length + 1) + " fichiers HTML), sitemap.xml, robots.txt → publication/");
