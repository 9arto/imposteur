// « Tu me connais ? » : chaque question, vue par les deux joueurs, sans trou ({n}, {m}) ni apostrophe protégée deux fois.
const assert = require('assert');
const App = require('./load.js')(['js/ui.js', 'js/ecrans/formes.js', 'js/ecrans/jeux.js', 'js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/questions_perso.js', 'js/jeu/questions_encore.js', 'js/jeu/questions_lot1.js', 'js/jeu/questions_pref.js', 'js/jeu/questions_tu.js']);
const Q = App.QUESTIONS, lignes = new Set();
const ramasser = (v, cle) => { if (Array.isArray(v)) { if (/connais/i.test(cle)) v.forEach((l) => lignes.add(l)); } else if (v && typeof v === 'object') Object.entries(v).forEach(([k, w]) => ramasser(w, cle + '.' + k)); };
ramasser(Q, '');
assert(lignes.size > 100, 'questions non trouvées');
let moi = 'a';
const noms = { a: 'Jérémy', b: 'Chloé' };
Object.assign(App, { partie: { moi: () => moi }, vraiNom: (i) => noms[i], repondu: () => false, dejaOnt: () => '', rappelJeu: () => '', selection: () => [], listeChoix: (l, s, f) => l.map((i) => App.ui.esc(f(i))).join('/'), B: () => '', suivantJeu: () => '' });
let n = 0;
lignes.forEach((ligne) => {
  const [q, ...o] = ligne.split('|');
  ['a', 'b'].forEach((qui) => ['q', 'b'].forEach((e) => {
    moi = qui;
    const h = App.JEU.connais({ ordre: ['a', 'b'], doit: [], ont: [] }, { q, o, sujet: 'a', e, vrai: 0, dit: 1, total: 0, n: 1 }, 'x').corps;
    assert(!/\{[nm]\}|&amp;/.test(h), ligne + ' → ' + h); n++;
  }));
});
console.log('affichage de « Tu me connais ? » : ' + lignes.size + ' questions, ' + n + ' écrans, OK');
