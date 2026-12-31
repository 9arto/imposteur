# Base en ligne (Firebase)

Projet `game-d249a` (nom affiché « Game »), forfait gratuit Spark, séparé de Kinetiks. Console : https://console.firebase.google.com/project/game-d249a/overview

## Fait le 26/12/2026
- Realtime Database `game-d249a-default-rtdb`, hébergée en Belgique (europe-west1), créée en mode verrouillé.
- Règles de `firebase-regles.json` publiées, relues après rechargement (identiques au fichier). Lecture et écriture sans connexion : refusées.
- Avec l'accord de Jérémy : connexion « Anonyme » activée (un numéro au hasard par téléphone, sans e-mail ni mot de passe) et appli Web « Imposteur » enregistrée (sans Hosting ni Analytics). Clé web recopiée dans `app/js/config.js` : publique par nature, la protection vient des règles.
- **27/12/2026, accord de Jérémy** : règles complétées pour le Téléphone dessiné (`toiles` et `dessins`, rien d'autre ne change), relues après rechargement (identiques au fichier). Anciennes règles, si besoin de revenir en arrière : `sauvegardes/firebase-regles_avant-dessin_2026-12-27.json` (cacher d'abord le jeu : retirer `dessin: true` de `app/js/config.js`).
- Essais sur la vraie base : bons (détail dans `SUIVI.md`).

## Clé web
- **27/12/2026, accord de Jérémy** : limitée à 2 API, Identity Toolkit et Token Service (console Google Cloud › Identifiants › Browser key). Vraie partie d'essai réussie ensuite.
- Retour arrière : recocher les 25 API d'avant et enregistrer : Cloud Datastore, Cloud Firestore, Cloud Logging, Cloud SQL Admin, Cloud Storage for Firebase, FCM Registration, Firebase AI Logic, Firebase App Check, Firebase App Distribution, Firebase App Hosting, Firebase App Testers, Firebase Hosting, Firebase In-App Messaging, Firebase Installations, Firebase Management, Firebase ML, Firebase Phone Number Verification, Firebase Realtime Database Management, Firebase Remote Config, Firebase Remote Config Realtime, Firebase Rules, Firebase SQL Connect, Identity Toolkit, ML Kit, Token Service.
- **Limite par site** : Clé limitée le 31/12/2026 (accord de Jérémy, téléphones à jour) à `https://9arto.github.io/*`, `https://game-d249a.firebaseapp.com/*` et `http://localhost:8765/*` ; un autre site ou aucun site : refusé (403), vérifié. Connexion depuis le site en ligne : bonne. Les essais sur la vraie base passent donc par le port 8765. Retour arrière : console Google Cloud › Identifiants › Browser key › « Aucun ».

Partie d'essai `UMW3B` effacée le 27/12/2026 (console, accord de Jérémy).

## Essayer la vraie base
- `node tools/essai_reel.js` : 5 téléphones simulés, triche, ménage. Ajouter `reprise` pour l'organisateur absent (environ 1 min).
- `node tools/ecrans.js webkit petit joueurs=4 reel` : une manche dans le moteur de Safari, ménage compris.
- Firebase limite les nouvelles identités anonymes par heure et par adresse : ne pas enchaîner les essais.

## Si les règles changent
Modifier `firebase-regles.json`, lancer `node tests/regles_test.js`, puis recopier le fichier entier dans Realtime Database › Règles › Publier.
