# Section FLE (français langue étrangère)

État au 23 décembre 2026 : la page `/fle` est construite, avec dix leçons A1 (`contenu/fle/`). A2 et B1 sont annoncés « bientôt ».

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

Écrites :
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

À écrire :
- [ ] Mon, ma, mes, ton, ta, tes
- [ ] Ce, cette, ces
- [ ] Le pluriel des noms
- [ ] C'est, il est, il y a
- [ ] Aller et venir ; au, à la, chez
- [ ] Je vais manger : le futur proche
- [ ] Vouloir, pouvoir, devoir
- [ ] Je me lève : les verbes de la journée
- [ ] Les nombres et l'heure
- [ ] La place de l'adjectif : une petite maison blanche

### A2 : 20 leçons

- [ ] Le passé composé avec avoir
- [ ] Le passé composé avec être
- [ ] L'imparfait
- [ ] Passé composé ou imparfait
- [ ] Le futur simple
- [ ] Je voudrais, je pourrais : demander poliment
- [ ] Le, la, les : remplacer une chose ou une personne
- [ ] Lui, leur : à qui ?
- [ ] Y et en
- [ ] Moi, toi, lui, eux
- [ ] Qui et que
- [ ] Plus, moins, aussi : comparer
- [ ] Le plus, le meilleur
- [ ] Depuis, pendant, il y a, dans
- [ ] Sur, sous, devant, à côté de
- [ ] Va, prenez, ne touche pas : l'impératif
- [ ] Quelqu'un, rien, personne, jamais
- [ ] Parce que, donc, mais
- [ ] Savoir ou connaître
- [ ] Tu ou vous

### B1 : 15 leçons

- [ ] Il faut que je parte : le subjonctif courant
- [ ] J'espère que, je veux que : indicatif ou subjonctif
- [ ] Si j'ai le temps, si j'avais le temps
- [ ] Où et dont
- [ ] Il a dit que… : rapporter des paroles
- [ ] Le plus-que-parfait
- [ ] En marchant : le gérondif
- [ ] L'ordre des pronoms : je le lui donne
- [ ] Verbes avec à ou de
- [ ] Bien que, malgré, pourtant
- [ ] Pour que, afin de
- [ ] Être fait par : le passif
- [ ] Les adverbes en -ment
- [ ] Mots proches : amener, apporter, emmener
- [ ] Écrire un courriel simple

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
