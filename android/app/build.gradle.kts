import javax.inject.Inject

plugins {
  id("com.android.application")
  id("org.jetbrains.kotlin.android")
}

android {
  namespace = "fr.plumedediderot"
  compileSdk = 35

  defaultConfig {
    applicationId = "fr.plumedediderot"
    minSdk = 26
    targetSdk = 35
    versionCode = 1
    versionName = "0.1.0"
  }

  buildTypes {
    release {
      isMinifyEnabled = true
      proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
    }
  }

  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
  }
  kotlinOptions { jvmTarget = "17" }
}

// Le site construit (../publication, produit par « python -I outils/construire.py »)
// est copié dans les assets de l'APK : l'application fonctionne entièrement hors ligne.
abstract class CopierSite : DefaultTask() {
  @get:InputDirectory abstract val source: DirectoryProperty
  @get:OutputDirectory abstract val sortie: DirectoryProperty
  @get:Inject abstract val fichiers: FileSystemOperations

  @TaskAction
  fun copier() {
    check(source.file("index.html").get().asFile.isFile) {
      "Site absent : lancer d'abord « python -I outils/construire.py » à la racine du projet."
    }
    fichiers.sync {
      from(source) {
        // Inutiles dans l'application (hébergement web, référencement, service worker).
        exclude("sw.js", "_redirects", "sitemap.xml", "robots.txt")
      }
      into(sortie.dir("site"))
    }
  }
}

val copierSite = tasks.register<CopierSite>("copierSite") {
  source.set(rootProject.layout.projectDirectory.dir("../publication"))
}

androidComponents {
  onVariants { variante ->
    variante.sources.assets?.addGeneratedSourceDirectory(copierSite, CopierSite::sortie)
  }
}
