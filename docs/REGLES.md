# Règles

## Le jeu
- 1 imposteur, ou 2 possibles à partir de 7 joueurs. Au choix : il sait qu'il est imposteur, ou il a un mot proche sans le savoir, ou un mot au hasard (d'un autre thème) sans le savoir. Sa carte porte alors le thème de son propre mot.
- Déroulé : carte (appui maintenu) → à chacun son tour, selon la façon de jouer → discussion → vote secret → révélation. Un imposteur démasqué peut encore gagner en devinant le mot. Points cumulés sur les manches.
- Façons de jouer (`app/js/ecrans/formes.js`, tous les textes) : un mot, questions, mime, histoire. « Surprise » (réglage de départ) commence par un mot, puis change à chaque manche, jamais deux fois de suite la même. Même moteur pour toutes.
- Esprit : jeu d'ambiance, vivant, drôle, pas pénible. Manches courtes, consignes d'une ligne.
- Aide : 3 pages au premier jeu, puis un rappel par écran la première fois que chaque façon de jouer est découverte. « Je connais déjà » les coupe.
- **Rien à l'écran ne doit trahir l'imposteur** : textes, idées, sons et animations identiques pour tous.
- 312 mots tout public par thèmes (`app/js/jeu/mots.js`) + mots de la famille ajoutés dans l'appli.

## Technique
- Base : `/parties/CODE/` avec `salon` (visible de tous), `cartes/uid` (lisible par ce joueur seul), `coups/uid` (joueur et créateur), `secret` (créateur seul). Code de 5 caractères, lien `#p=CODE`.
- Données du téléphone : `imposteur_data`, `imposteur_partie`, `imposteur_onglet`. Changer la forme = augmenter `App.db.SCHEMA` + conversion + test.
- Boutons `data-act` + `App.actions[...]` ; pas de `style=""` ni de script dans la page (CSP). Texte des joueurs toujours par `App.ui.esc()`.
- Nouveau fichier de l'appli : l'ajouter à `FILES` de `app/sw.js`. Version identique dans `sw.js` et `App.VERSION`.
- Jamais de rechargement automatique pendant une partie.
- Sons (`app/js/son.js`) : fabriqués par le téléphone, aucun fichier. Champ `son` renvoyé par un écran, joué une fois à son arrivée ; liste `TABLE` = organisateur seulement. `App.son.SUSPENSE` doit rester égal à `--suspense` de `style.css`.
- Animations : transform et opacity seulement ; « Réduire les animations » montre tout immédiatement.
- Minuteur (`app/js/ecrans/minuteur.js`) : chaque téléphone compte seul ; début gardé dans `sessionStorage` (`imposteur_debat`), donc recharger ne relance pas le compte. Son de fin chez l'organisateur seulement.
- Titres : attribués par `titres(S)` dans `moteur.js`, publiés en phase `fin` seulement ; textes dans `App.TITRES` (`resultat.js`), valables au féminin comme au masculin.
