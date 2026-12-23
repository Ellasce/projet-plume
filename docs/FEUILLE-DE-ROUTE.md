# Feuille de route du contenu

Liste des règles à créer, établie d'après les programmes du collège et du lycée et les difficultés les plus courantes de l'orthographe française.

Chaque règle se crée en suivant [la procédure](PROCEDURE-CREATION-REGLE.md). Quand une règle est en ligne, on coche sa case et on indique son identifiant.

**Priorité** : 🔴 erreur très fréquente, à faire en premier · 🟠 importante · 🟢 approfondissement.
**Niveau** : collège · lycée · supérieur. Répartition revue le 17 novembre 2026 : les notions simples sont au collège, le supérieur est réservé aux vraies difficultés (accords rares, langue soutenue, vocabulaire précis).

## Ordre conseillé

1. Les 🔴 du collège en homophones et en accords (et / est, on / ont, son / sont, ou / où, leur / leurs, accord sujet-verbe, pluriel des noms) : les erreurs les plus fréquentes, même chez les adultes.
2. Le passé composé, ainsi que le COD et le COI : ils débloquent toute la partie participe passé.
3. L'orthographe d'usage (consonnes doubles, accents, -amment / -emment, majuscules, trait d'union) : la catégorie entièrement absente.
4. La ponctuation, puis les règles 🟢.

## Déjà réalisées (367 règles, 6356 exercices)

Tableau mis à jour par `python -I outils/tableau_regles.py`. Toutes les phrases sont originales ; les conjugaisons sont vérifiées avec Verbiste.

### Collège (204 règles)

| Règle | Identifiant | Exercices (socle + avancés) |
|---|---|---|
| -ai ou -ais à la fin des verbes | `ai-ais` | 11 + 8 |
| -ail ou -aille, -eil ou -eille, -euil ou -euille | `ail-aille` | 11 + 6 |
| a ou as, es ou est, ai, aie ou ait | `a-as-es-est` | 11 + 6 |
| a ou à | `a-a` | 10 + 23 |
| air, aire, ère | `air-aire-ere` | 11 + 6 |
| Aller à tous les temps : je vais, j'irai, que j'aille | `conj-aller` | 11 + 6 |
| an ou année, jour ou journée, matin ou matinée | `an-annee` | 11 + 6 |
| ancre, encre | `ancre-encre` | 11 + 6 |
| auteur, hauteur | `auteur-hauteur` | 11 + 6 |
| Avec « tu », toujours un s | `tu-s` | 11 + 9 |
| balle, bal | `balle-bal` | 11 + 6 |
| bon, bond | `bon-bond` | 11 + 6 |
| bout, boue, bous | `bout-boue-bous` | 11 + 6 |
| c'est ou ce sont | `cest-ce-sont` | 11 + 8 |
| canne, cane | `canne-cane` | 11 + 6 |
| ce ou ceux | `ce-ceux` | 11 + 7 |
| ce, cet ou cette | `cet-cette` | 11 + 8 |
| Ce, se, ces, ses, c'est, s'est | `ce-se-ces-ses` | 10 + 8 |
| cerf, serre, sert | `cerf-serre-sert` | 11 + 6 |
| champ, chant | `champ-chant` | 11 + 6 |
| chaque ou chacun | `chaque-chacun` | 11 + 6 |
| chaud, chaux, show | `chaud-chaux` | 11 + 6 |
| cher, chair, chaire | `cher-chair` | 11 + 6 |
| chêne, chaîne | `chene-chaine` | 11 + 6 |
| COD et COI | `cod-coi` | 11 + 8 |
| col, colle | `col-colle` | 11 + 6 |
| Comparatif et superlatif : plus grand, le meilleur, le pire | `comparatif-superlatif` | 11 + 6 |
| Conjuguer les verbes pronominaux | `pronominaux-conj` | 11 + 6 |
| Connaître, naître, paraître, plaire : le î devant t | `conj-connaitre` | 11 + 6 |
| cou, coup, coût | `cou-coup-cout` | 11 + 6 |
| croix, croit, croît | `croix-croit` | 11 + 6 |
| cygne, signe | `cygne-signe` | 11 + 6 |
| dans ou d'en, tant ou temps, quelquefois ou quelques fois | `dans-tant` | 11 + 6 |
| danse, dense | `danse-dense` | 11 + 6 |
| date, datte | `date-datte` | 11 + 6 |
| des, dès, dés | `des-des-des` | 11 + 6 |
| Deux mots, deux genres : le livre / la livre, le tour / la tour | `mots-deux-genres` | 11 + 6 |
| donc, dont, don | `donc-dont-don` | 11 + 6 |
| Doubler ou non la consonne | `consonnes-doubles` | 11 + 8 |
| Du langage des messages au français écrit : slt, jsp, pk | `langage-messages` | 11 + 6 |
| du ou dû, sur ou sûr, mur ou mûr | `du-du` | 11 + 8 |
| du, de la, des ou de | `de-du-des` | 11 + 6 |
| et ou est | `et-est` | 11 + 8 |
| Faire et dire : vous faites, vous dites, ils font | `conj-faire-dire` | 11 + 6 |
| fait, fête, faîte | `fait-fete-faite` | 11 + 6 |
| faut, faux | `faut-faux` | 11 + 6 |
| fin, faim | `fin-faim` | 11 + 6 |
| foret, forêt | `foret-bois` | 11 + 6 |
| Futur ou conditionnel : -rai ou -rais | `futur-conditionnel` | 10 + 7 |
| Futur proche et passé récent : je vais partir, je viens d'arriver | `futur-proche` | 11 + 6 |
| Imparfait ou passé simple dans un récit | `imparfait-passe-simple` | 11 + 6 |
| Infinitif ou participe passé : -er, -é, -ez | `infinitif-participe` | 11 + 10 |
| Juxtaposition, coordination, subordination | `juxtaposition-coordination` | 11 + 6 |
| L'accord dans le groupe nominal | `accord-gn` | 11 + 8 |
| L'accord de l'attribut du sujet | `attribut-sujet` | 11 + 6 |
| L'accord du verbe avec son sujet | `accord-sujet-verbe` | 11 + 8 |
| L'imparfait | `conj-base-imparfait` | 8 + 10 |
| L'impératif, les bases : mange, finis, prends | `conj-base-imperatif` | 11 + 6 |
| L'inversion dans la question : viens-tu ? parle-t-il ? | `question-inversion` | 11 + 6 |
| L'ordre des pronoms : je le lui donne, il me l'a dit | `ordre-pronoms` | 11 + 6 |
| L'élision : l', qu', jusqu'à, presqu'île | `elision` | 11 + 6 |
| La fin de la phrase : . ? ! | `ponctuation-fin` | 11 + 6 |
| La finale -um : album, aluminium, maximum | `finale-um` | 11 + 6 |
| La lettre y : stylo, voyage, mystère | `lettre-y` | 11 + 6 |
| La négation : ne pas oublier « ne » | `negation-ne` | 11 + 8 |
| la, l'a ou là | `la-la` | 13 + 8 |
| lait, laid, laie | `lait-laid` | 11 + 6 |
| Le conditionnel présent : je chanterais, il finirait | `conj-base-conditionnel` | 11 + 6 |
| Le futur simple | `conj-base-futur` | 9 + 10 |
| Le féminin des noms et des adjectifs | `feminin` | 11 + 7 |
| Le passé simple : il chanta, il finit, il eut | `conj-base-passe-simple` | 11 + 6 |
| Le pluriel des noms | `pluriel-noms` | 11 + 8 |
| Le présent des trois groupes | `conj-base-present` | 10 + 10 |
| Le son « an » : an, en, am, em | `son-an` | 11 + 6 |
| Le son « eu » : eu, œu, ue | `son-eu` | 11 + 6 |
| Le son « f » : f, ff, ph | `son-f` | 11 + 6 |
| Le son « g » et le son « j » : g, gu, ge | `son-g-j` | 11 + 6 |
| Le son « in » : in, ain, ein, un | `son-in` | 11 + 6 |
| Le son « k » : c, qu, k, ch, cc | `son-k` | 11 + 6 |
| Le son « o » : o, au, eau | `son-o` | 11 + 6 |
| Le son « oi » en fin de mot : croix, noix, droit, doigt, loi | `oi-oix-oie` | 11 + 6 |
| Le son « s » : s, ss, c, ç, sc | `son-s` | 11 + 6 |
| Le son « z » : s ou z | `son-z` | 11 + 6 |
| Le son « è » : è, ê, ai, ei, et | `son-e` | 11 + 6 |
| Le son « è » en fin de nom : palais, forêt, monnaie, bonnet | `noms-son-e-final` | 11 + 6 |
| Le son « é » en fin de verbe : -é, -ée, -er, -ez, -ait, -ais | `e-er-ez-ait` | 11 + 6 |
| Le subjonctif présent, les bases : que je chante, que je finisse | `conj-base-subjonctif` | 11 + 6 |
| Le t qui se prononce « s » | `ti-prononce-s` | 11 + 6 |
| Le trait d'union | `trait-union` | 11 + 8 |
| Le tréma : naïf, maïs, Noël | `trema` | 11 + 6 |
| Les accents : é, è, ê | `accents` | 11 + 8 |
| Les accents sur les majuscules : À, É, Ç | `majuscules-accentuees` | 11 + 6 |
| Les adverbes en -ment | `adverbes-ment` | 11 + 6 |
| Les classes de mots : nom, verbe, adjectif, adverbe… | `classes-mots` | 11 + 6 |
| Les compléments circonstanciels : où, quand, comment, pourquoi | `complements-circonstanciels` | 11 + 6 |
| Les contraires : grand et petit, honnête et malhonnête | `contraires` | 11 + 6 |
| Les déterminants : le, mon, ce, quelques | `determinants` | 11 + 6 |
| Les expressions figurées courantes : avoir un poil dans la main | `expressions-figurees` | 11 + 6 |
| Les familles de mots : terre, terrain, enterrer | `familles-mots` | 11 + 6 |
| Les lettres muettes en fin de mot | `lettres-muettes` | 11 + 6 |
| Les majuscules | `majuscules` | 11 + 8 |
| Les mots avec un h : heure, thé, rythme | `lettre-h` | 11 + 6 |
| Les mots commençant par ac-, af-, ap-, at- | `debut-ac-af-ap` | 11 + 6 |
| Les mots de liaison : car, donc, mais, pourtant, ensuite | `mots-liaison` | 11 + 6 |
| Les mots en -cien, -tien, -sien | `cien-tien-sien` | 11 + 6 |
| Les mots en -ice et -isse : service, saucisse | `ice-isse` | 11 + 6 |
| Les mots en -ile, -il et -ille | `ile-il-ille` | 11 + 6 |
| Les mots en -ique et -ic : musique, public | `ique-ic` | 11 + 6 |
| Les mots en -tion, -sion, -ssion | `tion-sion` | 11 + 6 |
| Les mots invariables courants | `mots-invariables` | 11 + 6 |
| Les noms en -ment : remerciement, dévouement | `noms-ment` | 11 + 6 |
| Les noms en -é, -ée, -té, -tié | `noms-ee-te` | 11 + 6 |
| Les noms masculins en -ée et -ie : lycée, musée, incendie | `masculins-ee-ie` | 11 + 6 |
| Les pronoms démonstratifs : celui-ci, celle qui, cela | `pronoms-demonstratifs` | 11 + 6 |
| Les pronoms en et y | `en-y` | 11 + 6 |
| Les pronoms personnels : le, lui, leur, eux | `pronoms-personnels` | 11 + 6 |
| Les pronoms possessifs : le mien, les leurs | `pronoms-possessifs` | 11 + 6 |
| Les préfixes et leur sens : re-, pré-, dé-, anti- | `sens-prefixes` | 11 + 6 |
| Les racines grecques : chrono-, photo-, hydro-, -logie | `racines-grecques` | 11 + 6 |
| Les suffixes et leur sens : -able, -eur, -ette, -iste | `sens-suffixes` | 11 + 6 |
| Les synonymes : choisir le mot précis | `synonymes` | 11 + 6 |
| Les trois groupes de verbes | `conj-groupes` | 8 + 8 |
| Les types de phrases : déclarative, interrogative, exclamative, impérative | `types-phrases` | 11 + 6 |
| Les valeurs du présent : vérité générale, habitude, récit | `valeurs-present` | 11 + 6 |
| Les verbes en -éer : il crée, elle est créée | `conj-creer` | 11 + 6 |
| leur ou leurs | `leur-leurs` | 12 + 8 |
| Lire, écrire, boire, rire | `conj-lire-ecrire` | 11 + 6 |
| lis, lit, lie | `lis-lit-lie` | 11 + 6 |
| m devant m, b, p | `m-devant-mbp` | 11 + 6 |
| ma ou m'a, ta ou t'a, mon ou m'ont, ton ou t'ont | `ma-m-a` | 11 + 7 |
| mal, mâle, malle | `mal-male-malle` | 11 + 6 |
| meilleur ou mieux | `meilleur-mieux` | 11 + 6 |
| mer, mère, maire | `mer-mere-maire` | 11 + 6 |
| mes, mais, met ou mets | `mes-mais-met` | 11 + 8 |
| Mettre et battre : je mets, il bat | `conj-mettre-battre` | 11 + 6 |
| moi, mois | `moi-mois` | 11 + 6 |
| mot, maux | `mot-maux` | 11 + 6 |
| mètre, mettre, maître | `metre-mettre-maitre` | 11 + 6 |
| n'est, naît, n'ai | `n-est-nait` | 11 + 6 |
| nez, né | `nez-ne` | 11 + 6 |
| ni ou n'y | `ni-n-y` | 11 + 7 |
| nom, non | `nom-non` | 11 + 6 |
| Noms en -eur : la peur, la couleur (sans e) | `eur-eure` | 11 + 6 |
| Noms en -oir ou -oire | `oir-oire` | 11 + 6 |
| Noms féminins en -ie, -ue, -oue : la sortie, la rue, la joue | `noms-ie-ue` | 11 + 6 |
| on, ont ou on n' | `on-ont` | 11 + 8 |
| or ou hors, cour, cours ou court, vers, vert ou verre | `or-cour-verre` | 11 + 6 |
| ou ou où | `ou-ou` | 12 + 8 |
| pain, pin, peint | `pain-pin-peint` | 11 + 6 |
| parce que ou par ce que | `parce-que` | 11 + 6 |
| Participe passé : pris, fini, dit, mis | `pp-terminaison` | 11 + 8 |
| Participe passé avec être ou avoir | `pp-etre-avoir` | 10 + 7 |
| Partir, sortir, dormir ou finir : deux façons de conjuguer -ir | `conj-partir-finir` | 11 + 6 |
| Passé composé : être ou avoir ? | `pc-auxiliaire` | 11 + 8 |
| Passé composé ou imparfait | `pc-imparfait` | 11 + 6 |
| peu, peut ou peux | `peu-peut` | 12 + 8 |
| Phrase simple ou phrase complexe | `phrase-simple-complexe` | 11 + 6 |
| Phrase verbale ou nominale | `phrase-nominale` | 11 + 6 |
| plaine, pleine | `plaine-pleine` | 11 + 6 |
| Plus-que-parfait et futur antérieur | `pqp-futur-anterieur` | 11 + 6 |
| point, poing | `point-poing` | 11 + 6 |
| pois, poids | `pois-poids` | 11 + 6 |
| porc, port, pore | `porc-port-pore` | 11 + 6 |
| pot, peau | `pot-peau` | 11 + 6 |
| Pouvoir, vouloir, devoir, savoir | `conj-pouvoir-vouloir` | 11 + 6 |
| poêle, poil | `poele-poil` | 11 + 6 |
| prix, pris, prie | `prix-pris-prie` | 11 + 6 |
| près ou prêt | `pres-pret` | 11 + 8 |
| Préférer, céder, espérer : é ou è ? | `conj-preferer` | 11 + 6 |
| prêter ou emprunter, apprendre ou enseigner, louer | `preter-emprunter` | 11 + 6 |
| père, paire, pair, perd | `pere-paire-pair` | 11 + 6 |
| qu'il, qui l' ou qui | `qui-l-qu-il` | 11 + 6 |
| quand, quant ou qu'en | `quand-quant` | 12 + 8 |
| reine, renne, rêne | `reine-renne-rene` | 11 + 6 |
| Relire son texte : une méthode en cinq passages | `relire-texte` | 11 + 6 |
| Remplacer « faire », « avoir », « dire », « il y a » par un verbe précis | `verbes-precis` | 11 + 6 |
| roue, roux | `roue-roux` | 11 + 6 |
| sais, sait, c'est ou s'est | `sais-sait` | 11 + 8 |
| sale, salle | `sale-salle` | 11 + 6 |
| sans ou s'en | `sans-s-en` | 11 + 8 |
| saut, seau, sot, sceau | `saut-seau-sot` | 11 + 6 |
| selle, sel, celle | `selle-sel-celle` | 11 + 6 |
| Sens propre et sens figuré | `propre-figure` | 11 + 6 |
| si, s'y ou ci | `si-s-y` | 11 + 8 |
| soi, soit, soie ; foi, foie, fois | `soi-soit-fois` | 11 + 6 |
| son ou sont | `son-sont` | 12 + 7 |
| tante, tente | `tante-tente` | 11 + 6 |
| tes, t'es, t'ai | `tes-t-es-t-ai` | 11 + 6 |
| toit, toi | `toit-toi` | 11 + 6 |
| tout, tous, toux | `tout-toux` | 11 + 6 |
| Trouver le sujet : qui est-ce qui ? | `trouver-sujet` | 11 + 6 |
| Trouver le verbe et son infinitif | `trouver-verbe` | 11 + 6 |
| vend, vent | `vend-vent` | 11 + 6 |
| Venir et tenir : je viens, je tiendrai | `conj-venir-tenir` | 11 + 6 |
| Verbes en -cer, -ger, -eler, -eter, -yer | `verbes-cer-ger` | 11 + 9 |
| vin, vain, vingt | `vin-vain-vingt` | 11 + 6 |
| voici ou voilà, ceci ou cela | `voici-voila` | 11 + 6 |
| voie, voix, voit | `voie-voix-voit` | 11 + 6 |
| Voir, croire, prévoir : nous voyons, je verrai, je prévoirai | `conj-voir-croire` | 11 + 6 |
| ça ou sa | `ca-sa` | 11 + 7 |
| Écrire un dialogue : tirets, guillemets, incises | `ecrire-dialogue` | 11 + 6 |
| Épithète ou attribut | `epithete-attribut` | 11 + 6 |
| Éviter les répétitions : pronoms et reprises | `eviter-repetitions` | 11 + 6 |
| Être et avoir à tous les temps | `etre-avoir-temps` | 11 + 6 |

### Lycée (116 règles)

| Règle | Identifiant | Exercices (socle + avancés) |
|---|---|---|
| Accords délicats du verbe avec le sujet | `accords-sujet-delicats` | 8 + 6 |
| Acquérir et conquérir : j'acquiers, j'acquerrai, acquis | `conj-acquerir` | 11 + 6 |
| Adjectif ou adverbe : sentir bon, parler fort | `adjectif-adverbe` | 11 + 6 |
| afin, à la fin, à cette fin | `afin-a-fin` | 11 + 6 |
| Alléger une phrase trop longue | `alleger-phrase` | 11 + 6 |
| amande, amende | `amande-amende` | 11 + 6 |
| amener, emmener, apporter, emporter | `amener-apporter` | 11 + 6 |
| Aucun, nul, plusieurs, certains : singulier ou pluriel ? | `aucun-nul` | 11 + 6 |
| autant, au temps, ôtant | `autant-au-temps` | 11 + 6 |
| autel, hôtel | `autel-hotel` | 11 + 6 |
| balade, ballade | `balade-ballade` | 11 + 6 |
| basilic, basilique | `basilic-basilique` | 11 + 6 |
| cahot, chaos | `cahot-chaos` | 11 + 6 |
| censé ou sensé | `cense-sense` | 11 + 6 |
| cire, sire | `cire-sire` | 11 + 6 |
| cœur, chœur | `coeur-choeur` | 11 + 6 |
| d'où, doux | `d-ou-doux` | 11 + 6 |
| davantage ou d'avantage | `davantage` | 11 + 6 |
| de nouveau, à nouveau ou de nouveaux | `de-nouveau` | 11 + 6 |
| demi, mi, semi et nu | `demi-nu` | 11 + 7 |
| dessin, dessein | `dessin-dessein` | 11 + 6 |
| dont ou que | `dont-que` | 11 + 8 |
| décade ou décennie, bimensuel ou bimestriel, second ou deuxième | `second-deuxieme` | 11 + 6 |
| entrain, en train | `entrain-en-train` | 11 + 6 |
| Exprimer le but, l'opposition, la concession | `but-opposition-concession` | 11 + 6 |
| Futur et conditionnel : courrai, enverrai, appellera | `conj-futur` | 8 + 12 |
| hôte, ôte, hotte, haute | `hote-ote-hotte` | 11 + 6 |
| Impératif : va, cueille, aie, veuillez | `conj-imperatif` | 8 + 11 |
| Indicatif ou subjonctif | `modes-conjonctions` | 9 + 9 |
| L'accord avec « on » et le « vous » de politesse | `accord-on-vous` | 11 + 6 |
| L'accord avec « quelque chose », « personne », « rien » | `quelque-chose-personne` | 11 + 6 |
| L'accord des adjectifs de couleur | `couleurs` | 11 + 8 |
| L'apposition | `apposition` | 11 + 6 |
| L'impératif avec des pronoms : donne-le-moi, vas-y | `imperatif-pronoms` | 11 + 6 |
| L'infinitif passé : après avoir fini, sans être venu | `infinitif-passe` | 11 + 6 |
| L'interrogation indirecte | `interrogation-indirecte` | 11 + 8 |
| La concordance des temps | `concordance-temps` | 11 + 8 |
| La construction des verbes : à, de ou rien ? | `constructions-verbes` | 11 + 8 |
| La lettre de motivation | `lettre-motivation` | 11 + 6 |
| La mise en relief : c'est… qui, c'est… que | `mise-en-relief` | 11 + 6 |
| La virgule | `virgule` | 11 + 8 |
| La voix passive | `passif` | 11 + 6 |
| Le complément du nom : singulier ou pluriel ? | `complement-nom` | 11 + 6 |
| Le conditionnel passé : j'aurais dû | `conditionnel-passe` | 11 + 8 |
| Le féminin des noms de métiers | `feminin-metiers` | 11 + 6 |
| Le gérondif : en marchant, en faisant | `gerondif` | 11 + 6 |
| Le participe passé employé seul | `pp-seul` | 11 + 6 |
| Le passé antérieur : quand il eut fini | `passe-anterieur` | 11 + 6 |
| Le pluriel des adjectifs en -al | `pluriel-adjectifs-al` | 11 + 6 |
| Le pluriel des noms composés | `noms-composes` | 11 + 6 |
| Le subjonctif passé : que j'aie fini | `subjonctif-passe` | 11 + 6 |
| Le trait d'union avec les préfixes | `prefixes-trait-union` | 11 + 6 |
| Les adjectifs en -cieux et -tieux | `cieux-tieux` | 11 + 6 |
| Les adjectifs invariables : bon marché, arrière, nature | `adjectifs-invariables` | 11 + 6 |
| Les adverbes en -amment et -emment | `amment-emment` | 11 + 8 |
| Les connecteurs pour argumenter : en revanche, certes, par conséquent | `connecteurs-argumenter` | 11 + 6 |
| Les deux-points et le point-virgule | `deux-points` | 11 + 6 |
| Les expressions souvent déformées : tant qu'à faire, d'ores et déjà | `expressions-deformees` | 11 + 6 |
| Les figures de style : comparaison, métaphore, euphémisme | `figures-style` | 11 + 6 |
| Les guillemets et les citations | `guillemets` | 11 + 6 |
| Les jours : tous les lundis, les lundis soir | `jours-pluriel` | 11 + 6 |
| Les mots en -ciel et -tiel, -cial et -tial | `ciel-tiel` | 11 + 6 |
| Les mots en -gage, -cage et -quage | `gage-cage-quage` | 11 + 6 |
| Les mots en ex-, exc-, exh- | `ex-exc-exh` | 11 + 6 |
| Les mots souvent mal orthographiés | `mots-difficiles` | 11 + 8 |
| Les noms en -ier, -iller et -yer | `illier-iller` | 11 + 6 |
| Les parenthèses et les tirets | `parentheses-tirets` | 11 + 6 |
| Les paronymes, 3e série : attention, intention ; vénéneux, venimeux | `paronymes-3` | 11 + 6 |
| Les phrases avec « si » : si j'avais, je ferais | `si-hypothese` | 11 + 6 |
| Les points de suspension et « etc. » | `points-suspension` | 11 + 6 |
| Les pourcentages et les fractions : 20 % des élèves, la moitié | `accord-pourcentages` | 11 + 6 |
| Les pronoms relatifs : qui, que, où, lequel | `pronoms-relatifs` | 11 + 8 |
| Les préfixes il-, ir-, im- : illégal, irréel, immobile | `prefixes-in` | 11 + 6 |
| Les prépositions : à vélo, en voiture, au Portugal | `prepositions` | 11 + 6 |
| Les racines latines : aqua-, multi-, omni-, -vore | `racines-latines` | 11 + 6 |
| Les registres de langue : familier, courant, soutenu | `registres-langue` | 11 + 6 |
| Les titres d'œuvres et les sigles : italique et majuscules | `titres-sigles` | 11 + 6 |
| Les valeurs du conditionnel : politesse, souhait, information incertaine | `valeurs-conditionnel` | 11 + 6 |
| Millier, dizaine, million et les ordinaux | `millier-ordinaux` | 11 + 6 |
| même ou mêmes | `meme` | 11 + 6 |
| Noms en -ance ou -ence, adjectifs en -ant ou -ent | `ance-ence` | 11 + 6 |
| notre ou nôtre, votre ou vôtre | `notre-notre` | 11 + 7 |
| Nous criions, nous payions, nous gagnions : verbes en -ier, -yer, -gner, -iller | `ier-yer-gner` | 11 + 6 |
| panser, penser | `panser-penser` | 11 + 6 |
| parti, partie, à partir | `parti-partie` | 11 + 6 |
| Participe passé avec avoir : le COD placé avant | `pp-cod-avant` | 9 + 7 |
| Passer du discours direct au discours indirect | `discours-indirect` | 11 + 6 |
| Passé composé ou plus-que-parfait dans un récit | `pc-pqp-recit` | 11 + 6 |
| plainte, plinthe | `plainte-plinthe` | 11 + 6 |
| plan, plant | `plan-plant` | 11 + 6 |
| plutôt ou plus tôt | `plutot-plus-tot` | 12 + 7 |
| Présent : les verbes en -dre, -indre, -soudre, -cre | `conj-present` | 8 + 9 |
| Quel, quelle ou qu'elle | `quel-quelle-qu-elle` | 9 + 7 |
| quoique ou quoi que | `quoique` | 11 + 6 |
| raisonner, résonner | `raisonner-resonner` | 11 + 6 |
| Repérer les propositions subordonnées | `subordonnees` | 11 + 6 |
| Résumer un texte | `resumer-texte` | 11 + 6 |
| S'asseoir : je m'assieds ou je m'assois | `conj-asseoir` | 11 + 6 |
| sain, saint, sein | `sain-saint-sein` | 11 + 6 |
| serein, serin | `serein-serin` | 11 + 6 |
| sitôt ou si tôt, bientôt ou bien tôt | `sitot-bientot` | 11 + 6 |
| statue, statut | `statue-statut` | 11 + 6 |
| Subjonctif présent : que nous croyions, que j'aie | `conj-subjonctif` | 8 + 8 |
| surtout ou sur tout, enfin ou en fin, autour ou au tour | `surtout-sur-tout` | 11 + 6 |
| taux, tôt | `taux-tot` | 11 + 6 |
| Tout, tous, toute, toutes | `tout` | 10 + 7 |
| Un ou deux n : -onnel, -onal, -onner, -oner | `onnel-onal` | 11 + 6 |
| Verbes en -indre et -soudre à tous les temps | `indre-soudre` | 11 + 6 |
| voir ou voire | `voir-voire` | 11 + 6 |
| Vêtir, bouillir, fuir, haïr | `conj-vetir-bouillir` | 11 + 6 |
| « l'un l'autre », « les uns les autres », « l'un et l'autre » | `un-autre` | 11 + 6 |
| « sans » + nom : sans sucre, sans manches | `sans-nom-pluriel` | 11 + 6 |
| « un des… qui » : singulier ou pluriel ? | `un-des-qui` | 11 + 6 |
| Écrire les nombres : vingt, cent, mille | `vingt-cent-mille` | 10 + 6 |
| Écrire un courriel clair : objet, formule, demande | `ecrire-courriel` | 11 + 6 |
| étang, étant, étend | `etang-etant-etend` | 11 + 6 |

### Supérieur (47 règles)

| Règle | Identifiant | Exercices (socle + avancés) |
|---|---|---|
| acquis, acquit | `acquis-acquit` | 11 + 6 |
| cession, session | `cession-session` | 11 + 6 |
| Constructions fautives, barbarismes et pléonasmes | `constructions-fautives` | 8 + 10 |
| Croître et croire : il croît, il croit, crû, cru, accru | `conj-croitre` | 11 + 6 |
| détoner, détonner | `detoner-detonner` | 11 + 6 |
| exaucer, exhausser | `exaucer-exhausser` | 11 + 6 |
| Excepté, vu, passé, compris, ci-joint : avant ou après le nom | `participes-invariables` | 11 + 6 |
| filtre, philtre | `filtre-philtre` | 11 + 6 |
| Homophones moins connus : différend, fonds, repaire, golfe | `homophones-rares` | 11 + 6 |
| héros, héraut | `heros-heraut` | 11 + 6 |
| L'accent circonflexe : quand le garder | `accent-circonflexe` | 11 + 6 |
| L'accord après beaucoup de, peu de, la foule de… | `noms-collectifs` | 11 + 6 |
| L'accord avec des sujets coordonnés : comme, ainsi que, avec, ou | `sujets-coordonnes` | 11 + 6 |
| L'accord de « possible » | `accord-possible` | 11 + 6 |
| Le genre des noms piégeux : un astérisque, une oasis | `genre-noms` | 11 + 6 |
| Le pluriel des sigles, des lettres et des chiffres | `pluriel-sigles` | 11 + 6 |
| Les abréviations : M., Mme, n°, 2e, etc. | `abreviations` | 11 + 6 |
| Les adjectifs composés : nouveau-nés, grandes ouvertes, haut placés | `adjectifs-composes` | 11 + 6 |
| Les anglicismes à éviter | `anglicismes` | 11 + 6 |
| Les barbarismes : formes déformées à éviter | `barbarismes` | 11 + 6 |
| Les espaces autour de la ponctuation | `espaces-ponctuation` | 11 + 6 |
| Les locutions latines : a priori, in extremis, statu quo | `locutions-latines` | 11 + 6 |
| Les noms qui changent de genre : délice, orgue, gens, quelque chose | `noms-double-genre` | 11 + 6 |
| Les paronymes | `paronymes` | 8 + 7 |
| Les paronymes, 2e série : irruption, compréhensif, recouvrer | `paronymes-2` | 11 + 6 |
| Les pléonasmes : monter en haut, sortir dehors | `pleonasmes` | 11 + 6 |
| Les rectifications orthographiques de 1990 | `rectifications-1990` | 11 + 6 |
| Les verbes défectifs : falloir, pleuvoir, gésir, frire | `verbes-defectifs` | 11 + 6 |
| Les écrits professionnels : formules et tournures | `ecrits-pro` | 11 + 6 |
| martyr, martyre | `martyr-martyre` | 11 + 6 |
| palier, pallier | `palier-pallier` | 11 + 6 |
| Participe passé : avec « en », avec le « le » neutre, suivi d'un attribut | `pp-cas-difficiles` | 11 + 6 |
| Participe passé : conclu, inclus, dû | `conj-participe` | 8 + 11 |
| Participe passé : coûter, valoir, courir, peser, vivre et verbes impersonnels | `pp-couter-valoir` | 11 + 6 |
| Participe passé des verbes pronominaux | `pp-pronominaux` | 8 + 8 |
| Participe passé suivi d'un infinitif | `pp-infinitif` | 8 + 7 |
| Participe présent ou adjectif verbal | `participe-present-adjectif` | 8 + 8 |
| Passé simple : il vainquit, il résolut, ils vinrent | `conj-passe-simple` | 8 + 8 |
| Passé simple ou subjonctif imparfait : il fut, qu'il fût | `subjonctif-imparfait` | 11 + 6 |
| Pluriel des mots étrangers et des noms de famille | `pluriel-etrangers` | 11 + 6 |
| Quelque, quelques, quel que | `quelque-quel-que` | 8 + 8 |
| satire, satyre | `satire-satyre` | 11 + 6 |
| Tel, tel que, tel quel | `tel-tel-que` | 11 + 6 |
| Tournures critiquées : malgré que, suite à, de manière à ce que | `tournures-critiquees` | 11 + 6 |
| tribu, tribut | `tribu-tribut` | 11 + 6 |
| « vive », « soit » et le verbe placé avant son sujet | `vive-soit` | 11 + 6 |
| Écrire une date, un nombre, une somme | `dates-nombres` | 11 + 6 |

## 1. Homophones

- [x] 🟠 mes / mais / met / mets — collège → `mes-mais-met`
- [x] 🟠 sans / s'en / sang / cent — collège → `sans-s-en`
- [x] 🟠 si / s'y / ci — collège → `si-s-y`
- [x] 🟠 ni / n'y — collège → `ni-n-y`
- [x] 🟠 près / prêt — collège → `pres-pret`
- [x] 🟠 -é / -ée / -er / -ez / -ait (version complète) — collège → `e-er-ez-ait`
- [x] 🟠 quoique / quoi que — supérieur → `quoique`
- [x] 🟠 davantage / d'avantage — supérieur → `davantage`
- [x] 🟠 voir / voire — supérieur → `voir-voire`
- [x] 🟠 censé / sensé — supérieur → `cense-sense`
- [x] 🟢 dans / d'en — collège → `dans-tant`
- [x] 🟢 quelquefois / quelques fois — collège → `dans-tant`
- [x] 🟢 tant / temps / t'en — collège → `dans-tant`
- [x] 🟢 sitôt / si tôt, bientôt / bien tôt — lycée → `sitot-bientot`
- [x] 🟢 tache / tâche, cote / côte / cotte — lycée → `accent-circonflexe`

## 2. Accords

- [x] 🟠 Féminin des noms et des adjectifs — collège → `feminin`
- [x] 🟠 Chaque / chacun — collège → `chaque-chacun`
- [x] 🟠 Pluriel des noms composés (des grands-mères, des après-midi) — lycée → `noms-composes`
- [x] 🟠 Même / mêmes (adverbe ou adjectif) — lycée → `meme`
- [x] 🟠 Accord avec « on », le « vous » de politesse, le « nous » de modestie — lycée → `accord-on-vous`
- [x] 🟠 Participe passé employé seul, en tête de phrase — lycée → `pp-seul`
- [x] 🟠 Ci-joint, ci-inclus, excepté, vu, passé — supérieur → `participes-invariables`
- [x] 🟠 Sujets coordonnés (ou, ni, comme, ainsi que, avec) — supérieur → `sujets-coordonnes`
- [x] 🟠 Noms collectifs (une foule de, un grand nombre de, la moitié de) — supérieur → `noms-collectifs`
- [x] 🟠 Participe passé des verbes impersonnels et de coûter, valoir, peser, courir — supérieur → `pp-couter-valoir`
- [x] 🟢 Accord de « quelque chose », « personne », « rien » — lycée → `quelque-chose-personne`
- [x] 🟢 Un millier, une dizaine, accord des ordinaux — lycée → `millier-ordinaux`
- [x] 🟢 Adjectifs composés (des enfants nouveau-nés, ivres morts) — supérieur → `adjectifs-composes`
- [x] 🟢 Accord de « possible » (le plus de fautes possible) — supérieur → `accord-possible`
- [x] 🟢 Participe passé avec « en » et avec le « le » neutre — supérieur → `pp-cas-difficiles`
- [x] 🟢 Participe passé suivi d'un attribut (je l'ai trouvée belle) — supérieur → `pp-cas-difficiles`

