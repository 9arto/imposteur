// Français à l'écran : on ne sait pas si la personne nommée ({n}, {m}) ou tutoyée est une femme ou un homme.
// Aucune question à prénom ne doit donc s'accorder au masculin, ni contenir de tournure déjà repérée comme fautive.
const App = require('./load.js')(['js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/questions_perso.js', 'js/jeu/questions_encore.js', 'js/jeu/questions_lot1.js', 'js/jeu/questions_pref.js', 'js/jeu/questions_tu.js']);
const textes = new Set();
const ramasser = (v) => { if (typeof v === 'string') { if (/\{[nm]\}/.test(v)) textes.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(ramasser); };
ramasser(App.QUESTIONS);
Object.entries(App.TU).forEach(([q, t]) => { textes.add(q); textes.add(t); });
const L = 'a-zàâäéèêëîïôöùûüçœ';
const mot = (m) => new RegExp('(^|[^' + L + '])(' + m + ')(?![' + L + '])', 'i');
const ACCORD = mot('contrarié|doué|heureux|jaloux|fier|gentil|beau(?! ou belle)|surpris|fatigué|content|prêt|ravi|enchanté|endormi|bavard|rêveur|têtu|râleur|inquiet|généreux|studieux|hautain|fêtard|réservé|organisé|énervé|stressé|vexé|déçu|amusé|obligé de|invité(?=,)|malade et seul|tout seul|(?:le|la) plus (?:aimé|amoureux|heureux|fier)');
const FAUTES = mot("de les|à les|que il|si il|parce que que");
const CASSE = /de [A-ZÉ][a-zé]+ côté/; // « de Max côté » : « l'autre » remplacé à tort
// Accords justes : l'adjectif porte sur un nom, pas sur la personne.
const JUSTE = /gentil fantôme|beau moment|portrait endormi|tout prêt|témoin bavard|organisé à sa façon/gi;
let n = 0;
textes.forEach((t) => {
  const u = t.replace(JUSTE, '');
  const m = u.match(ACCORD) || u.match(FAUTES) || (CASSE.test(t) && ['', '', 'phrase cassée']) || (/  |\s[,.]|\?\?|\.\.(?!\.)/.test(t) && ['', '', 'ponctuation']);
  if (m) { n++; console.log('ÉCHEC « ' + m[2] + ' » : ' + t); }
});
// Tous les textes, avec ou sans prénom : pas de mot écrit deux fois de suite (« le le »).
const tous = []; const tout = (v) => { if (typeof v === 'string') tous.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(tout); }; tout(App.QUESTIONS); tout(App.TU);
tous.forEach((t) => { const m = t.match(/(?<![a-zà-ÿ-])(le|la|les|de|du|des|un|une|à|en|et|que|qui|ton|ta|son|sa) \1(?![a-zà-ÿ-])/i); if (m) { n++; console.log('ÉCHEC mot répété « ' + m[0] + ' » : ' + t); } });
console.log(n ? n + ' phrase(s) à reformuler' : 'français : ' + textes.size + ' textes à prénom, tout est bon');
process.exit(n ? 1 : 0);
