# Section FLE (français langue étrangère)

État au 23 décembre 2026 : la page `/fle` est construite, avec les 55 leçons prévues (`contenu/fle/`) : 20 en A1, 20 en A2, 15 en B1, soit 770 exercices. Aucune n'est encore relue par une personne.

**Ajouter une leçon** :
1. Écrire `contenu/fle/fle-<nom>.md`, au même format qu'une règle, avec `Niveau : A1`, `A2` ou `B1`. Modèle : `fle-avoir.md`.
2. Ajouter son identifiant dans `fle.niveaux` de `contenu/structure.js`, à sa place dans l'ordre. Si une règle du site la prolonge, l'ajouter dans `fle.suites`.
3. Construire, vérifier, puis jouer une session, comme pour une règle.

## 1. À qui elle s'adresse

À une personne qui apprend le français : adulte ou adolescent, qui sait lire l'alphabet latin.

Le reste du site aide quelqu'un qui **parle déjà** français et hésite à l'écrit (« a ou à »). Une personne en FLE a un autre problème : choisir le bon mot, le bon genre, le bon ordre. Les mêmes exercices ne conviennent donc pas.

## 2. L'organisation

**Un espace à part**, « Apprendre le français », avec sa propre page (`/fle`), une carte sur l'accueil et son propre parcours.

- Niveaux **A1, A2, B1** (échelle européenne), et non collège, lycée, supérieur.
- Ces leçons n'entrent ni dans les parcours scolaires, ni dans le test de départ, ni dans la dictée actuelle.
- À partir de B2, l'apprenant passe aux règles habituelles du site. Des liens l'y mènent (« À Paris, en France » → « Les prépositions »).

Pourquoi pas un simple rayon de plus : un collégien tomberait sur « je suis, tu es », et un débutant se perdrait parmi 367 règles écrites pour des francophones.

## 3. Comment les leçons sont écrites

- Phrases de 3 à 10 mots, vocabulaire de tous les jours.
- Explications en français très simple, presque sans mot savant.
- **Surtout des choix et des tris** : un débutant ne peut pas deviner une forme jamais vue. Les fautes à corriger sont de vraies erreurs d'apprenants (« je suis vingt ans », « j'aime des chats »).
- 14 exercices par leçon : 10 essentiels, 4 pour aller plus loin.
- Phrases originales, comme partout dans le projet.

## 4. Les leçons

### A1 : 20 leçons

- [x] Le verbe être → `fle-etre`
- [x] Le verbe avoir → `fle-avoir`
- [x] Un, une, des → `fle-un-une-des`
- [x] Le, la, l', les → `fle-le-la-les`
- [x] Dire sa nationalité → `fle-nationalites`
- [x] Les verbes en -er au présent → `fle-verbes-er`
- [x] Dire non : ne… pas → `fle-negation`
- [x] Du, de la, de l', des → `fle-du-de-la`
- [x] À Paris, en France, au Maroc → `fle-pays-villes`
- [x] Poser une question → `fle-questions`
- [x] Mon, ma, mes, ton, ta, tes → `fle-possessifs`
- [x] Ce, cette, ces → `fle-ce-cette`
- [x] Le pluriel des noms → `fle-pluriel`
- [x] C'est, il est, il y a → `fle-cest-il-est`
- [x] Aller et venir ; au, à la, chez → `fle-aller-venir`
- [x] Je vais manger : le futur proche → `fle-futur-proche`
- [x] Vouloir, pouvoir, devoir → `fle-vouloir-pouvoir`
- [x] Je me lève : les verbes de la journée → `fle-pronominaux`
- [x] Les nombres et l'heure → `fle-heure`
- [x] La place de l'adjectif : une petite maison blanche → `fle-adjectifs-place`

### A2 : 20 leçons

- [x] Le passé composé avec avoir → `fle-pc-avoir`
- [x] Le passé composé avec être → `fle-pc-etre`
- [x] L'imparfait → `fle-imparfait`
- [x] Passé composé ou imparfait → `fle-pc-imparfait`
- [x] Le futur simple → `fle-futur-simple`
- [x] Je voudrais, je pourrais : demander poliment → `fle-politesse`
- [x] Le, la, les : remplacer une chose ou une personne → `fle-le-la-pronoms`
- [x] Lui, leur : à qui ? → `fle-lui-leur`
- [x] Y et en → `fle-y-en`
- [x] Moi, toi, lui, eux → `fle-moi-toi`
- [x] Qui et que → `fle-qui-que`
- [x] Plus, moins, aussi : comparer → `fle-comparer`
- [x] Le plus, le meilleur → `fle-superlatif`
- [x] Depuis, pendant, il y a, dans → `fle-duree`
- [x] Sur, sous, devant, à côté de → `fle-lieu`
- [x] Va, prenez, ne touche pas : l'impératif → `fle-imperatif`
- [x] Quelqu'un, rien, personne, jamais → `fle-rien-personne`
- [x] Parce que, donc, mais → `fle-mais-donc`
- [x] Savoir ou connaître → `fle-savoir-connaitre`
- [x] Tu ou vous → `fle-tu-vous`

### B1 : 15 leçons

- [x] Il faut que je parte : le subjonctif courant → `fle-subjonctif`
- [x] J'espère que, je veux que : indicatif ou subjonctif → `fle-indicatif-subjonctif`
- [x] Si j'ai le temps, si j'avais le temps → `fle-si`
- [x] Où et dont → `fle-ou-dont`
- [x] Il a dit que… : rapporter des paroles → `fle-discours-rapporte`
- [x] Le plus-que-parfait → `fle-plus-que-parfait`
- [x] En marchant : le gérondif → `fle-gerondif`
- [x] L'ordre des pronoms : je le lui donne → `fle-ordre-pronoms`
- [x] Verbes avec à ou de → `fle-verbes-a-de`
- [x] Bien que, malgré, pourtant → `fle-concession`
- [x] Pour que, afin de → `fle-but`
- [x] Être fait par : le passif → `fle-passif`
- [x] Les adverbes en -ment → `fle-adverbes-ment`
- [x] Mots proches : amener, apporter, emmener → `fle-amener-apporter`
- [x] Écrire un courriel simple → `fle-courriel`

## 5. Le site : fait et à faire

**Étape 1, faite** : la page `/fle`, le parcours séparé, la carte de l'accueil et le bouton « Écouter ». Avant la réponse, il lit la phrase sans le mot manquant ; après, la phrase juste. Il utilise la voix de l'appareil : la qualité varie.

**Étape 2, ce qui aiderait le plus un apprenant** :
1. Un exercice **« remettre les mots dans l'ordre »** : essentiel pour la négation, les questions et les pronoms.
2. Un exercice **« associer »** : un mot et sa définition simple, une question et sa réponse.

**Plus tard** : des consignes traduites dans quelques langues. Il faudrait des relecteurs qui les parlent.

## 6. Limites à connaître

- La section entraîne la grammaire et l'écrit. Elle n'apprend pas à parler et ne remplace pas un cours.
- Elle ne prépare pas à elle seule à un examen officiel : ne pas le promettre sur le site.
- Un enseignant de FLE devrait relire les leçons avant qu'on les présente comme fiables.
