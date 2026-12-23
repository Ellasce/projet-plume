/*
 * Projet Plume — mise en forme des fiches (GPL-3.0-or-later)
 * Partagé par l'application (navigateur) et par outils/generer_site.js (Node).
 */
(function (racine) {
  "use strict";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Mini-markdown des fiches : paragraphes, listes « - », exemples « > », **gras**,
  // ~~forme fautive~~ (en rouge, précédée de ✘) et ==forme correcte== (surlignée en vert).
  function rendreFiche(texte) {
    var html = [];
    texte.trim().split(/\n\s*\n/).forEach(function (bloc) {
      var lignes = bloc.split("\n");
      var liste = null, exemples = null, para = [];
      function vider() {
        if (para.length) { html.push("<p>" + para.join(" ") + "</p>"); para = []; }
        if (liste) { html.push("<ul>" + liste.join("") + "</ul>"); liste = null; }
        if (exemples) { html.push('<div class="exemples">' + exemples.join("") + "</div>"); exemples = null; }
      }
      lignes.forEach(function (l) {
        var t = esc(l.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/~~(.+?)~~/g, '<span class="faux"><span aria-hidden="true">✘ </span><span class="lecteur">forme fautive : </span>$1</span>')
          .replace(/==(.+?)==/g, '<mark class="juste">$1</mark>');
        if (/^- /.test(l.trim())) {
          if (!liste) { vider(); liste = []; }
          liste.push("<li>" + t.slice(2) + "</li>");
        } else if (/^&gt; /.test(t)) {
          if (!exemples) { vider(); exemples = []; }
          exemples.push("<p>" + t.slice(5) + "</p>");
        } else if (t) {
          if (liste || exemples) vider();
          para.push(t);
        }
      });
      vider();
    });
    return html.join("");
  }

  // Cartes des mots à distinguer : [mot, sens, exemple]
  // Espaces insécables : un guillemet ou un point d'interrogation ne passe pas seul à la ligne.
  function lier(t) { return esc(t).replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1"); }
  function rendreCartes(cartes) {
    if (!cartes || !cartes.length) return "";
    // Même taille pour toutes les cartes d'une fiche, d'après le mot le plus long.
    var max = Math.max.apply(null, cartes.map(function (c) { return c[0].length; }));
    var taille = max <= 3 ? "" : max <= 6 ? " moyen" : " long";
    return '<ul class="cartes n' + cartes.length + '">' + cartes.map(function (c) {
      return '<li><strong class="lettre' + taille + '">' + esc(c[0]) + '</strong><span class="carte-sens">' + lier(c[1]) + '</span><span class="carte-exemple">'
        + lier(c[2]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>") + "</span></li>";
    }).join("") + "</ul>";
  }
  function pli(titre, contenu) {
    return '<details class="pli"><summary>' + esc(titre) + '</summary><div class="pli-corps">' + contenu + "</div></details>";
  }

  // Fiche mise en page : cartes, test encadré, puis pièges et approfondissement repliés.
  // Un titre de partie est un début de bloc en gras suivi de « : » (« **Le test** : … »).
  var TEST = /^\*\*(Le test|L'astuce)\*\*\s*:\s*/, PIEGES = /^\*\*(Les pièges|Le piège|Pièges|Autres pièges)\*\*\s*:\s*/;
  function majuscule(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function rendreFicheVisuelle(texte, cartes) {
    var coupe = /\n\s*\*\*Pour aller plus loin\*\*\s*\n/.exec(texte);
    var base = coupe ? texte.slice(0, coupe.index) : texte, plus = coupe ? texte.slice(coupe.index + coupe[0].length) : "";
    var parties = [];
    base.trim().split(/\n\s*\n/).forEach(function (bloc) {
      bloc = bloc.trim();
      var t = TEST.exec(bloc), p = PIEGES.exec(bloc), avant = parties[parties.length - 1];
      if (t) parties.push({ type: "test", titre: t[1], blocs: [majuscule(bloc.slice(t[0].length))] });
      else if (p) parties.push({ type: "pieges", titre: p[1], blocs: [majuscule(bloc.slice(p[0].length))] });
      // Exemples ou liste qui suivent directement un test ou des pièges : ils en font partie.
      else if (avant && avant.type !== "texte" && /^(> |- )/.test(bloc)) avant.blocs.push(bloc);
      else if (avant && avant.type === "texte") avant.blocs.push(bloc);
      else parties.push({ type: "texte", blocs: [bloc] });
    });
    var html = rendreCartes(cartes), aTest = parties.some(function (p) { return p.type === "test"; });
    var details = "";
    parties.forEach(function (p, i) {
      var corps = rendreFiche(p.blocs.join("\n\n"));
      if (p.type === "test") html += '<section class="test"><h2 class="test-titre">' + esc(p.titre) + "</h2>" + corps + "</section>";
      else if (p.type === "pieges") details += pli(p.titre, corps);
      // Les cartes résument déjà les définitions : leur détail se déplie.
      else if (i === 0 && cartes && cartes.length && aTest) details += pli("La règle en détail", corps);
      else if (details && i > 0) details += corps;
      else html += corps;
    });
    return html + details + (plus.trim() ? pli("Pour aller plus loin", rendreFiche(plus)) : "");
  }

  var api = { esc: esc, rendreFiche: rendreFiche, rendreFicheVisuelle: rendreFicheVisuelle };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.PlumeFiche = api;
})(typeof window !== "undefined" ? window : this);
