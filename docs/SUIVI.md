# Suivi

## 29/12/2026 — 0.17.0 (publiée)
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
- À faire : Jérémy relit `sauvegardes/contenu_en_attente/A_RELIRE.md`. Volumes sous les objectifs (qui ~223/250, longueur d'onde ~117/150, tu me connais ~86/120, dessin ~177/250, mots ~864/1000).

## 27/12/2026 — v0.12.0 publiée (« publie une fois terminé »)
- Fait : classement au salon (ce soir ou depuis toujours, tous jeux ou par jeu) ; roue du « au hasard » ; mini tuto à la première partie de chaque jeu ; couleur et icône par jeu ; qui a répondu sur les écrans d'attente ; cible d'onde lisible et curseurs aux initiales ; réglages d'Imposteur repliés (« Plus d'options ») ; sauvegarder et restaurer mots de la famille et palmarès ; élisions ; palmarès vide expliqué.
- Testé : 9 suites et `node --check` ; pannes 12/12 WebKit et Chromium ; Imposteur filmé à 12 (petit clair) et 5 (grand sombre), soirées à 5, à 2 et dessin : 0 alerte ; données d'un téléphone 0.11.0 gardées ; restauration dans les deux moteurs. Copie d'avant : `sauvegardes/app-2026-12-27-v0.11.0/`.
- Non testé : vrais téléphones (roue, partage et choix du fichier sur iPhone, sons), vraie base, comparaison avant/après en images.
- En attente : mise à jour « contenu » (Le Débat, thèmes, mémoire des questions) d'une autre session, à reporter par-dessus.

## 27/12/2026 — vérification avant publication de la 0.11.0 (les deux ensembles)
- 8 suites et `node --check` OK ; pannes 12/12 Chromium et WebKit ; Imposteur filmé à 12 (petit clair) et à 5 (grand sombre, WebKit), seules alertes « défile » sur les réglages ; soirée filmée petit sombre : 0 alerte.
- Non testé : vrais téléphones, vraie base.

## 27/12/2026 — v0.11.0 publiée : palmarès et historique
- Fait : chaque téléphone garde les parties terminées (bouton « Palmarès » : accueil, menu, scores de la soirée), même d'une soirée à l'autre ; effaçable. Données : schéma 2, champs `historique` et `effaceLe`. Aucune règle Firebase à changer.
- Testé : 8 suites, soirée filmée ×2 (0 alerte), pannes 12/12 (à lancer seules : faux échecs si d'autres contrôles tournent en même temps), Imposteur filmé petit clair (2 alertes « défile » sur l'écran de réglages).
- Non testé : vrais iPhone, vraie base, autres variantes d'`ecrans.js`.
- Copie d'avant : `sauvegardes/2026-12-27_avant-historique/`.

## 27/12/2026 — v0.11.0 publiée : réglages après le choix du jeu
- À faire : des réglages pour chaque jeu (demande de Jérémy) : proposer les options jeu par jeu avant de coder.
- Fait : plus de réglages au salon ; choisir Imposteur (vote, liste ou hasard) ouvre ses réglages chez l'organisateur, puis « Commencer ». « Rejouer » repart sans repasser par là.
- Testé : 8 suites, pannes A à L, partie filmée (petit, sombre, 5 joueurs : 2 alertes « défile », attendues) et soirée filmée (grand, clair : 0 alerte).
- Non testé : vrais téléphones, partie à 12, écran de réglages en clair.

## 27/12/2026 — v0.10.1 : icône mégaphone (D2, choisie par Jérémy)
- Testé : 8 suites et `node --check` OK ; icône relue en 512 px.
- Non testé : audit d'écrans et pannes (aucun écran modifié) ; icône sur un vrai téléphone.

## 27/12/2026 — Ramdam partout
- Fait : dépôt `9arto/ramdam`, adresse `https://9arto.github.io/ramdam/` (répond, v0.10.0, hors-ligne actif dans Chromium ; l'ancienne donne 404), dossier `Documents/CLAUDE/Ramdam`, branche de travail fusionnée et retirée.
- À faire : sur les iPhone : supprimer l'ancienne icône et réinstaller depuis la nouvelle adresse.

## 27/12/2026 — v0.10.0 « Téléphone dessiné » (publiée)
**Fait** : jeu de dessin à la Gartic Phone (3 à 12 joueurs) : phrase, dessin, description, dessin…, puis album dévoilé par l'organisateur. Règles Firebase complétées avec l'accord de Jérémy (`FIREBASE.md`). Sauvegarde : `sauvegardes/avant-0.10.0_2026-12-27.tgz`.
**Testé sur ce Mac, fausse base** : les 8 suites, aussi avec le jeu caché ; soirées de dessin filmées à 3 et 6 joueurs (Safari petit clair, grand sombre), 5 et 12 (Chrome grand sombre, petit clair) ; soirée des autres jeux à 5 et Imposteur à 6, sans alerte ; essais de panne A à L : 12 sur 12 dans Safari et dans Chrome.
**Testé sur la vraie base** (`tools/essai_reel.js`, 5 téléphones simulés, tout effacé après) : tous les jeux jusqu'au bout, dessin compris ; triches refusées (dessiner sur la feuille d'un autre, lister les dessins, dessin abîmé ou trop lourd).
**Pas testé** : dessiner au doigt sur de vrais téléphones (iPhone et Android), à faire avant le 31 ; la partie réelle à 12.
**Reste** : icône encore au style d'Imposteur ; en janvier : Qui a écrit ça ?, Phrase à trous, Le bluff, Faux artiste, désamorçage à deux.

