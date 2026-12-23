/* Projet Plume — mode hors ligne (GPL-3.0-or-later).
 * Changez VERSION à chaque mise à jour pour rafraîchir le cache. */
var VERSION = "plume-v28";
var FICHIERS = [
  "/",
  "/css/style.css",
  "/polices/literata-600.woff2",
  "/js/theme.js",
  "/js/fiche.js",
  "/js/app.js",
  "/contenu/genere/regles.js",
  "/contenu/genere/fle.js",
  "/contenu/structure.js",
  "/contenu/pages.js",
  "/img/icone.svg",
  "/manifest.webmanifest"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { 
    // « reload » : toujours la version du site, jamais une copie gardée par le navigateur.
    return c.addAll(FICHIERS.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

// Réseau d'abord (pour avoir le contenu à jour), cache en secours hors ligne.
// Hors ligne, toute page non mise en cache retombe sur l'accueil : l'application
// affiche alors la bonne vue d'après l'adresse.
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (rep) {
      if (rep.ok && new URL(e.request.url).origin === location.origin) {
        var copie = rep.clone();
        caches.open(VERSION).then(function (c) { c.put(new URL(e.request.url).pathname, copie); });
      }
      return rep;
    }).catch(function () {
      // ignoreSearch : les scripts sont demandés avec une empreinte (« ?v=… »), mais rangés sans.
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) {
        return r || (e.request.mode === "navigate" ? caches.match("/") : undefined);
      });
    })
  );
});
