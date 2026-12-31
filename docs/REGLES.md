# Règles

## Le jeu
- 1 imposteur, ou 2 possibles à partir de 7 joueurs. L'organisateur coche un ou plusieurs modes : il sait qu'il est imposteur, ou il a un mot proche sans le savoir, ou un mot au hasard (d'un autre thème) sans le savoir. En « mot au hasard », chaque carte porte le thème de son propre mot ; en « mot proche », les cartes montrent le mot seul, sans thème. S'il y a plusieurs modes, ils alternent d'une manche à l'autre ; celui de la manche est annoncé à tous.
- Déroulé : carte (appui maintenu) → à chacun son tour, selon la façon de jouer → discussion → vote secret → révélation, où le bouton « Votes » montre qui a voté pour qui (second vote compris). Un imposteur démasqué peut encore gagner en retrouvant le mot parmi 12, choisis proches. Points cumulés sur les manches.
- Façons de jouer (`app/js/ecrans/formes.js`, tous les textes) : un mot, questions, mime, histoire. « Surprise » (réglage de départ) commence par un mot, puis change à chaque manche, jamais deux fois de suite la même. Même moteur pour toutes.
- « Changer de mot » (menu ☰ de l'organisateur, jusqu'au vote) : même manche redistribuée, sans points. Mots « En famille » : connus aussi à 70 ans (pas de références récentes d'ados).
- Esprit : jeu d'ambiance, vivant, drôle, pas pénible. Manches courtes, consignes d'une ligne.
- Aide : 3 pages au premier jeu, puis un rappel par écran la première fois que chaque façon de jouer est découverte. « Je connais déjà » les coupe.
- **Rien à l'écran ne doit trahir l'imposteur** : textes, idées, sons et animations identiques pour tous.
- Vote appuyé (option, coupé au départ) : sur le premier vote, +1 si juste, −1 sinon. Le score total peut descendre sous zéro.
- Complice (option, coupé au départ) : à partir de 6 joueurs, 9 avec deux imposteurs. Il a le mot, sait qui est l'imposteur et l'aide ; l'imposteur ne sait pas qui l'aide. 2 points si au moins un imposteur échappe au vote, 1 si tous sont pris mais que le mot est retrouvé, 0 sinon. Tous savent qu'il existe, son nom n'apparaît qu'au résultat.
- Scores de la soirée (`S.soiree`) : somme des points et des victoires de chaque partie terminée ou arrêtée après au moins une manche. Égalité en tête : une victoire chacun. Les personnes parties y restent. Seul l'organisateur peut remettre à zéro.
- Petits défis (`App.DEFIS`, `formes.js`) : au résultat, pour l'imposteur battu ou quelqu'un sans point ; jamais à la dernière manche.
- Environ 920 mots tout public en 28 thèmes (`app/js/jeu/mots.js`). « Les mots » : « En famille » (départ), « Entre amis » (marques, réseaux, séries, jeux vidéo, souvenirs 90-2000, soirées, boulot, plus stars et télé) ou « Tous » ; thèmes au détail possibles + mots de la famille ajoutés dans l'appli.

## Technique
- Base : `/parties/CODE/` avec `salon` (visible de tous), `cartes/uid` (lisible par ce joueur seul), `coups/uid` (joueur et créateur), `secret` (créateur seul). Code de 5 caractères, lien `#p=CODE`.
- Données du téléphone : `imposteur_data`, `imposteur_partie`, `imposteur_onglet`. Changer la forme = augmenter `App.db.SCHEMA` + conversion + test.
- Palmarès : `moteur.cumuler` ajoute chaque partie à `soiree.h` (12 au plus, la partie publique est limitée à 20 000 signes) ; chaque téléphone les recopie dans `historique` (`App.db.noter`, clé = heure de fin).
- Boutons `data-act` + `App.actions[...]` ; pas de `style=""` ni de script dans la page (CSP). Texte des joueurs toujours par `App.ui.esc()`.
- Nouveau fichier de l'appli : l'ajouter à `FILES` de `app/sw.js`. Version identique dans `sw.js` et `App.VERSION`.
- Jamais de rechargement automatique pendant une partie.
- Sons (`app/js/son.js`) : fabriqués par le téléphone, aucun fichier. Champ `son` renvoyé par un écran, joué une fois à son arrivée ; liste `TABLE` = organisateur seulement. `App.son.SUSPENSE` doit rester égal à `--suspense` de `style.css`.
- Animations : transform et opacity seulement ; « Réduire les animations » montre tout immédiatement.
- Minuteur (`app/js/ecrans/minuteur.js`) : chaque téléphone compte seul ; début gardé dans `sessionStorage` (`imposteur_debat`), donc recharger ne relance pas le compte. Son de fin chez l'organisateur seulement.
- Votes : `qui` et `qui2` publiés par `vue(S)` en phase `resultat` seulement, jamais avant (testé). Réglages choisis : `reg`, à toutes les phases.
- Titres : attribués par `titres(S)` dans `moteur.js`, publiés en phase `fin` seulement ; textes dans `App.TITRES` (`resultat.js`), valables au féminin comme au masculin.

## Sauvegarde et apparence
- Restaurer un fichier ajoute seulement, ne retire jamais ; un fichier refusé ne change rien (`tests/sauvegarde_test.js`).
- Chaque jeu a sa couleur et son icône (`App.ICONE_JEU`, `.j-<jeu>`) : en ajouter une pour tout nouveau jeu.

## Classement
- Une seule fenêtre : « Ce soir » (partagé par la table) et « Depuis toujours » (palmarès de ce téléphone), tous jeux ou jeu par jeu. « Ce soir » jeu par jeu : les 12 dernières parties (limite de la base).

## Roue et mini tuto
- « Au hasard » : l'organisateur publie `roue` (n°, jeux possibles, jeu tiré) ; chaque téléphone la fait tourner jusqu'au même jeu. Toucher la roue la passe.
- Première partie d'un jeu sur un téléphone : ses règles s'ouvrent seules, une fois (Imposteur a son aide en trois pages).

## Contenu, thèmes et questions maison
- Ambiance (`moteur.AMBIANCES`) : **trois modes, Famille (départ), Amis, Couple, un seul à la fois**, choisis directement au salon (« Vous êtes… ») ; difficulté dans le menu ; règle `themes` et `themesQ`. Ce qui sort d'abord (`table.piocherSoir`) : une source tirée au hasard, à chances égales, parmi les questions personnelles du mode, celles du mode et de la saison, et les questions maison ; puis les listes générales.
- Le Débat (3 à 12, 6 questions) : vote secret, camps montrés, débat, revote ; le camp qui a grossi marque 1 point par membre. 30 % de débats sur quelqu'un de la table si « Débats sur vous ».
- Contenu de chaque ambiance (`table.CONTENU`) : Famille = Famille, Souvenirs, Anniversaire ; Amis = Amis, Boulot, Souvenirs, Anniversaire ; Couple = Couple. Saisons ajoutées d'elles-mêmes (`table.SAISONS`, jamais en Couple seul) : Fêtes 1/12 au 6/1, Réveillon 28/12 au 1/1, Été 1/6 au 15/9, Halloween 15/10 au 2/11. Les mots d'Imposteur et de Même mot suivent les mêmes dates (`moteur.themesDuSoir`), dans les trois modes ; des thèmes choisis un par un sortent toujours.
- Hasard sans redite : tout ce qui est sorti (questions, mimes, dessins, mots, lettres) est retenu sur le téléphone de l'organisateur et ne revient qu'une fois la liste épuisée (`table.piocher`, clé `S.faites` ; mots d'Imposteur : `S.joues`, 500). Si quelqu'un d'autre crée la partie un autre soir, sa mémoire est vide.
- Tu préfères ? (3 à 12, 10 questions) : deux choix, vote secret ; le camp le plus nombreux marque 1. Égalité : aucun point, la question suivante vaut double. Questions 3, 6 et 9 : « Que voterait Max ? », une personne répond pour elle, les autres devinent ; bonne réponse = 1 point, et 1 pour la personne si au moins la moitié a trouvé. Pourcentages montrés après le vote.
- Contenu : `questions.js`, complété par `questions_plus.js`, `questions_perso.js` (modes) et `questions_encore.js` (grand stock) et `questions_lot1.js` (un fichier par lot ; nouveau lot = l'ajouter dans `index.html`, `sw.js` et les tests). `tests/redites_test.js` bloque les redites. Avant d'en écrire : `docs/QUESTIONS_CHARTE.md`. Vos questions : 60 au plus, 140 caractères (`data.maison`).
- Pas de redite : traces des questions posées (`data.posees`, 25 000 caractères en tout, limite du serveur : 60 000), remises à zéro quand une liste est épuisée. SCHEMA 3.

## Les jeux de Ramdam
- Un jeu = ses règles dans `app/js/jeu/jeux.js` (`App.JEUX`), ses textes dans `App.FICHES`, son écran dans `App.JEU` (`app/js/ecrans/jeux.js`), ses questions dans `questions.js`, ses essais dans `tests/jeux_test.js`.
- Ce qui est secret (cible, réponses) reste chez l'organisateur jusqu'au dévoilement et ne passe que par la carte de la personne concernée.
- Qui de nous ? : 8 questions, 1 point si on désigne la personne la plus citée ; si personne n'est cité deux fois, aucun point.
- Même longueur d'onde : 4, 3 ou 2 points selon la distance ; le guide marque la moyenne. À deux : 6 manches, score commun sur 24.
- Tu me connais ? : 10 questions, rôles échangés. Même mot : 12 essais.
- Mots tapés (Même mot, Petit bac), `App.pareil` : tolérer casse, accents, accords, petit mot devant et faute légère, **mais un mot ne doit jamais passer pour un autre** (demandes de Jérémy, 29/12) ; dans le doute, différents. Paires voisines à séparer : `App.FAUX_AMIS` ; chaque confusion signalée y va, avec un test.
- Mimes (3 à 12) : seul le mime reçoit le mot (carte secrète) et désigne qui a trouvé. Petit bac (2 à 12) : étapes écrire, vérifier (une catégorie à la fois), points ; un article devant le mot est ignoré.
- Programme : choix du jeu « Programme » = 5 jeux au plus dans l'ordre `table.ORDRE` selon le nombre ; un jeu à réglages attend au salon.
- Podium : compteur `S.podium`, chaque téléphone ouvre la fenêtre quand il change. Minuit et podium : `app/js/ecrans/fete.js`.
- Téléphone dessiné (`js/jeu/dessin.js`, `js/ecrans/dessin.js`) : phrase, dessin, description, dessin… Une phrase manquante est remplacée par une phrase toute prête, un dessin manquant est sauté. On continue à 2 si des joueurs partent. Un dessin fait au plus 16 000 signes ; brouillon gardé sur le téléphone (`imposteur_brouillon`).
- Les jeux coopératifs à deux ne comptent pas dans les scores de la soirée.
- Les questions restent jouables devant des enfants et sans méchanceté.

## Difficulté (0.17.0)
| Jeu | Facile | Normal | Difficile |
|---|---|---|---|
| Même longueur d'onde (zones 4/3/2 points) | 8/18/28 | 5/12/20 | 3/8/14 |
| Petit bac | 3 catégories, 120 s | 4, 90 s | 6, 60 s |
| Même mot (essais) | 15 | 12 | 6 |
| Mimes | `mimesFacile` | `mimes` | `mimesDifficile` |
| Téléphone dessiné (temps pour dessiner) | 120 s | 90 s | 60 s |

Fixée au lancement du jeu (`S.x.niv`). Imposteur, Qui de nous, Le Débat, Tu me connais : sans difficulté.

## Questions personnelles
Modes Couple, Amis, Famille : `questions_perso.js` et la fin de `questions_encore.js`. Ton et interdits : `docs/QUESTIONS_CHARTE.md`.