## 27/12/2026 — v0.9.0 « Ramdam » (publiée)
**Fait** : nouveau nom ; base à plusieurs jeux (vote, choix de l'organisateur, hasard ; jeu suivant, rejouer, retour au salon ; scores de la soirée communs) ; quatre jeux de plus : Qui de nous ? (3 à 12), Même longueur d'onde (2 à 12), Tu me connais ? et Même mot (à 2). Les règles d'Imposteur ne changent pas. Rien à changer dans Firebase. Sauvegarde : `sauvegardes/avant-0.9.0_2026-12-27.tgz`.
**Testé sur ce Mac, fausse base** : les 7 suites ; soirées filmées sans alerte à 12 (Safari petit clair), 5 (Safari clair, Chrome sombre) et 2 joueurs (Safari petit sombre, Chrome clair) ; Imposteur complet à 5 et 8 joueurs sans alerte ; essais de panne 11 sur 11 dans Safari et dans Chrome (sur Imposteur ; les départs en cours des nouveaux jeux sont couverts par `jeux_test.js`).
**Testé sur la vraie base** (`tools/essai_reel.js`, 5 téléphones simulés, tout effacé après) : une manche d'Imposteur, les quatre nouveaux jeux jusqu'au bout, tentatives de triche refusées.
**Pas testé** : sur de vrais téléphones ; ni l'intérêt des questions avec de vraies personnes.

## 27/12/2026 — v0.8.0 (publiée)
**Fait** : scores de la soirée (idée n° 2). Contient la 0.7.0 et la 0.6.1. Sauvegarde : `sauvegardes/avant-0.8.0_2026-12-26.tgz`.
**Testé sur ce Mac, fausse base** : les 6 suites ; parties filmées sans alerte, Safari petit clair 12 joueurs et Chrome grand sombre 6 joueurs. Essais de panne : 11 sur 11 dans Safari et dans Chrome.
**Pas testé** : sur de vrais téléphones.

## 26/12/2026 — v0.7.0 (jamais publiée seule, incluse dans la 0.8.0)
**Fait** : 7 thèmes « Entre amis » et le réglage « Les mots » ; vote appuyé ; complice. Contient la 0.6.1 (plusieurs modes d'imposteur, dernière chance à 12 mots). Audit visuel : résultat à 12 joueurs resserré sur petit téléphone, nom du complice plus répété quand c'est lui l'accusé.

**Essai réel (Jérémy)** : plusieurs parties jouées avec la version en ligne, tout marchait bien, Android compris.

**Testé sur ce Mac, avec la fausse base locale**
- Les 6 suites `tests/*_test.js` : bonnes (851 manches, dont 390 avec complice).
- Parties filmées, 0 alerte : Safari grand clair 6 joueurs et Chrome petit sombre 12 joueurs 2 imposteurs, Safari petit clair 12 joueurs 2 imposteurs (thèmes amis, vote appuyé, complice), Safari petit clair 8 joueurs.
- Essais de panne A à K : 11 sur 11 dans les deux moteurs.

**À faire** : étapes restantes de `FIREBASE.md` (accord de Jérémy).

## 26/12/2026 — v0.6.0 (publiée)
**Fait** : imposteur « Surprise » (le réglage change à chaque manche) ; petits défis pour rire au résultat ; 130 mots actuels en 5 thèmes (stars, chanteurs, groupes et tubes, télé et jeux vidéo, vie d'aujourd'hui) ; bouton « i » avec les règles choisies pour la partie ; bouton « Votes » au résultat (qui a voté pour qui). Contient aussi la 0.5.0.

**Testé sur ce Mac, avec la fausse base locale**
- Les 6 suites `tests/*_test.js` : bonnes (442 mots ; votes cachés jusqu'au résultat).
- Parties filmées, 0 alerte : Chrome petit sombre et Safari petit clair 12 joueurs 2 imposteurs tout en surprise, Safari grand sombre 6 joueurs, Safari petit clair 5 joueurs. Votes affichés comparés à ceux comptés par l'organisateur.
- Essais de panne A à K : 11 sur 11 dans les deux moteurs.

**Testé sur la vraie base Firebase** (0.1.0) : partie complète à 5 téléphones simulés, 7 tentatives de triche refusées, organisateur absent remplacé.

## 26/12/2026 — v0.5.0 (jamais publiée seule, incluse dans la 0.6.0)
**Fait** : troisième réglage pour l'imposteur, « Au hasard » (un mot d'un tout autre thème, sans être prévenu).

**Testé sur ce Mac, avec la fausse base locale**
- Toutes les suites `tests/*_test.js` : bonnes.
- Parties filmées en « Au hasard », 0 alerte : Safari petit clair 6 joueurs, Chrome petit sombre 12 joueurs 2 imposteurs.
- Essais de panne A à K : 11 sur 11 dans les deux moteurs.

## 26/12/2026 — v0.4.0 (publiée)
**Fait** : titres pour rire sur le classement final ; minuteur de discussion facultatif (Libre, 1, 2, 3 min) ; sur petit téléphone à 9 joueurs ou plus, l'astuce du résultat est masquée (elle débordait).

**Testé sur ce Mac, avec la fausse base locale**
- Toutes les suites `tests/*_test.js` : bonnes.
- Parties filmées, 0 alerte : Safari petit clair 5, 8 et 9 joueurs, Chrome petit sombre 12 joueurs 2 imposteurs, Safari grand clair 6 joueurs questions. Résultat essayé avec les prénoms les plus longs.
- Essais de panne A à K : 11 sur 11 dans les deux moteurs.
