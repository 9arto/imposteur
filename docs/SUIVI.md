# Suivi

## 31/12/2026 — 0.19.0 publiée (« publie ») : « Tu préfères ? » et trois ambiances
- Nouveau jeu « Tu préfères ? » (3 à 12) : règles dans `REGLES.md`. 211 dilemmes (`js/jeu/questions_pref.js`), refaits une fois à la demande de Jérémy : cas de conscience qui divisent, avec une mise en situation facultative.
- Ambiances réduites à Famille, Amis, Couple ; saisons ajoutées d'elles-mêmes à leur date. Un ancien réglage (Réveillon, Été…) est converti.
- Un seul mode à la fois, choisi au salon. Amis enrichi dans tous les jeux : Qui de nous 184, Débat 86, Tu me connais 153, Longueur d'onde 60, Mimes 55, Dessin 43, Petit bac 40, Tu préfères 75, Imposteur 133 paires de mots (fin de `questions_lot1.js`, `questions_pref.js`, `mots.js`).
- Mots de saison d'Imposteur et de Même mot : seulement à leur date (demande de Jérémy).
- Rien ne revient avant d'avoir tout vu : ajouté pour Même mot, les lettres du Petit bac et le mot sans rapport de l'imposteur (les autres jeux le faisaient déjà) ; mémoire d'Imposteur portée de 200 à 500 mots.
- À plus de 8 joueurs, les points de « Même longueur d'onde » sortaient de l'écran : corrigé.
- Copies d'avant : `sauvegardes/2026-12-31-avant-tu-preferes/` et `2026-12-31-avant-trois-modes/`.
- Contrôle complet (`tools/verifs.sh`) passé ; 128 anciens profils relus sans perte ; site en ligne identique au Mac (45 fichiers) ; `essai_reel.js` passé sur la vraie base, « Tu préfères ? » compris. Pas testé : vrais téléphones.

## 31/12/2026 — 0.18.3 : préparation de la clé Google
- Les connexions à Google envoient l'adresse du site (`referrerPolicy: 'origin'`, `reseau.js`). Rien ne change à l'écran. Clé Google limitée au site le 31/12/2026, une fois les téléphones à jour (détail : `docs/FIREBASE.md`).
- `verifs.sh` complet et `essai_reel.js` passés. Copie d'avant : `sauvegardes/2026-12-31-avant-0.18.3/`.

