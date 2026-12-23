/*
 * Projet Plume — organisation du site (licence CC BY-SA 4.0)
 *
 * Ce fichier décide comment les règles sont rangées et présentées.
 * Il ne contient aucun exercice : on peut réorganiser librement sans
 * toucher à la progression des utilisateurs (les identifiants des règles
 * ne changent pas).
 *
 * - categories : catégories → sous-catégories → identifiants de règles
 * - niveaux    : niveaux disponibles (filtre et étiquette). Le niveau de chaque
 *               règle est écrit dans son fichier : « Niveau : lycée ».
 * - parcours   : ordre conseillé (bouton « Continuer » de l'accueil)
 * - liens      : règles liées entre elles (affichées en bas de la fiche ;
 *                le lien est automatiquement réciproque)
 */
window.PLUME_STRUCTURE = {
  niveaux: [
    { id: "college", titre: "Collège" },
    { id: "lycee", titre: "Lycée" },
    { id: "superieur", titre: "Supérieur" }
  ],

  categories: [
    {
      id: "homophones",
      titre: "Homophones",
      icone: '<path d="M7 9a5 5 0 0 1 10 0c0 3-2.2 4-3.2 5.7-.8 1.4-.6 4.3-3.3 4.3A2.6 2.6 0 0 1 8 17.5"/><path d="M10 9.5a2 2 0 0 1 4 0c0 1.5-1.6 1.8-1.8 3.2"/>',
      description: "Des mots qui se prononcent pareil mais ne s'écrivent pas pareil.",
      sous: [
        { id: "homophones-classiques", titre: "Les classiques",
          regles: ["a-a", "et-est", "on-ont", "son-sont", "ou-ou", "la-la", "leur-leurs", "peu-peut", "ca-sa", "mes-mais-met", "pres-pret", "ma-m-a", "cet-cette", "a-as-es-est", "or-cour-verre", "soi-soit-fois", "des-des-des", "mal-male-malle", "vin-vain-vingt", "pere-paire-pair"] },
        { id: "homophones-grammaticaux", titre: "Homophones grammaticaux",
          regles: ["infinitif-participe", "e-er-ez-ait", "ce-se-ces-ses", "quel-quelle-qu-elle", "futur-conditionnel", "quelque-quel-que", "quand-quant", "plutot-plus-tot", "sais-sait", "ai-ais", "si-s-y", "ni-n-y", "sans-s-en", "ce-ceux", "parce-que", "notre-notre", "quoique", "davantage", "homophones-rares", "dans-tant", "sitot-bientot"] }
      ]
    },
    {
      id: "accords",
      titre: "Accords",
      icone: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
      description: "Accorder le participe passé, le verbe et les mots variables.",
      sous: [
        { id: "accords-base", titre: "Les bases",
          regles: ["accord-gn", "attribut-sujet", "feminin", "accord-sujet-verbe", "pluriel-noms", "noms-composes", "chaque-chacun", "cest-ce-sont"] },
        { id: "participe-passe", titre: "Participe passé",
          regles: ["pp-etre-avoir", "pp-cod-avant", "pp-pronominaux", "pp-infinitif", "pp-couter-valoir", "pp-cas-difficiles", "pp-seul", "passif"] },
        { id: "autres-accords", titre: "Autres accords",
          regles: ["tout", "vingt-cent-mille", "couleurs", "demi-nu", "accords-sujet-delicats", "participe-present-adjectif", "meme", "accord-on-vous", "adjectif-adverbe", "aucun-nul", "participes-invariables", "sujets-coordonnes", "tel-tel-que", "accord-possible", "adjectifs-composes", "noms-collectifs", "noms-double-genre", "quelque-chose-personne", "millier-ordinaux", "pluriel-etrangers", "complement-nom"] }
      ]
    },
    {
      id: "conjugaison",
      titre: "Conjugaison",
      icone: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>',
      description: "Les trois groupes, les formes des verbes et le choix du mode.",
      sous: [
        { id: "bases-conjugaison", titre: "Les bases : les trois groupes",
          regles: ["conj-groupes", "conj-base-present", "tu-s", "verbes-cer-ger", "conj-base-imparfait", "conj-base-futur"] },
        { id: "temps-composes", titre: "Temps composés",
          regles: ["pc-auxiliaire", "pronominaux-conj", "pp-terminaison", "pqp-futur-anterieur", "conditionnel-passe", "subjonctif-passe"] },
        { id: "formes-verbes", titre: "Formes pièges",
          regles: ["conj-present", "conj-futur", "conj-subjonctif", "conj-imperatif", "imperatif-pronoms", "ier-yer-gner", "conj-passe-simple", "subjonctif-imparfait", "conj-participe", "indre-soudre", "verbes-defectifs"] },
        { id: "choisir-mode", titre: "Choisir le mode",
          regles: ["pc-imparfait", "imparfait-passe-simple", "modes-conjonctions", "concordance-temps"] }
      ]
    },
    {
      id: "orthographe-usage",
      titre: "Orthographe d'usage",
      icone: '<path d="M5 20 11 7h2l6 13"/><path d="M7.4 15h9.2"/><path d="m11.5 4 2.5-1.5"/>',
      description: "L'orthographe des mots eux-mêmes : lettres doubles, accents, terminaisons.",
      sous: [
        { id: "lettres", titre: "Lettres et accents",
          regles: ["consonnes-doubles", "m-devant-mbp", "son-s", "son-g-j", "son-k", "son-f", "son-an", "son-in", "son-o", "son-e", "trema", "prefixes-in", "accents", "accent-circonflexe", "rectifications-1990", "du-du", "mots-invariables", "mots-difficiles"] },
        { id: "terminaisons", titre: "Terminaisons",
          regles: ["noms-ee-te", "noms-ie-ue", "oir-oire", "eur-eure", "ail-aille", "lettres-muettes", "tion-sion", "amment-emment", "ance-ence"] },
        { id: "majuscules-traits", titre: "Majuscules et trait d'union",
          regles: ["majuscules", "majuscules-accentuees", "trait-union", "elision"] }
      ]
    },
    {
      id: "grammaire",
      titre: "Grammaire",
      icone: '<rect x="9" y="3.5" width="6" height="4.5" rx="1"/><rect x="3" y="16" width="6" height="4.5" rx="1"/><rect x="15" y="16" width="6" height="4.5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
      description: "Comprendre la phrase pour bien écrire : sujet, compléments, pronoms.",
      sous: [
        { id: "fonctions", titre: "Les compléments",
          regles: ["classes-mots", "cod-coi", "en-y", "constructions-verbes", "prepositions"] },
        { id: "pronoms-relatifs", titre: "Pronoms relatifs",
          regles: ["dont-que", "pronoms-relatifs", "subordonnees"] },
        { id: "phrase", titre: "La phrase",
          regles: ["negation-ne", "interrogation-indirecte", "discours-indirect", "virgule", "deux-points", "points-suspension", "guillemets", "espaces-ponctuation"] }
      ]
    },
    {
      id: "bien-ecrire",
      titre: "Bien écrire",
      icone: '<path d="M20 4C13 4 8 8 6.5 15L5 20"/><path d="M6.5 15H12c4.5-.8 7.5-5 8-11"/><path d="M10 11h5"/>',
      description: "Les tournures fautives et les mots qu'on confond.",
      sous: [
        { id: "usage", titre: "Usage et vocabulaire",
          regles: ["constructions-fautives", "pleonasmes", "barbarismes", "anglicismes", "paronymes", "paronymes-2", "genre-noms", "voir-voire", "cense-sense", "registres-langue", "mots-liaison"] },
        { id: "ecrits-professionnels", titre: "Écrits professionnels",
          regles: ["ecrits-pro", "tournures-critiquees", "abreviations", "dates-nombres"] }
      ]
    }
  ],

  // Les bases (collège) ouvrent le parcours ; le test de positionnement
  // les valide d'emblée pour ceux qui les maîtrisent.
  parcours: [
    "a-a", "et-est", "on-ont", "son-sont", "ou-ou", "la-la", "leur-leurs", "peu-peut",
    "ca-sa", "sais-sait", "mes-mais-met", "pres-pret", "ma-m-a", "cet-cette", "a-as-es-est", "accord-gn", "attribut-sujet", "accord-sujet-verbe", "pluriel-noms", "feminin", "chaque-chacun", "tu-s", "verbes-cer-ger", "pc-auxiliaire", "pc-imparfait", "pronominaux-conj", "pp-terminaison", "classes-mots", "cod-coi", "consonnes-doubles", "m-devant-mbp", "son-s", "son-g-j", "son-k", "son-f", "son-an", "son-in", "son-o", "son-e", "ail-aille", "trema", "or-cour-verre", "dans-tant", "soi-soit-fois", "des-des-des", "mal-male-malle", "vin-vain-vingt", "pere-paire-pair", "noms-ee-te", "noms-ie-ue", "oir-oire", "eur-eure", "lettres-muettes", "tion-sion", "mots-invariables", "mots-liaison", "accents",
    "conj-groupes", "conj-base-present", "conj-base-imparfait", "conj-base-futur", "e-er-ez-ait", "pqp-futur-anterieur", "imparfait-passe-simple", "en-y", "majuscules-accentuees",
    "infinitif-participe", "ce-se-ces-ses", "si-s-y", "ni-n-y", "sans-s-en", "ce-ceux", "quel-quelle-qu-elle", "pp-etre-avoir",
    "conj-present", "indre-soudre", "futur-conditionnel", "conj-futur", "pp-cod-avant",
    "tout", "noms-composes", "meme", "accord-on-vous", "adjectif-adverbe", "aucun-nul", "quelque-chose-personne", "pp-seul", "passif", "prepositions", "deux-points", "ier-yer-gner", "conj-imperatif", "imperatif-pronoms", "vingt-cent-mille", "millier-ordinaux", "complement-nom", "couleurs", "demi-nu", "amment-emment", "ance-ence", "dont-que", "cest-ce-sont", "negation-ne", "trait-union", "elision", "prefixes-in", "majuscules", "conditionnel-passe", "ai-ais", "du-du", "parce-que", "notre-notre", "interrogation-indirecte", "mots-difficiles", "pronoms-relatifs", "subordonnees", "discours-indirect", "virgule", "points-suspension", "guillemets", "registres-langue", "concordance-temps", "constructions-verbes", "conj-subjonctif", "subjonctif-passe",
    "accords-sujet-delicats", "modes-conjonctions", "pp-pronominaux", "quelque-quel-que",
    "quand-quant", "plutot-plus-tot", "sitot-bientot", "quoique", "davantage", "voir-voire", "cense-sense", "participe-present-adjectif", "pp-infinitif", "conj-participe", "conj-passe-simple",
    "constructions-fautives", "paronymes", "pp-couter-valoir", "participes-invariables", "sujets-coordonnes", "subjonctif-imparfait", "genre-noms", "paronymes-2", "tel-tel-que", "pleonasmes", "accord-possible", "pp-cas-difficiles", "adjectifs-composes", "tournures-critiquees", "anglicismes", "barbarismes", "ecrits-pro", "noms-collectifs", "accent-circonflexe", "homophones-rares", "noms-double-genre", "abreviations", "dates-nombres", "verbes-defectifs", "rectifications-1990", "espaces-ponctuation", "pluriel-etrangers"
  ],

  liens: {
    "son-an": ["m-devant-mbp", "amment-emment", "ance-ence"],
    "son-in": ["m-devant-mbp", "son-an"],
    "son-o": ["accent-circonflexe", "pluriel-noms"],
    "son-e": ["accents", "ai-ais"],
    "des-des-des": ["du-du", "ce-se-ces-ses"],
    "mal-male-malle": ["homophones-rares", "accent-circonflexe"],
    "vin-vain-vingt": ["vingt-cent-mille", "son-in"],
    "pere-paire-pair": ["homophones-rares", "son-e"],
    "complement-nom": ["accord-gn", "pluriel-noms", "noms-composes"],
    "pc-imparfait": ["imparfait-passe-simple", "pc-auxiliaire"],
    "mots-liaison": ["parce-que", "mes-mais-met", "dont-que"],
    "soi-soit-fois": ["sais-sait", "homophones-rares"],
    "son-k": ["son-s", "son-g-j"],
    "son-f": ["consonnes-doubles", "son-k"],
    "oir-oire": ["genre-noms", "noms-ie-ue"],
    "eur-eure": ["feminin", "noms-ie-ue"],
    "noms-ie-ue": ["noms-ee-te", "lettres-muettes"],
    "ance-ence": ["amment-emment", "participe-present-adjectif"],
    "pluriel-etrangers": ["pluriel-noms", "rectifications-1990"],
    "e-er-ez-ait": ["infinitif-participe", "pp-etre-avoir", "conj-base-imparfait"],
    "classes-mots": ["adjectif-adverbe", "mots-invariables"],
    "subordonnees": ["pronoms-relatifs", "modes-conjonctions"],
    "discours-indirect": ["concordance-temps", "interrogation-indirecte"],
    "millier-ordinaux": ["vingt-cent-mille", "noms-collectifs", "abreviations"],
    "rectifications-1990": ["accent-circonflexe", "trema", "vingt-cent-mille"],
    "espaces-ponctuation": ["deux-points", "guillemets"],
    "guillemets": ["deux-points", "majuscules"],
    "points-suspension": ["abreviations"],
    "quelque-chose-personne": ["genre-noms", "accord-gn"],
    "registres-langue": ["constructions-fautives", "ecrits-pro"],
    "dans-tant": ["sans-s-en"],
    "sitot-bientot": ["plutot-plus-tot"],
    "or-cour-verre": ["homophones-rares"],
    "son-g-j": ["son-s", "verbes-cer-ger"],
    "ail-aille": ["genre-noms"],
    "trema": ["accents", "accent-circonflexe"],
    "indre-soudre": ["conj-present", "conj-participe"],
    "verbes-defectifs": ["pp-couter-valoir"],
    "noms-collectifs": ["accords-sujet-delicats", "sujets-coordonnes"],
    "accent-circonflexe": ["accents", "du-du"],
    "homophones-rares": ["paronymes-2"],
    "noms-double-genre": ["genre-noms"],
    "abreviations": ["majuscules", "ecrits-pro"],
    "dates-nombres": ["vingt-cent-mille", "abreviations"],
    "accord-possible": ["accord-gn"],
    "pp-cas-difficiles": ["pp-cod-avant"],
    "adjectifs-composes": ["couleurs", "demi-nu"],
    "tournures-critiquees": ["constructions-fautives", "ecrits-pro"],
    "anglicismes": ["paronymes"],
    "barbarismes": ["constructions-fautives"],
    "pp-seul": ["pp-etre-avoir", "participes-invariables"],
    "passif": ["pp-etre-avoir"],
    "prepositions": ["constructions-fautives"],
    "en-y": ["cod-coi", "constructions-verbes"],
    "majuscules-accentuees": ["majuscules", "accents"],
    "deux-points": ["virgule"],
    "pleonasmes": ["constructions-fautives"],
    "ier-yer-gner": ["conj-base-imparfait", "conj-subjonctif"],
    "a-as-es-est": ["et-est", "a-a", "conj-subjonctif"],
    "attribut-sujet": ["accord-gn", "adjectif-adverbe"],
    "lettres-muettes": ["pluriel-noms"],
    "prefixes-in": ["consonnes-doubles", "m-devant-mbp"],
    "aucun-nul": ["chaque-chacun"],
    "tel-tel-que": ["quelque-quel-que"],
    "pp-couter-valoir": ["pp-cod-avant"],
    "participes-invariables": ["pp-etre-avoir"],
    "sujets-coordonnes": ["accords-sujet-delicats", "accord-sujet-verbe"],
    "genre-noms": ["accord-gn", "cet-cette"],
    "paronymes-2": ["paronymes"],
    "subjonctif-imparfait": ["conj-passe-simple", "concordance-temps"],
    "pqp-futur-anterieur": ["conditionnel-passe", "concordance-temps"],
    "imparfait-passe-simple": ["conj-passe-simple", "ai-ais"],
    "subjonctif-passe": ["conj-subjonctif", "modes-conjonctions"],
    "imperatif-pronoms": ["conj-imperatif", "trait-union"],
    "pronominaux-conj": ["pc-auxiliaire", "pp-pronominaux"],
    "son-s": ["verbes-cer-ger"],
    "mots-invariables": ["mots-difficiles"],
    "elision": ["trait-union", "si-s-y"],
    "feminin": ["accord-gn"],
    "noms-composes": ["pluriel-noms", "trait-union"],
    "chaque-chacun": ["accord-sujet-verbe"],
    "accord-on-vous": ["pp-etre-avoir", "on-ont"],
    "meme": ["tout"],
    "voir-voire": ["paronymes"],
    "cense-sense": ["paronymes"],
    "quoique": ["quelque-quel-que"],
    "ce-ceux": ["ce-se-ces-ses"],
    "cet-cette": ["ce-se-ces-ses"],
    "du-du": ["accents"],
    "ni-n-y": ["negation-ne"],
    "si-s-y": ["ce-se-ces-ses", "interrogation-indirecte"],
    "sans-s-en": ["ce-se-ces-ses"],
    "mes-mais-met": ["ce-se-ces-ses"],
    "concordance-temps": ["futur-conditionnel", "conditionnel-passe"],
    "pronoms-relatifs": ["dont-que", "ou-ou"],
    "constructions-verbes": ["cod-coi", "constructions-fautives"],
    "virgule": ["accord-sujet-verbe"],
    "sais-sait": ["ce-se-ces-ses"],
    "ai-ais": ["futur-conditionnel", "conj-base-imparfait"],
    "pp-terminaison": ["conj-participe", "infinitif-participe"],
    "verbes-cer-ger": ["conj-base-present"],
    "mots-difficiles": ["constructions-fautives"],
    "ca-sa": ["ce-se-ces-ses"],
    "cod-coi": ["pp-cod-avant", "leur-leurs", "dont-que"],
    "conditionnel-passe": ["futur-conditionnel"],
    "negation-ne": ["on-ont"],
    "trait-union": ["peu-peut", "vingt-cent-mille"],
    "tu-s": ["conj-imperatif"],
    "accord-gn": ["couleurs", "pluriel-noms"],
    "accord-sujet-verbe": ["accords-sujet-delicats", "leur-leurs"],
    "pc-auxiliaire": ["pp-etre-avoir"],
    "dont-que": ["constructions-fautives"],
    "a-a": ["et-est", "la-la"],
    "et-est": ["son-sont"],
    "on-ont": ["son-sont"],
    "ou-ou": ["la-la"],
    "peu-peut": ["a-a"],
    "pp-cod-avant": ["pp-etre-avoir", "pp-pronominaux", "pp-infinitif"],
    "pp-pronominaux": ["pp-infinitif"],
    "futur-conditionnel": ["conj-futur"],
    "conj-base-present": ["conj-present"],
    "conj-base-futur": ["conj-futur"],
    "conj-base-imparfait": ["conj-passe-simple"],
    "modes-conjonctions": ["conj-subjonctif"],
    "infinitif-participe": ["conj-participe", "pp-etre-avoir"],
    "quel-quelle-qu-elle": ["quelque-quel-que"],
    "participe-present-adjectif": ["paronymes"],
    "constructions-fautives": ["paronymes"]
  },

  // Règles les plus courantes, proposées en premier sur la page Relecture.
  relecturePriorite: ["a-a", "et-est", "on-ont", "son-sont", "ou-ou", "la-la", "leur-leurs", "peu-peut", "ca-sa", "ce-se-ces-ses",
    "mes-mais-met", "sais-sait", "quand-quant", "quel-quelle-qu-elle", "e-er-ez-ait", "infinitif-participe", "accord-sujet-verbe",
    "accord-gn", "pp-etre-avoir", "tu-s"],

  // Mots tapés dans la recherche qui ne figurent pas dans le titre ni le résumé
  // de la règle (fautes courantes comprises). Expressions séparées par « ; ».
  motsCles: {
    "a-a": "accent sur le a",
    "e-er-ez-ait": "er ou é ; é ou er ; ez ou er ; terminaison en é",
    "infinitif-participe": "er ou é ; é ou er",
    "peu-peut": "peut-être ; peut être ; un petit peu",
    "trait-union": "tiret ; peut être ; c'est à dire",
    "ce-se-ces-ses": "c'est ou s'est ; ces ou ses ; ce ou se",
    "ca-sa": "cédille",
    "son-s": "cédille",
    "accent-circonflexe": "chapeau ; tâche ou tache",
    "elision": "apostrophe",
    "barbarismes": "comme même ; croivent ; pécunier",
    "constructions-fautives": "aller au coiffeur ; pallier à ; se rappeler de ; au jour d'aujourd'hui",
    "mots-invariables": "aujourd'hui",
    "mots-difficiles": "connexion ; dilemme ; langage ; parmi ; malgré ; accueil",
    "conditionnel-passe": "si j'aurais ; j'aurais su",
    "modes-conjonctions": "après que ; bien que ; avant que ; pour que",
    "quoique": "bien que ; quelle que soit",
    "quelque-quel-que": "quelle que soit ; quel que soit ; quelque soit",
    "voir-voire": "voire même",
    "interrogation-indirecte": "est-ce que",
    "participes-invariables": "ci-joint ; ci-jointe ; pièce jointe",
    "ecrits-pro": "courriel ; mail ; lettre ; cordialement ; veuillez agréer",
    "vingt-cent-mille": "chiffres ; quatre-vingts ; nombres en lettres",
    "pp-etre-avoir": "accord du participe passé ; auxiliaire",
    "pp-pronominaux": "accord du participe passé ; s'est ; se sont",
    "pp-cod-avant": "accord du participe passé ; complément d'objet direct",
    "cod-coi": "complément d'objet direct ; complément d'objet indirect",
    "pc-auxiliaire": "passé composé",
    "prepositions": "en vélo ; à vélo"
  }
};
