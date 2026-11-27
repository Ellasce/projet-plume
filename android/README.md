# Plume pour Android

Variante Android de La Plume de Diderot : une application native minimale (Kotlin, une seule
`WebView`, **aucune dépendance** hors Kotlin) qui embarque le site construit dans l'APK.

- **Entièrement hors ligne**, **aucune permission** (même pas Internet).
- La progression reste dans l'application (localStorage de la WebView), comme sur le site.
- Export / import de la progression : sélecteurs de fichiers du système (pont `PlumeAndroid`
  utilisé par `js/app.js`).
- Les liens externes s'ouvrent dans le navigateur ; les liens vers plumedediderot.fr restent
  dans la version embarquée.
- Thème clair/sombre selon le réglage du téléphone (Android 10 et plus). Android 8 minimum.

## Construire

Il faut le SDK Android et un **JDK 17 ou 21** (le JDK 25 fourni avec les dernières versions
d'Android Studio n'est pas encore pris en charge par Kotlin 2.1).

```bash
# à la racine du projet : construire le site
python -I outils/construire.py

# puis l'APK
cd android
./gradlew assembleDebug          # Windows : gradlew.bat assembleDebug
```

L'APK est dans `android/app/build/outputs/apk/debug/app-debug.apk`. La tâche `copierSite`
copie `publication/` dans les assets à chaque compilation (sans `sw.js`, `_redirects`,
`sitemap.xml` ni `robots.txt`) : il suffit de relancer `construire.py` puis Gradle après
toute modification du contenu.

On peut aussi ouvrir le dossier `android/` dans Android Studio.

## Fonctionnement

`MainActivity.kt` sert les fichiers des assets sous l'adresse fictive
`https://app.plumedediderot.local/`, avec la même logique que `outils/servir.py` :
`/regles/a-a` → `regles/a-a.html`, adresse inconnue → `index.html`.

## Reste à faire

- Clé de signature et build `release` (`./gradlew assembleRelease`).
- Fiche F-Droid (métadonnées, captures) et/ou publication sur d'autres magasins.
- Écran de démarrage, raccourcis d'application, partage d'une règle.
