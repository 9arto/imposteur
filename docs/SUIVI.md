# Suivi

## 27/12/2026 — v0.9.0 « Ramdam » (branche `ramdam`, PAS publiée)
**Fait** : nouveau nom ; base à plusieurs jeux (vote, choix de l'organisateur, hasard ; jeu suivant, rejouer, retour au salon ; scores de la soirée communs) ; quatre jeux de plus : Qui de nous ? (3 à 12), Même longueur d'onde (2 à 12), Tu me connais ? et Même mot (à 2). Les règles d'Imposteur ne changent pas. Rien à changer dans Firebase. Sauvegarde : `sauvegardes/avant-0.9.0_2026-12-27.tgz`.
**Testé sur ce Mac, fausse base** : les 7 suites ; soirées filmées sans alerte à 12 (Safari petit clair), 5 (Safari clair, Chrome sombre) et 2 joueurs (Safari petit sombre, Chrome clair) ; Imposteur complet à 5 et 8 joueurs sans alerte ; essais de panne 11 sur 11 dans Safari et dans Chrome (sur Imposteur ; les départs en cours des nouveaux jeux sont couverts par `jeux_test.js`).
**Testé sur la vraie base** (`tools/essai_reel.js`, 5 téléphones simulés, tout effacé après) : une manche d'Imposteur, les quatre nouveaux jeux jusqu'au bout, tentatives de triche refusées.
**Pas testé** : sur de vrais téléphones ; ni l'intérêt des questions avec de vraies personnes.
**Reste** : Téléphone dessiné (nouvelles règles Firebase, accord de Jérémy avant ; décision le 30/12) ; icône encore au style d'Imposteur ; en janvier : Qui a écrit ça ?, Phrase à trous, Le bluff, Faux artiste, désamorçage à deux.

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
