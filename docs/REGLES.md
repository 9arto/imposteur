# Règles

## Le jeu
- 1 imposteur, ou 2 possibles à partir de 7 joueurs. Au choix : il sait qu'il est imposteur, ou il a un mot proche sans le savoir.
- Déroulé : carte (appui maintenu) → un mot d'indice chacun à voix haute → discussion → vote secret → révélation. Un imposteur démasqué peut encore gagner en devinant le mot. Points cumulés sur les manches.
- 312 mots tout public par thèmes (`app/js/jeu/mots.js`) + mots de la famille ajoutés dans l'appli.

## Technique
- Base : `/parties/CODE/` avec `salon` (visible de tous), `cartes/uid` (lisible par ce joueur seul), `coups/uid` (joueur et créateur), `secret` (créateur seul). Code de 5 caractères, lien `#p=CODE`.
- Données du téléphone : `imposteur_data`, `imposteur_partie`, `imposteur_onglet`. Changer la forme = augmenter `App.db.SCHEMA` + conversion + test.
- Boutons `data-act` + `App.actions[...]` ; pas de `style=""` ni de script dans la page (CSP). Texte des joueurs toujours par `App.ui.esc()`.
- Nouveau fichier de l'appli : l'ajouter à `FILES` de `app/sw.js`. Version identique dans `sw.js` et `App.VERSION`.
- Jamais de rechargement automatique pendant une partie.
