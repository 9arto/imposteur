# Décisions

- **31/12/2026 — Un seul mode à la fois, choisi dès le salon** (demande de Jérémy : enrichir les modes sans les diviser). Les choix de thèmes en double dans Imposteur, Qui de nous et Le Débat sont retirés ; les mots d'Imposteur choisis un par un restent dans « Plus d'options ». Un ancien réglage à plusieurs passe à Amis s'il y était, sinon à Famille.
- **31/12/2026 — Trois ambiances : Famille, Amis, Couple** (demande de Jérémy : plus de contenu dans chacune). Choix de Claude : rien n'est supprimé, les anciens thèmes sont rangés dedans ; Fêtes, Réveillon, Été et Halloween sortent d'eux-mêmes à leur date, pour ne pas avoir de bûche en juillet. Pas de saison en Couple seul.
- **31/12/2026 — Nouveau jeu « Tu préfères ? »** (Jérémy) : voter comme le plus de monde autour de la table, avec parfois « Que voterait Max ? ». Choix de Claude : 10 questions, variante aux questions 3, 6 et 9, égalité = suivante double, 3 joueurs au moins.
- **29/12/2026 — Pas de skill séparé pour les tests** (Jérémy) : la liste commune et la commande unique vivent dans `appli-iphone` (`verifs.md`, `outils/verifs.sh`) ; `docs/VERIFS.md` ne garde que ce qui est propre à Ramdam. Raison : un seul endroit à tenir à jour, essais plus rapides. Copie d'avant : `sauvegardes/skill-verifs-2026-12-29`.
- **29/12/2026 — Tous les ajouts avant le 31** (Jérémy, risque de dernière minute accepté). Pas de blind test avec de vraies chansons (droits d'auteur).
- 29/12/2026 (choix de Claude) : Petit bac = 3 lettres, 4 catégories, 90 s, 2 points pour un mot unique, 1 sinon, l'organisateur peut refuser un mot. Mimes = 2 points à qui trouve, 1 au mime.
- 29/12/2026 (choix de Claude) : minuit selon l'horloge de chaque téléphone, sans réseau.

- **27/12/2026 — Le Débat et 6 thèmes de questions** (plan validé par Jérémy : éviter les redites, plus personnel, des débats). Pas de politique ni de religion (choix de Claude, réunion de famille). Questions maison et questions déjà posées gardées sur le téléphone de l'organisateur, jamais dans le code public. « Qui de nous ? » passe par un écran de réglages (un appui de plus) pour pouvoir choisir les thèmes.
- **27/12/2026 — Palmarès gardé sur chaque téléphone**, pas en ligne : pas de prénoms conservés sur un serveur, pas de règles à changer. Contrepartie : un téléphone ne connaît que les soirées où il a joué (plus les 12 dernières parties de la soirée en cours). Personnes reconnues par le prénom (accents et majuscules ignorés), classement par victoires car les points n'ont pas la même valeur d'un jeu à l'autre. Jeux coopératifs non comptés.
- **27/12/2026 — Téléphone dessiné** (choix de Claude, à confirmer par Jérémy) : 3 à 12 joueurs, 6 étapes au plus (à 12, au-delà c'est trop long), pas de points, 90 s pour dessiner, pas de minuteur pour écrire. L'organisateur dévoile l'album pour que tout le monde regarde en même temps.
- **27/12/2026 — Dessins rangés à part** (`dessins/clé secrète`), pas dans la partie : la partie reste légère, et seul celui qui reçoit la clé peut lire ou dessiner. A demandé de nouvelles règles Firebase (posées le 27/12).
- **27/12/2026 — Jeu de dessin montré** (Jérémy : « publie et règle Firebase »), après essai réussi sur la vraie base. S'il pose problème avant le 31 : retirer `dessin: true` de `app/js/config.js` et republier, il disparaît sans toucher au reste.
- **26/12/2026 — Jeu type « imposteur »**, 4 à 12 joueurs, sans télé, sans compte ni installation, gratuit.
- **26/12/2026 — Style B « jeu de cartes »** choisi par Jérémy (fond crème, carte vert sapin, action rouge) ; thème Auto / Sombre / Clair.
- **26/12/2026 — Indices à voix haute**, vote secret sur le téléphone : on garde les gens ensemble plutôt que sur leur écran.
- **26/12/2026 — Projet Firebase `game-d249a`** (forfait gratuit), séparé de Kinetiks : un souci sur l'un ne touche pas l'autre.
- **26/12/2026 — Le téléphone du créateur mène la partie** (pas de serveur payant). Contrepartie : il connaît techniquement les cartes, sans les afficher. S'il disparaît, un autre joueur peut reprendre après 45 s.
- **26/12/2026 — Firebase appelé sans sa bibliothèque** (requêtes simples, connexion anonyme) : appli plus légère, rien à mettre à jour.
- **26/12/2026 — Base technique du modèle `appli-iphone`** : HTML/CSS/JS sans compilation, GitHub Pages avec tests obligatoires.
- 26/12/2026 : dépôt public `9arto/imposteur`, site `https://9arto.github.io/imposteur/` (« publie » de Jérémy). Commits signés avec l'adresse masquée de GitHub.
- **26/12/2026 — Aide courte plutôt qu'un tutoriel** : Jérémy veut que tout le monde comprenne, sans que ce soit envahissant ni barbant.
- **26/12/2026 — Modes Questions, Mime, Histoire et Surprise** : demande de Jérémy (plus de débat, jeu d'ambiance). Même déroulé pour tous, donc peu de risque avant le 31. Dessin écarté pour l'instant : il faudrait une surface de dessin et l'envoi des images.
- **26/12/2026 — Petits sons et animations de moments forts** (demande de Jérémy). Les sons de toute la table ne sortent que du téléphone de l'organisateur (douze téléphones en même temps feraient un brouhaha décalé) ; « à toi » et le bulletin déposé sonnent sur le téléphone concerné. Aucun son en regardant sa carte. Réglage « Sons », activé au départ.
- **26/12/2026 — 1,2 s de suspense avant le nom de l'imposteur** : assez pour l'ambiance, trop court pour lasser après dix manches. Pas de décor qui bouge en permanence.
- **26/12/2026 — Titres de fin de partie** (accord de Jérémy) : pour rire, jamais méchants, un par personne au plus, chacun donné une seule fois ; la dernière place en a toujours un. Affichés seulement à la fin, ils ne révèlent rien pendant le jeu.
- **26/12/2026 — Minuteur de discussion éteint au départ** (accord de Jérémy) : à zéro il prévient, il ne lance jamais le vote, pour ne pas couper un bon débat.
- **26/12/2026 — Imposteur « Au hasard »** (demande de Jérémy) : mot pris dans un autre thème, avec le thème de ce mot sur la carte (afficher le vrai thème le préviendrait tout de suite). Les autres réglages ne changent pas.
- **26/12/2026 — Petits défis, et plusieurs modes d'imposteur à cocher** (Jérémy ; le mode « Surprise » de l'imposteur, publié en 0.6.0, est remplacé par ce choix). Le réglage de départ reste « Il le sait », le plus simple pour débuter. Défis activés au départ, désactivables, et on peut toujours refuser.
- **26/12/2026 — Thèmes actuels** (demande de Jérémy) : vedettes de plusieurs générations, pour que toute la table en connaisse. Chaque thème peut être retiré dans les réglages.
- **26/12/2026 — Bouton « i » visible par tous** (demande de Jérémy) : même fenêtre pour chacun, rien sur la carte.
- **26/12/2026 — Qui a voté pour qui** (demande de Jérémy) : dans une fenêtre à part, ouverte par « Votes » au résultat, pour ne pas charger l'écran à 12 joueurs. Le vote reste secret jusque-là, sinon les derniers à voter suivraient les autres.
- **26/12/2026 — Dernière chance à 12 mots proches** (Jérémy : l'imposteur trouvait trop facilement). Limite connue : en « mot proche », son propre mot le met sur la piste.
- **26/12/2026 — Vote appuyé et complice en options, coupés au départ** (demande de Jérémy) : une règle de plus à expliquer, donc jamais imposée. Complice à partir de 6 joueurs (9 avec deux imposteurs) : en dessous, trop peu d'innocents pour gagner.
- **26/12/2026 — Thèmes « Entre amis »** (Jérémy : parties entre trentenaires). « En famille » reste le départ, pour que mamie ne tombe pas sur un mot inconnu.
- **27/12/2026 — Scores de la soirée** (demande de Jérémy) : dans une fenêtre à part, pour ne pas charger l'écran de fin à 12 joueurs. Gardés aussi sur le téléphone de l'organisateur, pour survivre à un nouveau code ; oubliés après 8 heures, pour ne pas mélanger deux soirées.
- **27/12/2026 — L'appli devient « Ramdam », une soirée à plusieurs jeux** (accord de Jérémy) : on scanne une fois, tout le monde est au salon, puis on enchaîne les jeux. L'adresse du site, les clés du téléphone et le nom du cache restent `imposteur` : les changer ferait perdre prénoms et réglages.
- **27/12/2026 — On décide du jeu** (demande de Jérémy) : au vote de tous (tous les jeux jouables sont proposés, égalité tirée au sort, l'organisateur peut compter sans attendre), par l'organisateur, ou au hasard. Seuls les jeux jouables au nombre présent sont proposés.
- **27/12/2026 — Jeux à deux** (demande de Jérémy, « en couple », connus mais pas barbants) : Tu me connais ?, Même mot (façon Mind Meld), Même longueur d'onde (façon Wavelength, aussi à plusieurs). Coopératifs à deux : score commun, hors classement de la soirée. Écartés pour l'instant : quiz de couple payants, jeux longs à expliquer.
- **27/12/2026 — Téléphone dessiné après les autres** : il demande de nouvelles règles Firebase (accord de Jérémy avant). Décision le 30/12 : s'il n'est pas fiable, il reste caché le 31.
- 27/12/2026 : nom Ramdam partout avant la soirée : dépôt `9arto/ramdam`, site `https://9arto.github.io/ramdam/`, dossier `~/Documents/CLAUDE/Ramdam` (l'ancienne adresse ne répond plus). Clés `imposteur_…` et noms de cache conservés : les renommer risquerait les données, sans rien changer de visible.
- 27/12/2026 : les réglages d'un jeu s'affichent après son choix, pas au salon (demande de Jérémy, d'autres variantes viendront). Un jeu avec réglages = `reglable` dans `jeux.js` + ses blocs dans `App.REGLAGES` ; les autres partent tout de suite.
- 27/12/2026 : réglages d'Imposteur : seuls Façon de jouer, Les mots et Manches sont visibles, le reste sous « Plus d'options » avec un résumé (l'écran faisait deux hauteurs d'iPhone).
- **27/12/2026 — Paires plus éloignées** (Jérémy : en « mot proche » on devinait trop facilement) : même famille, jamais des quasi-synonymes (Raclette / Barbecue, pas Raclette / Fondue). Un seul niveau, pas de réglage.
- **27/12/2026 — Pas de thème sur la carte en « mot proche »** (demande de Jérémy) : le mot seul, pour tout le monde.
- **27/12/2026 — Mode rapide pour les mots et questions** (Jérémy) : pas de parties filmées ni d'essais de panne ; `tests/longueurs_test.js` bloque tout texte plus long que ceux déjà en place.

## 29/12/2026 — 0.17.0
- Couple, Amis, Famille sont de vrais modes : environ 300 textes personnels chacun, tirés avant les listes générales. Raison : questions jugées trop générales, et pouvoir enchaîner sans redite.
- Plusieurs ambiances à la fois, 3 niveaux de difficulté, « a déjà répondu » affiché (jamais la réponse).

## 29/12/2026 — 0.18.0
- Réveillon et Famille cochés ensemble : questions mélangées à parts égales. Raison : les questions du mode cachaient celles du réveillon.
- Qualité avant quantité (Jérémy : pas trop générique, étoffé et de qualité) : redites et questions gênantes retirées, situations précises à la place. Règles dans `docs/QUESTIONS_CHARTE.md`.
- **Augmenter intelligemment** (Jérémy, 29/12 ; il a retiré l'idée du ×10) : contenu cohérent et varié pour enchaîner les parties, renforcé là où un jeu ou un mode s'épuise vite. Impératif : aucune redite, rien de plat, dans tous les modes de tous les jeux (`tests/redites_test.js`).
- Les autres thèmes seront refaits un par un en janvier. Les anecdotes des proches vont dans « Vos questions », jamais dans le code public.
- 29/12/2026 : « Tu me connais ? » : la personne concernée lit « tu » (version écrite à la main dans `questions_tu.js`, pas de conjugaison automatique), l'autre lit les prénoms. Couple : questions plus intimes, tendres et séductrices, sans sexe explicite.