## 3. Conjugaison

- [x] 🟠 Plus-que-parfait et futur antérieur — collège → `pqp-futur-anterieur`
- [x] 🟠 Imparfait ou passé simple dans un récit — collège → `imparfait-passe-simple`
- [x] 🟠 Subjonctif passé — lycée → `subjonctif-passe`
- [x] 🟠 Verbes en -indre et -soudre (complet) — lycée → `indre-soudre`
- [x] 🟠 Passif et voix pronominale — lycée → `passif`
- [x] 🟠 Impératif + pronoms (donne-le-moi, vas-y, manges-en) — lycée → `imperatif-pronoms`
- [x] 🟢 Verbes défectifs (falloir, pleuvoir, clore, frire) — supérieur → `verbes-defectifs`
- [x] 🟢 Subjonctif imparfait (reconnaître, lire) — supérieur → `subjonctif-imparfait`

## 4. Orthographe d'usage (catégorie à créer)

- [x] 🟠 m devant m, b, p — collège → `m-devant-mbp`
- [x] 🟠 Le son « s » : s, ss, c, ç, sc — collège → `son-s`
- [x] 🟠 Lettres muettes en fin de mot (-ement, -ment, -ent) — collège → `lettres-muettes`
- [x] 🟠 Noms en -ée, -té, -tié (l'année, la beauté, la moitié) — collège → `noms-ee-te`
- [x] 🟠 Mots invariables courants (parmi, malgré, toujours, longtemps) — collège → `mots-invariables`
- [x] 🟠 Mots en -tion, -sion, -ssion, -xion — collège → `tion-sion`
- [x] 🟠 Préfixes : ac-, ap-, ad-, at-, ir-, il-, im- — lycée → `prefixes-in` (ac-, ap-… déjà dans `consonnes-doubles`)
- [x] 🟠 Élision et apostrophe (presqu'île, lorsqu'il, jusqu'à) — lycée → `elision`
- [x] 🟠 Accent circonflexe : quand le garder (dû, sûr, mûr, jeûne) — supérieur → `accent-circonflexe`
- [x] 🟢 Le son « g » et « j » : g, ge, gu — collège → `son-g-j`
- [x] 🟢 Noms en -ail / -aille, -eil / -eille, -euil / -euille — collège → `ail-aille`
- [x] 🟢 Tréma (naïf, Noël, aigüe en 1990) — collège → `trema`
- [x] 🟢 Rectifications orthographiques de 1990 — supérieur → `rectifications-1990`
- [x] 🟢 Abréviations et sigles (M., Mme, n°, etc.) — supérieur → `abreviations`

## 5. Grammaire (catégorie à créer)

- [x] 🟠 Classes de mots (nom, verbe, adjectif, adverbe, préposition…) — collège → `classes-mots`
- [x] 🟠 Attribut du sujet — collège → `attribut-sujet`
- [x] 🟠 Pronoms personnels COD et COI (le, la, lui, leur, en, y) — collège → `en-y` (le, la, lui, leur : `cod-coi`)
- [x] 🟠 Prépositions : à / de, en / dans (aller à vélo, en voiture) — lycée → `prepositions`
- [x] 🟢 Discours direct et indirect — lycée → `discours-indirect`
- [x] 🟢 Propositions subordonnées (repérage) — lycée → `subordonnees`

## 6. Ponctuation et typographie (catégorie à créer)

- [x] 🟠 Point-virgule et deux-points — lycée → `deux-points`
- [x] 🟠 Les majuscules accentuées (À, É) — collège → `majuscules-accentuees`
- [x] 🟠 Espaces avant ; : ! ? et dans les guillemets « » — supérieur → `espaces-ponctuation`
- [x] 🟢 Guillemets et citations — lycée → `guillemets`
- [x] 🟢 Points de suspension et « etc. » — lycée → `points-suspension`
- [x] 🟢 Nombres en chiffres ou en lettres, séparateurs, dates — supérieur → `dates-nombres`

## 7. Bien écrire et vocabulaire

- [x] 🟠 Pléonasmes (règle dédiée et complète) — supérieur → `pleonasmes`
- [x] 🟠 Anglicismes (« impacter », « faire sens », « en charge de ») — supérieur → `anglicismes`
- [x] 🟠 Barbarismes et mots déformés (règle dédiée) — supérieur → `barbarismes`
- [x] 🟠 Paronymes, 2e série (éruption / irruption, compréhensible / compréhensif) — supérieur → `paronymes-2`
- [x] 🟠 « Malgré que », « de manière à ce que » — supérieur → `tournures-critiquees`
- [x] 🟠 Genre des noms piégeux (un astérisque, une acné, un pétale, une oasis) — supérieur → `genre-noms`
- [x] 🟢 Registres de langue (familier, courant, soutenu) — lycée → `registres-langue`
- [x] 🟢 Noms qui changent de genre (amour, délice, orgue) — supérieur → `noms-double-genre`

## 8. Écrits professionnels (catégorie à créer)

- [x] 🟠 Formules d'appel et de politesse dans un courriel — supérieur → `ecrits-pro`
- [x] 🟠 « Ci-joint », « veuillez trouver », « je vous prie de » — supérieur → `ecrits-pro` et `participes-invariables`
- [x] 🟢 Tournures critiquées des courriels (« suite à », « je reste à votre disposition ») — supérieur → `tournures-critiquees`
- [x] 🟢 Écrire une date, une heure, une somme d'argent — supérieur → `dates-nombres`

## 9. Ajouts proposés (absents de la première liste)

Homophones
- [x] 🟠 ma / m'a, ta / t'a, mon / m'ont, ton / t'ont — collège → `ma-m-a`
- [x] 🟠 ce / ceux — collège → `ce-ceux`
- [x] 🟠 cet / cette — collège → `cet-cette`
- [x] 🟠 notre / nôtre, votre / vôtre — lycée → `notre-notre`
- [x] 🟠 du / dû, sur / sûr, mur / mûr — lycée → `du-du`
- [x] 🟠 parce que / par ce que — lycée → `parce-que`
- [x] 🟠 a / as, es / est, ai / aie / ait (les formes d'être et d'avoir qui se ressemblent) — collège → `a-as-es-est`
- [x] 🟢 or / hors, cour / cours / court, vers / vert / verre, compte / conte / comte — collège → `or-cour-verre` (compte / conte / comte : `homophones-rares`)
- [x] 🟢 différent / différend, fond / fonds / fonts, pause / pose, repaire / repère — supérieur → `homophones-rares`

Accords et grammaire
- [x] 🟠 tel, tel que, tel quel — supérieur → `tel-tel-que`
- [x] 🟠 aucun, nul, chaque, plusieurs, certains (singulier ou pluriel ?) — lycée → `aucun-nul`
- [x] 🟠 Adjectif ou adverbe (des fleurs qui sentent bon, ils parlent fort) — lycée → `adjectif-adverbe`

Conjugaison
- [x] 🟠 Verbes pronominaux : conjugaison et auxiliaire être — collège → `pronominaux-conj`
- [x] 🟠 Imparfait et subjonctif des verbes en -ier, -yer, -gner, -iller (nous criions, nous payions) — lycée → `ier-yer-gner`

Fonctions du site (ce ne sont pas des règles)
- [x] Dictées courtes, lues par la synthèse vocale du navigateur → `/dictee` (onglet Réviser)
- [x] Bilan par thème à la fin du parcours (test de niveau final) → `/bilan` (accueil, sous le parcours)

## 10. Nouvelle série (novembre 2026)

Homophones
- [x] 🟠 soi / soit / soie, foi / foie / fois — collège → `soi-soit-fois`

Orthographe d'usage
- [x] 🟠 Le son « k » : c, qu, k, ch, cc — collège → `son-k`
- [x] 🟠 Le son « f » : f, ff, ph — collège → `son-f`
- [x] 🟠 Noms en -oir / -oire (le couloir, la victoire, le laboratoire) — collège → `oir-oire`
- [x] 🟠 Noms en -eur sans e (la peur, la couleur ; mais l'heure, le beurre) — collège → `eur-eure`
- [x] 🟠 Noms féminins en -ie, -ue, -oue (la sortie, la rue, la joue) — collège → `noms-ie-ue`
- [x] 🟢 Noms en -ance / -ence, adjectifs en -ant / -ent — lycée → `ance-ence`

Accords
- [x] 🟢 Pluriel des mots étrangers et des noms de famille (des sandwichs, les Martin) — supérieur → `pluriel-etrangers`

## 11. Nouvelle série (décembre 2026)

Homophones
- [x] 🟠 des / dès / dés — collège → `des-des-des`
- [x] 🟠 mal / mâle / malle — collège → `mal-male-malle`
- [x] 🟠 vin / vain / vingt (et vainc, vint) — collège → `vin-vain-vingt`
- [x] 🟠 père / paire / pair / perd — collège → `pere-paire-pair`

Orthographe d'usage
- [x] 🟠 Le son « an » : an, en, am, em — collège → `son-an`
- [x] 🟠 Le son « in » : in, ain, ein, un — collège → `son-in`
- [x] 🟠 Le son « o » : o, au, eau — collège → `son-o`
- [x] 🟠 Le son « è » : è, ê, ai, ei, et — collège → `son-e`

Accords
- [x] 🟢 Le complément du nom : singulier ou pluriel (une confiture de fraises, du sirop de menthe) — lycée → `complement-nom`

Conjugaison
- [x] 🟠 Passé composé ou imparfait — collège → `pc-imparfait`

Bien écrire
- [x] 🟢 Les mots de liaison : car, donc, mais, pourtant, ensuite — collège → `mots-liaison`

## 12. Nouvelle série (fin décembre 2026)

- [x] 🟠 qu'il / qui l' / qui — collège → `qui-l-qu-il`
- [x] 🟠 mer / mère / maire — collège → `mer-mere-maire`
- [x] 🟢 saut / seau / sot / sceau — collège → `saut-seau-sot`
- [x] 🟠 Le son « eu » : eu, œu, ue (accueil) — collège → `son-eu`
- [x] 🟠 Les mots avec un h (heure, thé, rythme) — collège → `lettre-h`
- [x] 🟠 Les adverbes en -ment (poliment, vraiment) — collège → `adverbes-ment`
- [x] 🟠 Le passé simple, les bases — collège → `conj-base-passe-simple`
- [x] 🟠 meilleur / mieux — collège → `meilleur-mieux`
- [x] Cinq exercices avancés de plus pour `conj-base-present`, `conj-base-imparfait`, `conj-base-futur`, `conj-futur`, `conj-imperatif`, `conj-participe`

## 13. Grande série (fin décembre 2026) : 40 règles

Écrites en cinq lots, puis relues à l'aveugle par un autre rédacteur (réponses trouvées sans voir le corrigé).

Homophones
- [x] voie, voix, voit — collège → `voie-voix-voit`
- [x] point, poing — collège → `point-poing`
- [x] pois, poids — collège → `pois-poids`
- [x] champ, chant — collège → `champ-chant`
- [x] mot, maux — collège → `mot-maux`
- [x] fin, faim — collège → `fin-faim`
- [x] cou, coup, coût — collège → `cou-coup-cout`
- [x] pain, pin, peint — collège → `pain-pin-peint`
- [x] ancre, encre — collège → `ancre-encre`
- [x] tante, tente — collège → `tante-tente`
- [x] air, aire, ère — collège → `air-aire-ere`
- [x] balade, ballade — lycée → `balade-ballade`
- [x] chêne, chaîne — collège → `chene-chaine`
- [x] sain, saint, sein — lycée → `sain-saint-sein`
- [x] reine, renne, rêne — collège → `reine-renne-rene`
- [x] selle, sel, celle — collège → `selle-sel-celle`
- [x] autant, au temps, ôtant — lycée → `autant-au-temps`
- [x] entrain, en train — lycée → `entrain-en-train`
- [x] surtout ou sur tout, enfin ou en fin, autour ou au tour — lycée → `surtout-sur-tout`
- [x] raisonner, résonner — lycée → `raisonner-resonner`
- [x] amande, amende — lycée → `amande-amende`
- [x] auteur, hauteur — collège → `auteur-hauteur`
- [x] cession, session — supérieur → `cession-session`
- [x] acquis, acquit — supérieur → `acquis-acquit`

Orthographe d'usage
- [x] Le son « z » : s ou z — collège → `son-z`
- [x] La lettre y : stylo, voyage, mystère — collège → `lettre-y`
- [x] Les mots en ex-, exc-, exh- — lycée → `ex-exc-exh`
- [x] Les mots en -cien, -tien, -sien — collège → `cien-tien-sien`
- [x] Les adjectifs en -cieux et -tieux — lycée → `cieux-tieux`
- [x] Les mots en -ciel et -tiel, -cial et -tial — lycée → `ciel-tiel`

Accords
- [x] Le pluriel des adjectifs en -al — lycée → `pluriel-adjectifs-al`
- [x] Le féminin des noms de métiers — lycée → `feminin-metiers`

Conjugaison
- [x] Le conditionnel présent : je chanterais, il finirait — collège → `conj-base-conditionnel`
- [x] Être et avoir à tous les temps — collège → `etre-avoir-temps`
- [x] Le gérondif : en marchant, en faisant — lycée → `gerondif`
- [x] Les phrases avec « si » : si j'avais, je ferais — lycée → `si-hypothese`

Grammaire et bien écrire
- [x] L'inversion dans la question : viens-tu ? parle-t-il ? — collège → `question-inversion`
- [x] du, de la, des ou de — collège → `de-du-des`
- [x] La fin de la phrase : . ? ! — collège → `ponctuation-fin`
- [x] amener, emmener, apporter, emporter — lycée → `amener-apporter`

Déjà couverts par des règles existantes : le h muet et le h aspiré (`elision`), la conjugaison des verbes en -oir (`conj-present`).

## 14. Très grande série (23 décembre 2026) : 152 règles

Écrites en dix-neuf lots de huit, puis relues à l'aveugle par un autre rédacteur (réponses trouvées sans voir le corrigé). Elles ouvrent un nouveau rayon, « Vocabulaire », et deux sous-rayons : les verbes irréguliers un par un, et l'analyse de la phrase.

### Homophones courants

- [x] 🟠 bon, bond — collège → `bon-bond`
- [x] 🟠 mètre, mettre, maître — collège → `metre-mettre-maitre`
- [x] 🟠 moi, mois — collège → `moi-mois`
- [x] 🟠 nom, non — collège → `nom-non`
- [x] 🟠 sale, salle — collège → `sale-salle`
- [x] 🟠 cher, chair, chaire — collège → `cher-chair`
- [x] 🟠 plaine, pleine — collège → `plaine-pleine`
- [x] 🟠 lis, lit, lie — collège → `lis-lit-lie`
- [x] 🟠 prix, pris, prie — collège → `prix-pris-prie`
- [x] 🟠 fait, fête, faîte — collège → `fait-fete-faite`
- [x] 🟠 faut, faux — collège → `faut-faux`
- [x] 🟠 vend, vent — collège → `vend-vent`
- [x] 🟠 bout, boue, bous — collège → `bout-boue-bous`
- [x] 🟠 tes, t'es, t'ai — collège → `tes-t-es-t-ai`
- [x] 🟠 n'est, naît, n'ai — collège → `n-est-nait`
- [x] 🔴 donc, dont, don — collège → `donc-dont-don`
- [x] 🟢 pot, peau — collège → `pot-peau`
- [x] 🟢 porc, port, pore — collège → `porc-port-pore`
- [x] 🟢 toit, toi — collège → `toit-toi`
- [x] 🟢 cygne, signe — collège → `cygne-signe`
- [x] 🟢 danse, dense — collège → `danse-dense`
- [x] 🟢 lait, laid, laie — collège → `lait-laid`
- [x] 🟢 balle, bal — collège → `balle-bal`
- [x] 🟢 col, colle — collège → `col-colle`
- [x] 🟢 croix, croit, croît — collège → `croix-croit`
- [x] 🟢 canne, cane — collège → `canne-cane`
- [x] 🟢 date, datte — collège → `date-datte`
- [x] 🟢 foret, forêt — collège → `foret-bois`
- [x] 🟢 roue, roux — collège → `roue-roux`
- [x] 🟢 tout, tous, toux — collège → `tout-toux`
- [x] 🟢 nez, né — collège → `nez-ne`
- [x] 🟢 poêle, poil — collège → `poele-poil`
- [x] 🟢 cerf, serre, sert — collège → `cerf-serre-sert`
- [x] 🟢 chaud, chaux, show — collège → `chaud-chaux`

### Homophones, lycée et supérieur

- [x] 🟠 cœur, chœur — lycée → `coeur-choeur`
- [x] 🟠 dessin, dessein — lycée → `dessin-dessein`
- [x] 🟠 panser, penser — lycée → `panser-penser`
- [x] 🟠 plan, plant — lycée → `plan-plant`
- [x] 🟠 taux, tôt — lycée → `taux-tot`
- [x] 🟠 parti, partie, à partir — lycée → `parti-partie`
- [x] 🟠 afin, à la fin, à cette fin — lycée → `afin-a-fin`
- [x] 🟢 autel, hôtel — lycée → `autel-hotel`
- [x] 🟢 hôte, ôte, hotte, haute — lycée → `hote-ote-hotte`
- [x] 🟢 étang, étant, étend — lycée → `etang-etant-etend`
- [x] 🟢 plainte, plinthe — lycée → `plainte-plinthe`
- [x] 🟢 cire, sire — lycée → `cire-sire`
- [x] 🟢 d'où, doux — lycée → `d-ou-doux`
- [x] 🟢 serein, serin — lycée → `serein-serin`
- [x] 🟢 statue, statut — lycée → `statue-statut`
- [x] 🟢 cahot, chaos — lycée → `cahot-chaos`
- [x] 🟢 basilic, basilique — lycée → `basilic-basilique`
- [x] 🟢 tribu, tribut — supérieur → `tribu-tribut`
- [x] 🟢 martyr, martyre — supérieur → `martyr-martyre`
- [x] 🟢 satire, satyre — supérieur → `satire-satyre`
- [x] 🟢 filtre, philtre — supérieur → `filtre-philtre`
- [x] 🟢 détoner, détonner — supérieur → `detoner-detonner`
- [x] 🟢 exaucer, exhausser — supérieur → `exaucer-exhausser`
- [x] 🟢 palier, pallier — supérieur → `palier-pallier`
- [x] 🟢 héros, héraut — supérieur → `heros-heraut`

### Orthographe d'usage

- [x] 🔴 Les noms en -ment : remerciement, dévouement — collège → `noms-ment`
- [x] 🟠 Les mots en -ique et -ic : musique, public — collège → `ique-ic`
- [x] 🟠 Les mots en -ice et -isse : service, saucisse — collège → `ice-isse`
- [x] 🟠 Le son « è » en fin de nom : palais, forêt, monnaie, bonnet — collège → `noms-son-e-final`
- [x] 🟠 Le son « oi » en fin de mot : croix, noix, droit, doigt, loi — collège → `oi-oix-oie`
- [x] 🟠 Les mots en -ile, -il et -ille — collège → `ile-il-ille`
- [x] 🟠 Un ou deux n : -onnel, -onal, -onner, -oner — lycée → `onnel-onal`
- [x] 🟠 Les mots commençant par ac-, af-, ap-, at- — collège → `debut-ac-af-ap`
- [x] 🟠 Le trait d'union avec les préfixes — lycée → `prefixes-trait-union`
- [x] 🟢 Le t qui se prononce « s » — collège → `ti-prononce-s`
- [x] 🟢 La finale -um : album, aluminium, maximum — collège → `finale-um`
- [x] 🟢 Les noms en -ier, -iller et -yer — lycée → `illier-iller`
- [x] 🟢 Les mots en -gage, -cage et -quage — lycée → `gage-cage-quage`
- [x] 🟢 Les noms masculins en -ée et -ie : lycée, musée, incendie — collège → `masculins-ee-ie`
- [x] 🟢 Les locutions latines : a priori, in extremis, statu quo — supérieur → `locutions-latines`

### Accords

- [x] 🟠 Les pourcentages et les fractions : 20 % des élèves, la moitié — lycée → `accord-pourcentages`
- [x] 🟠 « un des… qui » : singulier ou pluriel ? — lycée → `un-des-qui`
- [x] 🟠 Les adjectifs invariables : bon marché, arrière, nature — lycée → `adjectifs-invariables`
- [x] 🟠 « sans » + nom : sans sucre, sans manches — lycée → `sans-nom-pluriel`
- [x] 🟠 Les jours : tous les lundis, les lundis soir — lycée → `jours-pluriel`
- [x] 🟠 « l'un l'autre », « les uns les autres », « l'un et l'autre » — lycée → `un-autre`
- [x] 🟢 Le pluriel des sigles, des lettres et des chiffres — supérieur → `pluriel-sigles`
- [x] 🟢 « vive », « soit » et le verbe placé avant son sujet — supérieur → `vive-soit`
- [x] 🟢 Deux mots, deux genres : le livre / la livre, le tour / la tour — collège → `mots-deux-genres`

### Conjugaison

- [x] 🔴 Le subjonctif présent, les bases : que je chante, que je finisse — collège → `conj-base-subjonctif`
- [x] 🔴 Aller à tous les temps : je vais, j'irai, que j'aille — collège → `conj-aller`
- [x] 🔴 Faire et dire : vous faites, vous dites, ils font — collège → `conj-faire-dire`
- [x] 🔴 Pouvoir, vouloir, devoir, savoir — collège → `conj-pouvoir-vouloir`
- [x] 🟠 L'impératif, les bases : mange, finis, prends — collège → `conj-base-imperatif`
- [x] 🟠 Venir et tenir : je viens, je tiendrai — collège → `conj-venir-tenir`
- [x] 🟠 Voir, croire, prévoir : nous voyons, je verrai, je prévoirai — collège → `conj-voir-croire`
- [x] 🟠 Partir, sortir, dormir ou finir : deux façons de conjuguer -ir — collège → `conj-partir-finir`
- [x] 🟠 Mettre et battre : je mets, il bat — collège → `conj-mettre-battre`
- [x] 🟠 Lire, écrire, boire, rire — collège → `conj-lire-ecrire`
- [x] 🟠 Connaître, naître, paraître, plaire : le î devant t — collège → `conj-connaitre`
- [x] 🟠 Préférer, céder, espérer : é ou è ? — collège → `conj-preferer`
- [x] 🟠 Les verbes en -éer : il crée, elle est créée — collège → `conj-creer`
- [x] 🟠 Futur proche et passé récent : je vais partir, je viens d'arriver — collège → `futur-proche`
- [x] 🟠 Passé composé ou plus-que-parfait dans un récit — lycée → `pc-pqp-recit`
- [x] 🟢 Les valeurs du présent : vérité générale, habitude, récit — collège → `valeurs-present`
- [x] 🟢 Les valeurs du conditionnel : politesse, souhait, information incertaine — lycée → `valeurs-conditionnel`
- [x] 🟢 S'asseoir : je m'assieds ou je m'assois — lycée → `conj-asseoir`
- [x] 🟢 Acquérir et conquérir : j'acquiers, j'acquerrai, acquis — lycée → `conj-acquerir`
- [x] 🟢 Vêtir, bouillir, fuir, haïr — lycée → `conj-vetir-bouillir`
- [x] 🟢 L'infinitif passé : après avoir fini, sans être venu — lycée → `infinitif-passe`
- [x] 🟢 Le passé antérieur : quand il eut fini — lycée → `passe-anterieur`
- [x] 🟢 Croître et croire : il croît, il croit, crû, cru, accru — supérieur → `conj-croitre`

### Grammaire : analyser la phrase

- [x] 🔴 Trouver le verbe et son infinitif — collège → `trouver-verbe`
- [x] 🔴 Trouver le sujet : qui est-ce qui ? — collège → `trouver-sujet`
- [x] 🟠 Les déterminants : le, mon, ce, quelques — collège → `determinants`
- [x] 🟠 Les pronoms personnels : le, lui, leur, eux — collège → `pronoms-personnels`
- [x] 🟠 Les pronoms possessifs : le mien, les leurs — collège → `pronoms-possessifs`
- [x] 🟠 Les pronoms démonstratifs : celui-ci, celle qui, cela — collège → `pronoms-demonstratifs`
- [x] 🟠 Les compléments circonstanciels : où, quand, comment, pourquoi — collège → `complements-circonstanciels`
- [x] 🟠 Épithète ou attribut — collège → `epithete-attribut`
- [x] 🟠 Phrase simple ou phrase complexe — collège → `phrase-simple-complexe`
- [x] 🟠 Comparatif et superlatif : plus grand, le meilleur, le pire — collège → `comparatif-superlatif`
- [x] 🟠 L'ordre des pronoms : je le lui donne, il me l'a dit — collège → `ordre-pronoms`
- [x] 🟢 Les types de phrases : déclarative, interrogative, exclamative, impérative — collège → `types-phrases`
- [x] 🟢 Phrase verbale ou nominale — collège → `phrase-nominale`
- [x] 🟢 Juxtaposition, coordination, subordination — collège → `juxtaposition-coordination`
- [x] 🟢 L'apposition — lycée → `apposition`
- [x] 🟢 La mise en relief : c'est… qui, c'est… que — lycée → `mise-en-relief`
- [x] 🟢 Exprimer le but, l'opposition, la concession — lycée → `but-opposition-concession`

### Vocabulaire (nouveau rayon)

- [x] 🟠 Les familles de mots : terre, terrain, enterrer — collège → `familles-mots`
- [x] 🟠 Les préfixes et leur sens : re-, pré-, dé-, anti- — collège → `sens-prefixes`
- [x] 🟠 Les suffixes et leur sens : -able, -eur, -ette, -iste — collège → `sens-suffixes`
- [x] 🟠 Les synonymes : choisir le mot précis — collège → `synonymes`
- [x] 🟠 Les contraires : grand et petit, honnête et malhonnête — collège → `contraires`
- [x] 🟠 Sens propre et sens figuré — collège → `propre-figure`
- [x] 🟠 Remplacer « faire », « avoir », « dire », « il y a » par un verbe précis — collège → `verbes-precis`
- [x] 🟠 an ou année, jour ou journée, matin ou matinée — collège → `an-annee`
- [x] 🟠 prêter ou emprunter, apprendre ou enseigner, louer — collège → `preter-emprunter`
- [x] 🟠 de nouveau, à nouveau ou de nouveaux — lycée → `de-nouveau`
- [x] 🟢 voici ou voilà, ceci ou cela — collège → `voici-voila`
- [x] 🟢 Les racines grecques : chrono-, photo-, hydro-, -logie — collège → `racines-grecques`
- [x] 🟢 Les racines latines : aqua-, multi-, omni-, -vore — lycée → `racines-latines`
- [x] 🟢 décade ou décennie, bimensuel ou bimestriel, second ou deuxième — lycée → `second-deuxieme`
- [x] 🟢 Les expressions figurées courantes : avoir un poil dans la main — collège → `expressions-figurees`
- [x] 🟢 Les expressions souvent déformées : tant qu'à faire, d'ores et déjà — lycée → `expressions-deformees`
- [x] 🟢 Les paronymes, 3e série : attention, intention ; vénéneux, venimeux — lycée → `paronymes-3`
- [x] 🟢 Les figures de style : comparaison, métaphore, euphémisme — lycée → `figures-style`

### Bien écrire

- [x] 🔴 Relire son texte : une méthode en cinq passages — collège → `relire-texte`
- [x] 🟠 Éviter les répétitions : pronoms et reprises — collège → `eviter-repetitions`
- [x] 🟠 Écrire un dialogue : tirets, guillemets, incises — collège → `ecrire-dialogue`
- [x] 🟠 Du langage des messages au français écrit : slt, jsp, pk — collège → `langage-messages`
- [x] 🟠 Écrire un courriel clair : objet, formule, demande — lycée → `ecrire-courriel`
- [x] 🟠 La lettre de motivation — lycée → `lettre-motivation`
- [x] 🟠 Les connecteurs pour argumenter : en revanche, certes, par conséquent — lycée → `connecteurs-argumenter`
- [x] 🟢 Les parenthèses et les tirets — lycée → `parentheses-tirets`
- [x] 🟢 Les titres d'œuvres et les sigles : italique et majuscules — lycée → `titres-sigles`
- [x] 🟢 Résumer un texte — lycée → `resumer-texte`
- [x] 🟢 Alléger une phrase trop longue — lycée → `alleger-phrase`
