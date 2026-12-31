# Ramdam (ancien nom : Imposteur, gardé seulement pour les clés du téléphone `imposteur_…` et les caches)

Jeux de soirée : 2 à 12 joueurs dans la même pièce, chacun sur son téléphone (iPhone et Android). On rejoint une fois, puis on enchaîne les jeux : Imposteur, Qui de nous ?, Le Débat, Même longueur d'onde, Téléphone dessiné, Tu me connais ?, Tu préfères ?, Même mot, Mimes, Petit bac.
Appli web sans compte ni installation (les invités scannent un QR code), base en ligne Firebase gratuite. But : utilisable le 31/12/2026.
Suivre le skill `appli-iphone` (règles, vérifications, leçons).

## Règles
- **Un joueur ne doit jamais pouvoir lire la carte d'un autre** (règles du serveur, testées par `tests/regles_test.js`).
- Les mots de la famille ajoutés dans l'appli restent hors du code public.
- **Ne jamais perdre les données des personnes** ; copie datée dans `sauvegardes/` avant modification.
- Avant « fini » et avant publication : toutes les vérifications de `docs/VERIFS.md` et de la liste commune (`verifs.md` du skill `appli-iphone`).
- Publier seulement quand Jérémy écrit « publie ». Changer un réglage de son compte Firebase : lui demander avant.

## Index
- `app/` : l'appli, version 0.19.0 (en ligne) (`js/jeu/` = `moteur.js` règles d'Imposteur, `table.js` choix et déroulé des jeux, `jeux.js` règles des autres jeux, `questions.js`, `questions_plus.js`, `questions_perso.js`, `questions_encore.js`, `questions_lot1.js`, `questions_pref.js` = tout le contenu, réseau, partie ; `dessin.js` Téléphone dessiné ; `js/ecrans/` = écrans, `jeux.js` pour les nouveaux jeux, `dessin.js` ; `js/son.js` = sons).
- `tests/` : suites `*_test.js`, lancées avant chaque publication.
- `tools/` : `verifs.sh` (toutes les vérifications automatiques d'un coup), `serveur_essai.js` (faux Firebase local), `ecrans.js` (partie d'Imposteur filmée), `soiree.js` (soirée avec les autres jeux, filmée), `pannes.js` (essais de panne A à L), `essai_reel.js` (partie d'essai sur la vraie base).
- `docs/SUIVI.md` : avancement daté, testé / non testé.
- `docs/DECISIONS.md` : décisions et raisons.
- `docs/REGLES.md` : règles du jeu et conventions techniques.
- `docs/QUESTIONS_CHARTE.md` : **à lire avant d'écrire une question ou un mot** (ton par thème, interdits, exemples).
- `docs/FIREBASE.md` : la base en ligne, ce qui est fait et à faire ; `docs/firebase-regles.json` : ses règles.
- `docs/VERIFS.md` : vérifications propres à Ramdam et commandes.
- `docs/QUESTIONS.md` : questions ouvertes.
