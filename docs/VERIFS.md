# Vérifications avant « fini » et avant chaque publication

Noter le résultat dans `docs/SUIVI.md` : ce qui est testé, ce qui ne l'est pas.

## 1. Données des personnes
- Aucune mise à jour ne modifie ni ne supprime les données ; conversion sans perte.
- Au lancement après mise à jour : toutes les données d'avant sont là (test navigateur avec des données d'un « ancien » utilisateur).
- Conversion testée sur un profil existant avec historique (test automatique « anciennes données → nouvelles, rien de perdu »).
- Nouveau réglage : valeur par défaut = comportement d'avant (comparer l'ancien et le nouveau moteur sur toutes les combinaisons si c'est un calcul).
- Sauvegarde datée dans `sauvegardes/` avant modification.

**En une commande** : `bash tools/verifs.sh` (sections 2, 3 et 3 bis, environ 4 min). Ne remplace pas 3 ter à 6.

**Mode rapide** (validé par Jérémy le 27/12/2026), quand seuls des mots ou des questions changent : `bash tools/verifs.sh mots` (suites, syntaxe, longueurs ; environ 20 s) remplace les sections 3 à 4. La 6 reste obligatoire. Le script refuse ce mode si autre chose a changé.

## 2. Tests automatiques
- Toutes les suites `node tests/<nom>_test.js` passent ; `node --check` sur tous les fichiers JS.
- Console du navigateur : aucune erreur, en particulier aucun blocage « Content Security Policy » (sauf test volontaire).
- Si possible : tests de navigateur sous WebKit (Playwright 1.55.1 sur ce Mac), sans erreur de console.
- Nouvelle suite : nommée `tests/<nom>_test.js` (le modèle la lance automatiquement avant publication ; dans un ancien projet, l'ajouter à `.github/workflows/pages.yml`).

## 3. Audit d'interface
`node tools/ecrans.js <webkit|chromium> <petit|grand> <clair|sombre> joueurs=N [nb=2] [proche] [forme=mots|questions|mime|histoire]` joue une partie complète contre la fausse base, photographie chaque écran et contrôle contraste, tailles, zones à toucher et débordements. Objectif : 0 alerte, au moins une passe claire et une sombre, petit et grand écran, dont une à 12 joueurs.
Relire les planches à l'œil : « 0 alerte » ne dit pas que l'écran est le bon.

## 3 bis. Pannes propres à ce jeu
`node tools/pannes.js <webkit|chromium>` (essais A à L ; un seul : `seul=C`). À faire dans les deux moteurs, l'un après l'autre et sans autre essai en même temps : un Mac chargé donne de faux soucis (délais dépassés). Les essais passent par groupes de 4 (`ensemble=4`) : les 12 à la fois prenaient deux fois plus de temps. **Un souci intermittent n'est pas forcément faux** : ouvrir la capture avant de conclure.

## 3 ter. Essais de panne et de malveillance (obligatoire depuis le 25/12/2026)
**Pourquoi** : dans Kinetiks, les versions sortaient avec « tests bons, audit à 0 », et une séance pouvait pourtant être perdue. Tous nos contrôles regardaient l'appli quand tout va bien. Ceux-ci la cassent exprès. Un essai non fait = le dire dans le rapport, jamais « audit complet ».
- [ ] **Mémoire pleine** : remplacer `localStorage.setItem` par une fonction qui échoue, puis faire chaque action qui enregistre. Aucun « Enregistré » ne doit s'afficher ; un message reste visible et propose l'export. Recharger et vérifier ce qui reste.
- [ ] **Restaurer sur le même téléphone** : profil complet, sauvegarder, restaurer, puis comparer **champ par champ** avant/après. Tout champ retiré de la sauvegarde (santé, photos, clé, journal) doit survivre sur le téléphone.
- [ ] **Copie de secours** : la relire après l'avoir écrite. Si elle a échoué, refuser l'opération qui en dépend.
- [ ] **Fichier importé abîmé, coupé, d'une autre personne ou piégé** : refusé avec un message clair, rien de modifié.
- [ ] **Membre malveillant** (applis avec serveur) : faux serveur qui renvoie un `id`, un pseudo, un type et des nombres piégés (`');alert(1)//`, `<img onerror>`, objet à la place d'un texte). Ouvrir et **toucher** chaque carte : aucun code exécuté. Vérifier aussi que les règles du serveur refusent ces formes.
- [ ] **Limites silencieuses** : chercher `slice(`, `.length >`, `MAX` dans le code. Chaque limite sur une liste enregistrée = donnée effacée ? Chaque liste tronquée à l'écran = moyen de voir le reste ?
- [ ] **Droits de la personne** : supprimer son compte en ligne, exporter ce qu'aucune sauvegarde ne contient (photos), annuler une suppression.
- [ ] **L'audit montre-t-il ce qu'il dit ?** Chaque écran de la liste contient un élément attendu (`must(sélecteur, nombre)` : échec si l'écran est vide ou si c'est un autre). Relire la liste des noms une fois par audit complet.

## 4. À l'œil (captures)
- Écrans modifiés en sombre et en clair, aux 2 tailles. Textes centrés/alignés, rien de coupé, pas d'emoji décoratif.
- Fenêtres « sans défilement » : `scrollHeight <= clientHeight`.
- Envoyer les captures utiles à Jérémy.

## 5. iPhone (appli installée)
- `var(--safe-top)` partout en haut ; fenêtres du bas sous la bande floutée.
- Réglages iOS › Accessibilité › Taille du texte au plus grand : rien n'est coupé.
- Mode avion : l'appli s'ouvre et reste utilisable.
- Export : « Partager › Enregistrer dans Fichiers » fonctionne, la restauration relit le fichier.
- Bandeau « Nouvelle version » : apparaît et reste jusqu'à l'action.
- Ce que l'ordinateur ne montre pas (bande floue, vibrations, caméra, partage, serveur, mise en veille) : liste précise à Jérémy pour qu'il vérifie sur son iPhone, en clair et en sombre.

## 6. Version et publication
- Version augmentée partout où elle apparaît (`VERSION` de `sw.js` + libellé affiché dans l'appli). Nouveau fichier ajouté à `FILES`.
- Docs du projet à jour : `SUIVI.md` daté, `DECISIONS.md`, `REGLES.md`, index de `CLAUDE.md`.
- Rien de privé publié (`git status`, `git check-ignore`).
- Seulement sur « publie ». Après l'envoi : action GitHub verte, puis `https://<compte>.github.io/<appli>/sw.js` affiche la nouvelle version.
