# Le pont JavaScript est appelé par réflexion depuis la WebView.
-keepclassmembers class fr.plumedediderot.MainActivity$Pont {
  @android.webkit.JavascriptInterface <methods>;
}
