# Suivi

## 26/12/2026 — v0.3.0
**Fait** : petits sons (réglage « Sons »), suspense avant le nom de l'imposteur, « À toi », carte distribuée, bulletin déposé, confettis de fin. La 0.2.0 (aide de départ, façons de jouer) a été mise en ligne le même jour.

**Testé sur ce Mac, avec la fausse base locale**
- Toutes les suites `tests/*_test.js` : bonnes.
- Parties filmées : Safari petit clair 5 joueurs, Chrome petit sombre 12 joueurs 2 imposteurs, Safari grand clair 6 joueurs questions : 0 alerte.
- Animations photographiées image par image (6 et 12 joueurs, et « Réduire les animations ») : rien ne déborde.
- Sons mesurés dans les deux moteurs : pas de saturation, 2 s au plus.
- Essais de panne A à K : 11 sur 11 dans les deux moteurs.

**Testé sur la vraie base Firebase** (0.1.0) : partie complète à 5 téléphones simulés, 7 tentatives de triche refusées, organisateur absent remplacé.

**Pas testé** : de vrais téléphones (son réel, bouton silencieux, caméra, veille, réseau de la maison).

**À faire**
1. Essai à 4 vrais téléphones dont un Android, avant le 30/12.
2. Étapes restantes de `FIREBASE.md` (accord de Jérémy).
