/*
 * Projet Plume — application (code sous licence GPL-3.0-or-later)
 * Aucune dépendance, aucun serveur : la progression reste sur l'appareil.
 */
(function () {
  "use strict";

  /* ---------- Réglages ---------- */
  var CLE_STOCKAGE = "plume.progression.v1";
  var TAILLE_SESSION = 10;
  var MAX_REVISIONS = 3;
  var JOUR = 24 * 60 * 60 * 1000;
  // Intervalle (en jours) avant la prochaine révision, selon la « boîte » de l'exercice.
  var INTERVALLES = [0, 1, 3, 7, 14, 30, 60];
  var BOITE_MAX = INTERVALLES.length - 1;
  var BOITE_MAITRISE = 2; // une réponse juste deux fois de suite = exercice maîtrisé
  var SEUIL_ACQUIS = 0.8;

  /* ---------- Contenu ---------- */
  // Les règles sont rédigées dans contenu/regles/*.md et assemblées par
  // outils/construire.py dans contenu/genere/regles.js. Chaque exercice a un
  // identifiant stable « règle.numéro » (ex. « tout.12 »), visible sous la correction.
  var SEULEMENT_VALIDES = false; // true : le site ne montre que les exercices marqués ✔
  var REGLES = [];          // liste à plat, dans l'ordre du parcours
  var REGLE_PAR_ID = {};
  var TAILLE_TEST = 15; // nombre maximal de questions du test de positionnement
  var TAILLE_APERCU = 6; // règles du parcours montrées sur l'accueil
  var TAILLE_DICTEE = 6; // phrases par dictée
  var TAILLE_BILAN = 20; // questions du bilan de fin de parcours
  var EXO_PAR_ID = {};

  function chargerRegle(regle) {
    if (REGLE_PAR_ID[regle.id]) { console.warn("Plume : règle en double :", regle.id); return; }
    regle.toutesLesVersions = regle.exercices; // pour la page Relecture
    if (SEULEMENT_VALIDES) regle.exercices = regle.exercices.filter(function (e) { return e.statut === "valide"; });
    regle.toutesLesVersions.forEach(function (exo) {
      exo.regle = regle;
      EXO_PAR_ID[exo.id] = exo;
    });
    regle.adresse = "/regles/" + encodeURIComponent(regle.id);
    REGLE_PAR_ID[regle.id] = regle;
  }
  (window.PLUME_REGLES || []).forEach(function (regle) { chargerRegle(regle); REGLES.push(regle); });

  /* ---------- Organisation : catégories, niveaux, parcours ---------- */
  var STRUCTURE = window.PLUME_STRUCTURE;
  var CATEGORIES = STRUCTURE.categories;
  var CAT_PAR_ID = {}, SOUS_PAR_ID = {};
  var NIVEAU_PAR_ID = {};
  var ORDRE_THEMATIQUE = []; // règles dans l'ordre des catégories (onglets Cours et Règles)
  STRUCTURE.niveaux.forEach(function (n) { NIVEAU_PAR_ID[n.id] = n; });
  CATEGORIES.forEach(function (cat) {
    CAT_PAR_ID[cat.id] = cat;
    cat.icone = icone(cat.icone);
    cat.sous.forEach(function (sous) {
      SOUS_PAR_ID[sous.id] = sous;
      sous.categorie = cat;
      sous.regles = sous.regles.filter(function (id) {
        if (!REGLE_PAR_ID[id]) { console.warn("Plume : règle inconnue dans la structure :", id); return false; }
        return true;
      }).map(function (id) {
        var r = REGLE_PAR_ID[id];
        r.categorie = cat;
        r.sous = sous;
        r.niveau = r.niveau || (STRUCTURE.niveauRegle || {})[id] || null;
        r.liees = [];
        ORDRE_THEMATIQUE.push(r);
        return r;
      });
    });
  });
  REGLES.forEach(function (r) {
    if (!r.categorie) console.warn("Plume : règle absente de la structure :", r.id);
  });
  // Liens réciproques entre règles
  Object.keys(STRUCTURE.liens || {}).forEach(function (id) {
    STRUCTURE.liens[id].forEach(function (autre) {
      var a = REGLE_PAR_ID[id], b = REGLE_PAR_ID[autre];
      if (!a || !b || !a.liees || !b.liees) return;
      if (a.liees.indexOf(b) === -1) a.liees.push(b);
      if (b.liees.indexOf(a) === -1) b.liees.push(a);
    });
  });
  // Parcours conseillé : ordre de la structure, puis les règles oubliées.
  REGLES = STRUCTURE.parcours.map(function (id) { return REGLE_PAR_ID[id]; }).filter(Boolean)
    .concat(REGLES.filter(function (r) { return STRUCTURE.parcours.indexOf(r.id) === -1; }));

  /* ---------- Section « Apprendre le français » (FLE) ---------- */
  // Les leçons (contenu/fle/*.md) partagent les exercices et la progression, mais restent hors de
  // REGLES et de CATEGORIES : ni parcours scolaires, ni test, ni bilan, ni dictée, ni recherche.
  var LECONS_FLE = [], NIVEAUX_FLE = [];
  (window.PLUME_FLE || []).forEach(chargerRegle);
  STRUCTURE.fle.niveaux.forEach(function (n) {
    var niveau = { id: n.id, titre: "Niveau " + n.titre, court: n.titre, regles: [] };
    NIVEAUX_FLE.push(niveau);
    n.lecons.forEach(function (id) {
      var r = REGLE_PAR_ID[id];
      if (!r) { console.warn("Plume : leçon inconnue dans la structure :", id); return; }
      r.fle = true;
      r.adresse = "/fle/" + id.replace(/^fle-/, "");
      r.categorie = { id: "fle", titre: STRUCTURE.fle.titre };
      r.sous = niveau;
      r.liees = (STRUCTURE.fle.suites[id] || []).map(function (x) { return REGLE_PAR_ID[x]; }).filter(Boolean);
      niveau.regles.push(r);
      LECONS_FLE.push(r);
    });
  });
  // Le mot juste dans les textes : « règle » pour l'orthographe, « leçon » pour le FLE.
  function motRegle(r) { return r.fle ? "leçon" : "règle"; }
  function MotRegle(r) { return r.fle ? "Leçon" : "Règle"; }

  /* ---------- Progression (stockage local) ---------- */
  // Format des données enregistrées. À augmenter quand il change, en ajoutant
  // la conversion correspondante dans migrer().
  //   1 : exercices repérés par leur position ; 2 : identifiants « règle.numéro »,
  //       champs « version » et « derniere » (dernière règle travaillée).
  var VERSION_DONNEES = 2;
  var stockage = { ok: true, persistant: null, demande: false };

  function etatVide() {
    return { version: VERSION_DONNEES, exos: {}, regles: {}, xp: 0, serie: 0, dernierJour: null, testFait: false, derniere: null, parcours: null, test: null, bilans: {} };
  }

  // Complète et convertit des données lues (stockage ou fichier importé).
  function normaliserEtat(e) {
    if (!e || typeof e !== "object" || !e.exos || typeof e.exos !== "object") throw new Error("format");
    var versionLue = e.version || 1;
    var vide = etatVide();
    for (var k in vide) if (!(k in e)) e[k] = vide[k];
    e.version = versionLue;
    return migrer(e);
  }

  function charger() {
    try {
      var brut = localStorage.getItem(CLE_STOCKAGE);
      if (brut) return normaliserEtat(JSON.parse(brut));
    } catch (err) {
      // Stockage indisponible (navigation privée…) ou données illisibles :
      // on continue avec une progression en mémoire.
      if (err && err.message !== "format") stockage.ok = false;
    }
    return etatVide();
  }

  function migrer(e) {
    if (e.version < 2) {
      // Version 1 : les exercices étaient repérés par leur position dans un fichier.
      var anciens = window.PLUME_ANCIENS_IDS || {};
      var exos = {};
      Object.keys(e.exos).forEach(function (id) { exos[anciens[id] || id] = e.exos[id]; });
      e.exos = exos;
    }
    // Une sauvegarde venue d'une version plus récente du site est gardée telle quelle.
    if (e.version < VERSION_DONNEES) e.version = VERSION_DONNEES;
    return e;
  }

  // Enregistre tout de suite. En cas d'échec (navigation privée, stockage plein),
  // la progression reste en mémoire et la page « Ma progression » le signale.
  function sauver() {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat));
      stockage.ok = true;
    } catch (err) {
      stockage.ok = false;
    }
  }

  // Demande au navigateur de ne pas effacer nos données quand il manque de place.
  function demanderPersistance() {
    if (stockage.demande || !navigator.storage || !navigator.storage.persist) return;
    stockage.demande = true;
    navigator.storage.persist().then(function (p) { stockage.persistant = p; }).catch(function () { /* sans gravité */ });
  }
  if (navigator.storage && navigator.storage.persisted) {
    navigator.storage.persisted().then(function (p) { stockage.persistant = p; }).catch(function () { /* sans gravité */ });
  }

  var etat = charger();

  function suiviExo(id) {
    return etat.exos[id] || { boite: 0, du: 0, vus: 0, justes: 0 };
  }

  function enregistrerReponse(exo, juste) {
    var s = suiviExo(exo.id);
    s.vus++;
    if (juste) {
      s.justes++;
      s.boite = Math.min(s.boite + 1, BOITE_MAX);
      etat.xp += 10;
    } else {
      s.boite = 0;
    }
    s.du = Date.now() + INTERVALLES[s.boite] * JOUR;
    etat.exos[exo.id] = s;
    // Règle réussie au test, à confirmer aujourd'hui : juste, elle est validée ; faux, elle revient dans le parcours.
    if (aConfirmer(exo.regle)) {
      if (juste) etat.regles[exo.regle.id].confirme = true;
      else {
        delete etat.regles[exo.regle.id];
        if (etat.test && etat.test.rates && etat.test.rates.indexOf(exo.regle.id) === -1) etat.test.rates.push(exo.regle.id);
      }
    }
    etat.derniere = { regle: exo.regle.id, date: Date.now() };
    majSerie();
    sauver();
    demanderPersistance();
  }

  function aujourdhui() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function majSerie() {
    var auj = aujourdhui();
    if (etat.dernierJour === auj) return;
    var hier = new Date(Date.now() - JOUR);
    var cleHier = hier.getFullYear() + "-" + (hier.getMonth() + 1) + "-" + hier.getDate();
    etat.serie = etat.dernierJour === cleHier ? etat.serie + 1 : 1;
    etat.dernierJour = auj;
  }

  function serieActuelle() {
    if (!etat.dernierJour) return 0;
    var hier = new Date(Date.now() - JOUR);
    var cleHier = hier.getFullYear() + "-" + (hier.getMonth() + 1) + "-" + hier.getDate();
    return (etat.dernierJour === aujourdhui() || etat.dernierJour === cleHier) ? etat.serie : 0;
  }

  /* ---------- Maîtrise ---------- */
  // Chaque règle a un socle « essentiel » (le parcours, la règle acquise) et des
  // exercices « avancés » (avance: true) pour aller plus loin depuis l'onglet Cours.
  function essentiels(regle) {
    var e = regle.exercices.filter(function (x) { return !x.avance; });
    return e.length ? e : regle.exercices;
  }
  function avances(regle) {
    return regle.exercices.filter(function (x) { return x.avance; });
  }
  function maitriseDe(exos) {
    if (!exos.length) return 0;
    var total = 0;
    exos.forEach(function (exo) {
      total += Math.min(suiviExo(exo.id).boite, BOITE_MAITRISE) / BOITE_MAITRISE;
    });
    return total / exos.length;
  }
  // Une seule bonne réponse au test ne prouve pas grand-chose : quelques jours plus tard,
  // une question de confirmation est glissée dans les révisions.
  function aConfirmer(regle) {
    var t = etat.regles[regle.id];
    return !!(t && t.test && !t.confirme && (t.du || 0) <= Date.now());
  }
  function confirmationsDues(saufRegleId) {
    return REGLES.filter(function (r) { return r.id !== saufRegleId && aConfirmer(r) && statut(r) === "test"; }).map(function (r) {
      return essentiels(r).filter(function (e) {
        return e.t !== "tri" && !sansFaute(e) && e.id !== etat.regles[r.id].exo && suiviExo(e.id).boite === 0;
      })[0];
    }).filter(Boolean);
  }
  function maitrise(regle) { return maitriseDe(essentiels(regle)); }
  function maitriseAvancee(regle) { return maitriseDe(avances(regle)); }

  function statut(regle) {
    var m = maitrise(regle);
    if (m >= SEUIL_ACQUIS) return "acquise";
    if (etat.regles[regle.id] && etat.regles[regle.id].test) return "test";
    var commence = regle.exercices.some(function (exo) { return suiviExo(exo.id).vus > 0; });
    return commence ? "en-cours" : "nouvelle";
  }

  /* --- Parcours : un par niveau, ou « Mon parcours » construit d'après le test --- */
  var PARCOURS = [
    { id: "perso", titre: "Mon parcours" },
    { id: "college", titre: "Collège" },
    { id: "lycee", titre: "Lycée" },
    { id: "superieur", titre: "Supérieur" }
  ];
  function parcoursChoisi() {
    var p = etat.parcours || (etat.test ? "perso" : "college");
    if (p === "perso" && !etat.test) p = "college";
    return PARCOURS.some(function (x) { return x.id === p; }) ? p : "college";
  }
  // « Mon parcours » : toutes les règles des sous-thèmes où le test a révélé une erreur,
  // dans l'ordre conseillé. Les règles réussies au test restent marquées « Validée au test ».
  function reglesDuParcours(p) {
    p = p || parcoursChoisi();
    if (p === "perso") {
      var sous = {};
      ((etat.test && etat.test.rates) || []).forEach(function (id) {
        var r = REGLE_PAR_ID[id];
        if (r) sous[r.sous.id] = true;
      });
      return REGLES.filter(function (r) { return sous[r.sous.id]; });
    }
    return REGLES.filter(function (r) { return r.niveau === p; });
  }

  function regleSuivante(liste) {
    liste = liste || reglesDuParcours();
    for (var i = 0; i < liste.length; i++) {
      var st = statut(liste[i]);
      if (st !== "acquise" && st !== "test") return liste[i];
    }
    return null;
  }

  function revisionsDues(saufRegleId) {
    var maintenant = Date.now();
    return Object.keys(etat.exos)
      .filter(function (id) {
        var s = etat.exos[id];
        var exo = EXO_PAR_ID[id];
        return exo && exo.regle.id !== saufRegleId && s.boite > 0 && s.du <= maintenant;
      })
      .map(function (id) { return EXO_PAR_ID[id]; })
      .concat(confirmationsDues(saufRegleId));
  }

  /* ---------- Utilitaires ---------- */
  function melanger(t) {
    for (var i = t.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = t[i]; t[i] = t[j]; t[j] = x;
    }
    return t;
  }

  // esc() et rendreFiche() sont dans js/fiche.js (partagés avec outils/generer_site.js).
  var esc = window.PlumeFiche.esc, rendreFiche = window.PlumeFiche.rendreFiche, rendreFicheVisuelle = window.PlumeFiche.rendreFicheVisuelle;

  // Découpe une phrase « faute » en mots cliquables.
  // {fautif>correct} marque la faute ; sans accolades, la phrase est correcte.
  function analyserPhrase(s) {
    var morceaux = [];
    var re = /\{([^>}]*)>([^}]*)\}/g;
    var dernier = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > dernier) morceaux.push({ texte: s.slice(dernier, m.index) });
      morceaux.push({ texte: m[1], correction: m[2], faute: true });
      dernier = re.lastIndex;
    }
    if (dernier < s.length) morceaux.push({ texte: s.slice(dernier) });

    var jetons = [];
    // Une faute de plusieurs mots (« au coiffeur ») est découpée en mots séparés,
    // pour ne pas trahir la réponse : cliquer sur n'importe lequel compte.
    morceaux.forEach(function (mc) {
      mc.texte.split(/(\s+)/).forEach(function (bout) {
        if (bout === "") return;
        if (/^\s+$/.test(bout)) jetons.push({ espace: true, texte: bout });
        else jetons.push({ texte: bout, faute: !!mc.faute });
      });
    });
    // La ponctuation isolée (« ? », « : ») n'est pas cliquable.
    jetons.forEach(function (j) {
      j.cliquable = !j.espace && /[\p{L}\p{N}]/u.test(j.texte);
    });
    return { jetons: jetons, aUneFaute: morceaux.some(function (x) { return x.faute; }) };
  }

  function phraseCorrigee(s) {
    var re = /\{([^>}]*)>([^}]*)\}/g, html = "", dernier = 0, m;
    while ((m = re.exec(s))) {
      html += esc(s.slice(dernier, m.index)) + "<mark>" + esc(m[2]) + "</mark>";
      dernier = re.lastIndex;
    }
    return html + esc(s.slice(dernier));
  }

  /* ---------- Rendu ---------- */
  var app = document.getElementById("app");
  var PAGES = window.PLUME_PAGES;

  // Icônes au trait (SVG), dessinées pour Plume : elles prennent la couleur du texte.
  function icone(chemins) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + chemins + "</svg>";
  }
  var ONGLETS = [
    { id: "accueil", href: "/", titre: "Accueil",
      icone: icone('<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11h4.5v-6h4v6h4.5V9"/>') },
    { id: "cours", href: "/cours", titre: "Cours",
      icone: icone('<path d="M2.5 5.5h6a3.5 3.5 0 0 1 3.5 3.5v11a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 5.5h-6A3.5 3.5 0 0 0 12 9v11a2.5 2.5 0 0 1 2.5-2.5h7z"/>') },
    { id: "reviser", href: "/reviser", titre: "Réviser",
      icone: icone('<path d="M20 11.5A8 8 0 0 0 6 6.3L4 8.5"/><path d="M4 3.5v5h5"/><path d="M4 12.5a8 8 0 0 0 14 5.2l2-2.2"/><path d="M20 20.5v-5h-5"/>') },
    { id: "progres", href: "/progres", titre: "Progrès",
      icone: icone('<path d="M3 20.5h18"/><path d="M6.5 17v-5M12 17V6.5M17.5 17v-8"/>') },
    { id: "projet", href: "/projet", titre: "Le projet",
      icone: icone('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.5h.01"/>') }
  ];

  var ICONE_SERIE = icone('<path d="M12 3c.5 3.5 5.5 5.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2 1-3.5 2-4.5.3 1.3 1 2 1.8 2.3C10 9 10.3 5.500 12 3z"/>');

  /* --- Thème clair ou sombre (sans choix : celui de l'appareil) --- */
  function estSombre() {
    var t = document.documentElement.getAttribute("data-theme");
    return t ? t === "dark" : !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function majBoutonTheme() {
    var b = document.getElementById("theme"), sombre = estSombre();
    if (!b) return;
    b.hidden = false;
    b.innerHTML = icone(sombre ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.600l1.400 1.400M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>'
      : '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>');
    b.setAttribute("aria-label", sombre ? "Passer en affichage clair" : "Passer en affichage sombre");
    b.title = b.getAttribute("aria-label");
  }
  function changerTheme() {
    var t = estSombre() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("plume.theme", t); } catch (e) { /* le choix vaudra pour cette visite */ }
    majBoutonTheme();
  }

  function majOnglets(actif) {
    var nav = document.getElementById("onglets");
    nav.innerHTML = ONGLETS.map(function (o) {
      return '<a href="' + o.href + '"' + (o.id === actif ? ' class="actif" aria-current="page"' : "") + ">"
        + '<span class="onglet-icone" aria-hidden="true">' + o.icone + "</span><span>" + o.titre + "</span></a>";
    }).join("");
  }

  // onglet : identifiant de l'onglet actif, ou null pendant une session (barre masquée).
  function afficher(html, onglet) {
    app.innerHTML = html;
    window.scrollTo(0, 0);
    document.body.classList.toggle("en-session", onglet === null);
    majOnglets(onglet);
    var s = serieActuelle();
    document.getElementById("serie").innerHTML = s > 0 ? ICONE_SERIE + " " + s + " j" : "";
    var h1 = app.querySelector("h1");
    var t = h1 ? h1.textContent.trim() : "";
    document.title = onglet === "accueil" || !t ? PAGES.accueil.titre : t + (/Plume/.test(t) ? "" : " — La Plume de Diderot");
  }

  function barre(valeur) {
    var pct = Math.round(valeur * 100);
    return '<div class="jauge" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + pct + '%"></span></div>';
  }

  function moyenne(regles) {
    if (!regles.length) return 0;
    return regles.reduce(function (a, r) { return a + maitrise(r); }, 0) / regles.length;
  }

  function reglesDeCategorie(cat) {
    return cat.sous.reduce(function (t, s) { return t.concat(s.regles); }, []);
  }

  var LIBELLES = {
    "acquise": "Acquise",
    "test": "Validée au test",
    "en-cours": "En cours",
    "nouvelle": "Nouvelle"
  };

  function libelleStatut(r) {
    var st = statut(r);
    return st === "test" && !etat.regles[r.id].confirme ? "Réussie au test, à confirmer" : LIBELLES[st];
  }
  // Mention « relue » : seulement d'après les ✔ posés par un relecteur humain dans les fichiers.
  function etiquetteRelue(r) {
    var valide = function (e) { return e.statut === "valide"; };
    if (!essentiels(r).every(valide)) return "";
    return '<span class="tag relue">✔ ' + (r.exercices.every(valide) ? "Exercices relus" : "Exercices essentiels relus") + "</span>";
  }

  function lien(href, texte, classe) {
    return '<a href="' + href + '"' + (classe ? ' class="' + classe + '"' : "") + ">" + texte + "</a>";
  }

  function ariane(morceaux) {
    return '<nav class="ariane" aria-label="Fil d\'Ariane">' + morceaux.map(function (m, i) {
      return i < morceaux.length - 1 ? lien(m[1], esc(m[0])) : '<span aria-current="page">' + esc(m[0]) + "</span>";
    }).join('<span class="sep" aria-hidden="true">›</span>') + "</nav>";
  }

  function etiquetteNiveau(r) {
    return r.niveau && NIVEAU_PAR_ID[r.niveau] ? '<span class="tag niveau-' + r.niveau + '">' + esc(NIVEAU_PAR_ID[r.niveau].titre) + "</span>" : "";
  }

  /* --- Filtre par niveau (préférence locale) --- */
  function niveauChoisi() {
    try { return localStorage.getItem("plume.niveau") || "tous"; } catch (e) { return "tous"; }
  }
  function choisirNiveau(n) {
    try { localStorage.setItem("plume.niveau", n); } catch (e) { /* ignoré */ }
  }
  function visible(r) {
    var n = niveauChoisi();
    return n === "tous" || r.niveau === n;
  }
  function filtreNiveaux() {
    var n = niveauChoisi();
    var utilises = STRUCTURE.niveaux.filter(function (niv) {
      return REGLES.some(function (r) { return r.niveau === niv.id; });
    });
    return '<div class="filtres" role="group" aria-label="Filtrer par niveau">'
      + [{ id: "tous", titre: "Tous" }].concat(utilises).map(function (niv) {
        return '<button class="puce' + (n === niv.id ? " active" : "") + '" data-niveau="' + niv.id + '" aria-pressed="' + (n === niv.id) + '">' + esc(niv.titre) + "</button>";
      }).join("") + "</div>";
  }

  /* --- Apprendre le français (FLE) --- */
  // Niveau affiché : celui qu'on a choisi, sinon celui de la dernière leçon, sinon le premier.
  function niveauFle() {
    var d = etat.derniere && REGLE_PAR_ID[etat.derniere.regle];
    return NIVEAUX_FLE.filter(function (n) { return n.id === etat.niveauFle && n.regles.length; })[0] || (d && d.fle ? d.sous : NIVEAUX_FLE[0]);
  }
  // Première leçon à apprendre à partir d'un niveau : dans ce niveau, puis dans les suivants.
  function leconSuivante(niveau) {
    return NIVEAUX_FLE.slice(NIVEAUX_FLE.indexOf(niveau)).reduce(function (r, n) { return r || regleSuivante(n.regles); }, null);
  }
  // Leçon à proposer : celle qu'on a commencée la dernière fois, sinon la suivante du niveau.
  function leconAReprendre() {
    var d = etat.derniere && REGLE_PAR_ID[etat.derniere.regle], niveau = niveauFle();
    return d && d.fle && d.sous === niveau && statut(d) === "en-cours" ? d : leconSuivante(niveau);
  }
  function apprendLeFrancais() {
    var d = etat.derniere && REGLE_PAR_ID[etat.derniere.regle];
    return !!(d && d.fle);
  }
  function carteFle() {
    return '<div class="carte-fle"><span class="cat-icone" aria-hidden="true">' + icone(STRUCTURE.fle.icone) + "</span><h2>" + esc(STRUCTURE.fle.titre)
      + "</h2><p>Du niveau débutant (A1) au niveau intermédiaire (B1), pas à pas.</p>" + lien("/fle", "Voir les leçons", "bouton") + "</div>";
  }
  function carteLecon(r) {
    var commencee = statut(r) === "en-cours";
    return '<div class="carte-continuer"><span class="etiquette">' + (commencee ? "Reprendre · " : "") + esc(r.sous.court) + " · leçon " + (r.sous.regles.indexOf(r) + 1) + "</span>"
      + "<h2>" + esc(r.titre) + '</h2><p class="regle-resume">' + esc(r.resume) + "</p>" + barre(maitrise(r))
      + '<div class="ligne-boutons">' + lien("/session/" + encodeURIComponent(r.id), commencee ? "Continuer" : "Commencer", "bouton principal")
      + lien(r.adresse, "Lire la leçon", "bouton") + "</div></div>";
  }
  function vueFle(nom, ouvrirPlusLoin) {
    if (nom && REGLE_PAR_ID["fle-" + nom]) return vueRegle("fle-" + nom, ouvrirPlusLoin);
    var suivante = leconAReprendre(), niveau = niveauFle();
    var html = '<section class="fle">' + ariane([["Cours", "/cours"], [STRUCTURE.fle.titre]]) + PAGES.fle.html
      + '<div class="filtres" role="group" aria-label="Choisir un niveau">' + STRUCTURE.fle.niveaux.map(function (n) {
        return n.lecons.length ? '<button class="puce' + (n.id === niveau.id ? " active" : "") + '" data-niveau-fle="' + n.id + '" aria-pressed="' + (n.id === niveau.id) + '">' + esc(n.titre + " · " + n.sousTitre) + "</button>"
          : '<span class="puce bientot">' + esc(n.titre) + " <small>bientôt</small></span>";
      }).join("") + "</div>"
      + (suivante ? carteLecon(suivante) : '<div class="carte-continuer"><h2>Bravo !</h2><p class="bravo">Toutes les leçons sont acquises.</p></div>')
      + '<h2 class="titre-section">Les leçons ' + esc(niveau.court) + '</h2><ol class="parcours">' + niveau.regles.map(function (r, i) {
        var st = statut(r);
        return '<li class="st-' + st + (r === suivante ? " courante" : "") + '"><a href="' + r.adresse + '">'
          + '<span class="pastille"' + (st === "acquise" ? ' role="img" aria-label="Acquise">✔' : ' aria-hidden="true">' + (i + 1)) + "</span>"
          + '<span class="parcours-titre">' + esc(r.titre) + "<small>" + esc(r.resume) + "</small></span></a></li>";
      }).join("") + "</ol>";
    afficher(html + PAGES.fle.suite + "</section>", "cours");
  }

  /* --- Recherche (sans tenir compte des accents ni des majuscules) --- */
  function sansAccents(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  /* --- Recherche : résultats classés du plus proche au plus lointain --- */
  // Petits mots ignorés quand la requête en contient d'autres (« er ou é », « accord du participe »).
  var MOTS_VIDES = ["ou", "et", "de", "du", "des", "d", "le", "la", "les", "l", "un", "une", "en", "avec", "dans", "que", "qu", "sur", "pour"];
  function enMots(s) {
    return String(s).toLowerCase().replace(/œ/g, "oe").split(/[^a-zà-öø-ÿ0-9]+/).filter(Boolean);
  }
  var indexRecherche = null;
  function indexer() {
    if (indexRecherche) return indexRecherche;
    function champ(texte) {
      var mots = enMots(texte), nus = mots.map(sansAccents);
      return { mots: mots, nus: nus, phrase: " " + nus.join(" ") + " ", exacte: " " + mots.join(" ") + " " };
    }
    indexRecherche = ORDRE_THEMATIQUE.map(function (r) {
      return { regle: r, titre: champ(r.titre), cles: champ((STRUCTURE.motsCles || {})[r.id] || ""), resume: champ(r.resume),
        theme: champ(r.categorie.titre + " " + r.sous.titre), fiche: champ(r.fiche) };
    });
    return indexRecherche;
  }
  // Une seule lettre ajoutée, oubliée, changée, ou deux lettres inversées.
  function presque(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length === b.length) {
      return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
    }
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  function pointsDuMot(entree, mot, approx) {
    var nu = sansAccents(mot), points = 0;
    // Champ, points si mot exact, points si début de mot. Un mot d'une ou deux lettres doit
    // correspondre en entier, et seulement dans le titre ou les mots-clés.
    [["titre", 10, 6], ["cles", 8, 5], ["resume", 4, 3], ["theme", 3, 2], ["fiche", 1, 1]].forEach(function (c) {
      var champ = entree[c[0]];
      if (nu.length <= 2 && c[0] !== "titre" && c[0] !== "cles") return;
      var k = 0;
      champ.nus.forEach(function (m, i) {
        if (m === nu) k = Math.max(k, c[1] + (champ.mots[i] === mot ? 2 : 0));
        else if (nu.length > 2 && m.indexOf(nu) === 0) k = Math.max(k, c[2]);
        else if (approx && nu.length > 3 && c[0] !== "fiche" && presque(m, nu)) k = Math.max(k, c[2] / 2);
      });
      points = Math.max(points, k);
    });
    return points;
  }
  function classer(mots, approx) {
    var phrase = " " + mots.map(sansAccents).join(" ") + " ", exacte = " " + mots.join(" ") + " ";
    var utiles = mots.filter(function (m) { return MOTS_VIDES.indexOf(m) === -1; });
    if (!utiles.length) utiles = mots;
    var trouves = [];
    indexer().forEach(function (e, rang) {
      if (!visible(e.regle)) return;
      var total = 0;
      for (var i = 0; i < utiles.length; i++) {
        var p = pointsDuMot(e, utiles[i], approx);
        if (!p) return;
        total += p;
      }
      total /= utiles.length;
      // Expression entière retrouvée telle quelle : c'est presque sûrement la bonne règle.
      [["titre", 12], ["cles", 12], ["resume", 5], ["fiche", 3]].some(function (c) {
        if (e[c[0]].phrase.indexOf(phrase) === -1) return false;
        if (mots.length > 1 || c[1] > 5) total += c[1] + (e[c[0]].exacte.indexOf(exacte) !== -1 ? 2 : 0);
        return true;
      });
      // Tous les mots tapés sont dans le titre, avec leurs accents (« du dû », « la là »).
      if (mots.length > 1 && mots.every(function (m) { return m === "ou" || e.titre.mots.indexOf(m) !== -1; })) total += 10;
      // À égalité, le titre le plus court est le plus précis.
      total += 3 / e.titre.mots.length;
      trouves.push({ regle: e.regle, points: total, rang: rang, theme: e.theme.phrase.indexOf(phrase) !== -1 });
    });
    trouves.sort(function (a, b) { return b.points - a.points || a.rang - b.rang; });
    var seuil = trouves.length ? trouves[0].points * 0.35 : 0;
    return trouves.filter(function (t) { return t.points >= seuil || t.theme; }).map(function (t) { return t.regle; });
  }
  function chercher(requete) {
    var mots = enMots(requete);
    if (!mots.length) return null;
    var res = classer(mots, false);
    return res.length ? res : classer(mots, true);
  }
  function champRecherche() {
    return '<div class="recherche"><input type="search" id="recherche" placeholder="Rechercher (ex. : er ou é, peut-être)" aria-label="Rechercher une règle"></div>';
  }

  /* --- Cartes de règles --- */
  function carteRegle(r) {
    var st = statut(r);
    return '<li class="regle st-' + st + '"><a href="/regles/' + encodeURIComponent(r.id) + '">'
      + '<span class="regle-titre">' + esc(r.titre) + "</span>"
      + '<span class="regle-resume">' + esc(r.resume) + "</span>"
      + barre(maitrise(r))
      + '<span class="badge">' + (st === "test" && !etat.regles[r.id].confirme ? "À confirmer" : LIBELLES[st]) + (st === "acquise" && avances(r).length && maitriseAvancee(r) >= SEUIL_ACQUIS ? " ★" : "") + "</span></a></li>";
  }
  // Ligne compacte : titre, résumé, et l'avancement seulement quand la règle est commencée.
  function ligneRegle(r) {
    var st = statut(r);
    return '<li><a href="/regles/' + encodeURIComponent(r.id) + '"><span class="lecture-titre">' + esc(r.titre) + "</span>"
      + '<span class="regle-resume">' + esc(r.resume) + "</span></a>"
      + (st === "nouvelle" ? "" : '<span class="tag st-' + st + '">' + (st === "test" && !etat.regles[r.id].confirme ? "À confirmer" : LIBELLES[st]) + "</span>") + "</li>";
  }

  /* --- Accueil --- */
  // Règle à proposer : celle qu'on travaillait la dernière fois, sinon la suivante du parcours.
  function regleAReprendre() {
    var d = etat.derniere && REGLE_PAR_ID[etat.derniere.regle];
    if (d && statut(d) === "en-cours" && reglesDuParcours().indexOf(d) !== -1) return d;
    return regleSuivante();
  }

  function vueAccueil() {
    var suivante = regleAReprendre();
    var revs = revisionsDues(null).length;
    var acquises = REGLES.filter(function (r) { return statut(r) === "acquise"; }).length;
    var debutant = Object.keys(etat.exos).length === 0 && !etat.testFait;
    var html = '<section class="accueil">';

    // Nouveau visiteur : la présentation et ses deux boutons (commencer, tester son niveau).
    // Sinon : reprendre d'abord.
    if (debutant) {
      html += PAGES.accueil.html + '<p class="depart-projet">' + lien("/projet", "Découvrir le projet", "lien-discret") + "</p>";
    } else if (apprendLeFrancais() && leconAReprendre()) {
      html += carteLecon(leconAReprendre()) + '<p>' + lien("/fle", "Toutes les leçons de français", "lien-discret") + "</p>";
    } else if (suivante) {
      var st = statut(suivante);
      html += '<div class="carte-continuer"><span class="etiquette">' + (st === "en-cours" ? "Reprendre · " : "") + esc(suivante.categorie.titre + " · " + suivante.sous.titre) + "</span>"
        + "<h2>" + esc(suivante.titre) + "</h2>"
        + '<p class="regle-resume">' + esc(suivante.resume) + "</p>" + barre(maitrise(suivante))
        + '<div class="ligne-boutons">' + lien("/session/" + encodeURIComponent(suivante.id), st === "nouvelle" ? "Commencer" : "Continuer", "bouton principal")
        + lien("/regles/" + encodeURIComponent(suivante.id), "Lire la fiche", "bouton") + "</div></div>";
    } else {
      html += '<div class="carte-continuer"><h2>Bravo !</h2><p class="bravo">' + (parcoursChoisi() === "perso"
        ? "Votre parcours personnalisé est terminé. Choisissez maintenant le parcours de votre niveau, plus bas."
        : "Tout ce parcours est acquis. Continuez les révisions, ou choisissez un autre parcours plus bas.") + "</p></div>";
    }

    if (!debutant) html += '<div class="stats">'
      + '<a class="stat" href="/reviser"><strong>' + revs + "</strong><span>à réviser</span></a>"
      + '<a class="stat" href="/progres"><strong>' + (apprendLeFrancais() ? LECONS_FLE.filter(function (r) { return statut(r) === "acquise"; }).length + " / " + LECONS_FLE.length + "</strong><span>leçons acquises"
        : acquises + " / " + REGLES.length + "</strong><span>règles acquises") + "</span></a>"
      + '<a class="stat" href="/progres"><strong>' + serieActuelle() + " j</strong><span>série</span></a></div>";

    if (!debutant && !etat.testFait && !apprendLeFrancais()) {
      html += '<div class="encart"><p><strong>Nouveau ici ?</strong> Le test de positionnement (' + Math.min(TAILLE_TEST, REGLES.length)
        + " questions, quelques minutes) repère ce que vous savez déjà, pour ne pas le refaire.</p>" + lien("/test", "Passer le test", "bouton") + "</div>";
    }

    var pc = parcoursChoisi(), listeParcours = reglesDuParcours(pc);
    html += '<h2 class="titre-section" id="parcours">Parcours conseillé</h2>'
      + '<div class="filtres" role="group" aria-label="Choisir un parcours">'
      + PARCOURS.map(function (p) {
        if (p.id === "perso" && !etat.test) return '<a class="puce" href="/test">Mon parcours (après le test)</a>';
        return '<button class="puce' + (pc === p.id ? " active" : "") + '" data-parcours="' + p.id + '" aria-pressed="' + (pc === p.id) + '">' + esc(p.titre) + "</button>";
      }).join("") + "</div>"
      + '<p class="note">' + (pc === "perso"
        ? "Les règles des thèmes où le test a révélé une erreur (" + listeParcours.length + " règles). Refaites le test pour mettre ce parcours à jour."
        : "Les " + listeParcours.length + " règles de ce niveau, dans un ordre progressif qui mélange les thèmes.")
      + " Vous pouvez aussi choisir librement dans l'onglet Cours.</p><ol class=\"parcours\">";
    // Seulement les prochaines règles ; un bouton montre le reste.
    var debut = Math.max(0, listeParcours.indexOf(suivante)), cachees = 0;
    listeParcours.forEach(function (r, i) {
      var st = statut(r), cacher = i < debut || i >= debut + TAILLE_APERCU;
      if (cacher) cachees++;
      html += '<li class="st-' + st + (r === suivante ? " courante" : "") + '"' + (cacher ? " hidden" : "") + '><a href="/regles/' + encodeURIComponent(r.id) + '">'
        + '<span class="pastille" aria-hidden="true">' + (st === "acquise" || st === "test" ? "✔" : i + 1) + "</span>"
        + '<span class="parcours-titre">' + esc(r.titre) + '<small>' + esc(r.categorie.titre) + "</small></span></a></li>";
    });
    html += "</ol>";
    if (cachees) html += '<button class="bouton voir-parcours" data-action="voir-parcours">Voir les ' + listeParcours.length + " règles du parcours</button>";
    var restantes = listeParcours.filter(function (r) { return statut(r) !== "acquise" && statut(r) !== "test"; }).length;
    var dernierBilan = etat.bilans && etat.bilans[pc];
    if (listeParcours.length) {
      html += '<div class="encart bilan-parcours"><p><strong>Bilan du parcours.</strong> ' + Math.min(TAILLE_BILAN, listeParcours.length)
        + " questions sur l'ensemble des règles, pour vérifier ce qui est vraiment acquis. "
        + (restantes ? "Conseillé une fois le parcours terminé (encore " + restantes + " règle" + (restantes > 1 ? "s" : "") + ")." : "<strong>Votre parcours est terminé : c'est le moment !</strong>")
        + (dernierBilan ? " Dernier bilan : " + dernierBilan.justes + " / " + dernierBilan.total + "." : "") + "</p>"
        + lien("/bilan", "Faire le bilan", restantes ? "bouton petit" : "bouton principal") + "</div>";
    }
    if (!debutant) {
      if (!apprendLeFrancais() || !leconAReprendre()) html += carteFle();
      html += '<div class="encart rappel-projet"><p><strong>Le savoir libre, pour tous.</strong> Libre, gratuit, sans données personnelles.</p>'
        + lien("/projet", "Découvrir le Projet Plume", "bouton petit") + "</div>";
    }
    html += "</section>";
    afficher(html, "accueil");
  }

  /* --- Cours : tous les thèmes, repliés ; on ouvre celui qu'on veut --- */
  var themesOuverts = {}; // gardé en mémoire : le thème reste ouvert quand on revient d'une fiche
  function vueCours(toutes) {
    var html = '<section class="cours"><h1>' + (toutes ? "Toutes les règles" : "Cours") + '</h1><p class="sous-titre">Choisissez un thème. Chaque règle a une fiche et des exercices.</p>'
      + champRecherche() + filtreNiveaux() + '<div id="resultats"></div><div id="contenu-cours">';
    CATEGORIES.forEach(function (cat) {
      var regles = reglesDeCategorie(cat).filter(visible);
      if (!regles.length) return;
      html += '<details class="theme" data-theme-cours="' + cat.id + '"' + (themesOuverts[cat.id] ? " open" : "") + '><summary><span class="cat-icone" aria-hidden="true">' + cat.icone + "</span>"
        + '<span class="theme-texte"><h2>' + esc(cat.titre) + '</h2><span class="theme-desc">' + esc(cat.description) + "</span>"
        + '<span class="cat-meta">' + regles.length + " règle" + (regles.length > 1 ? "s" : "") + " · " + Math.round(moyenne(regles) * 100) + " %</span></span></summary>"
        + '<div class="theme-corps">' + lien("/session/categorie/" + cat.id, "S'entraîner sur tout le thème", "bouton petit");
      cat.sous.forEach(function (sous) {
        var rs = sous.regles.filter(visible);
        if (rs.length) html += "<h3>" + esc(sous.titre) + '</h3><ul class="liste-lecture">' + rs.map(ligneRegle).join("") + "</ul>";
      });
      html += "</div></details>";
    });
    html += carteFle() + "</div></section>";
    afficher(html, "cours");
  }

  /* --- Cours : une catégorie et ses sous-catégories --- */
  function vueCategorie(id) {
    var cat = CAT_PAR_ID[id];
    if (!cat) return vueCours();
    var regles = reglesDeCategorie(cat).filter(visible);
    var html = '<section class="categorie">' + ariane([["Cours", "/cours"], [cat.titre]])
      + '<h1><span class="cat-icone" aria-hidden="true">' + cat.icone + "</span> " + esc(cat.titre) + "</h1>"
      + '<p class="sous-titre">' + esc(cat.description) + "</p>" + barre(moyenne(regles))
      + '<div class="ligne-boutons">' + lien("/session/categorie/" + cat.id, "S'entraîner sur tout le thème", "bouton principal") + "</div>"
      + filtreNiveaux();
    cat.sous.forEach(function (sous) {
      var rs = sous.regles.filter(visible);
      if (!rs.length) return;
      html += '<section class="sous-categorie"><div class="sous-tete"><h2>' + esc(sous.titre) + "</h2>"
        + (rs.length > 1 ? lien("/session/sous/" + sous.id, "S'entraîner sur ces " + rs.length + " règles", "lien-discret") : "")
        + '</div><ol class="regles">' + rs.map(carteRegle).join("") + "</ol></section>";
    });
    if (!regles.length) html += '<p class="note">Aucune règle de ce niveau dans ce thème.</p>';
    html += "</section>";
    afficher(html, "cours");
  }

  /* --- Navigation entre règles voisines --- */
  function voisines(r, liste) {
    var i = liste.indexOf(r);
    return { avant: i > 0 ? liste[i - 1] : null, apres: i < liste.length - 1 ? liste[i + 1] : null };
  }
  function piedRegle(r, liste) {
    var v = voisines(r, liste);
    var html = '<nav class="voisines" aria-label="' + MotRegle(r) + 's voisines">'
      + (v.avant ? '<a class="voisine" href="' + v.avant.adresse + '"><small>← Précédente</small>' + esc(v.avant.titre) + "</a>" : "<span></span>")
      + (v.apres ? '<a class="voisine suivante" href="' + v.apres.adresse + '"><small>Suivante →</small>' + esc(v.apres.titre) + "</a>" : "<span></span>")
      + "</nav>";
    if (r.liees && r.liees.length) {
      html += '<section class="liees"><h2>' + (r.fle ? "Pour continuer" : "Règles liées") + "</h2><ul>" + r.liees.map(function (l) {
        return "<li>" + lien(l.adresse, esc(l.titre)) + "</li>";
      }).join("") + "</ul></section>";
    }
    return html;
  }

  // Encart « Aller plus loin » : sur la fiche (Cours), il lance les exercices avancés ;
  // dans le bilan d'une session du parcours, il renvoie vers la règle complète (Cours).
  // La fiche se découpe en deux : le cours de base, et la partie « Pour aller plus loin »
  // (présentée dans le volet « Approfondir » de l'onglet Cours).
  var MARQUE_PLUS_LOIN = /\n\s*\*\*Pour aller plus loin\*\*\s*\n/;
  function decouperFiche(texte) {
    var m = MARQUE_PLUS_LOIN.exec(texte);
    return m ? { base: texte.slice(0, m.index), plusLoin: texte.slice(m.index + m[0].length) } : { base: texte, plusLoin: "" };
  }

  // Exemple corrigé d'un exercice, pour présenter l'approfondissement.
  function exempleCorrige(exo) {
    if (exo.t === "faute") return /\{/.test(exo.s) ? phraseCorrigee(exo.s) : esc(exo.s);
    if (exo.t === "choix") return esc(exo.s).replace("___", "<mark>" + esc(exo.o[exo.a]) + "</mark>");
    if (exo.t === "conj") return "<em>" + esc(exo.v) + "</em>, " + esc(exo.temps) + " : " + esc(exo.pr) + (/'$/.test(exo.pr) || !exo.pr ? "" : " ") + "<mark>" + esc(exo.r) + "</mark>";
    return "";
  }

  // Volet « Ce que vous allez approfondir », déplié par le bouton Approfondir.
  function voletApprofondissement(r) {
    var av = avances(r);
    var texte = decouperFiche(r.fiche).plusLoin;
    var html = '<div class="volet-plus-loin" id="volet-plus-loin" hidden><h3>Ce que vous allez approfondir</h3>';
    if (texte) html += '<div class="fiche-texte">' + rendreFiche(texte) + "</div>";
    else if (av.every(function (e) { return e.t === "conj"; })) {
      html += "<p>Les formes plus rares ou plus irrégulières :</p>";
    }
    // Exemples : d'abord ceux qui montrent une correction, puis les autres.
    var exemples = av.filter(function (e) { return e.t !== "tri"; }).sort(function (a, b) {
      return (sansFaute(a) ? 1 : 0) - (sansFaute(b) ? 1 : 0);
    });
    var nb = Math.min(exemples.length, texte ? 3 : 6);
    if (nb) {
      html += '<p class="sous-titre-volet">' + (texte ? "Quelques exemples" : "Exemples") + "</p><ul class=\"exemples-plus-loin\">"
        + exemples.slice(0, nb).map(function (e) { return "<li>" + exempleCorrige(e) + "</li>"; }).join("") + "</ul>";
    }
    var types = {};
    av.forEach(function (e) {
      // [singulier, pluriel]
      var t = e.t === "conj" ? ["forme à conjuguer", "formes à conjuguer"] : e.t === "tri" ? ["exercice de tri", "exercices de tri"]
        : e.t === "choix" ? ["choix multiple", "choix multiples"] : /\{/.test(e.s) ? ["phrase à corriger", "phrases à corriger"]
        : ["phrase piège sans faute", "phrases pièges sans faute"];
      if (!types[t[0]]) types[t[0]] = { n: 0, formes: t };
      types[t[0]].n++;
    });
    html += '<p class="note">' + av.length + " exercices : " + Object.keys(types).map(function (k) {
      return types[k].n + " " + types[k].formes[types[k].n > 1 ? 1 : 0];
    }).join(", ") + ".</p>"
      + lien("/session/" + encodeURIComponent(r.id) + "/avance", maitriseAvancee(r) > 0 ? "Continuer les exercices avancés" : "Lancer les exercices avancés", "bouton principal")
      + "</div>";
    return html;
  }

  // Encart « Aller plus loin » : sur la fiche (Cours), « Approfondir » déplie le volet de
  // présentation ; dans le bilan d'une session, il renvoie vers la règle complète (Cours).
  function encartAllerPlusLoin(r, surLaFiche) {
    var n = avances(r).length, acquise = statut(r) === "acquise";
    var html = '<div class="encart plus-loin"><h2>Aller plus loin</h2><p>'
      + n + " exercice" + (n > 1 ? "s avancés" : " avancé") + " : cas particuliers, pièges et phrases plus difficiles."
      + (surLaFiche && !acquise ? " Conseillé une fois la " + motRegle(r) + " acquise." : "") + "</p>";
    if (maitriseAvancee(r) > 0) html += barre(maitriseAvancee(r));
    if (surLaFiche) {
      html += '<button class="bouton' + (acquise ? " principal" : "") + '" data-action="deplier-plus-loin" aria-expanded="false" aria-controls="volet-plus-loin">'
        + (maitriseAvancee(r) > 0 ? "Continuer l'approfondissement" : "Approfondir") + ' <span class="chevron" aria-hidden="true">▾</span></button>'
        + voletApprofondissement(r);
    } else {
      html += lien((r.fle ? r.adresse : "/regle/" + encodeURIComponent(r.id)) + "/plus-loin", "Voir la " + motRegle(r) + " complète", "bouton principal");
    }
    return html + "</div>";
  }

  function deplierPlusLoin(bouton, defiler) {
    var volet = document.getElementById("volet-plus-loin");
    if (!volet) return;
    var ouvrir = volet.hidden;
    volet.hidden = !ouvrir;
    if (bouton) bouton.setAttribute("aria-expanded", String(ouvrir));
    if (ouvrir && defiler !== false) volet.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* --- Cours : fiche d'une règle, avec exercices --- */
  function vueRegle(id, ouvrirPlusLoin) {
    var r = REGLE_PAR_ID[id];
    if (!r) return vueCours();
    var st = statut(r);
    var aPlusLoin = avances(r).length > 0;
    var html = '<article class="fiche">'
      + ariane([["Cours", "/cours"], [r.categorie.titre, r.fle ? "/fle" : "/cours/" + r.categorie.id], [r.sous.titre]])
      + '<div class="tags">' + etiquetteNiveau(r) + '<span class="tag st-' + st + '">' + libelleStatut(r) + "</span>" + etiquetteRelue(r) + "</div>"
      + "<h1>" + esc(r.titre) + '</h1><p class="chapeau">' + esc(r.resume) + "</p>" + (st === "nouvelle" ? "" : barre(maitrise(r)))
      + '<div class="ligne-boutons fiche-action">' + lien("/session/" + encodeURIComponent(r.id), "S'entraîner (" + essentiels(r).length + " exercices)", "bouton principal") + "</div>"
      + '<div class="fiche-texte">' + rendreFicheVisuelle(aPlusLoin ? decouperFiche(r.fiche).base : r.fiche, r.cartes) + "</div>"
      + '<div class="ligne-boutons fiche-action">' + lien("/session/" + encodeURIComponent(r.id), r.fle ? "Faire les exercices" : "S'entraîner sur cette règle", "bouton principal") + "</div>"
      + (aPlusLoin ? encartAllerPlusLoin(r, true) : "")
      + piedRegle(r, r.sous.regles.length > 1 ? r.sous.regles : ORDRE_THEMATIQUE)
      + "</article>";
    afficher(html, "cours");
    if (ouvrirPlusLoin && aPlusLoin) {
      var b = app.querySelector('[data-action="deplier-plus-loin"]');
      deplierPlusLoin(b, false);
      app.querySelector(".plus-loin").scrollIntoView({ block: "start" });
    }
  }

  // Résultats de recherche, mis à jour pendant la frappe sans redessiner la page.
  function majRecherche(champ) {
    var res = chercher(champ.value);
    var zone = document.getElementById("resultats");
    var contenu = document.getElementById("contenu-cours");
    if (!res) { zone.innerHTML = ""; contenu.hidden = false; return; }
    contenu.hidden = true;
    zone.innerHTML = res.length
      ? '<p class="note">' + res.length + " règle" + (res.length > 1 ? "s trouvées" : " trouvée") + "</p>"
        + '<ul class="liste-lecture">' + res.map(ligneRegle).join("") + "</ul>"
      : '<p class="note">Aucune règle ne correspond à « ' + esc(champ.value) + ' ». Essayez un seul mot, ou <a href="/contact?sujet=idee">proposez-nous cette règle</a>.</p>';
  }

  /* --- Réviser --- */
  function erreursRecentes() {
    return Object.keys(etat.exos).filter(function (id) {
      var s = etat.exos[id];
      return EXO_PAR_ID[id] && s.vus > 0 && s.boite === 0;
    }).map(function (id) { return EXO_PAR_ID[id]; });
  }

  function vueReviser() {
    var dues = revisionsDues(null);
    var erreurs = erreursRecentes();
    var html = '<section class="reviser"><h1>Réviser</h1>';

    html += '<div class="encart"><h2>Révisions du jour</h2>';
    if (dues.length) {
      html += "<p>" + dues.length + " exercice" + (dues.length > 1 ? "s reviennent" : " revient") + " aujourd'hui, au bon moment pour être mémorisé" + (dues.length > 1 ? "s" : "") + ".</p>"
        + lien("/revisions", "Commencer les révisions", "bouton principal");
    } else {
      var prochaines = Object.keys(etat.exos).map(function (k) { return etat.exos[k]; }).filter(function (s) { return s.boite > 0; })
        .concat(Object.keys(etat.regles).map(function (k) { return etat.regles[k]; }).filter(function (t) { return t.test && !t.confirme && t.du; }))
        .map(function (s) { return s.du; }).sort(function (a, b) { return a - b; });
      html += "<p>Rien à réviser pour l'instant." + (prochaines.length ? " Prochaine révision le " + new Date(prochaines[0]).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + "." : "") + "</p>";
    }
    html += "</div>";

    html += '<div class="encart"><h2>Mes erreurs</h2>';
    if (erreurs.length) {
      var parRegle = {};
      erreurs.forEach(function (e) { parRegle[e.regle.id] = (parRegle[e.regle.id] || 0) + 1; });
      html += "<p>" + erreurs.length + " exercice" + (erreurs.length > 1 ? "s ratés" : " raté") + " lors de votre dernière tentative :</p><ul class=\"liste-erreurs\">"
        + Object.keys(parRegle).map(function (id) {
          return "<li>" + lien(REGLE_PAR_ID[id].adresse, esc(REGLE_PAR_ID[id].titre)) + ' <span class="compte">' + parRegle[id] + "</span></li>";
        }).join("") + "</ul>" + lien("/erreurs", "Refaire mes erreurs", "bouton principal");
    } else {
      html += "<p>Aucune erreur en attente.</p>";
    }
    html += "</div>";

    html += '<div class="encart"><h2>Dictée</h2><p>' + TAILLE_DICTEE + " phrases courtes, lues à voix haute par votre navigateur, prises dans les règles de votre parcours. "
      + "Écoutez, écrivez, puis comparez.</p>" + lien("/dictee", "Commencer une dictée", "bouton principal") + "</div>";

    html += '<h2 class="titre-section">Entraînement mélangé par thème</h2><div class="grille-categories">';
    CATEGORIES.forEach(function (cat) {
      var rs = reglesDeCategorie(cat);
      html += '<a class="carte-categorie compacte" href="/session/categorie/' + cat.id + '"><span class="cat-icone" aria-hidden="true">' + cat.icone + "</span>"
        + "<h2>" + esc(cat.titre) + '</h2><span class="cat-meta">' + Math.round(moyenne(rs) * 100) + " %</span>" + barre(moyenne(rs)) + "</a>";
    });
    html += "</div></section>";
    afficher(html, "reviser");
  }

  /* --- Ma progression --- */
  function vueProgres() {
    var acquises = REGLES.filter(function (r) { return statut(r) === "acquise"; }).length;
    // Les exercices des leçons FLE sont comptés à part, plus bas.
    var reussis = Object.keys(etat.exos).filter(function (id) { return etat.exos[id].justes > 0 && !(EXO_PAR_ID[id] && EXO_PAR_ID[id].regle.fle); }).length;
    var total = REGLES.reduce(function (n, r) { return n + r.toutesLesVersions.length; }, 0);
    var html = '<section class="progres"><h1>Ma progression</h1>'
      + '<div class="stats">'
      + '<div class="stat"><strong>' + acquises + " / " + REGLES.length + "</strong><span>règles acquises</span></div>"
      + '<div class="stat"><strong>' + reussis + " / " + total + "</strong><span>exercices réussis</span></div>"
      + '<div class="stat"><strong>' + etat.xp + "</strong><span>points</span></div></div>";

    // État de la sauvegarde
    var derniere = etat.derniere && etat.derniere.date
      ? new Date(etat.derniere.date).toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) : null;
    html += '<div class="encart sauvegarde"><h2>Sauvegarde</h2>';
    if (stockage.ok) {
      html += '<p class="etat-ok">✔ Votre progression est enregistrée automatiquement sur cet appareil'
        + (derniere ? " (dernier enregistrement : " + derniere + ")" : "") + ".</p>";
    } else {
      html += '<p class="etat-ko">✘ Ce navigateur refuse d\'enregistrer (navigation privée ou stockage plein). Votre progression sera perdue à la fermeture de la page : exportez-la.</p>';
    }
    if (stockage.persistant === true) html += '<p class="note">Stockage protégé : le navigateur s\'est engagé à ne pas effacer ces données automatiquement.</p>';
    else if (stockage.persistant === false) html += '<p class="note">Stockage non protégé : le navigateur peut effacer ces données s\'il manque de place. Pensez à exporter.</p>';
    html += '<div class="ligne-boutons"><button class="bouton petit principal" data-action="exporter">Exporter (fichier .json)</button>'
      + '<label class="bouton petit">Importer<input type="file" accept="application/json,.json" data-action="importer" hidden></label>'
      + '<button class="bouton petit danger" data-action="reinitialiser">Réinitialiser</button></div></div>';

    if (LECONS_FLE.some(function (r) { return statut(r) !== "nouvelle"; })) {
      html += '<h2 class="titre-section">Apprendre le français</h2><div class="progres-cat"><div class="progres-tete">'
        + lien("/fle", '<span class="cat-icone" aria-hidden="true">' + icone(STRUCTURE.fle.icone) + "</span>Leçons") + "<span>"
        + LECONS_FLE.filter(function (r) { return statut(r) === "acquise"; }).length + " / " + LECONS_FLE.length + "</span></div>" + barre(moyenne(LECONS_FLE)) + "</div>";
    }
    html += '<h2 class="titre-section">Par thème</h2>';
    CATEGORIES.forEach(function (cat) {
      var rs = reglesDeCategorie(cat);
      html += '<div class="progres-cat"><div class="progres-tete">' + lien("/cours/" + cat.id, '<span class="cat-icone" aria-hidden="true">' + cat.icone + "</span>" + esc(cat.titre))
        + "<span>" + Math.round(moyenne(rs) * 100) + " %</span></div>" + barre(moyenne(rs)) + '<ul class="progres-sous">';
      cat.sous.forEach(function (sous) {
        html += "<li><span>" + esc(sous.titre) + "</span><span>" + sous.regles.filter(function (r) { return statut(r) === "acquise"; }).length
          + " / " + sous.regles.length + "</span></li>";
      });
      html += "</ul></div>";
    });

    html += '<div class="encart"><h2>Test de positionnement</h2><p>' + (etat.testFait ? "Vous l'avez déjà passé. Vous pouvez le refaire pour mettre à jour votre parcours." : "Quinze questions sur l'ensemble des thèmes, pour repérer ce que vous savez déjà.")
      + "</p>" + lien("/test", etat.testFait ? "Refaire le test" : "Passer le test", "bouton") + "</div>";

    html += PAGES.progression.html;
    html += '<p class="note">' + lien("/projet", "Le Projet Plume : présentation, licences et sources") + "</p></section>";
    afficher(html, "progres");
  }

  /* --- Relecture (administrateurs) : page hors menu, adresse /relecture --- */
  // Les décisions sont gardées dans ce navigateur, puis exportées en fichier et
  // reportées dans contenu/regles/*.md par outils/appliquer_relectures.py.
  var CLE_RELECTURE = "plume.relecture";
  var STATUTS = { "a-relire": "À relire", "valide": "Validé", "a-corriger": "À corriger" };

  function relectures() {
    try { return JSON.parse(localStorage.getItem(CLE_RELECTURE)) || {}; } catch (e) { return {}; }
  }
  function enregistrerRelecture(id, changement) {
    var r = relectures();
    var actuel = r[id] || {};
    for (var k in changement) actuel[k] = changement[k];
    actuel.date = new Date().toISOString();
    r[id] = actuel;
    try { localStorage.setItem(CLE_RELECTURE, JSON.stringify(r)); } catch (e) { window.alert("Impossible d'enregistrer dans ce navigateur."); }
  }
  function statutEffectif(exo) {
    var d = relectures()[exo.id];
    return d && d.statut ? d.statut : exo.statut || "a-relire";
  }
  function filtreRelecture() {
    try { return localStorage.getItem("plume.relecture.filtre") || "a-relire"; } catch (e) { return "a-relire"; }
  }

  // Présentation lisible d'un exercice, avec sa réponse.
  function apercuExercice(exo) {
    if (exo.t === "faute") {
      if (!/\{/.test(exo.s)) return '<p class="apercu">' + esc(exo.s) + ' <span class="tag">phrase correcte</span></p>';
      return '<p class="apercu">' + esc(exo.s).replace(/\{([^&]*?)&gt;([^}]*)\}/g, function (m, f, c) {
        return "<del>" + f + "</del> <mark>" + c + "</mark>";
      }) + "</p>";
    }
    if (exo.t === "choix") {
      return '<p class="apercu">' + esc(exo.s).replace("___", "<mark>" + esc(exo.o[exo.a]) + "</mark>") + '</p><p class="note">Choix proposés : '
        + exo.o.map(function (o, i) { return i === exo.a ? "<strong>" + esc(o) + "</strong>" : esc(o); }).join(" / ") + "</p>";
    }
    if (exo.t === "tri") {
      return '<p class="apercu">Tri : ' + esc(exo.consigne) + '</p><ul class="apercu-tri">' + exo.items.map(function (it) {
        return "<li>" + esc(it[0]) + " → <strong>" + esc(exo.c[it[1]]) + "</strong></li>";
      }).join("") + "</ul>";
    }
    if (exo.t === "conj") {
      return '<p class="apercu">' + esc(exo.v) + ", " + esc(exo.temps) + " : " + esc(exo.pr) + (/'$/.test(exo.pr) || !exo.pr ? "" : " ")
        + "<mark>" + esc(exo.r) + "</mark></p>" + (exo.o && exo.o.length ? '<p class="note">Pièges proposés : ' + esc(exo.o.join(", ")) + "</p>" : "");
    }
    return "";
  }

  function vueRelecture(regleId) {
    var decisions = relectures();
    var filtre = filtreRelecture();
    // Les règles les plus courantes d'abord : sans choix, on ouvre la première qui n'est pas finie.
    var priorite = (STRUCTURE.relecturePriorite || []).map(function (id) { return REGLE_PAR_ID[id]; }).filter(Boolean);
    function reste(x) { return essentiels(x).filter(function (e) { return statutEffectif(e) === "a-relire"; }).length; }
    var aFaire = priorite.filter(reste);
    var r = REGLE_PAR_ID[regleId] || aFaire[0] || ORDRE_THEMATIQUE[0];
    var tous = Object.keys(EXO_PAR_ID).map(function (id) { return EXO_PAR_ID[id]; });
    var compte = { "a-relire": 0, "valide": 0, "a-corriger": 0 };
    tous.forEach(function (e) { compte[statutEffectif(e)]++; });
    var nbDecisions = Object.keys(decisions).length;

    var html = '<section class="relecture"><h1>Relecture</h1>'
      + '<p class="note">Page réservée aux relecteurs (hors menu). Vos décisions sont gardées dans ce navigateur.</p>'
      + '<div class="encart"><h2>Les ' + priorite.length + " règles à relire d'abord</h2><p>" + (priorite.length - aFaire.length) + " sur " + priorite.length + ' terminées (exercices essentiels).</p>'
      + barre(priorite.length ? (priorite.length - aFaire.length) / priorite.length : 0)
      + '<ol class="relecture-priorite">' + priorite.map(function (x) {
        var n = reste(x);
        return '<li><a href="/relecture/' + encodeURIComponent(x.id) + '"' + (x === r ? ' aria-current="true"' : "") + ">" + esc(x.titre) + "</a> " + (n ? '<span class="note">' + n + " à relire</span>" : '<span class="fait">terminée</span>') + "</li>";
      }).join("") + "</ol></div>"
      + '<details class="encart"><summary>Comment faire ?</summary><ol><li>Lisez la fiche, puis chaque exercice : la phrase est-elle naturelle, la réponse est-elle juste, est-ce la seule possible, l\'explication est-elle claire ?</li>'
      + "<li>Cliquez sur « Valider », ou sur « À corriger » en écrivant d'abord ce qui ne va pas.</li>"
      + "<li>Quand vous voulez, même au milieu, cliquez sur « Exporter mes relectures » : un fichier arrive dans vos téléchargements.</li>"
      + "<li>Dans le dossier du projet, double-cliquez sur « Appliquer mes relectures.bat ». Sans le dossier du projet, envoyez le fichier à projet-plume@proton.me.</li></ol></details>"
      + '<div class="stats"><div class="stat"><strong>' + compte["a-relire"] + '</strong><span>à relire</span></div>'
      + '<div class="stat"><strong>' + compte["valide"] + '</strong><span>validés</span></div>'
      + '<div class="stat"><strong>' + compte["a-corriger"] + '</strong><span>à corriger</span></div></div>'
      + '<div class="ligne-boutons"><button class="bouton petit principal" data-action="exporter-relectures"' + (nbDecisions ? "" : " disabled") + ">Exporter mes relectures (" + nbDecisions + ")</button>"
      + '<button class="bouton petit danger" data-action="effacer-relectures"' + (nbDecisions ? "" : " disabled") + ">Effacer mes relectures</button></div>";

    // Choix de la règle et du filtre
    html += '<div class="relecture-choix"><label>Règle <select id="relecture-regle">'
      + ORDRE_THEMATIQUE.concat(LECONS_FLE).map(function (x) {
        var n = x.toutesLesVersions.filter(function (e) { return statutEffectif(e) === "a-relire"; }).length;
        return '<option value="' + esc(x.id) + '"' + (x === r ? " selected" : "") + ">" + (x.fle ? "FLE : " : "") + esc(x.titre) + (n ? " — " + n + " à relire" : " ✔") + "</option>";
      }).join("") + "</select></label>"
      + '<div class="filtres">' + [["a-relire", "À relire"], ["a-corriger", "À corriger"], ["valide", "Validés"], ["tous", "Tous"]].map(function (f) {
        return '<button class="puce' + (filtre === f[0] ? " active" : "") + '" data-filtre-relecture="' + f[0] + '">' + f[1] + "</button>";
      }).join("") + "</div></div>";

    html += '<p class="note">Fichier : <code>contenu/' + (r.fle ? "fle/" : "regles/") + esc(r.id) + '.md</code> · ' + lien(r.adresse, "voir la fiche seule") + "</p>"
      + '<details class="encart relecture-fiche"><summary>Fiche : ' + esc(r.titre) + '</summary><div class="fiche-texte">' + rendreFiche(r.fiche) + "</div></details>";

    var liste = r.toutesLesVersions.filter(function (e) { return filtre === "tous" || statutEffectif(e) === filtre; });
    liste = liste.filter(function (e) { return !e.avance; }).concat(liste.filter(function (e) { return e.avance; }));
    if (!liste.length) html += '<p class="encart">Aucun exercice dans ce filtre pour cette règle.</p>';
    var prochaine = aFaire.filter(function (x) { return x !== r; })[0];
    if (!reste(r) && prochaine) html += '<p>Les exercices essentiels de cette règle sont relus. ' + lien("/relecture/" + encodeURIComponent(prochaine.id), "Règle suivante : " + esc(prochaine.titre), "bouton principal") + "</p>";
    liste.forEach(function (e) {
      var st = statutEffectif(e), d = decisions[e.id] || {};
      var commentaire = d.commentaire !== undefined ? d.commentaire : (e.commentaire || "");
      html += '<article class="carte-relecture st-' + st + '" id="relire-' + esc(e.id) + '">'
        + '<div class="relecture-tete"><strong>n° ' + e.num + "</strong> · " + (e.avance ? "avancé" : "essentiel")
        + ' <span class="tag statut-' + st + '">' + STATUTS[st] + (d.statut ? " (non exporté)" : "") + "</span></div>"
        + apercuExercice(e)
        + '<p class="explication"><strong>Pourquoi :</strong> ' + esc(e.e || "—") + "</p>"
        + (rappelCible(e) ? '<div class="note rappel-relecture"><strong>Rappel affiché :</strong> ' + rendreFiche(rappelCible(e)) + "</div>" : "")
        + (e.src ? creditSource(e.src) : "")
        + '<textarea class="commentaire" data-commentaire="' + esc(e.id) + '" rows="2" placeholder="Commentaire (ce qui ne va pas, correction proposée…)">' + esc(commentaire) + "</textarea>"
        + '<div class="ligne-boutons">'
        + '<button class="bouton petit' + (st === "valide" ? " principal" : "") + '" data-relire="' + esc(e.id) + '" data-statut="valide">✔ Valider</button>'
        + '<button class="bouton petit' + (st === "a-corriger" ? " danger-plein" : "") + '" data-relire="' + esc(e.id) + '" data-statut="a-corriger">✎ À corriger</button>'
        + (d.statut ? '<button class="bouton petit" data-relire="' + esc(e.id) + '" data-statut="">Annuler</button>' : "")
        + "</div></article>";
    });
    html += "</section>";
    afficher(html, "");
  }

  function exporterRelectures() {
    var donnees = { version: 1, date: new Date().toISOString(), relectures: relectures() };
    telechargerJson("relectures-" + aujourdhui() + ".json", donnees);
  }

  function relireAction(cible) {
    var id = cible.getAttribute("data-relire"), statut = cible.getAttribute("data-statut");
    var y = window.scrollY;
    if (!statut) {
      var r = relectures(); delete r[id];
      try { localStorage.setItem(CLE_RELECTURE, JSON.stringify(r)); } catch (e) { /* ignoré */ }
    } else {
      var champ = app.querySelector('[data-commentaire="' + id + '"]');
      enregistrerRelecture(id, { statut: statut, commentaire: champ ? champ.value : "" });
    }
    vueRelecture(EXO_PAR_ID[id].regle.id);
    window.scrollTo(0, y);
  }

  function vueProjet() {
    afficher('<article class="fiche page-projet">' + PAGES.projet.html + "</article>", "projet");
  }

  function vuePage(cle, onglet) {
    afficher('<article class="fiche">' + PAGES[cle].html + "</article>", onglet);
  }

  /* --- Contact : le formulaire envoie le message au site (/api/message) --- */
  function vueContact() {
    afficher('<article class="fiche page-contact">' + PAGES.contact.html + "</article>", "projet");
    var params = new URLSearchParams(location.search);
    var f = app.querySelector("form.contact");
    if (params.get("sujet") && f.sujet.querySelector('option[value="' + params.get("sujet").replace(/[^a-z]/g, "") + '"]')) f.sujet.value = params.get("sujet");
    if (params.get("exercice")) {
      f.page.value = params.get("exercice").slice(0, 120);
      f.texte.value = "À propos de l'exercice " + f.page.value + " : ";
    }
  }

  function envoyerMessage(f) {
    var retour = f.querySelector(".contact-retour");
    var bouton = f.querySelector('button[type="submit"]');
    if (f.texte.value.trim().length < 5) { retour.textContent = "Écrivez d'abord votre message."; f.texte.focus(); return; }
    if (f.contact.value && !f.contact.checkValidity()) { retour.textContent = "L'adresse courriel ne semble pas valide."; f.contact.focus(); return; }
    bouton.disabled = true;
    retour.className = "contact-retour";
    retour.textContent = "Envoi en cours…";
    var donnees = { sujet: f.sujet.value, texte: f.texte.value, contact: f.contact.value, site: f.site.value, page: f.page.value };
    fetch("/api/message", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(donnees) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.message || "");
        f.reset();
        retour.className = "contact-retour ok";
        retour.textContent = "Merci ! Votre message a bien été envoyé.";
      })
      .catch(function (e) {
        retour.className = "contact-retour ko";
        retour.textContent = (e && e.message ? e.message + " " : "Le message n'a pas pu être envoyé. ")
          + "Vous pouvez aussi écrire à projet-plume@proton.me.";
      })
      .then(function () { bouton.disabled = false; });
  }

  /* --- Le site en chiffres : totaux anonymes lus sur /api/chiffres --- */
  function vueChiffres() {
    afficher('<article class="fiche page-chiffres">' + PAGES.chiffres.html + "</article>", "projet");
    var zone = app.querySelector(".chiffres");
    zone.innerHTML = '<p class="note">Chargement…</p>';
    var nombre = function (n) { return Number(n || 0).toLocaleString("fr-FR"); };
    fetch("/api/chiffres").then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (d) {
      var carte = function (titre, t) {
        return '<div class="chiffre"><span class="chiffre-titre">' + titre + '</span><strong>' + nombre(t.reponses) + "</strong> exercices faits"
          + '<span class="note">' + nombre(t.series) + " série" + (t.series > 1 ? "s" : "") + " d'exercices</span></div>";
      };
      // 30 jours complets (les jours sans exercice valent 0), pour une échelle de temps régulière.
      var parJour = {};
      d.jours.forEach(function (j) { parJour[j.jour] = j.reponses; });
      d.jours = [];
      for (var k = 29; k >= 0; k--) {
        var jour = new Date(Date.now() - k * 86400000).toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
        d.jours.push({ jour: jour, reponses: parJour[jour] || 0 });
      }
      var max = Math.max.apply(null, [1].concat(d.jours.map(function (j) { return j.reponses; })));
      var regles = d.regles.filter(function (r) { return REGLE_PAR_ID[r.id]; });
      zone.innerHTML = '<div class="chiffres-cartes">' + carte("Aujourd'hui", d.aujourdhui) + carte("7 derniers jours", d.semaine)
        + carte("30 derniers jours", d.mois) + carte("Depuis le début", d.total) + "</div>"
        + (d.total.reponses ? "<h2>Exercices faits par jour (30 derniers jours)</h2>"
          + '<div class="histogramme" role="img" aria-label="Nombre d\'exercices faits chaque jour">' + d.jours.map(function (j) {
            return '<span title="' + esc(j.jour) + " : " + nombre(j.reponses) + '" style="height:' + (j.reponses ? Math.max(3, Math.round(j.reponses / max * 100)) : 0) + '%"></span>';
          }).join("") + "</div>" : "")
        + (regles.length ? "<h2>Les règles les plus travaillées (30 derniers jours)</h2><ol class=\"chiffres-regles\">" + regles.map(function (r) {
            return '<li><a href="' + REGLE_PAR_ID[r.id].adresse + '">' + esc(REGLE_PAR_ID[r.id].titre) + "</a> : " + nombre(r.reponses) + " réponses, "
              + Math.round(100 * r.justes / Math.max(1, r.reponses)) + " % de bonnes réponses</li>";
          }).join("") + "</ol>" : "")
        + (d.depuis ? '<p class="note">Comptage commencé le ' + esc(new Date(d.depuis + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })) + ".</p>" : "");
    }).catch(function () {
      zone.innerHTML = '<p class="note">Les chiffres ne sont pas disponibles pour le moment (hors ligne ?).</p>';
    });
  }

  /* ---------- Sessions d'exercices ---------- */
  var session = null;

  // Une phrase « faute » peut être présentée de trois façons. On évite d'abuser
  // du « trouve la faute » : il ne sort qu'une fois sur quatre environ.
  var POIDS_MODES = [["trou", 0.45], ["corrige", 0.30], ["repere", 0.25]];
  var MAX_PHRASES_CORRECTES = 1; // phrases sans faute par session

  function sansFaute(exo) {
    return exo.t === "faute" && !/\{/.test(exo.s);
  }

  // Débutants (FLE) : surtout des choix, parfois une réponse à écrire, jamais « trouve la faute ».
  function tirerModeFle(eviter) {
    if (eviter === "trou" || eviter === "corrige") return eviter === "trou" ? "corrige" : "trou";
    return Math.random() < 0.7 ? "trou" : "corrige";
  }

  function tirerMode(eviter) {
    var r = Math.random(), cumul = 0;
    for (var i = 0; i < POIDS_MODES.length; i++) {
      cumul += POIDS_MODES[i][1];
      if (r < cumul && POIDS_MODES[i][0] !== eviter) return POIDS_MODES[i][0];
    }
    return eviter === "trou" ? "corrige" : "trou";
  }

  function preparerQuestion(exo, modeImpose, eviter) {
    var q = { exo: exo };
    if (exo.t === "choix") {
      q.mode = "choix";
      // Ordre au hasard : dans les fichiers, la bonne réponse est souvent écrite en premier.
      q.options = melanger(exo.o.slice());
      q.bonne = q.options.indexOf(exo.o[exo.a]);
    } else if (exo.t === "tri") {
      q.mode = "tri";
      q.reponses = {};
    } else if (exo.t === "conj") {
      // Conjugaison : à taper (60 %) ou à choisir (40 %). Le test impose la saisie.
      q.correct = exo.r;
      q.mode = (modeImpose || Math.random() < (exo.regle.fle ? 0.3 : 0.6)) && eviter !== "conj-saisie" ? "conj-saisie" : "conj-choix";
      if (q.mode === "conj-choix") {
        q.options = melanger([exo.r].concat(exo.o));
        q.bonne = q.options.indexOf(exo.r);
      }
    } else {
      q.analyse = analyserPhrase(exo.s);
      var m = /\{([^>}]*)>([^}]*)\}/.exec(exo.s);
      if (m) { q.fautif = m[1]; q.correct = m[2]; }
      q.mode = !m ? "repere" : (modeImpose || (exo.regle.fle ? tirerModeFle(eviter) : tirerMode(eviter)));
      // Guillemets « », “ ” et points de suspension : difficiles à taper au clavier.
      if (q.mode === "corrige" && /[«»“”…]/.test(q.correct)) q.mode = "trou";
      if (q.mode === "trou") {
        q.options = melanger([q.fautif, q.correct]);
        q.bonne = q.options.indexOf(q.correct);
      }
    }
    return q;
  }

  function demarrerSession(mode, regleId) {
    var exos = [];
    if (mode === "regle" || mode === "avance") {
      var r = REGLE_PAR_ID[regleId];
      if (!r) return vueAccueil();
      // « regle » : le socle essentiel (parcours) ; « avance » : les exercices pour aller plus loin.
      var reserve = mode === "avance" ? avances(r) : essentiels(r);
      var revisions = mode === "avance" ? [] : melanger(revisionsDues(r.id).filter(function (e) {
        return !e.regle.fle === !r.fle; // une leçon pour débutants ne ramène pas de règle d'orthographe, ni l'inverse
      })).slice(0, MAX_REVISIONS);
      var maintenant = Date.now();
      // D'abord les exercices pas encore maîtrisés ou dus, puis les autres pour compléter.
      var tries = melanger(reserve.slice()).sort(function (a, b) {
        var sa = suiviExo(a.id), sb = suiviExo(b.id);
        var pa = (sa.boite < BOITE_MAITRISE || sa.du <= maintenant) ? 0 : 1;
        var pb = (sb.boite < BOITE_MAITRISE || sb.du <= maintenant) ? 0 : 1;
        return pa - pb || sa.boite - sb.boite;
      });
      var correctes = 0, voulus = Math.max(TAILLE_SESSION - revisions.length, 6);
      tries.forEach(function (exo) {
        if (exos.length >= voulus) return;
        if (sansFaute(exo)) { if (correctes >= MAX_PHRASES_CORRECTES) return; correctes++; }
        exos.push(exo);
      });
      // Les révisions sont glissées au milieu de la session.
      revisions.forEach(function (rev, i) {
        exos.splice(Math.min(exos.length, 2 + i * 3), 0, rev);
      });
    } else if (mode === "categorie" || mode === "sous") {
      // Entraînement mélangé sur plusieurs règles : au plus 3 exercices par règle,
      // en priorité ceux qui ne sont pas maîtrisés ou qui sont à revoir.
      var groupe = mode === "categorie" ? (CAT_PAR_ID[regleId] && reglesDeCategorie(CAT_PAR_ID[regleId]))
        : (SOUS_PAR_ID[regleId] && SOUS_PAR_ID[regleId].regles);
      if (!groupe) return vueCours();
      var maint = Date.now();
      var parRegle = {}, nbCorrectes = 0;
      // Le socle de chaque règle, plus ses exercices avancés si la règle est déjà acquise.
      melanger(groupe.reduce(function (t, r) { return t.concat(statut(r) === "acquise" ? r.exercices : essentiels(r)); }, [])).sort(function (a, b) {
        var sa = suiviExo(a.id), sb = suiviExo(b.id);
        return ((sa.boite < BOITE_MAITRISE || sa.du <= maint) ? 0 : 1) - ((sb.boite < BOITE_MAITRISE || sb.du <= maint) ? 0 : 1);
      }).forEach(function (exo) {
        if (exos.length >= TAILLE_SESSION || (parRegle[exo.regle.id] || 0) >= 3) return;
        if (sansFaute(exo)) { if (nbCorrectes >= MAX_PHRASES_CORRECTES) return; nbCorrectes++; }
        parRegle[exo.regle.id] = (parRegle[exo.regle.id] || 0) + 1;
        exos.push(exo);
      });
      melanger(exos);
    } else if (mode === "erreurs") {
      exos = melanger(erreursRecentes()).slice(0, TAILLE_SESSION);
    } else if (mode === "revisions") {
      exos = melanger(revisionsDues(null)).slice(0, TAILLE_SESSION);
    } else if (mode === "test") {
      var questionsTest = questionsDuTest(reglesDuTest());
      exos = questionsTest.map(function (x) { return x.exo; });
    } else if (mode === "dictee") {
      exos = phrasesDictee();
    } else if (mode === "bilan") {
      // Une question par règle, prise de préférence dans les exercices avancés
      // (que le parcours n'a pas forcément fait travailler), sans tri.
      exos = reglesDuTest(reglesDuParcours(parcoursChoisi()), TAILLE_BILAN).map(function (r) {
        var candidats = avances(r).filter(function (e) { return e.t !== "tri"; });
        if (!candidats.length) candidats = essentiels(r).filter(function (e) { return e.t !== "tri"; });
        return melanger(candidats.slice())[0];
      }).filter(Boolean);
    }
    if (!exos.length) return mode === "erreurs" || mode === "revisions" || mode === "dictee" ? vueReviser() : vueAccueil();
    var file = exos.map(function (exo, i) {
      if (mode === "dictee") return { exo: exo, mode: "dictee", texte: texteDictee(exo), analyse: analyserPhrase(exo.s) };
      if (mode === "test") return preparerQuestion(exo, questionsTest[i].mode);
      // Question de confirmation : à écrire plutôt qu'à choisir, pour ne pas réussir par hasard.
      return preparerQuestion(exo, mode !== "bilan" && statut(exo.regle) === "test" && aConfirmer(exo.regle) ? "corrige" : null);
    });
    // Où revenir à la fin de la session
    var retour = { href: "/", titre: "Retour à l'accueil" };
    if (mode === "regle" || mode === "avance") retour = { href: REGLE_PAR_ID[regleId].adresse, titre: REGLE_PAR_ID[regleId].fle ? "Retour à la leçon" : "Retour à la fiche" };
    else if (mode === "categorie") retour = { href: "/cours/" + regleId, titre: "Retour au thème" };
    else if (mode === "sous") retour = { href: "/cours/" + SOUS_PAR_ID[regleId].categorie.id, titre: "Retour au thème" };
    else if (mode === "erreurs" || mode === "revisions" || mode === "dictee") retour = { href: "/reviser", titre: "Retour à Réviser" };
    session = { mode: mode, regleId: regleId, file: file, index: 0, justes: 0, total: 0, reposes: {}, resultatsTest: {}, exosTest: {}, retour: retour, parcours: parcoursChoisi() };
    // Comme dans un cours : d'abord la règle expliquée simplement, puis l'application.
    if (mode === "regle" || mode === "avance") { session.intro = true; return vueIntro(); }
    vueQuestion();
  }

  // « La règle en bref » : la section « En bref » du fichier de la règle si elle
  // existe, sinon le début de la fiche (la règle et son test, avant les pièges).
  function texteEnBref(r) {
    if (r.bref) return r.bref;
    var blocs = decouperFiche(r.fiche).base.trim().split(/\n\s*\n/), garde = [];
    for (var i = 0; i < blocs.length && garde.length < 3; i++) {
      if (garde.length && /^\*\*(Les pièges|Pièges|Autres pièges|Autres cas|À retenir|Radicaux)/.test(blocs[i].trim())) break;
      garde.push(blocs[i]);
    }
    return garde.join("\n\n");
  }

  function vueIntro() {
    var r = REGLE_PAR_ID[session.regleId], avance = session.mode === "avance";
    var texte = avance ? (decouperFiche(r.fiche).plusLoin || texteEnBref(r)) : texteEnBref(r);
    var html = '<section class="session intro-regle">'
      + '<div class="session-tete"><a href="' + session.retour.href + '" class="quitter" aria-label="Quitter la session">✕</a>' + barre(0) + "</div>"
      + '<p class="session-regle">' + (avance ? "Pour aller plus loin" : "La " + motRegle(r) + " en bref") + "</p>"
      + "<h1>" + esc(r.titre) + "</h1>"
      + '<div class="fiche-texte">' + (avance ? rendreFiche(texte) : rendreFicheVisuelle(texte, r.cartes)) + "</div>"
      + '<div class="ligne-boutons"><button class="bouton principal" data-action="commencer">Commencer les exercices (' + session.file.length + ")</button>"
      + lien(r.adresse, r.fle ? "Lire la leçon complète" : "Lire la fiche complète", "bouton") + "</div></section>";
    afficher(html, null);
    app.querySelector('[data-action="commencer"]').focus();
  }

  function commencerExercices() {
    if (!session || !session.intro) return;
    session.intro = false;
    vueQuestion();
  }

  /* --- « Revoir la règle » : seulement le point de la fiche qui concerne la phrase --- */
  // La fiche est découpée en unités : chaque élément de liste, chaque paragraphe
  // (avec ses exemples). On garde l'unité qui partage le plus de mots avec
  // l'exercice. Une ligne « Rappel : » dans le fichier de la règle a la priorité.
  function unitesFiche(texte) {
    var unites = [];
    texte.trim().split(/\n\s*\n/).forEach(function (bloc) {
      var courant = [];
      bloc.split("\n").forEach(function (l) {
        if (/^\s*- /.test(l)) {
          if (courant.length) { unites.push(courant.join("\n")); courant = []; }
          unites.push(l.trim());
        } else courant.push(l);
      });
      if (courant.length) unites.push(courant.join("\n"));
    });
    // On écarte les titres de liste (« **Les pièges** : ») et les blocs qui ne
    // contiennent que des exemples : ils n'expliquent rien à eux seuls.
    return unites.filter(function (u) {
      var seulementExemples = u.split("\n").every(function (l) { return /^\s*>/.test(l) || !l.trim(); });
      return !seulementExemples && u.replace(/\*\*/g, "").trim().length > 25;
    });
  }

  function jetonsDe(s) {
    var t = {};
    String(s).toLowerCase().replace(/\*\*/g, "").replace(/’/g, "'").split(/[^a-z0-9àâäçéèêëîïôöùûüœ'-]+/).forEach(function (m) {
      m = m.replace(/^['-]+|['-]+$/g, "");
      if (m) t[m] = true;
    });
    return t;
  }

  function rappelCible(exo) {
    if (exo.rappel) return exo.rappel;
    var poids = {};
    function ajouter(texte, p, min) {
      Object.keys(jetonsDe(texte)).forEach(function (m) { if (m.length >= min) poids[m] = Math.max(poids[m] || 0, p); });
    }
    if (exo.t === "faute") {
      var m = /\{([^>}]*)>([^}]*)\}/.exec(exo.s);
      if (m) { ajouter(m[1], 3, 1); ajouter(m[2], 3, 1); }
    } else if (exo.t === "choix") {
      exo.o.forEach(function (o) { ajouter(o, 3, 1); });
    } else if (exo.t === "conj") {
      ajouter(exo.v, 4, 1); ajouter(exo.r, 3, 1);
    }
    (String(exo.e || "").match(/«[^»]*»/g) || []).forEach(function (q) { ajouter(q, 2, 3); });
    ajouter(exo.e || "", 1, 4);

    // Un exercice essentiel se rapporte au cours de base ; un exercice avancé
    // peut aussi se rapporter à la partie « Pour aller plus loin ».
    var parties = decouperFiche(exo.regle.fiche);
    var unites = unitesFiche(exo.avance ? parties.base + "\n\n" + parties.plusLoin : parties.base);
    var jetons = unites.map(jetonsDe);
    // Un mot présent dans presque toutes les unités (« a », « verbe »…) ne départage rien.
    function rarete(mot) {
      var n = jetons.filter(function (j) { return j[mot]; }).length;
      return n ? Math.log(1 + unites.length / n) - Math.log(2) : 0;
    }
    var meilleure = null, meilleurScore = 0;
    unites.forEach(function (u, i) {
      var score = 0;
      Object.keys(poids).forEach(function (mot) { if (jetons[i][mot]) score += poids[mot] * rarete(mot); });
      score = score / Math.log(8 + Object.keys(jetons[i]).length); // léger avantage aux unités courtes
      if (score > meilleurScore) { meilleurScore = score; meilleure = u; }
    });
    return meilleurScore >= 1.3 ? meilleure : null;
  }

  function blocRappel(exo) {
    var cible = rappelCible(exo);
    var complet = '<div class="fiche-texte">' + rendreFiche(exo.regle.fiche) + "</div>";
    // Aucun passage précis : on montre l'essentiel de la règle (et son test).
    if (!cible) cible = texteEnBref(exo.regle);
    return '<details class="rappel"><summary>Revoir la ' + motRegle(exo.regle) + "</summary>"
      + '<div class="fiche-texte rappel-cible">' + rendreFiche(cible) + "</div>"
      + '<details class="rappel-complet"><summary>' + (exo.regle.fle ? "Voir toute la leçon" : "Voir toute la fiche") + "</summary>" + complet + "</details></details>";
  }

  // Phrase avec la faute remplacée par un trou « ___ ».
  function phraseATrou(s) {
    return esc(s.replace(/\{[^>}]*>[^}]*\}/, "___")).replace("___", '<span class="trou">_____</span>');
  }

  function vueQuestion() {
    var q = session.file[session.index];
    var exo = q.exo;
    session.repondu = false;
    var prefixes = { categorie: "Thème", sous: "Thème", erreurs: "Mes erreurs", revisions: "Révision", regle: "Révision", avance: "Révision" };
    var titre = session.mode === "test" ? "Test de positionnement"
      : session.mode === "dictee" ? "Dictée · phrase " + (session.index + 1) + " sur " + session.file.length
      : session.mode === "bilan" ? "Bilan du parcours"
      : ((session.mode === "regle" || session.mode === "avance") && exo.regle.id === session.regleId
        ? exo.regle.titre + (session.mode === "avance" ? " · avancé" : "") : prefixes[session.mode] + " · " + exo.regle.titre);
    var html = '<section class="session">'
      + '<div class="session-tete"><a href="' + session.retour.href + '" class="quitter" aria-label="Quitter la session">✕</a>' + barre(session.index / session.file.length) + "</div>"
      + '<p class="session-regle">' + esc(titre) + "</p>";

    if (q.mode === "dictee") {
      html += '<p class="consigne">Écoutez la phrase, puis écrivez-la.</p>'
        + (lectureVocale() ? '<div class="ligne-boutons dictee-ecoute"><button class="bouton" data-action="ecouter">▶ Écouter</button>'
          + '<button class="bouton" data-action="ecouter-lent">Plus lentement</button></div>'
          : '<p class="note">Votre navigateur ne sait pas lire un texte à voix haute : la dictée n\'est pas disponible ici.</p>')
        + '<form class="saisie dictee" data-action="valider-dictee" autocomplete="off">'
        + '<textarea id="saisie" rows="3" autocapitalize="sentences" autocorrect="off" spellcheck="false" aria-label="Votre phrase" placeholder="Écrivez la phrase entendue"></textarea>'
        + '<button class="bouton principal" type="submit">Valider</button></form>';
    } else if (q.mode === "repere") {
      html += '<p class="consigne">Cliquez sur la faute, ou sur « Aucune faute ».</p><p class="phrase">';
      q.analyse.jetons.forEach(function (j, i) {
        if (j.espace) html += " ";
        else if (j.cliquable) html += '<button class="mot" data-jeton="' + i + '">' + esc(j.texte) + "</button>";
        else html += '<span class="ponct">' + esc(j.texte) + "</span>";
      });
      html += '</p><div class="choix-bas"><button class="bouton aucune" data-action="aucune">Aucune faute</button></div>';
    } else if (q.mode === "choix" || q.mode === "trou") {
      html += '<p class="consigne">Choisissez la bonne réponse.</p>'
        + '<p class="phrase">' + (q.mode === "trou" ? phraseATrou(exo.s) : esc(exo.s).replace("___", '<span class="trou">_____</span>')) + "</p>"
        + boutonEcouter(q, false) + '<div class="options">';
      q.options.forEach(function (opt, i) {
        html += '<button class="bouton option" data-option="' + i + '"><kbd>' + (i + 1) + "</kbd> " + esc(opt) + "</button>";
      });
      html += "</div>";
    } else if (q.mode === "corrige") {
      var m = /\{([^>}]*)>[^}]*\}/.exec(exo.s);
      html += '<p class="consigne">Ce passage contient une faute. Récrivez-le correctement.</p>'
        + '<p class="phrase">' + esc(exo.s.slice(0, m.index)) + '<mark class="a-corriger">' + esc(m[1]) + "</mark>" + esc(exo.s.slice(m.index + m[0].length)) + "</p>"
        + '<form class="saisie" data-action="valider-saisie" autocomplete="off">'
        + '<input type="text" id="saisie" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Votre correction" placeholder="Votre correction">'
        + '<button class="bouton principal" type="submit">Valider</button></form>';
    } else if (q.mode === "conj-saisie" || q.mode === "conj-choix") {
      html += '<p class="consigne">Conjuguez « <strong>' + esc(exo.v) + "</strong> » " + esc(exo.temps) + ".</p>"
        + '<p class="phrase conj">' + (exo.pr ? '<span class="pronom">' + esc(exo.pr) + "</span>" + (/'$/.test(exo.pr) ? "" : " ") : "")
        + '<span class="trou">_____</span></p>';
      if (q.mode === "conj-saisie") {
        html += '<form class="saisie" data-action="valider-saisie" autocomplete="off">'
          + '<input type="text" id="saisie" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Forme conjuguée" placeholder="Forme conjuguée">'
          + '<button class="bouton principal" type="submit">Valider</button></form>';
      } else {
        html += '<div class="options">';
        q.options.forEach(function (opt, i) {
          html += '<button class="bouton option" data-option="' + i + '"><kbd>' + (i + 1) + "</kbd> " + esc(opt) + "</button>";
        });
        html += "</div>";
      }
    } else if (q.mode === "tri") {
      html += '<p class="consigne">' + esc(exo.consigne || "Classez chaque élément dans la bonne colonne.") + "</p><div class=\"tri\">";
      exo.items.forEach(function (it, i) {
        html += '<div class="tri-ligne" data-ligne="' + i + '"><span class="tri-texte">' + esc(it[0]) + '</span><div class="tri-choix">';
        exo.c.forEach(function (cat, k) {
          html += '<button class="bouton petit tri-btn" data-tri="' + i + '" data-cat="' + k + '">' + esc(cat) + "</button>";
        });
        html += "</div></div>";
      });
      html += '</div><button class="bouton principal valider-tri" data-action="valider-tri" disabled>Valider</button>';
    }
    if (session.mode === "test") html += '<div class="choix-bas"><button class="bouton petit passer" data-action="passer">Je ne sais pas</button></div>';
    html += '<div id="retour" class="retour-panneau" aria-live="polite"></div></section>';
    afficher(html, null);
    var champ = document.getElementById("saisie");
    if (champ) champ.focus();
    if (q.mode === "dictee") lireDictee(false);
  }

  // Compare une réponse tapée à la réponse attendue : apostrophes, espaces et
  // majuscules ne comptent pas. La ponctuation finale est ignorée, sauf quand
  // l'exercice porte justement sur la ponctuation (une virgule à ajouter, par exemple) ;
  // de même pour la majuscule quand c'est elle la faute (« nous → Nous »).
  function normaliser(s, garderPonctuation, garderCasse) {
    var t = String(s).replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim().replace(/\s+([,;:.!?])/g, "$1");
    if (!garderPonctuation) t = t.replace(/[.!?;:,]+$/, "").trim();
    // « œ » manque sur beaucoup de claviers : « soeur » vaut « sœur ».
    if (!garderCasse) t = t.toLowerCase();
    return t.replace(/œ/g, "oe").replace(/Œ/g, "Oe");
  }

  function repondre(juste, detail) {
    if (session.repondu) return;
    session.repondu = true;
    var q = session.file[session.index];
    var exo = q.exo;
    session.total++;
    if (juste) session.justes++;
    // Compteur anonyme : nombre de réponses (et de bonnes réponses) par règle pendant la série.
    var c = session.compteur || (session.compteur = {});
    var cr = c[exo.regle.id] || (c[exo.regle.id] = [0, 0]);
    cr[0]++; if (juste) cr[1]++;

    if (session.mode === "test" || session.mode === "bilan") {
      session.resultatsTest[exo.regle.id] = juste;
      session.exosTest[exo.regle.id] = exo.id;
    } else if (session.mode === "dictee") {
      enregistrerReponse(exo, juste);
    } else {
      enregistrerReponse(exo, juste);
      // Une erreur ? L'exercice revient un peu plus loin, présenté autrement (une seule fois).
      if (!juste && !session.reposes[exo.id]) {
        session.reposes[exo.id] = true;
        session.file.splice(Math.min(session.file.length, session.index + 4), 0, preparerQuestion(exo, null, q.mode));
      }
    }

    // Marquage visuel
    app.querySelectorAll(".session button:not([data-action='suivant']), .session input").forEach(function (b) { b.disabled = true; });
    if (q.mode === "repere") {
      q.analyse.jetons.forEach(function (j, i) {
        var b = app.querySelector('[data-jeton="' + i + '"]');
        if (!b) return;
        if (j.faute) b.classList.add("est-faute");
        if (detail.jeton === i) b.classList.add(juste ? "bon" : "mauvais");
      });
      if (detail.aucune) app.querySelector(".aucune").classList.add(juste ? "bon" : "mauvais");
    } else if (q.options) {
      app.querySelectorAll(".option").forEach(function (b) {
        var i = Number(b.getAttribute("data-option"));
        if (i === q.bonne) b.classList.add("bon");
        else if (i === detail.option) b.classList.add("mauvais");
      });
    } else if (q.mode === "corrige" || q.mode === "conj-saisie" || q.mode === "dictee") {
      app.querySelector("#saisie").classList.add(juste ? "bon" : "mauvais");
    } else if (q.mode === "tri") {
      exo.items.forEach(function (it, i) {
        app.querySelector('[data-ligne="' + i + '"]').classList.add(q.reponses[i] === it[1] ? "ok" : "ko");
        var bonBouton = app.querySelector('[data-tri="' + i + '"][data-cat="' + it[1] + '"]');
        bonBouton.classList.add("bon");
      });
    }

    var corrige;
    if (exo.t === "faute") corrige = q.analyse.aUneFaute ? phraseCorrigee(exo.s) : esc(exo.s);
    else if (exo.t === "choix") corrige = esc(exo.s).replace("___", "<mark>" + esc(exo.o[exo.a]) + "</mark>");
    else if (exo.t === "conj") corrige = esc(exo.pr) + (/'$/.test(exo.pr) || !exo.pr ? "" : " ") + "<mark>" + esc(exo.r) + "</mark>"
      + (exo.alt && exo.alt.length ? ' <span class="note">(aussi accepté : ' + esc(exo.alt.join(", ")) + ")</span>" : "");
    else corrige = "";

    var panneau = document.getElementById("retour");
    panneau.className = "retour-panneau visible " + (juste ? "ok" : "ko");
    panneau.innerHTML = '<p class="verdict">' + (juste ? "✔ Bonne réponse !" : detail.passe ? "Voici la réponse." : "✘ Pas tout à fait.") + "</p>"
      + ((q.mode === "corrige" || q.mode === "conj-saisie") && !juste && !detail.passe ? '<p class="note">Votre réponse : « ' + esc(detail.saisie || "") + " »</p>" : "")
      + (q.mode === "dictee" && !juste ? '<p class="note">Votre phrase : ' + detail.marquee + "</p>" : "")
      + (corrige ? '<p class="corrige">' + corrige + "</p>" : "")
      + boutonEcouter(q, true)
      + '<p class="explication">' + esc(exo.e) + "</p>"
      + creditSource(exo.src)
      + '<p class="num-exo">' + MotRegle(exo.regle) + ' « ' + esc(exo.regle.titre) + " » · exercice " + exo.num
      + ' · <a href="/contact?sujet=erreur&amp;exercice=' + encodeURIComponent(exo.regle.id + "." + exo.num) + '">Signaler une erreur</a></p>'
      + blocRappel(exo)
      + '<button class="bouton principal" data-action="suivant">Continuer</button>';
    panneau.querySelector('[data-action="suivant"]').focus();
  }

  // Mention de la source sous la correction (Verbiste, licence GPL).
  function creditSource(src) {
    if (src !== "verbiste") return "";
    var texte = "Conjugaison : Verbiste, de Pierre Sarrazin (licence GPL).";
    return '<p class="source">' + esc(texte) + "</p>";
  }

  /* --- Dictée : des phrases déjà corrigées du parcours, lues par le navigateur --- */
  // Règles dont la difficulté ne s'entend pas ou porte sur la typographie.
  var HORS_DICTEE = ["virgule", "ponctuation-fin", "deux-points", "points-suspension", "guillemets", "espaces-ponctuation", "abreviations",
    "dates-nombres", "majuscules", "majuscules-accentuees", "rectifications-1990", "registres-langue", "classes-mots", "subordonnees",
    "apposition", "titres-sigles", "pluriel-sigles", "parentheses-tirets", "ecrire-dialogue", "langage-messages", "prefixes-trait-union", "ecrire-courriel", "lettre-motivation"];

  function texteDictee(exo) {
    return exo.s.replace(/\{[^>}]*>([^}]*)\}/, "$1");
  }

  function phrasesDictee() {
    var regles = reglesDuParcours(parcoursChoisi());
    var commencees = regles.filter(function (r) { return statut(r) !== "nouvelle"; });
    if (commencees.length >= TAILLE_DICTEE) regles = commencees;
    var parRegle = [];
    regles.forEach(function (r) {
      if (HORS_DICTEE.indexOf(r.id) !== -1) return;
      var ok = r.exercices.filter(function (e) {
        if (e.t !== "faute" || e.src || (e.alt && e.alt.length)) return false;
        var s = texteDictee(e), n = motsDe(s).length;
        return n >= 5 && n <= 16 && !/[0-9:;«»"()…—\/\[\]]/.test(s);
      });
      if (ok.length) parRegle.push(melanger(ok.slice())[0]);
    });
    return melanger(parRegle).slice(0, TAILLE_DICTEE);
  }

  function lectureVocale() {
    return "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
  }

  // Lit un ou plusieurs morceaux de texte à la suite (une courte pause les sépare).
  function lire(morceaux, vitesse) {
    var voix = window.speechSynthesis.getVoices().filter(function (v) { return /^fr/i.test(v.lang); });
    window.speechSynthesis.cancel();
    morceaux.forEach(function (texte) {
      var u = new SpeechSynthesisUtterance(texte);
      u.lang = "fr-FR";
      u.rate = vitesse;
      if (voix.length) u.voice = voix.filter(function (v) { return /fr[-_]FR/i.test(v.lang); })[0] || voix[0];
      window.speechSynthesis.speak(u);
    });
  }

  function lireDictee(lent) {
    var q = session && session.file[session.index];
    if (!q || q.mode !== "dictee" || !lectureVocale()) return;
    lire([q.texte], lent ? 0.6 : 0.9);
  }

  /* --- Bouton « Écouter » des leçons FLE --- */
  // Ce que le bouton lit. Avant la réponse : la phrase à trou, sans le mot manquant (sinon la voix
  // donnerait la solution), et rien pour une phrase fautive. Après : la phrase juste, en entier.
  function texteAEcouter(q, repondu) {
    var exo = q.exo, phrase;
    if (!exo.regle.fle || !lectureVocale() || exo.t === "tri") return null;
    if (exo.t === "conj") return repondu ? [exo.pr + (/'$/.test(exo.pr) || !exo.pr ? "" : " ") + exo.r] : null;
    if (repondu) phrase = exo.t === "choix" ? exo.s.replace("___", exo.o[exo.a]) : texteDictee(exo);
    else if (q.mode === "choix" || q.mode === "trou") phrase = exo.s.replace(/\{[^>}]*>[^}]*\}/, "___");
    else return null;
    return phrase.split("___").map(function (m) { return m.replace(/—/g, " ").trim(); }).filter(function (m) { return /[\p{L}\p{N}]/u.test(m); });
  }
  function boutonEcouter(q, repondu) {
    return texteAEcouter(q, repondu) ? '<button class="bouton petit ecouter" data-action="ecouter-phrase">'
      + icone('<path d="M5 10v4h3l4 3.5v-11L8 10z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>') + "Écouter</button>" : "";
  }
  function ecouterPhrase(bouton) {
    var voix = window.speechSynthesis.getVoices();
    // Une voix étrangère lirait le français de travers : mieux vaut le dire.
    if (voix.length && !voix.some(function (v) { return /^fr/i.test(v.lang); })) {
      bouton.disabled = true;
      bouton.textContent = "Pas de voix française sur cet appareil";
      return;
    }
    lire(texteAEcouter(session.file[session.index], session.repondu), 0.85);
  }

  // Les mots d'une phrase (apostrophes et traits d'union compris), sans la ponctuation.
  function motsDe(s) {
    return String(s).replace(/[’‘`]/g, "'").match(/[0-9A-Za-zÀ-ÖØ-öø-ÿŒœ]+(?:['-][0-9A-Za-zÀ-ÖØ-öø-ÿŒœ]+)*'?/g) || [];
  }

  // Compare mot à mot (sans tenir compte des majuscules ni de la ponctuation) et
  // marque les mots de la saisie qui ne correspondent pas à la phrase dictée.
  function comparerDictee(attendu, saisi) {
    var a = motsDe(attendu).map(function (m) { return m.toLowerCase(); });
    var bOrig = motsDe(saisi), b = bOrig.map(function (m) { return m.toLowerCase(); });
    var L = [], i, j;
    for (i = 0; i <= a.length; i++) { L.push([]); for (j = 0; j <= b.length; j++) L[i].push(0); }
    for (i = a.length - 1; i >= 0; i--) for (j = b.length - 1; j >= 0; j--)
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var bons = {};
    i = 0; j = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { bons[j] = true; i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) i++;
      else j++;
    }
    var manque = a.length - L[0][0];
    var juste = a.length === b.length && manque === 0;
    var marquee = bOrig.map(function (m, k) { return bons[k] ? esc(m) : '<mark class="mot-ko">' + esc(m) + "</mark>"; }).join(" ")
      + (manque ? ' <span class="note">(' + manque + " mot" + (manque > 1 ? "s" : "") + " à revoir ou manquant" + (manque > 1 ? "s" : "") + ")</span>" : "");
    return { juste: juste, marquee: marquee };
  }

  function validerDictee() {
    var q = session.file[session.index];
    var champ = document.getElementById("saisie");
    if (!motsDe(champ.value).length) { champ.focus(); return; }
    if (lectureVocale()) window.speechSynthesis.cancel();
    var c = comparerDictee(q.texte, champ.value);
    repondre(c.juste, { saisie: champ.value, marquee: c.marquee });
  }

  function validerSaisie() {
    var q = session.file[session.index];
    var champ = document.getElementById("saisie");
    var valeur = champ.value;
    if (!normaliser(valeur)) { champ.focus(); return; }
    var ponctuation = /[,;:.!?]/.test(q.correct + " " + (q.fautif || ""));
    var casse = !!q.fautif && q.fautif !== q.correct && q.fautif.toLowerCase() === q.correct.toLowerCase();
    var acceptees = [q.correct].concat(q.exo.alt || []).map(function (x) { return normaliser(x, ponctuation, casse); });
    repondre(acceptees.indexOf(normaliser(valeur, ponctuation, casse)) !== -1, { saisie: valeur });
  }

  function choisirTri(i, k) {
    var q = session.file[session.index];
    q.reponses[i] = k;
    app.querySelectorAll('[data-tri="' + i + '"]').forEach(function (b) {
      b.classList.toggle("choisi", Number(b.getAttribute("data-cat")) === k);
    });
    app.querySelector(".valider-tri").disabled = Object.keys(q.reponses).length < q.exo.items.length;
  }

  function validerTri() {
    var q = session.file[session.index];
    var juste = q.exo.items.every(function (it, i) { return q.reponses[i] === it[1]; });
    repondre(juste, {});
  }

  function suivant() {
    if (lectureVocale()) window.speechSynthesis.cancel();
    session.index++;
    if (session.index >= session.file.length) return vueBilan();
    vueQuestion();
  }

  // Test : une question par règle, de formes variées. Peu de « trouve la faute », dont une
  // phrase correcte pour que « Aucune faute » soit parfois la bonne réponse.
  var FORMES_TEST = { corrige: 5, trou: 3, choix: 3, conj: 3, repere: 2, correcte: 1, tri: 2 };
  function questionsDuTest(regles) {
    var reste = {}, forme = {};
    Object.keys(FORMES_TEST).forEach(function (f) { reste[f] = FORMES_TEST[f]; });
    function exosDe(r, f) {
      return essentiels(r).filter(function (e) {
        if (f === "correcte") return sansFaute(e);
        if (f === "corrige" || f === "trou" || f === "repere") return e.t === "faute" && !sansFaute(e);
        return e.t === f;
      });
    }
    function possibles(r) { return Object.keys(FORMES_TEST).filter(function (f) { return exosDe(r, f).length; }); }
    var ordre = melanger(regles.slice());
    // D'abord la phrase correcte, puis les règles qui offrent le moins de choix.
    var avecCorrecte = ordre.filter(function (r) { return exosDe(r, "correcte").length; })[0];
    if (avecCorrecte) { forme[avecCorrecte.id] = "correcte"; reste.correcte--; }
    ordre.sort(function (a, b) { return possibles(a).length - possibles(b).length; }).forEach(function (r) {
      if (forme[r.id]) return;
      var p = melanger(possibles(r)).sort(function (a, b) { return reste[b] / FORMES_TEST[b] - reste[a] / FORMES_TEST[a]; });
      forme[r.id] = p[0];
      reste[p[0]]--;
    });
    return regles.map(function (r) {
      var f = forme[r.id];
      return { exo: melanger(exosDe(r, f))[0], mode: f };
    });
  }

  // Test de positionnement : TAILLE_TEST règles au plus, prises à tour de rôle dans
  // chaque sous-thème (au hasard à l'intérieur), puis remises dans l'ordre du parcours.
  // Sert aussi au bilan de fin de parcours : « permises » limite alors le tirage aux règles du parcours.
  function reglesDuTest(permises, taille) {
    taille = taille || TAILLE_TEST;
    var groupes = [];
    CATEGORIES.forEach(function (c) {
      c.sous.forEach(function (s) {
        var rs = s.regles.map(function (r) { return typeof r === "string" ? REGLE_PAR_ID[r] : r; }).filter(Boolean)
          .filter(function (r) { return !permises || permises.indexOf(r) !== -1; });
        if (rs.length) { melanger(rs).categorie = c.id; groupes.push(rs); }
      });
    });
    // Plus de sous-thèmes que de questions : on en retire dans les thèmes qui en ont le plus,
    // pour que chaque thème reste représenté.
    while (groupes.length > taille) {
      var parCat = {};
      groupes.forEach(function (g) { parCat[g.categorie] = (parCat[g.categorie] || 0) + 1; });
      var max = Math.max.apply(null, Object.keys(parCat).map(function (k) { return parCat[k]; }));
      var candidats = groupes.filter(function (g) { return parCat[g.categorie] === max; });
      groupes.splice(groupes.indexOf(melanger(candidats)[0]), 1);
    }
    melanger(groupes);
    var choisies = [];
    for (var tour = 0; choisies.length < taille && groupes.some(function (g) { return g.length > tour; }); tour++) {
      groupes.forEach(function (g) {
        if (choisies.length < taille && g[tour] && choisies.indexOf(g[tour]) === -1) choisies.push(g[tour]);
      });
    }
    return choisies.sort(function (a, b) { return REGLES.indexOf(a) - REGLES.indexOf(b); });
  }

  /* Compteur anonyme d'utilisation : à la fin d'une série (ou quand on la quitte), le site envoie
     seulement le type de série et, pour chaque règle, le nombre de réponses et de bonnes réponses.
     Ni cookie, ni identifiant : impossible de savoir qui a fait quoi. Hors ligne, rien n'est envoyé. */
  function envoyerCompteur(s, fini) {
    if (!s || s.compteEnvoye || !s.compteur || !s.total || !/^https:/.test(location.protocol)) return;
    s.compteEnvoye = true;
    var corps = JSON.stringify({ mode: s.mode, fini: !!fini, regles: s.compteur });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("/api/stat", new Blob([corps], { type: "application/json" }));
      else fetch("/api/stat", { method: "POST", body: corps, headers: { "Content-Type": "application/json" }, keepalive: true });
    } catch (e) { /* sans gravité */ }
  }
  window.addEventListener("pagehide", function () { envoyerCompteur(session, false); });

  function vueBilan() {
    var s = session;
    envoyerCompteur(s, true);
    var titres = { test: "Résultat du test", bilan: "Bilan du parcours", dictee: "Dictée terminée" };
    var html = '<section class="bilan"><h1>' + (titres[s.mode] || "Session terminée") + "</h1>"
      + '<p class="score">' + s.justes + " / " + s.total + (s.mode === "dictee" ? " phrases sans faute" : " bonnes réponses") + "</p>";

    if (s.mode === "test") {
      etat.testFait = true;
      var rates = Object.keys(s.resultatsTest).filter(function (id) { return !s.resultatsTest[id]; });
      etat.test = { date: Date.now(), rates: rates };
      etat.parcours = "perso";
      html += '<p>Les règles réussies ne vous seront pas redemandées dans le parcours. Dans quelques jours, une question par règle viendra <strong>confirmer</strong> qu\'elles sont bien sues. ' + (rates.length
        ? "<strong>Votre parcours personnalisé est prêt</strong> : il reprend les thèmes où vous avez fait une erreur. Retrouvez-le sur l'accueil, sous « Mon parcours »."
        : "Aucune erreur : choisissez le parcours de votre niveau sur l'accueil.") + '</p><ul class="liste-test">';
      // Seules les règles testées changent : les autres gardent leur résultat précédent.
      var rangOk = 0;
      REGLES.filter(function (r) { return r.id in s.resultatsTest; }).forEach(function (r) {
        var ok = s.resultatsTest[r.id];
        // Confirmation étalée entre 3 et 7 jours, pour ne pas tout redemander le même jour.
        if (ok) {
          var deja = etat.regles[r.id];
          if (!deja || !deja.confirme) etat.regles[r.id] = { test: true, du: Date.now() + (3 + rangOk++ % 5) * JOUR, exo: s.exosTest[r.id] };
        }
        else delete etat.regles[r.id];
        html += '<li class="' + (ok ? "ok" : "ko") + '">' + (ok ? "✔ " : "✘ ") + esc(r.titre) + "</li>";
      });
      html += "</ul>";
      sauver();
    } else if (s.mode === "bilan") {
      var titreP = (PARCOURS.filter(function (p) { return p.id === s.parcours; })[0] || { titre: "" }).titre;
      etat.bilans = etat.bilans || {};
      etat.bilans[s.parcours] = { date: Date.now(), justes: s.justes, total: s.total };
      sauver();
      var taux = s.total ? s.justes / s.total : 0;
      html += "<p>Parcours « " + esc(titreP) + " » : " + (taux >= SEUIL_ACQUIS ? "<strong>très bon résultat</strong>, les règles sont bien en place."
        : taux >= 0.5 ? "un bon socle, avec quelques règles à reprendre." : "plusieurs règles sont encore fragiles : reprenez-les avant de refaire le bilan.") + "</p>";
      var parCat = {};
      REGLES.filter(function (r) { return r.id in s.resultatsTest; }).forEach(function (r) {
        var c = parCat[r.categorie.id] = parCat[r.categorie.id] || { titre: r.categorie.titre, justes: 0, total: 0, rates: [] };
        c.total++;
        if (s.resultatsTest[r.id]) c.justes++; else c.rates.push(r);
      });
      html += '<ul class="liste-bilan">';
      CATEGORIES.forEach(function (cat) {
        var c = parCat[cat.id];
        if (!c) return;
        html += "<li><strong>" + esc(c.titre) + "</strong> · " + c.justes + " / " + c.total + barre(c.justes / c.total)
          + (c.rates.length ? '<ul class="liste-test">' + c.rates.map(function (r) {
            return '<li class="ko">✘ ' + lien("/regles/" + encodeURIComponent(r.id), esc(r.titre)) + "</li>";
          }).join("") + "</ul>" : "") + "</li>";
      });
      html += "</ul>";
    } else if (s.mode === "dictee") {
      html += '<p class="note">Chaque phrase compte aussi pour la règle qu\'elle illustre : les erreurs reviennent dans vos révisions.</p>';
    } else if (s.mode === "regle") {
      var r = REGLE_PAR_ID[s.regleId];
      html += "<p>" + esc(r.titre) + "</p>" + barre(maitrise(r));
      if (statut(r) === "acquise") {
        html += '<p class="bravo">' + MotRegle(r) + " acquise !</p>";
        if (avances(r).length) html += encartAllerPlusLoin(r);
      } else html += '<p class="note">La ' + motRegle(r) + ' est acquise quand les exercices essentiels ont été réussis deux fois de suite.</p>';
    } else if (s.mode === "avance") {
      var ra = REGLE_PAR_ID[s.regleId];
      html += "<p>" + esc(ra.titre) + " · exercices avancés</p>" + barre(maitriseAvancee(ra));
      if (maitriseAvancee(ra) >= SEUIL_ACQUIS) html += '<p class="bravo">' + MotRegle(ra) + " approfondie ! ★</p>";
    } else if (s.mode === "categorie" || s.mode === "sous") {
      var groupe = s.mode === "categorie" ? CAT_PAR_ID[s.regleId] : SOUS_PAR_ID[s.regleId];
      var rs = s.mode === "categorie" ? reglesDeCategorie(groupe) : groupe.regles;
      html += "<p>" + esc(groupe.titre) + "</p>" + barre(moyenne(rs));
    }

    var fle = s.mode === "regle" || s.mode === "avance" ? REGLE_PAR_ID[s.regleId].fle
      : (s.mode === "erreurs" || s.mode === "revisions") && apprendLeFrancais();
    var suivante = fle ? leconSuivante(s.regleId ? REGLE_PAR_ID[s.regleId].sous : niveauFle()) : regleSuivante();
    var relance = location.pathname;
    html += '<div class="actions-principales">';
    if (s.mode === "regle" && statut(REGLE_PAR_ID[s.regleId]) !== "acquise") {
      html += lien(relance, "Refaire une session", "bouton principal");
    } else if (s.mode === "avance" && maitriseAvancee(REGLE_PAR_ID[s.regleId]) < SEUIL_ACQUIS) {
      html += lien(relance, "Encore des exercices avancés", "bouton principal");
    } else if (s.mode === "categorie" || s.mode === "sous" || s.mode === "dictee") {
      html += lien(relance, s.mode === "dictee" ? "Une autre dictée" : "Encore une session", "bouton principal");
    } else if (suivante) {
      html += lien("/session/" + encodeURIComponent(suivante.id), MotRegle(suivante) + " suivante : " + esc(suivante.titre), "bouton principal");
    }
    html += lien(s.retour.href, esc(s.retour.titre), "bouton") + "</div></section>";
    session = null;
    afficher(html, "");
  }

  /* ---------- Événements ---------- */
  app.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (ev.target.getAttribute("data-action") === "envoyer-message") return envoyerMessage(ev.target);
    if (session && !session.repondu && ev.target.getAttribute("data-action") === "valider-saisie") validerSaisie();
    if (session && !session.repondu && ev.target.getAttribute("data-action") === "valider-dictee") validerDictee();
  });

  app.addEventListener("click", function (ev) {
    var cible = ev.target.closest("button, [data-action]");
    if (!cible || cible.disabled) return;
    var action = cible.getAttribute("data-action");

    if (session && !session.repondu) {
      var q = session.file[session.index];
      if (cible.hasAttribute("data-jeton")) {
        var i = Number(cible.getAttribute("data-jeton"));
        return repondre(!!q.analyse.jetons[i].faute, { jeton: i });
      }
      if (action === "passer") return repondre(false, { passe: true });
      if (action === "aucune") return repondre(!q.analyse.aUneFaute, { aucune: true });
      if (cible.hasAttribute("data-option")) {
        var o = Number(cible.getAttribute("data-option"));
        return repondre(o === q.bonne, { option: o });
      }
      if (cible.hasAttribute("data-tri")) {
        return choisirTri(Number(cible.getAttribute("data-tri")), Number(cible.getAttribute("data-cat")));
      }
      if (action === "valider-tri") return validerTri();
    }
    if (session && action === "ecouter-phrase") return ecouterPhrase(cible);
    if (session && action === "ecouter") return lireDictee(false);
    if (session && action === "ecouter-lent") return lireDictee(true);
    if (session && action === "commencer") return commencerExercices();
    if (session && action === "suivant") return suivant();
    if (cible.hasAttribute("data-parcours")) {
      etat.parcours = cible.getAttribute("data-parcours");
      sauver();
      var yp = window.scrollY;
      router();
      window.scrollTo(0, yp);
      return;
    }
    if (cible.hasAttribute("data-niveau-fle")) {
      etat.niveauFle = cible.getAttribute("data-niveau-fle");
      sauver();
      var yn = window.scrollY;
      router();
      window.scrollTo(0, yn);
      return;
    }
    if (cible.hasAttribute("data-niveau")) {
      choisirNiveau(cible.getAttribute("data-niveau"));
      var y = window.scrollY;
      router();
      window.scrollTo(0, y);
      return;
    }
    if (cible.hasAttribute("data-ancre")) {
      ev.preventDefault();
      var bloc = document.getElementById(cible.getAttribute("data-ancre"));
      if (bloc) bloc.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (action === "voir-parcours") {
      app.querySelectorAll(".parcours li[hidden]").forEach(function (li) { li.hidden = false; });
      cible.remove();
      return;
    }
    if (action === "deplier-plus-loin") return deplierPlusLoin(cible);
    if (cible.hasAttribute("data-relire")) return relireAction(cible);
    if (cible.hasAttribute("data-filtre-relecture")) {
      try { localStorage.setItem("plume.relecture.filtre", cible.getAttribute("data-filtre-relecture")); } catch (e) { /* ignoré */ }
      return router();
    }
    if (action === "exporter-relectures") return exporterRelectures();
    if (action === "effacer-relectures") {
      if (window.confirm("Effacer toutes vos décisions de relecture non exportées ?")) {
        try { localStorage.removeItem(CLE_RELECTURE); } catch (e) { /* ignoré */ }
        router();
      }
      return;
    }
    if (action === "exporter") return exporter();
    if (action === "reinitialiser") {
      if (window.confirm("Effacer toute votre progression sur cet appareil ? Cette action est irréversible.")) {
        etat = etatVide(); sauver(); router();
      }
    }
  });

  app.addEventListener("input", function (ev) {
    if (ev.target.id === "recherche") majRecherche(ev.target);
  });

  // Liens internes : on change d'adresse sans recharger la page (History API).
  // Un lien vers la page déjà affichée (« Refaire une session ») relance la vue.
  document.getElementById("theme").addEventListener("click", changerTheme);
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", majBoutonTheme);
  }
  majBoutonTheme();
  // Un thème ouvert dans Cours le reste (l'évènement « toggle » ne remonte pas : on l'écoute en capture).
  app.addEventListener("toggle", function (ev) {
    var t = ev.target.getAttribute && ev.target.getAttribute("data-theme-cours");
    if (t) themesOuverts[t] = ev.target.open;
  }, true);
  document.addEventListener("click", function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("data-ancre") || a.hasAttribute("download")) return;
    var href = a.getAttribute("href");
    if (href.charAt(0) !== "/" || href.charAt(1) === "/" || /\.[a-z0-9]+$/i.test(href) || href === "/COPYING") return;
    ev.preventDefault();
    naviguer(href);
  });

  // Relecture : changement de règle, et commentaire enregistré à la volée.
  app.addEventListener("change", function (ev) {
    if (ev.target.id === "relecture-regle") naviguer("/relecture/" + ev.target.value);
    if (ev.target.hasAttribute("data-commentaire")) {
      var id = ev.target.getAttribute("data-commentaire");
      var d = relectures()[id];
      enregistrerRelecture(id, { statut: d && d.statut ? d.statut : "a-corriger", commentaire: ev.target.value });
    }
  });

  app.addEventListener("change", function (ev) {
    if (ev.target.getAttribute("data-action") === "importer" && ev.target.files[0]) importer(ev.target.files[0]);
  });

  document.addEventListener("keydown", function (ev) {
    if (!session || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if (session.intro) {
      if (ev.key === "Enter") { ev.preventDefault(); commencerExercices(); }
      return;
    }
    if (ev.key === "Enter" && ev.target.getAttribute("data-action") === "ecouter-phrase") return; // Entrée active le bouton
    if (session.repondu) {
      if (ev.key === "Enter") { ev.preventDefault(); suivant(); }
      return;
    }
    if (ev.target.tagName === "TEXTAREA" && ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); validerDictee(); return; }
    if (ev.target.tagName === "INPUT" || ev.target.tagName === "TEXTAREA") return; // la saisie gère elle-même « Entrée »
    var q = session.file[session.index];
    var n = Number(ev.key);
    if (q.options && n >= 1 && n <= q.options.length) repondre(n - 1 === q.bonne, { option: n - 1 });
    if (q.mode === "repere" && (ev.key === "0" || ev.key.toLowerCase() === "a")) repondre(!q.analyse.aUneFaute, { aucune: true });
  });

  function exporter() {
    telechargerJson("projet-plume-progression-" + aujourdhui() + ".json", etat);
  }

  // Dans l'application Android, le téléchargement d'un Blob est impossible :
  // le pont PlumeAndroid ouvre le sélecteur « Enregistrer sous » du système.
  function telechargerJson(nom, donnees) {
    var texte = JSON.stringify(donnees, null, 2);
    if (window.PlumeAndroid) return window.PlumeAndroid.enregistrer(nom, texte);
    var blob = new Blob([texte], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nom;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }

  function importer(fichier) {
    var lecteur = new FileReader();
    lecteur.onload = function () {
      try {
        etat = normaliserEtat(JSON.parse(lecteur.result)); sauver(); router();
        window.alert("Progression importée.");
      } catch (err) {
        window.alert("Ce fichier n'est pas une sauvegarde du Projet Plume valide.");
      }
    };
    lecteur.readAsText(fichier);
  }

  /* ---------- Navigation ---------- */
  function naviguer(href, remplacer) {
    if (href !== location.pathname) history[remplacer ? "replaceState" : "pushState"](null, "", href);
    router();
  }

  function router() {
    var chemin = decodeURIComponent(location.pathname).replace(/\.html$/, "");
    var parts = chemin.split("/").filter(Boolean);
    envoyerCompteur(session, false);
    session = null;
    if (lectureVocale()) window.speechSynthesis.cancel();
    switch (parts[0]) {
      case "cours": return parts[1] ? vueCategorie(parts[1]) : vueCours(false);
      case "fle": return vueFle(parts[1], parts[2] === "plus-loin");
      case "regle": return vueRegle(parts[1], parts[2] === "plus-loin");
      case "regles": return parts[1] ? vueRegle(parts[1]) : vueCours(true);
      case "reviser": return vueReviser();
      case "progres": return vueProgres();
      case "projet": case "apropos": return vueProjet();
      case "contact": return parts[1] === "merci" ? vuePage("merci", "projet") : parts[1] === "erreur" ? vuePage("erreurEnvoi", "projet") : vueContact();
      case "chiffres": return vueChiffres();
      case "relecture": return vueRelecture(parts[1]);
      case "session":
        if (parts[1] === "categorie" || parts[1] === "sous") return demarrerSession(parts[1], parts[2]);
        if (parts[2] === "avance") return demarrerSession("avance", parts[1]);
        return demarrerSession("regle", parts[1]);
      case "revisions": return demarrerSession("revisions");
      case "erreurs": return demarrerSession("erreurs");
      case "test": return demarrerSession("test");
      case "dictee": return demarrerSession("dictee");
      case "bilan": return demarrerSession("bilan");
      default: return vueAccueil();
    }
  }

  // Anciens liens « #/… » : on les convertit vers les nouvelles adresses.
  if (/^#\//.test(location.hash)) history.replaceState(null, "", location.hash.slice(1));

  window.addEventListener("popstate", router);
  router();

  // Mode hors ligne (uniquement quand le site est servi en http/https ;
  // inutile dans l'application Android, qui embarque déjà tout le site).
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && !window.PlumeAndroid) {
    navigator.serviceWorker.register("/sw.js").catch(function () { /* sans gravité */ });
  }
})();
