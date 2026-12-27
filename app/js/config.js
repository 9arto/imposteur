/* Imposteur — adresse de la base en ligne (Firebase, projet game-d249a).
   Ces valeurs ne sont pas secrètes : ce sont les règles de la base (docs/firebase-regles.json) qui protègent les parties.
   Le serveur d'essai (tools/serveur_essai.js) sert sa propre version de ce fichier. */
window.App = window.App || {};
App.CONFIG = {
  cle: 'AIzaSyDTuvKkq9DvIt8GFbH4JE_c2IpPyylymss',
  base: 'https://game-d249a-default-rtdb.europe-west1.firebasedatabase.app',
  compte: 'https://identitytoolkit.googleapis.com/v1',
  jeton: 'https://securetoken.googleapis.com/v1',
  dessin: true // montre le Téléphone dessiné (ses règles sont posées sur le serveur)
};