## 29/12/2026 — 0.18.2 (publiée le 30/12) : deux bugs vus sur iPhone
- `{m}` affiché : le 2e téléphone était resté en 0.18.0. Désormais l'organisateur envoie sa version ; un téléphone en retard se recharge seul, une fois (`update.suivre`). Ne joue qu'à partir de 0.18.2.
- `&#39;` affiché dans « Tu me connais ? » : question protégée deux fois. Corrigé ; `tests/affichage_connais_test.js` rend toutes les questions des deux côtés.
- « Tu me connais ? » : questions et réponses reformulées pour marcher au féminin comme au masculin ; « de Max côté » réparé. Seul ce jeu a été relu.
- Garde-fous : `francais_test.js` (accords, phrases cassées), texte brut refusé sur chaque écran filmé, soirées des autres jeux ajoutées à `verifs.sh` (elles n'y étaient pas).
- `verifs.sh` : limite de temps sur chaque programme, pour ne plus rester bloqué en silence.
- Copie d'avant : `sauvegardes/2026-12-29-avant-0.18.2/`. Vérifié avant publication (30/12) : suites, 106 + 101 + 67 + 40 écrans filmés, 0 alerte ; pannes A à L dans les deux moteurs (D relancé seul après correction d’un faux positif du contrôle). Pas testé : rechargement sur vrais téléphones.

## 29/12/2026 — 0.18.1 (publiée) : « Tu me connais ? » plus clair
- La personne concernée lit « tu » (`js/jeu/questions_tu.js`), l'autre lit les prénoms ; « l'autre » remplacé par le prénom.
- Questions de couple sans contexte réécrites ; 60 questions « connais », 28 « Qui de nous » et 16 débats de couple plus intimes.
- Problèmes et règles notés dans `QUESTIONS_CHARTE.md`. Copie d'avant : `sauvegardes/app-2026-12-29-v0.18.0`.
- À relire par Jérémy : les nouvelles questions intimes. Pas testé : vrais téléphones.

## 29/12/2026 — 0.18.0 (publiée) : qualité des questions
- Mélange corrigé (`table.piocherSoir`) : avec Réveillon + Famille, le réveillon ne sortait jamais dans Qui de nous et Le Débat ; maintenant une question sur deux. Essai ajouté dans `jeux_test.js`.
- Redites et questions gênantes retirées, situations précises écrites à la place ; lot 1 (`questions_lot1.js`) pour tous les jeux et tous les modes. Réveillon a maintenant ses mimes et ses catégories de Petit bac.
- `tests/redites_test.js` bloque les redites ; mémoire des questions déjà sorties agrandie : plus de limite de 600 par liste, mais un plafond de 25 000 caractères en tout, car elle part avec l'état de la partie (le serveur refuse au-delà de 60 000).
- Téléphone dessiné, petit iPhone : l'écran débordait de 15 px quand la phrase à dessiner prenait deux lignes (pris d'abord pour un faux souci). Feuille réduite de 18 px, essai L rendu systématique.
- Dossier mis à jour : charte des questions, décisions, index, anciennes entrées du suivi archivées.
- Copie d'avant : `sauvegardes/app-2026-12-29-v0.17.0` et `sauvegardes/docs-2026-12-29-v0.17.0`.
- Thèmes qui s'épuisaient en deux parties renforcés : Boulot, Souvenirs, Fêtes, Été, Halloween, Anniversaire.
- Vérification raccourcie : 5 min 31 → 3 min 55, mêmes contrôles (pannes par groupes de 4, photos prises une fois l'écran posé). Outils d'avant : `sauvegardes/tools-2026-12-29`.
- Testé : `tools/verifs.sh` complet, tout est bon. Pas testé : vrais téléphones.
- À faire : retour de Jérémy sur les textes et après une vraie soirée, puis compléter ce qui manque.

## 29/12/2026 — 0.17.0 (publiée)
- En ligne, vérifié : action GitHub verte, `sw.js` en 0.17.0, nouveaux fichiers de questions servis.
- Ambiances : plusieurs à la fois, « Tout décocher » ; « Tout cocher / décocher » aussi pour les thèmes de questions et de mots.
- Difficulté Facile / Normal / Difficile (fenêtre Ambiance, organisateur). Normal = comme la 0.16.0.
- Vrais modes Couple, Amis, Famille (`questions_perso.js`) : questions personnelles tirées d'abord dans Qui de nous, Tu me connais, Longueur d'onde et Le Débat (retour de Jérémy : trop général).
- Grand stock (`questions_encore.js`) : environ 300 textes personnels par mode (dont une centaine pour Tu me connais), plus des ajouts à tous les thèmes, Petit bac, Mimes et Dessin. Demande de Jérémy : enchaîner les parties sans redite.
- Vérifié le 29/12 : suites, 2 parties d'Imposteur filmées (0 alerte), pannes webkit et chromium 12/12, soirées « nouveaux » et « 2 joueurs sombre » (0 alerte), « réveillon » petit écran (6 alertes de défilement, liste de jeux et thèmes, comme en 0.16.0). Corrigé : Petit bac à 6 catégories sur 2 colonnes, dessin qui débordait de 3 px. Non testé : vrais téléphones, vraie base ; questions non relues par Jérémy.
- Même mot : départ de deux mots au hasard. Tous les jeux à réponses : « X a déjà répondu » avant de répondre.

## 29/12/2026 — 0.16.0 préparée, PAS publiée : « tout avant le 31 »
- Fait : décompte de minuit (31/12, sur tous les téléphones ; essai dans les Réglages) ; podium de la soirée avec titres ; thèmes Été, Halloween, Anniversaire (mots et questions) ; apparitions animées ; choix du jeu « Programme » (5 jeux à la suite) ; jeux Petit bac et Mimes.
- Ajouté à la demande de Jérémy : Même mot et Petit bac tolèrent majuscules, accents et fautes d'orthographe.
- Publié le 29/12 sur demande de Jérémy avant la fin de `tools/verifs.sh` (lancé en fond).
- Vérifications (29/12, terminées après publication) : `verifs.sh` tout bon ; soirées filmées à 2 et 5 joueurs : 0 alerte, sauf « Réveillon » sur petit écran (5 alertes de défilement : liste des jeux, thèmes du Débat ; boutons toujours visibles, laissé tel quel). En ligne contrôlé : v0.16.0.
- Non testé : vrais téléphones, vraie base, clavier iPhone sur le Petit bac, minuit réel.
- Sauvegarde d'avant : `sauvegardes/app-2026-12-29-v0.15.0-avant-ajouts/`.

## 29/12/2026 — 0.15.0 préparée, PAS publiée : ambiance de soirée et pack Réveillon
- Fait : au salon, l'organisateur choisit « Réveillon, Famille, Amis, Couple » (règle les mots d'Imposteur et les thèmes de questions ; rien à l'écran si réglé à la main). Pack Réveillon : 20 paires de mots, 24 « Qui de nous », 12 débats, 20 cibles de longueur d'onde, 15 « Tu me connais », 30 dessins. Version d'avant : `sauvegardes/app-2026-12-29-v0.14.0/`.
- Testé : suites ; 3 soirées filmées en Réveillon (5, 12, dessin) : 0 alerte. `verifs.sh` : tout est bon (suites, 2 parties filmées, pannes 12/12 WebKit et Chromium), après correction d'un défilement du salon sur petit écran.
- Non testé : vrais téléphones, vraie base.
- Jérémy (29/12) : l'appli a été essayée sur iPhone et fonctionne (version publiée).
- Écartés pour après le 31 : programme de soirée, gages, décor par ambiance.

## 27/12/2026 — 0.14.0 publiée (« publie ») : changer de mot, mots « En famille »
- Fait : « Changer de mot » (menu ☰ de l'organisateur ; cartes, indices, débat), même manche redistribuée sans points. 26 paires « En famille » remplacées par des références connues à 70 ans ; « Télé et jeux vidéo » devient « À la télé ». Copie d'avant : `sauvegardes/mots-2026-12-27.js`.
- Testé : suites, 2 parties filmées (12 petit clair, 5 grand sombre) 0 alerte, pannes 12/12 WebKit et Chromium.
- Non testé : vrais téléphones, vraie base, essais de malveillance (aucun nouvel échange avec la base).

## 27/12/2026 — Firebase
- Fait : partie d'essai `UMW3B` effacée. Clé limitée à 2 API (pas de limite par site : elle aurait bloqué le jeu ; détail dans `FIREBASE.md`).
- Testé : `essai_reel.js` après la limite, tout bon (5 téléphones simulés, tous les jeux, ménage).
- Non testé : depuis un vrai téléphone.
- À faire avant le 31 : essai sur vrais téléphones.

## 27/12/2026 — 0.13.1 publiée (« publie ») : paires d'Imposteur refaites
- Fait : toutes les paires de `app/js/jeu/mots.js` avec plus d'écart ; en « mot proche », plus de thème sur les cartes. Copie d'avant : `sauvegardes/mots_2026-12-27.js`.
- Testé : suites et `node --check` ; 2 parties filmées en « mot proche » (12 petit clair, 5 grand sombre) : 0 alerte ; pannes 12/12 WebKit et Chromium. Essais de malveillance non refaits (rien n'y touche).
- Non testé : en soirée (l'écart est-il bon ?), vrais téléphones, vraie base.

## 27/12/2026 — 0.13.0 publiée (« publie une fois terminée ») : Le Débat et plus de contenu
- Fait : jeu Le Débat ; 6 thèmes de questions ; questions maison ; questions déjà posées retenues d'une soirée à l'autre ; beaucoup plus de questions, dessins et mots.
- Testé : 9 suites et `node --check` ; pannes WebKit 12/12, Chromium 11/12 puis A seul réussi deux fois (charge) ; Imposteur filmé à 12 (petit clair) et à 5 (grand sombre), soirées à 5 (clair et sombre), à 2 et dessin : 0 alerte ; ancien profil relu après mise à jour. Copie d'avant : `sauvegardes/app-2026-12-27-v0.12.0/`.
- Non testé : vrais téléphones, vraie base.
- À faire : Jérémy relit le contenu (liste à jour : voir `docs/QUESTIONS.md`). Volumes sous les objectifs (qui ~223/250, longueur d'onde ~117/150, tu me connais ~86/120, dessin ~177/250, mots ~864/1000).

Avant la 0.13.0 : `docs/archives/SUIVI_jusqu_au_27-12-2026.md`.
