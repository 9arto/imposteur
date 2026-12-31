// Longueurs des mots et des questions : au-delà de ce qui existe déjà à l'écran, il faut refaire les parties filmées.
// Lancer : node tests/longueurs_test.js
const path = require('path');
const App = require(path.join(__dirname, 'load.js'))(['js/jeu/mots.js', 'js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/questions_perso.js', 'js/jeu/questions_encore.js', 'js/jeu/questions_lot1.js', 'js/jeu/questions_pref.js']);
// [longueur d'un texte, longueur d'un morceau sans espace ni tiret]
const MOTS = [28, 15];
const PREF = [62, 14], QUESTIONS = { pref: PREF, prefFamille: PREF, prefAmis: PREF, prefCouple: PREF, prefReveillon: PREF, prefFetes: PREF, prefEte: PREF, prefHalloween: PREF, qui: [76, 14], onde: [34, 13], connais: [71, 14], dessin: [54, 15], ondeAmis: [31, 12], connaisAmis: [37, 11], debatNom: [64, 12], mimes: [54, 15], persoQui: [76, 14], persoMimes: [54, 15], persoDessin: [54, 15], persoBac: [30, 13], persoConnais: [71, 14], persoOnde: [34, 13], persoDebat: [76, 14], connaisFetes: [71, 14], mimesReveillon: [54, 15], bacReveillon: [30, 13], mimesFacile: [54, 15], mimesDifficile: [54, 15], bac: [30, 13], ondeEte: [34, 13], connaisEte: [71, 14], dessinEte: [54, 15], ondeHalloween: [34, 13], connaisHalloween: [71, 14], dessinHalloween: [54, 15], ondeAnniversaire: [34, 13], connaisAnniversaire: [71, 14], dessinAnniversaire: [54, 15], ondeReveillon: [34, 13], connaisReveillon: [71, 14], dessinReveillon: [54, 15], paquets: [86, 14] };
let fails = 0;
const textes = (x) => (typeof x === 'string' ? x.split('|') : x && typeof x === 'object' ? Object.values(x).flatMap(textes) : []);
function voir(nom, liste, max) {
  if (!max) { fails++; console.log('ÉCHEC : liste sans limite :', nom); return; }
  liste.forEach((t) => { if (t.length > max[0] || t.split(/[ -]/).some((m) => m.length > max[1])) { fails++; console.log('ÉCHEC : trop long (' + nom + ') :', t); } });
}
voir('mots', textes(App.MOTS.map((t) => t.paires)), MOTS);
Object.entries(App.QUESTIONS).forEach(([k, v]) => voir(k, textes(v), QUESTIONS[k]));
console.log(fails ? fails + ' échec(s)' : 'longueurs : tout est bon');
process.exit(fails ? 1 : 0);
