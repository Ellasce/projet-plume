/*
 * Projet Plume — textes des pages de présentation (licence CC BY-SA 4.0)
 * Utilisés à la fois par l'application (js/app.js) et par le générateur de
 * pages statiques (outils/generer_site.js) : on ne les écrit qu'ici.
 */
window.PLUME_PAGES = {
  accueil: {
    titre: "La Plume de Diderot — l'orthographe libre et gratuite",
    description: "Entraînez-vous à l'orthographe, à la grammaire et à la conjugaison françaises gratuitement, sans compte ni publicité. Cours et exercices libres.",
    html: `<div class="presentation">
<h1>Le savoir libre, pour tous</h1>
<p class="accroche">Entraînez-vous à l'orthographe, à la grammaire et à la conjugaison gratuitement, sans compte ni publicité.</p>
<div class="ligne-boutons depart"><a class="bouton principal" href="/session/a-a" rel="nofollow">Commencer</a> <a class="bouton" href="/test" rel="nofollow">Tester mon niveau</a></div>
<p class="note depart-note">Commencer : la première règle, « a ou à ». Tester : 15 questions pour repérer ce que vous savez déjà.</p>
<div class="carte-fle"><span class="cat-icone" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H11l-4 3.5V16H4z"/><path d="M8 9h8M8 12h5"/></svg></span><h2>Apprendre le français</h2><p>Du niveau débutant (A1) au niveau intermédiaire (B1), pas à pas.</p><a class="bouton" href="/fle">Voir les leçons</a></div>
<ul class="valeurs">
<li><strong>Libre</strong><span>Le code et les cours sont sous licences libres : chacun peut les utiliser, les copier et les améliorer.</span></li>
<li><strong>Gratuit</strong><span>Toutes les règles et tous les exercices sont ouverts, sans abonnement ni module payant.</span></li>
<li><strong>Sans données personnelles</strong><span>Pas de compte, pas de cookie, pas de publicité. Votre progression reste sur votre appareil.</span></li>
</ul>
</div>`,
    suite: `<p>Le Projet Plume propose des fiches de règles claires et des exercices corrigés : homophones, accords, participe passé, conjugaison, tournures fautives. Chaque règle s'apprend en quelques minutes, puis revient au bon moment pour être retenue.</p>`
  },

  fle: {
    titre: "Apprendre le français",
    description: "Leçons de français langue étrangère, niveaux A1, A2 et B1 : articles, conjugaison, pronoms, questions. Exercices corrigés, gratuits, sans inscription.",
    html: `<h1>Apprendre le français</h1>
<p class="chapeau">Des phrases courtes. Des mots simples. Une leçon = quelques minutes.</p>`,
    suite: `<div class="encart"><p><strong>Vous parlez déjà bien français ?</strong> Continuez avec les règles d'orthographe et de grammaire.</p><a class="bouton petit" href="/cours">Voir tous les cours</a></div>
<p class="note">Ces leçons entraînent la grammaire et l'écrit. Elles ne remplacent pas un cours, et un enseignant ne les a pas encore relues.</p>`
  },

  projet: {
    titre: "Le Projet Plume",
    description: "Le Projet Plume est un site libre et gratuit pour apprendre l'orthographe française : pas de compte, pas de publicité, aucune donnée personnelle collectée.",
    html: `<h1>Le Projet Plume</h1>
<div class="fiche-texte">
<p><strong>La Plume de Diderot est le site du Projet Plume : un site libre et gratuit pour bien écrire le français.</strong> On y trouve des fiches de règles et des exercices d'orthographe, de grammaire et de conjugaison, du collège au niveau adulte. Une section à part, <a href="/fle">Apprendre le français</a>, propose des leçons simples aux personnes qui apprennent la langue.</p>

<h2>Pourquoi ce projet ?</h2>
<p>Bien écrire sert à tout : étudier, chercher un emploi, se faire comprendre. Ce savoir ne devrait pas dépendre d'un abonnement. Le Projet Plume part d'une idée simple : <strong>le savoir libre, pour tous</strong>.</p>
<ul>
<li><strong>Libre</strong> : le code du site et les cours sont publiés sous licences libres. Chacun peut les lire, les copier, les corriger et les réutiliser, y compris dans une classe ou une association.</li>
<li><strong>Gratuit</strong> : tout est ouvert. Il n'y a ni abonnement, ni module payant, ni publicité.</li>
<li><strong>Sans collecte de données personnelles</strong> : il n'y a pas de compte, pas de cookie, pas de traceur. Le site compte seulement, de façon anonyme, le nombre de visites (avec l'outil de mesure de son hébergeur, Cloudflare, sans cookie) et le nombre d'exercices faits (sans identifiant), pour savoir quelles règles sont utiles : voir <a href="/chiffres">le site en chiffres</a>.</li>
</ul>

<h2>Pourquoi « Diderot » ?</h2>
<p>Au XVIII<sup>e</sup> siècle, Denis Diderot a dirigé avec d'Alembert l'<em>Encyclopédie</em>, qui voulait rassembler les connaissances de son temps et les mettre à la portée de tous. Le site lui emprunte cette idée : un savoir partagé, que chacun peut lire et enrichir.</p>

<h2>Comment ça marche ?</h2>
<ul>
<li><strong>Une règle = une fiche courte</strong>, avec un test pratique pour ne plus hésiter.</li>
<li><strong>Des exercices variés</strong> : choisir le bon mot, corriger une phrase, trier, conjuguer. Chaque réponse est expliquée.</li>
<li><strong>L'essentiel d'abord</strong> : une dizaine d'exercices suffisent pour acquérir une règle. Les cas difficiles sont proposés ensuite, dans « Aller plus loin ».</li>
<li><strong>La mémoire sur la durée</strong> : les exercices ratés reviennent vite, les exercices réussis reviennent de plus en plus tard (répétition espacée).</li>
<li><strong>À votre rythme</strong> : suivez le parcours conseillé, ou choisissez librement un thème dans l'onglet Cours.</li>
</ul>

<h2>Vos données</h2>
<p>Votre progression est enregistrée <strong>uniquement dans votre navigateur</strong>, sur votre appareil. Elle n'est jamais envoyée sur Internet. À la fin d'une série d'exercices, le site envoie seulement un total anonyme (par exemple « règle a / à : 11 réponses, dont 9 justes »), sans rien qui permette de savoir qui l'a fait. La page <a href="/progres">Ma progression</a> explique comment la conserver et la transférer d'un appareil à l'autre.</p>

<h2>Comment ce projet a été fait</h2>
<p>Le Projet Plume a été réalisé, faute de mieux, <strong>en grande partie avec une intelligence artificielle</strong> (Claude, d'Anthropic) : sans équipe ni moyens pour tout écrire à la main, c'était la seule façon de le faire exister. Les règles et les exercices passent des contrôles automatiques, mais leur relecture par un humain n'est pas terminée : des erreurs peuvent rester.</p>
<p><strong>Si quelqu'un souhaite reprendre le projet et tout refaire à la main, c'est bienvenu.</strong> Le code et les contenus sont libres : ils sont faits pour être copiés, corrigés et améliorés.</p>

<h2>Nous écrire</h2>
<p>Une erreur, une idée, un avis, l'envie de participer ou de reprendre le projet ? Passez par la page <a href="/contact">Contact</a> ou écrivez à <a href="mailto:projet-plume@proton.me">projet-plume@proton.me</a>. Pour une erreur dans un exercice, le plus simple est le lien « Signaler une erreur », sous chaque correction.</p>
<p>Un exercice n'est marqué comme validé qu'après avoir été relu par un humain : ce travail est à faire, et votre aide est la bienvenue.</p>

<h2>Licences</h2>
<ul>
<li>Code du site : <a href="/COPYING">GNU GPL version 3</a> ou ultérieure.</li>
<li>Police des titres : Literata, sous <a href="/polices/OFL-Literata.txt">licence SIL Open Font 1.1</a>.</li>
<li>Fiches, explications et exercices rédigés pour le projet : Creative Commons BY-SA 4.0.</li>
<li>Toutes les phrases d'exercice sont écrites pour le projet. Les conjugaisons sont vérifiées avec Verbiste (Pierre Sarrazin), sous licence GPL 2 ou ultérieure, mention affichée sous la correction.</li>
</ul>
<p>Seules des ressources sous licence libre sont utilisées. La terminologie suit le document officiel <em>Grammaire du français — Terminologie grammaticale</em> (Éduscol, 2020). Les rectifications orthographiques de 1990 sont acceptées.</p>

</div>`
  },

  progression: {
    titre: "Ma progression",
    description: "Comment votre progression est enregistrée sur le Projet Plume, comment la conserver, l'exporter et la transférer sur un autre appareil.",
    html: `<h2>Comment votre progression est conservée</h2>
<div class="fiche-texte">
<ul>
<li><strong>Enregistrement automatique</strong> : après chaque réponse, votre progression est enregistrée dans votre navigateur, sur cet appareil. Vous pouvez fermer la page : vous reprendrez où vous en étiez.</li>
<li><strong>Rien ne part sur Internet</strong> : il n'y a pas de compte. Personne d'autre que vous ne peut voir votre progression.</li>
<li><strong>Un appareil, un navigateur</strong> : la progression de votre téléphone n'apparaît pas sur votre ordinateur, ni celle de Chrome dans Firefox.</li>
</ul>
<p><strong>Elle peut être perdue si :</strong></p>
<ul>
<li>vous effacez les données de navigation ou les « données de sites » ;</li>
<li>vous utilisez la navigation privée (tout est effacé à la fermeture) ;</li>
<li>le navigateur fait de la place tout seul : certains navigateurs peuvent effacer les données d'un site qui n'a pas été visité depuis plusieurs semaines.</li>
</ul>
<p><strong>Pour la garder en sécurité :</strong></p>
<ul>
<li><strong>Exportez-la</strong> de temps en temps : le bouton « Exporter » crée un petit fichier <code>.json</code> à garder où vous voulez.</li>
<li><strong>Pour changer d'appareil</strong> : exportez sur l'ancien, puis utilisez « Importer » sur le nouveau.</li>
<li><strong>Installez le site comme une application</strong> (menu du navigateur, « Installer » ou « Ajouter à l'écran d'accueil ») : les données d'une application installée sont mieux protégées.</li>
</ul>
</div>`
  },
  contact: {
    titre: "Contact",
    description: "Une erreur, une idée, un avis sur La Plume de Diderot ? Écrivez-nous depuis le site ou par courriel.",
    html: `<h1>Contact</h1>
<div class="fiche-texte">
<p>Une <strong>erreur</strong> dans un exercice, une règle mal expliquée, une <strong>idée</strong>, un <strong>avis</strong> sur le site ? Écrivez-nous : chaque message est lu, et les retours servent à améliorer le site.</p>
</div>
<form class="contact" method="post" action="/api/message" data-action="envoyer-message">
<label for="contact-sujet">Sujet</label>
<select id="contact-sujet" name="sujet">
<option value="avis">Un avis sur le site</option>
<option value="erreur">Une erreur dans un exercice ou une règle</option>
<option value="idee">Une idée, une suggestion</option>
<option value="autre">Autre chose</option>
</select>
<label for="contact-texte">Votre message</label>
<textarea id="contact-texte" name="texte" rows="7" minlength="5" maxlength="5000" required></textarea>
<label for="contact-adresse">Votre adresse courriel <span class="note">(facultatif : seulement si vous souhaitez une réponse)</span></label>
<input id="contact-adresse" type="email" name="contact" maxlength="200" autocomplete="email">
<div class="piege" aria-hidden="true"><label for="contact-site">Ne pas remplir ce champ</label><input id="contact-site" name="site" tabindex="-1" autocomplete="off"></div>
<input type="hidden" name="page" value="">
<p><button class="bouton principal" type="submit">Envoyer le message</button></p>
<p class="contact-retour" role="status"></p>
</form>
<div class="fiche-texte">
<h2>Par courriel</h2>
<p>Vous pouvez aussi écrire directement à <a href="mailto:projet-plume@proton.me">projet-plume@proton.me</a>.</p>
<h2>Vos données</h2>
<p>Le message, et votre adresse si vous la donnez, sont conservés chez l'hébergeur du site (Cloudflare), uniquement pour vous lire et vous répondre. Votre adresse IP n'est pas enregistrée. Pour faire effacer un message, il suffit de le demander par courriel.</p>
</div>`
  },
  merci: {
    titre: "Message envoyé",
    description: "Votre message a bien été envoyé.",
    html: `<h1>Merci !</h1>
<div class="fiche-texte"><p>Votre message a bien été envoyé. Si vous avez laissé votre adresse, nous vous répondrons.</p>
<p><a class="bouton principal" href="/">Retour à l'accueil</a></p></div>`
  },
  erreurEnvoi: {
    titre: "Message non envoyé",
    description: "Le message n'a pas pu être envoyé.",
    html: `<h1>Le message n'a pas pu être envoyé</h1>
<div class="fiche-texte"><p>Il est peut-être vide, ou trop de messages arrivent en ce moment. Réessayez plus tard, ou écrivez directement à <a href="mailto:projet-plume@proton.me">projet-plume@proton.me</a>.</p>
<p><a class="bouton principal" href="/contact">Revenir au formulaire</a></p></div>`
  },
  chiffres: {
    titre: "Le site en chiffres",
    description: "Combien d'exercices sont faits sur La Plume de Diderot : des totaux anonymes, mis à jour en continu.",
    html: `<h1>Le site en chiffres</h1>
<div class="fiche-texte">
<p>Combien d'exercices sont faits sur le site ? Ces totaux sont <strong>anonymes</strong> : à la fin d'une série, le site envoie seulement le nombre de réponses par règle, sans cookie ni identifiant. Personne ne peut savoir qui a fait quoi.</p>
</div>
<div class="chiffres" aria-live="polite"><p class="note">Les chiffres s'affichent avec JavaScript activé.</p></div>`
  }
};
