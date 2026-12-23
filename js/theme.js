/* Projet Plume — applique le choix clair ou sombre avant l'affichage de la page (GPL-3.0-or-later) */
(function () {
  "use strict";
  try {
    var t = localStorage.getItem("plume.theme");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* stockage indisponible : thème de l'appareil */ }
})();
