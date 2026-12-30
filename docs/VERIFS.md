# Vérifications propres à Ramdam

**La liste commune est dans le skill `appli-iphone`, fichier `verifs.md`** : parties 1 (données), 2 (tests), 3 ter (pannes et malveillance), 4 (captures), 5 (iPhone) et 6 (publication), à suivre en entier. Ici, ce qui remplace ses parties 3 et 3 bis. Noter le résultat dans `docs/SUIVI.md` : testé, pas testé.

**Pendant le travail** : `bash ~/.claude/skills/appli-iphone/outils/verifs.sh rapide` (suites et syntaxe, environ 20 s).

**Avant « fini »** : `bash tools/verifs.sh` (parties 2, 3 et 3 bis, environ 4 min, à lancer en arrière-plan). Ne remplace pas 1, ni 3 ter à 6.

**Mode rapide** (validé par Jérémy le 27/12/2026), quand seuls des mots ou des questions changent : `bash tools/verifs.sh mots` (suites, syntaxe, longueurs ; environ 20 s) remplace les sections 3 à 4. La 6 reste obligatoire. Le script refuse ce mode si autre chose a changé.

## 3. Audit d'interface
`node tools/ecrans.js <webkit|chromium> <petit|grand> <clair|sombre> joueurs=N [nb=2] [proche] [forme=mots|questions|mime|histoire]` joue une partie complète contre la fausse base, photographie chaque écran et contrôle contraste, tailles, zones à toucher et débordements. Objectif : 0 alerte, au moins une passe claire et une sombre, petit et grand écran, dont une à 12 joueurs.
Relire les planches à l'œil : « 0 alerte » ne dit pas que l'écran est le bon.

## Ce qui ne doit plus jamais passer (30/12/2026)
`verifs.sh` bloque : un trou `{n}`/`{m}`, `&#39;`, `undefined` à l'écran (`controle.js`, sur chaque écran filmé, soirées comprises) ; une question à prénom accordée au masculin, une phrase cassée, un mot répété (`tests/francais_test.js`). Nouvelle faute trouvée en jouant = d'abord l'ajouter au contrôle, puis corriger.

## 3 bis. Pannes propres à ce jeu
`node tools/pannes.js <webkit|chromium>` (essais A à L ; un seul : `seul=C`). À faire dans les deux moteurs, l'un après l'autre et sans autre essai en même temps : un Mac chargé donne de faux soucis (délais dépassés). Les essais passent par groupes de 4 (`ensemble=4`) : les 12 à la fois prenaient deux fois plus de temps. **Un souci intermittent n'est pas forcément faux** : ouvrir la capture avant de conclure.

## Vrais téléphones
Une vraie partie à 2 ou 3 téléphones, dont un Android : aucun essai sur le Mac ne la remplace.
