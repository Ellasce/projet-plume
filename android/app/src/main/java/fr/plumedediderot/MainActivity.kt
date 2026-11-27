package fr.plumedediderot

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowInsets
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import android.window.OnBackInvokedDispatcher
import java.io.FileNotFoundException
import java.io.InputStream

/**
 * La Plume de Diderot pour Android : une WebView qui affiche le site embarqué
 * dans les assets (dossier « site », copié depuis publication/ à la compilation).
 *
 * Les pages sont servies sous une adresse https fictive, interceptée localement,
 * pour que les adresses absolues du site (/regles/a-a…) et le localStorage
 * fonctionnent comme sur le web. Rien ne sort de l'appareil.
 */
class MainActivity : Activity() {

  private lateinit var web: WebView
  private var choixFichier: ValueCallback<Array<Uri>>? = null
  private var contenuAEnregistrer: String? = null

  @SuppressLint("SetJavaScriptEnabled")
  override fun onCreate(etat: Bundle?) {
    super.onCreate(etat)
    web = WebView(this)
    setContentView(web)

    // Android 15 affiche l'application sous les barres système : on décale la page.
    web.setOnApplyWindowInsetsListener { vue, encarts ->
      val barres = if (Build.VERSION.SDK_INT >= 30) {
        encarts.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
          .let { intArrayOf(it.left, it.top, it.right, it.bottom) }
      } else {
        @Suppress("DEPRECATION")
        intArrayOf(encarts.systemWindowInsetLeft, encarts.systemWindowInsetTop,
          encarts.systemWindowInsetRight, encarts.systemWindowInsetBottom)
      }
      vue.setPadding(barres[0], barres[1], barres[2], barres[3])
      encarts
    }

    web.settings.apply {
      javaScriptEnabled = true
      domStorageEnabled = true
      allowFileAccess = false
      allowContentAccess = false
      setSupportMultipleWindows(false)
    }
    web.addJavascriptInterface(Pont(), "PlumeAndroid")
    web.webViewClient = Client()
    web.webChromeClient = Chrome()

    if (Build.VERSION.SDK_INT >= 33) {
      onBackInvokedDispatcher.registerOnBackInvokedCallback(
        OnBackInvokedDispatcher.PRIORITY_DEFAULT
      ) { retour() }
    }

    if (etat == null || web.restoreState(etat) == null) web.loadUrl("$ORIGINE/")
  }

  override fun onSaveInstanceState(etat: Bundle) {
    super.onSaveInstanceState(etat)
    web.saveState(etat)
  }

  @Deprecated("Remplacé par OnBackInvokedCallback à partir d'Android 13")
  override fun onBackPressed() = retour()

  private fun retour() {
    if (web.canGoBack()) web.goBack() else finish()
  }

  /* ---------- Fichiers : export et import de la progression ---------- */

  /** Appelé par js/app.js à la place du téléchargement d'un Blob, impossible en WebView. */
  inner class Pont {
    @JavascriptInterface
    fun enregistrer(nom: String, contenu: String) {
      runOnUiThread {
        contenuAEnregistrer = contenu
        val intention = Intent(Intent.ACTION_CREATE_DOCUMENT)
          .addCategory(Intent.CATEGORY_OPENABLE)
          .setType("application/json")
          .putExtra(Intent.EXTRA_TITLE, nom)
        try {
          startActivityForResult(intention, CODE_ENREGISTRER)
        } catch (e: ActivityNotFoundException) {
          Toast.makeText(this@MainActivity, R.string.echec_enregistrement, Toast.LENGTH_LONG).show()
        }
      }
    }
  }

