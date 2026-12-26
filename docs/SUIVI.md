# Suivi

## 26/12/2026 — v0.1.0, pas encore en ligne
**Fait** : jeu complet (création, QR code, cartes, indices, vote, révélation, points), style B, 312 mots, mots de la famille, icônes, base Firebase créée avec ses règles (voir `FIREBASE.md`).

**Testé sur ce Mac, avec la fausse base locale** (`tools/serveur_essai.js`)
- Suites `tests/*_test.js` : bonnes (`moteur_test` lancée en 2 parts, Mac très chargé).
- Parties complètes filmées (`ecrans.js`) : 6 passes, moteurs de Safari et de Chrome, 5 à 12 joueurs, clair et sombre, petit et grand écran : 0 alerte.
- Essais de panne A à J (`pannes.js`), dans les deux moteurs : bons.
- 5 QR codes relus par le lecteur d'Apple.

**Testé sur la vraie base Firebase** (depuis ce Mac)
- `essai_reel.js reprise` : bon. 5 téléphones simulés, 7 tentatives de triche refusées, manche complète, organisateur absent remplacé (absence vue en 50 s environ), manche suivante lancée, partie et identités effacées.
- Une manche filmée à 4 joueurs dans le moteur de Safari : 38 écrans, 0 alerte.

**Pas testé** : de vrais téléphones (caméra, veille, réseau de la maison).

**À faire, dans l'ordre**
1. « publie » de Jérémy : dépôt GitHub public et mise en ligne.
2. Étapes restantes de `FIREBASE.md` (accord de Jérémy).
3. Essai à 4 vrais téléphones dont un Android, avant le 30/12.
