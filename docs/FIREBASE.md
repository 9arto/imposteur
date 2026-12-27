# Base en ligne (Firebase)

Projet `game-d249a` (nom affiché « Game »), forfait gratuit Spark, séparé de Kinetiks. Console : https://console.firebase.google.com/project/game-d249a/overview

## Fait le 26/12/2026
- Realtime Database `game-d249a-default-rtdb`, hébergée en Belgique (europe-west1), créée en mode verrouillé.
- Règles de `firebase-regles.json` publiées, relues après rechargement (identiques au fichier). Lecture et écriture sans connexion : refusées.
- Avec l'accord de Jérémy : connexion « Anonyme » activée (un numéro au hasard par téléphone, sans e-mail ni mot de passe) et appli Web « Imposteur » enregistrée (sans Hosting ni Analytics). Clé web recopiée dans `app/js/config.js` : publique par nature, la protection vient des règles.
- **27/12/2026, accord de Jérémy** : règles complétées pour le Téléphone dessiné (`toiles` et `dessins`, rien d'autre ne change), relues après rechargement (identiques au fichier). Anciennes règles, si besoin de revenir en arrière : `sauvegardes/firebase-regles_avant-dessin_2026-12-27.json` (cacher d'abord le jeu : retirer `dessin: true` de `app/js/config.js`).
- Essais sur la vraie base : bons (détail dans `SUIVI.md`).

## Reste à faire (accord de Jérémy nécessaire)
1. Une fois l'adresse du site connue : limiter la clé à ce site (console Google Cloud).
2. Effacer la partie d'essai `UMW3B` (joueurs « Essai 0 » à « Essai 4 »), laissée par un essai raté le 26/12. Sans effet sur le jeu.

## Essayer la vraie base
- `node tools/essai_reel.js` : 5 téléphones simulés, triche, ménage. Ajouter `reprise` pour l'organisateur absent (environ 1 min).
- `node tools/ecrans.js webkit petit joueurs=4 reel` : une manche dans le moteur de Safari, ménage compris.
- Firebase limite les nouvelles identités anonymes par heure et par adresse : ne pas enchaîner les essais.

## Si les règles changent
Modifier `firebase-regles.json`, lancer `node tests/regles_test.js`, puis recopier le fichier entier dans Realtime Database › Règles › Publier.