  @Deprecated("API Activity simple, sans dépendance AndroidX")
  override fun onActivityResult(code: Int, resultat: Int, donnees: Intent?) {
    super.onActivityResult(code, resultat, donnees)
    when (code) {
      CODE_FICHIER -> {
        choixFichier?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultat, donnees))
        choixFichier = null
      }
      CODE_ENREGISTRER -> {
        val contenu = contenuAEnregistrer
        contenuAEnregistrer = null
        val uri = donnees?.data
        if (resultat != RESULT_OK || uri == null || contenu == null) return
        val message = try {
          contentResolver.openOutputStream(uri, "wt")!!.use { it.write(contenu.toByteArray()) }
          R.string.enregistre
        } catch (e: Exception) {
          R.string.echec_enregistrement
        }
        Toast.makeText(this, message, Toast.LENGTH_SHORT).show()
      }
    }
  }

  private inner class Chrome : WebChromeClient() {
    override fun onShowFileChooser(
      vue: WebView,
      rappel: ValueCallback<Array<Uri>>,
      parametres: FileChooserParams,
    ): Boolean {
      choixFichier?.onReceiveValue(null)
      choixFichier = rappel
      // Les fichiers .json n'ont pas toujours le bon type MIME sur Android : on accepte tout.
      val intention = Intent(Intent.ACTION_OPEN_DOCUMENT)
        .addCategory(Intent.CATEGORY_OPENABLE)
        .setType("*/*")
      return try {
        startActivityForResult(intention, CODE_FICHIER)
        true
      } catch (e: ActivityNotFoundException) {
        choixFichier = null
        false
      }
    }
  }

  /* ---------- Service des pages embarquées ---------- */

  private inner class Client : WebViewClient() {
    override fun shouldInterceptRequest(vue: WebView, requete: WebResourceRequest): WebResourceResponse? {
      val url = requete.url
      if (url.host != HOTE) return null
      return servir(url.path ?: "/")
    }

    override fun shouldOverrideUrlLoading(vue: WebView, requete: WebResourceRequest): Boolean {
      val url = requete.url
      return when (url.host) {
        HOTE -> false
        // Lien absolu vers le site public : on reste dans la version embarquée.
        SITE_PUBLIC, "www.$SITE_PUBLIC" -> {
          vue.loadUrl(ORIGINE + (url.encodedPath ?: "/") + (url.encodedFragment?.let { "#$it" } ?: ""))
          true
        }
        // Tout le reste (dépôt, licences, courriel…) s'ouvre dans l'application adaptée.
        else -> {
          try {
            startActivity(Intent(Intent.ACTION_VIEW, url))
          } catch (e: ActivityNotFoundException) {
            Toast.makeText(this@MainActivity, R.string.aucune_appli, Toast.LENGTH_SHORT).show()
          }
          true
        }
      }
    }
  }

  /** Même logique que outils/servir.py et Cloudflare Pages. */
  private fun servir(chemin: String): WebResourceResponse {
    val relatif = chemin.trim('/')
    val candidats = if (relatif.isEmpty()) listOf("index.html")
    else listOf(relatif, "$relatif.html", "index.html")
    for (candidat in candidats) {
      val flux = ouvrirAsset(candidat) ?: continue
      val type = typeMime(candidat)
      val encodage = if (type.startsWith("text/") || type.endsWith("json") ||
        type.endsWith("javascript") || type.endsWith("xml")) "utf-8" else null
      return WebResourceResponse(type, encodage, flux)
    }
    return WebResourceResponse("text/plain", "utf-8", 404, "Introuvable", emptyMap(), "".byteInputStream())
  }

  private fun ouvrirAsset(nom: String): InputStream? =
    if (nom.contains("..")) null
    else try {
      assets.open("site/$nom")
    } catch (e: FileNotFoundException) {
      null // fichier absent, ou dossier
    } catch (e: java.io.IOException) {
      null
    }

  private fun typeMime(nom: String): String = when (nom.substringAfterLast('.', "").lowercase()) {
    "html" -> "text/html"
    "css" -> "text/css"
    "js" -> "text/javascript"
    "json" -> "application/json"
    "webmanifest" -> "application/manifest+json"
    "svg" -> "image/svg+xml"
    "png" -> "image/png"
    "jpg", "jpeg" -> "image/jpeg"
    "webp" -> "image/webp"
    "ico" -> "image/x-icon"
    "woff2" -> "font/woff2"
    "xml" -> "application/xml"
    else -> "text/plain" // COPYING, .md…
  }

  private companion object {
    const val HOTE = "app.plumedediderot.local"
    const val ORIGINE = "https://$HOTE"
    const val SITE_PUBLIC = "plumedediderot.fr"
    const val CODE_FICHIER = 1
    const val CODE_ENREGISTRER = 2
  }
}
