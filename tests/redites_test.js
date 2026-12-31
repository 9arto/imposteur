// Pas de redite : deux textes d'un même jeu ne doivent pas se ressembler trop.
// Lancer : node tests/redites_test.js        (avec « tout » : montre aussi les ressemblances moyennes)
const path = require('path'), Q = require(path.join(__dirname, 'load.js'))(['js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/questions_perso.js', 'js/jeu/questions_encore.js', 'js/jeu/questions_lot1.js', 'js/jeu/questions_pref.js']).QUESTIONS;
const VIDES = new Set('le la les l un une des du de d a à au aux en et ou n ne pas se s son sa ses est ce c qui que qu il on dans sur pour par avec plus the tu préfères préfère toujours trop très tout tous toute quand {n} fait faire dit'.split(' '));
const mots = (t) => new Set(t.toLowerCase().replace(/[’']/g, ' ').replace(/[^a-zàâäéèêëîïôöùûüçœ0-9{} ]/g, ' ').split(/\s+/).filter((m) => m && !VIDES.has(m)).map((m) => m.replace(/(es|s|e|ent|ra|rait|er|é)$/, '')));
const jeux = { qui: [], debat: [], connais: [], onde: [], mimes: [], dessin: [], bac: [], pref: [] };
const ranger = (k, l) => { const j = Object.keys(jeux).find((x) => k.toLowerCase().replace('perso', '').startsWith(x)); if (j) l.forEach((t) => jeux[j].push(t)); };
Object.entries(Q).forEach(([k, v]) => { if (k === 'qui') return; if (k === 'paquets') Object.values(v).forEach((p) => Object.entries(p).forEach(([j, l]) => ranger(j, l))); else if (Array.isArray(v)) ranger(k, v); else Object.values(v).forEach((l) => ranger(k, l)); });
const SEUIL = 0.72, voir = process.argv[2] === 'tout'; let fails = 0;
Object.entries(jeux).forEach(([j, l]) => {
  const u = [...new Set(l)].map((t) => ({ t, m: mots(j === 'connais' ? t.split('|')[0] : j === 'debat' ? t.replace(/\|(Pour\|Contre)$/, '').split('|')[0] : t) })); let n = 0;
  if (u.length < l.length) { const vus = new Set(); l.forEach((t) => { if (vus.has(t)) { fails++; console.log('ÉCHEC doublon exact (' + j + ') :', t); } vus.add(t); }); }
  for (let a = 0; a < u.length; a++) for (let b = a + 1; b < u.length; b++) {
    const A = u[a].m, B = u[b].m; if (A.size < 2 || B.size < 2) continue;
    let c = 0; A.forEach((m) => { if (B.has(m)) c++; }); const s = c / (A.size + B.size - c);
    if (s >= SEUIL) { fails++; n++; console.log('ÉCHEC redite (' + j + ') :', u[a].t, '  ≈  ', u[b].t); } else if (voir && s >= 0.5) console.log(s.toFixed(2), j, u[a].t, '  ≈  ', u[b].t);
  }
  console.log(j, l.length, 'textes');
});
console.log(fails ? fails + ' redite(s)' : 'redites : tout est bon');
process.exit(fails ? 1 : 0);
