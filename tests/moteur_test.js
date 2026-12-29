// Règles du jeu : mots, secret, votes, points, départs, et 4000 parties au hasard. Lancer : node tests/moteur_test.js
const path = require('path');
const App = require(path.join(__dirname, 'load.js'))(['js/jeu/mots.js', 'js/jeu/moteur.js']);
const M = App.moteur;
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; if (fails < 30) console.log('ÉCHEC :', m); } };
// Hasard reproductible.
let g = 1; const graine = (n) => { g = n; };
M.hasard = () => { g = (g + 0x6D2B79F5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// 1. Les mots.
const tous = [].concat(...App.MOTS.map((t) => [].concat(...t.paires.map((p) => p.split('|')))));
ok(tous.length >= 620, 'au moins 620 mots : ' + tous.length);
ok(new Set(tous.map((m) => m.toLowerCase())).size === tous.length, 'aucun mot en double : ' + tous.filter((m, i) => tous.indexOf(m) !== i));
ok(App.MOTS.every((t) => t.paires.length >= 13 && t.nom.length <= 26 && t.paires.every((p) => p.split('|').length === 2 && p.split('|').every((m) => m && m === m.trim() && m.length <= 32))), 'paires bien formées');

const ids = (n) => Array.from({ length: n }, (_, i) => 'j' + i);
const liste = (l) => Object.fromEntries(l.map((id) => [id, 'Nom ' + id]));
function partie(n, reg, fam) { const S = M.nouvelle(reg, fam); M.synchro(S, liste(ids(n))); return S; }
const force = (S) => M.forcer(S, M.repere(S));
const versVote = (S) => { M.manche(S); while (S.phase !== 'vote') force(S); };
const vote = (S, id, l) => { const v = []; v[S.vote] = l; if (S.vote) v[0] = v[0] || []; return M.coup(S, id, { r: S.r, v }); };

// 2. Départ.
{
  const S = partie(3); ok(!M.manche(S), 'pas de partie à 3'); M.synchro(S, liste(ids(4))); ok(M.manche(S) && S.phase === 'cartes' && S.manche === 1, 'partie à 4');
  const P = partie(14); ok(M.presents(P).length === 12 && M.vue(P).plein, '12 joueurs au plus');
  const D = M.nouvelle(); M.synchro(D, { a: 'Papi', b: 'papi', c: '  ' }); ok(D.joueurs.map((j) => j.nom).join() === 'Papi,papi 2,Joueur', 'prénoms en double : ' + D.joueurs.map((j) => j.nom));
  ok(!M.manche(partie(5, { themes: [] })), 'aucun thème choisi : on ne commence pas');
  ok(JSON.stringify(M.reglages({ mode: 'x', nb: 9, manches: 'z', tours: null, themes: ['noel', 'pirate<'] })) === JSON.stringify({ modes: ['sait'], nb: 1, manches: 5, tours: 2, debat: 0, themes: ['noel'], famille: true, forme: 'surprise', defis: true, appui: false, choisit: 'vote', complice: false, themesQ: ['famille'], prenoms: true, niveau: 2, ambiances: null }), 'réglages abîmés réparés');
  { // mode Questions : même déroulé, annoncé à tous ; une partie commencée avant cette version reste en « mots »
  const S = partie(5, { forme: 'questions', tours: 1 }); ok(S.reglages.forme === 'questions' && M.vue(S).forme === 'questions', 'mode Questions annoncé');
  M.manche(S); S.ordre.forEach((id) => M.coup(S, id, { r: S.r, vu: true })); for (let i = 0; i < 5; i++) { ok(S.phase === 'indices', 'question ' + i); M.coup(S, S.ordre[i], { r: S.r, t: i }); } ok(S.phase === 'debat', 'une question chacun puis débat');
  delete S.reglages.forme; delete S.forme; ok(M.vue(S).forme === 'mots', 'ancienne partie : mots');
}
  { // mode Surprise : un mot d'abord, jamais deux fois de suite la même façon de jouer, toutes vues en 4 manches
  for (let k = 0; k < 60; k++) {
    const S = partie(5, { forme: 'surprise', manches: 7 }), l = []; ok(M.vue(S).forme === 'surprise', 'surprise annoncée au salon');
    for (let i = 0; i < 7; i++) { M.manche(S); l.push(S.forme); ok(M.vue(S).forme === S.forme, 'façon de la manche publiée'); if (i === 2) { M.annuler(S, 'nombre'); M.manche(S); ok(S.forme === l[2], 'manche refaite : même façon'); } while (S.phase !== 'resultat') force(S); }
    ok(l[0] === 'mots' && new Set(l.slice(0, 4)).size === 4 && l.every((f, i) => M.FORMES.indexOf(f) >= 0 && f !== l[i - 1]), 'surprise variée : ' + l);
    M.finir(S); ok(M.vue(S).forme === 'surprise' && M.rejouer(S) && M.manche(S) && S.forme !== l[6], 'nouvelle partie : la surprise continue');
  } }
  M.FORMES.forEach((f) => { const S = partie(4, { forme: f }); M.manche(S); ok(S.forme === f, 'façon choisie : ' + f); });
  ok(M.reglages({ themes: 5 }).themes === null, 'thèmes abîmés');
}

const voisin = (m) => { for (const t of App.MOTS) for (const p of t.paires) { const l = p.split('|'); if (l.indexOf(m) >= 0) return l[1 - l.indexOf(m)]; } return ''; };
// 3. Les cartes : un seul imposteur, et en « mot proche » la carte ne le dit pas.
for (let s = 1; s < 200; s++) {
  graine(s); const S = partie(8, { nb: 2, mode: s % 2 ? 'sait' : 'proche' }); M.manche(S);
  const c = ids(8).map((id) => M.carte(S, id));
  if (s % 2) ok(c.filter((x) => x.imp && !('mot' in x) && x.theme).length === 2 && c.filter((x) => x.mot === S.mot).length === 6, 'cartes « sait »');
  else ok(c.every((x) => Object.keys(x).join() === 'r,mot,theme') && c.filter((x) => x.mot === S.autre).length === 2 && S.autre !== S.mot, 'cartes « proche »');
  ok(S.choix.length === 12 && S.choix.indexOf(S.mot) >= 0 && (S.choix.indexOf(S.autre) >= 0) === (s % 2 === 1) && new Set(S.choix).size === 12, '12 propositions, mot voisin compris sauf si l\'imposteur l\'a eu');
}
// 3 bis. « Mot au hasard » : mot d'un autre thème ; le thème de la carte suit SON mot, même quand un seul thème est choisi.
for (let s = 1; s < 300; s++) {
  graine(s); const S = partie(8, { nb: 1 + s % 2, mode: 'hasard', themes: s % 3 ? null : ['noel'] }); M.manche(S);
  const c = ids(8).map((id) => M.carte(S, id)), de = (m) => App.MOTS.find((t) => t.paires.some((p) => p.split('|').indexOf(m) >= 0)).nom;
  ok(c.every((x) => Object.keys(x).join() === 'r,mot,theme' && de(x.mot) === x.theme) && c.filter((x) => x.mot === S.autre).length === 1 + s % 2 && de(S.autre) !== de(S.mot), 'cartes « hasard »');
  ok(S.choix.length === 12 && new Set(S.choix).size === 12 && S.choix.indexOf(S.autre) < 0 && S.choix.indexOf(voisin(S.mot)) >= 0 && M.vue(S).autre === undefined && JSON.stringify(M.vue(S)).indexOf(S.themeAutre) < 0, '« hasard » : rien de publié pendant la manche');
}
ok(partie(6, { nb: 2 }).reglages.nb === 2 && (() => { const S = partie(6, { nb: 2 }); M.manche(S); return S.imp.length === 1; })(), '2 imposteurs seulement à partir de 7');

{ // les mots déjà joués ne servent de leurres que s'il n'y en a plus d'autres
  const t = App.MOTS[0], tous = [].concat(...t.paires.map((p) => p.split('|')));
  for (let s = 1; s < 60; s++) { graine(s); const S = partie(5, { themes: [t.id] }), l = t.paires.slice(0, 4).join('|').split('|'); S.joues = l.slice(); M.manche(S); ok(tous.length < 20 || S.choix.every((m) => l.indexOf(m) < 0), 'leurre déjà joué : ' + S.choix); }
  const P = partie(5, { themes: [t.id] }); P.joues = tous.slice(2); M.manche(P); ok(P.choix.length === 12, 'thème presque épuisé : toujours 12 propositions');
}

// 3 ter. Plusieurs modes d'imposteur : le premier d'abord, puis tous ceux choisis (et eux seuls), jamais deux fois de suite ; annoncé à tous, cartes conformes.
for (let s = 1; s < 120; s++) {
  const choisis = [['sait', 'proche', 'hasard'], ['sait', 'proche'], ['sait', 'hasard'], ['proche', 'hasard']][s % 4];
  graine(s); const S = partie(6, { modes: choisis.slice().reverse(), manches: 7, tours: 1 }), suite = []; ok(M.vue(S).mode === choisis[0], 'premier mode annoncé au salon'); ok(JSON.stringify(M.vue(S).reg) === JSON.stringify({ modes: choisis, forme: S.reglages.forme, defis: true, th: 0, pour: 'famille', appui: false, complice: false }), 'réglages montrés à tous');
  for (let k = 0; k < 7; k++) {
    ok(M.manche(S), 'manche ' + k); suite.push(S.mode); const c = M.carte(S, S.imp[0]); ok(M.vue(S).mode === S.mode && choisis.indexOf(S.mode) >= 0, 'mode de la manche annoncé');
    ok(S.mode === 'sait' ? c.imp && !c.mot : !c.imp && c.mot === S.autre, 'carte conforme au mode ' + S.mode); ok((S.themeAutre !== S.theme) === (S.mode === 'hasard'), 'mot conforme au mode ' + S.mode); ok((c.theme === '') === (S.mode === 'proche'), 'thème caché seulement en mot proche');
    if (k === 2) { const m = S.mode; M.annuler(S, 'nombre'); M.manche(S); ok(S.mode === m, 'manche rejouée : même mode'); }
    while (S.phase !== 'resultat') force(S); ok((M.vue(S).autre === undefined) === (S.mode === 'sait'), 'mot de l\'imposteur montré à la fin seulement s\'il en avait un');
  }
  ok(suite[0] === choisis[0] && new Set(suite.slice(0, choisis.length)).size === choisis.length && suite.every((m, i) => !i || m !== suite[i - 1]), 'ordre des modes : ' + suite);
}
{ // réglages d'avant la 0.6.1 convertis sans perte ; liste vide ou abîmée réparée
  const lu = (r) => M.reglages(r).modes.join(); ok(lu({ mode: 'surprise' }) === 'sait,proche,hasard' && lu({ mode: 'proche' }) === 'proche' && lu({ mode: 'hasard' }) === 'hasard' && lu({}) === 'sait' && lu({ mode: 'proche', modes: ['hasard'] }) === 'hasard', 'anciens réglages convertis');
  ok(lu({ modes: [] }) === 'sait' && lu({ modes: ['<b>', 7, null] }) === 'sait' && lu({ modes: ['hasard', 'x', 'hasard', 'sait'] }) === 'sait,hasard' && lu({ modes: 'proche' }) === 'sait', 'modes abîmés réparés');
  // partie commencée en « surprise » avec l'ancienne version, reprise avec celle-ci
  const S = partie(6, { modes: ['sait'] }); delete S.reglages.modes; S.reglages.mode = 'surprise'; S.mode = 'hasard'; S.sacMode = ['proche']; ok(M.mode(S) === 'hasard' && M.vue(S).reg.modes.length === 3 && M.manche(S) && S.mode === 'proche', 'ancienne partie surprise reprise');
}
{ // réglage fixe : la mémoire d'un mode précédent ne compte pas ; partie d'une ancienne version
  const S = partie(5, { mode: 'proche' }); S.mode = 'sait'; M.manche(S); ok(S.mode === 'proche' && M.mode(S) === 'proche', 'réglage fixe'); delete S.mode; delete S.sacMode; ok(M.vue(S).mode === 'proche', 'ancienne partie');
}

// 3 quater. Petits défis : seulement au résultat, à l'imposteur battu ou à quelqu'un qui n'a rien marqué.
{
  const E = require(path.join(__dirname, 'load.js'))(['js/icons.js', 'js/ui.js', 'js/ecrans/formes.js']);
  ok(E.DEFIS.length === M.DEFIS && new Set(E.DEFIS).size === M.DEFIS && E.DEFIS.every((d) => d.length <= 70), 'textes des défis : ' + E.DEFIS.length);
  ok(M.MODES.every((m) => E.IMPOSTEUR[m].nom && E.IMPOSTEUR[m].note), 'textes de l\'imposteur');
  const battre = (S) => { versVote(S); const i = S.imp[0], b = S.ordre.find((x) => x !== i); S.ordre.slice().forEach((id) => vote(S, id, [id === i ? b : i])); force(S); };
  let S = partie(5, { manches: 3 }); battre(S); ok(S.defi && S.defi.id === S.imp[0] && M.vue(S).defi.n === S.defi.n, 'défi à l\'imposteur battu');
  M.manche(S); ok(!S.defi && !M.vue(S).defi, 'défi oublié à la manche suivante');
  while (S.phase !== 'resultat') force(S); ok(S.defi && S.imp.indexOf(S.defi.id) < 0 && S.gains[S.defi.id] === 0, 'imposteur gagnant : défi à quelqu\'un sans point');
  M.synchro(S, liste(ids(5).filter((x) => x !== S.defi.id))); ok(!M.vue(S).defi, 'personne partie : plus de défi');
  S = partie(5, { manches: 3, defis: false }); battre(S); ok(!S.defi && M.vue(S).defi === undefined && M.vue(S).reg.defis === false, 'défis coupés');
  S = partie(5, { manches: 3 }); for (let k = 0; k < 3; k++) battre(S); ok(M.derniere(S) && !S.defi, 'pas de défi à la dernière manche');
  S = partie(5, { manches: 3 }); M.manche(S); M.annuler(S, 'nombre'); ok(!M.vue(S).defi, 'manche annulée : pas de défi');
  S = partie(4, { manches: 7, tours: 1 }); const eus = {}, nums = []; for (let k = 0; k < 6; k++) { M.manche(S); while (S.phase !== 'resultat') force(S); eus[S.defi.id] = (eus[S.defi.id] || 0) + 1; nums.push(S.defi.n); }
  ok(new Set(nums).size === 6, 'défis tous différents'); ok(Math.max(...Object.values(eus)) <= 3, 'défis partagés : ' + JSON.stringify(eus));
  S = partie(5, {}); delete S.reglages.defis; delete S.sacDefis; versVote(S); force(S); ok(S.phase === 'resultat' && !S.defi, 'ancienne partie : sans défi');
}

// 3 quinquies. Qui a voté pour qui : au résultat seulement, les deux tours, sans les personnes parties.
{
  const S = partie(5, { manches: 3 }); versVote(S); const [a, b, c, d, e] = S.ordre;
  vote(S, a, [b]); vote(S, b, [a]); vote(S, c, [a]); vote(S, d, [b]); ok(M.vue(S).qui === undefined && M.vue(S).qui2 === undefined, 'votes cachés pendant le vote'); force(S);
  ok(S.phase === 'vote' && S.vote === 1 && M.vue(S).qui === undefined, 'second vote : premier vote toujours caché');
  [a, c, d, e].forEach((x) => vote(S, x, [x === a ? b : a])); while (S.phase !== 'resultat') { ok(M.vue(S).qui === undefined, 'votes cachés avant le résultat'); force(S); }
  const p = M.vue(S); ok(p.qui[a][0] === b && p.qui[c][0] === a && !p.qui[e] && p.qui2[e][0] === a && !p.qui2[b], 'les deux votes de chacun');
  M.synchro(S, liste(ids(5).filter((x) => x !== c))); ok(!M.vue(S).qui[c] && !M.vue(S).qui2[c], 'personne partie : son vote n\'est plus montré');
  M.manche(S); ok(M.vue(S).qui === undefined, 'votes oubliés à la manche suivante');
}

// 4. Le secret : ce que tout le monde lit ne dépend ni du mot ni de l'imposteur.
for (let s = 1; s < 300; s++) {
  graine(s); const S = partie(4 + s % 9, { nb: 1 + s % 2, mode: ['proche', 'sait', 'surprise'][s % 3] }); M.manche(S); if (s % 2) S.mode = ['hasard', 'proche'][s % 4 >> 1];
  for (let k = 0; k < 60 && S.phase !== 'devine' && S.phase !== 'resultat'; k++) {
    const txt = JSON.stringify(M.vue(S));
    const B = JSON.parse(JSON.stringify(S)); B.mot = 'XXX'; B.autre = 'YYY'; B.theme = 'ZZZ'; B.choix = []; B.imp = S.ordre.filter((id) => S.imp.indexOf(id) < 0).slice(0, S.imp.length);
    ok(JSON.stringify(M.vue(B)) === txt, 'vue publique sans secret en phase ' + S.phase);
    ok(!/"(imp|mot|autre|theme|choix|voix|voix2|votes|qui|qui2|defi)"/.test(txt), 'champ interdit en ' + S.phase);
    if (S.phase === 'vote') { const id = S.ordre.find((x) => !S.votes[S.vote][x]); if (id) vote(S, id, [M.votables(S).find((x) => x !== id)]); else force(S); } else force(S);
  }
}

// 5. Votes et points.
const fixe = (n, reg, imp) => { graine(7); const S = partie(n, reg); versVote(S); S.imp = imp; return S; };
{
  let S = fixe(5, {}, ['j0']);
  ok(!vote(S, 'j1', ['j1']) && !vote(S, 'j1', ['zz']) && !vote(S, 'j1', ['j0', 'j2']) && !vote(S, 'j1', [{}]) && !vote(S, 'inconnu', ['j0']), 'votes interdits refusés');
  ok(vote(S, 'j1', ['j0']) && !vote(S, 'j1', ['j2']) && S.votes[0].j1[0] === 'j0', 'un seul vote par personne');
  vote(S, 'j2', ['j0']); vote(S, 'j3', ['j0']); vote(S, 'j4', ['j1']); ok(S.phase === 'vote', 'attend le dernier vote'); vote(S, 'j0', ['j1']);
  ok(S.phase === 'devine' && S.elus.join() === 'j0', 'imposteur démasqué');
  const T = JSON.parse(JSON.stringify(S));
  ok(!M.coup(S, 'j1', { r: S.r, d: S.mot }) && !M.coup(S, 'j0', { r: S.r, d: 'autre' }), 'seul le démasqué devine, parmi les propositions');
  M.coup(S, 'j0', { r: S.r, d: S.mot }); ok(S.phase === 'resultat' && S.gains.j0 === 2 && S.gains.j1 === 1 && S.gains.j4 === 0, 'démasqué mais il devine : ' + JSON.stringify(S.gains));
  M.coup(T, 'j0', { r: T.r, d: T.choix.find((x) => x !== T.mot) }); ok(T.gains.j0 === 0 && T.gains.j1 === 2 && T.gains.j4 === 1, 'démasqué et perdu : ' + JSON.stringify(T.gains));
  S = fixe(5, {}, ['j0']); ['j0', 'j2', 'j3', 'j4'].forEach((id) => vote(S, id, ['j1'])); vote(S, 'j1', ['j0']);
  ok(S.phase === 'resultat' && S.gains.j0 === 3 && S.gains.j1 === 1 && S.gains.j2 === 0, 'imposteur non démasqué');
  // Égalité → second vote entre ex æquo, puis personne.
  S = fixe(4, {}, ['j0']); vote(S, 'j0', ['j1']); vote(S, 'j1', ['j0']); vote(S, 'j2', ['j0']); vote(S, 'j3', ['j1']);
  ok(S.phase === 'vote' && S.vote === 1 && M.votables(S).sort().join() === 'j0,j1', 'second vote');
  ok(!vote(S, 'j2', ['j3']), 'second vote : seulement les ex æquo');
  const E = JSON.parse(JSON.stringify(S));
  vote(S, 'j0', ['j1']); vote(S, 'j1', ['j0']); vote(S, 'j2', ['j0']); vote(S, 'j3', ['j1']); ok(S.phase === 'resultat' && !S.elus.length && S.gains.j0 === 3 && S.gains.j2 === 1, 'égalité deux fois : personne');
  M.partir(E, M.joueur(E, 'j1')); ok(E.phase === 'devine' || E.phase === 'resultat', 'ex æquo parti : le second vote se termine (' + E.phase + ')');
  // 2 imposteurs.
  S = fixe(7, { nb: 2 }, ['j0', 'j1']); ['j2', 'j3', 'j4', 'j5', 'j6'].forEach((id) => vote(S, id, ['j0', id === 'j2' ? 'j3' : 'j2'])); vote(S, 'j0', ['j2', 'j3']); vote(S, 'j1', ['j2', 'j3']);
  ok(S.phase === 'devine' && S.elus.slice().sort().join() === 'j0,j2', 'deux places : ' + S.elus + ' ' + JSON.stringify(M.voix(S, 0)));
  force(S); ok(S.gains.j0 === 0 && S.gains.j1 === 3 && S.gains.j3 === 1, 'un sur deux démasqué : ' + JSON.stringify(S.gains));
  // Personne ne vote.
  S = fixe(5, {}, ['j0']); force(S); ok(S.phase === 'resultat' && !S.elus.length, 'zéro vote : personne');
}

// 5 bis. Titres de fin et minuteur : sans effet sur le jeu.
{
  const S = partie(5, { debat: 2 }), titre = () => M.vue(S).titres; ok(M.vue(S).debat === 2 && M.vue(partie(4)).debat === 0 && M.reglages({ debat: 9 }).debat === 0, 'minuteur : éteint au départ');
  versVote(S); S.imp = ['j0']; ['j0', 'j2', 'j3', 'j4'].forEach((id) => vote(S, id, ['j1'])); vote(S, 'j1', ['j0']); ok(S.phase === 'resultat' && titre() === undefined, 'pas de titre avant la fin');
  versVote(S); S.imp = ['j2']; ['j0', 'j1', 'j3', 'j4'].forEach((id) => vote(S, id, ['j2'])); vote(S, 'j2', ['j1']); M.coup(S, 'j2', { r: S.r, d: S.choix.find((x) => x !== S.mot) });
  ok(S.phase === 'resultat' && !/"st"/.test(JSON.stringify(M.vue(S))), 'comptes des titres jamais publiés');
  const T = JSON.parse(JSON.stringify(S)); M.finir(S); const t = titre();
  ok(t.j0 === 'insoupconnable' && t.j1 === 'limier' && t.j2 === 'ouvert', 'titres mérités : ' + JSON.stringify(t));
  M.rejouer(S); ok(S.joueurs.every((j) => !j.st), 'nouvelle partie : titres remis à zéro');
  T.joueurs.forEach((j) => { delete j.st; }); delete T.reglages.debat; M.finir(T); ok(JSON.stringify(M.vue(T).titres) === '{}' && M.vue(T).debat === 0, 'partie commencée avec la version d\'avant');
  const U = partie(4); U.phase = 'resultat'; M.finir(U); ok(JSON.stringify(M.vue(U).titres) === '{}', 'partie arrêtée avant la première manche');
  ok(!U.soiree && !('soiree' in M.vue(U)), 'soirée : une partie sans manche finie ne compte pas');
}

// 5 ter. Scores de la soirée : chaque partie comptée une seule fois, départs, égalités, remise à zéro.
{
  const S = partie(5), finie = (pts) => { S.phase = 'resultat'; S.joueurs.forEach((j, i) => { if (pts[i] == null) return; j.pts = pts[i]; j.st = { n: 1 }; }); ok(M.finir(S), 'fin'); }, de = (id) => S.soiree.j.find((x) => x.id === id);
  finie([3, 5, 5, 0, -1]); ok(!M.finir(S) && S.soiree.n === 1, 'comptée une seule fois');
  ok(de('j1').v === 1 && de('j2').v === 1 && de('j0').v === 0 && de('j4').pts === -1, 'égalité : deux victoires ; total négatif gardé');
  M.rejouer(S); ok(S.joueurs.every((j) => j.pts === 0) && S.soiree.n === 1 && M.vue(S).soiree.j.length === 5, 'nouvelle partie : la soirée reste');
  const l = {}; ['j0', 'j2', 'j3', 'j4', 'j9'].forEach((id) => { l[id] = id === 'j0' ? 'Zoé' : id; }); M.synchro(S, l); // j1 part, j9 arrive, j0 change de prénom
  finie([1, 0, 4, 2, 1]); ok(S.soiree.n === 2 && S.soiree.j.length === 6 && de('j1').pts === 5 && de('j0').pts === 4 && de('j0').nom === 'Zoé', 'parti gardé, nouveau ajouté, prénom à jour');
  ok(S.soiree.j.reduce((t, x) => t + x.pts, 0) === 12 + 8, 'total des points juste');
  M.rejouer(S); finie([0, 0, 0, 0, 0]); ok(S.soiree.j.reduce((t, x) => t + x.v, 0) === 3, 'aucun point : pas de victoire');
  for (let i = 0; i < 60; i++) S.soiree.j.push({ id: 'x' + i, nom: 'x', pts: 9, v: 0 }); S.soiree.j = S.soiree.j.slice(0, 40); M.rejouer(S); M.synchro(S, Object.assign({ neuf: 'Neuf' }, l)); finie([1, 1, 1, 1, 1, 1]);
  ok(S.soiree.j.length === 40 && de('neuf') && de('j0'), 'quarante noms au plus, les présents gardés');
  ok(S.soiree.h.length === 4 && S.soiree.h[3].g === 'imposteur' && S.soiree.h[3].j.length === 6, 'soirée : chaque partie est notée à part');
  for (let i = 0; i < 20; i++) { M.rejouer(S); finie([1, 1, 1, 1, 1, 1]); }
  ok(S.soiree.h.length === M.RECENTES && M.vue(S).soiree.h.length === M.RECENTES, 'dernières parties seulement');
  // Pire cas : 12 joueurs, 40 noms, prénoms longs. La base refuse une partie publique de 20 000 signes.
  const nom = 'Bartholomé-Jérém', gros = { n: 99, j: S.soiree.j.map((x) => Object.assign({}, x, { id: 'a'.repeat(28), nom })), h: S.soiree.h.map((x) => ({ le: x.le, g: 'imposteur', j: Array(12).fill([nom, 100]) })) };
  ok(JSON.stringify(gros).length < 9000, 'soirée : place prise ' + JSON.stringify(gros).length);
  const pts = S.joueurs.map((j) => j.pts).join(); ok(M.oublierSoiree(S) && !M.oublierSoiree(S) && !M.vue(S).soiree && S.joueurs.map((j) => j.pts).join() === pts, 'remise à zéro sans toucher la partie');
}

// 6. Départs, retours, doubles appuis.
{
  graine(3); let S = partie(5); M.manche(S); const imp = S.imp[0], autre = S.ordre.filter((x) => x !== imp);
  const sans = (S2, ...l) => liste(M.presents(S2).map((j) => j.id).filter((x) => l.indexOf(x) < 0));
  let T = JSON.parse(JSON.stringify(S)); M.synchro(T, sans(T, imp)); ok(T.phase === 'resultat' && T.annule === 'imposteur', 'imposteur parti : manche annulée');
  ok(M.manche(T) && T.manche === 1 && T.phase === 'cartes', 'manche rejouée, même numéro');
  T = JSON.parse(JSON.stringify(S)); M.synchro(T, sans(T, autre[0])); ok(T.phase === 'cartes', 'un joueur part : on continue'); M.synchro(T, sans(T, autre[1])); ok(T.phase === 'cartes', 'à 3 on finit la manche'); M.synchro(T, sans(T, autre[2])); ok(T.annule === 'nombre', 'à 2 : annulée');
  T = JSON.parse(JSON.stringify(S)); S.ordre.forEach((id) => M.coup(T, id, { r: T.r, vu: true })); ok(T.phase === 'indices', 'tous ont vu');
  const p = M.parleur(T), q = T.ordre[1]; ok(!M.coup(T, q, { r: T.r, t: 0 }) && M.coup(T, p, { r: T.r, t: 0 }) && !M.coup(T, p, { r: T.r, t: 0 }) && M.parleur(T) === q, 'chacun son tour, double appui sans effet');
  const rep = M.repere(T); ok(M.forcer(T, rep) && !M.forcer(T, rep), 'passer un tour une seule fois');
  M.synchro(T, Object.assign(sans(T), { nouveau: 'Tata' })); ok(M.carte(T, 'nouveau') === null && M.dedans(T).indexOf('nouveau') < 0, 'arrivé en cours : attend la manche suivante');
  ok(!M.coup(T, 'j1', null) && !M.coup(T, 'j1', { r: T.r - 1, vu: true }) && !M.coup(T, 'j1', 'x'), 'message abîmé ou ancien ignoré');
}

// Changer de mot : même manche, autre mot, sans points.
{
  graine(5); const S = partie(5); M.manche(S); const mot = S.mot, rep = M.repere(S);
  ok(M.changerMot(S, rep) && S.phase === 'cartes' && S.manche === 1 && S.mot !== mot && !S.annule && !S.vus.length, 'mot changé');
  ok(!M.changerMot(S, rep), 'double appui sans effet');
  versVote(S); force(S); ok(!M.changerMot(S, M.repere(S)), 'plus possible après le vote');
}

// 7. Famille.
{
  graine(5); const fam = ['Mamie', 'mamie', ' La 2CV ', 'Le chalet', 'Rex', 'Tonton', 'Le camping', '<b>x</b>', 5, ''];
  const S = partie(5, { themes: [], mode: 'proche' }, fam); ok(S.famille.length === 7 && M.manche(S) && S.theme === 'La famille' && S.choix.length === 6 && S.mot !== S.autre, 'mots de la famille seuls : ' + S.famille);
}

// 8. (options : node tests/moteur_test.js <première graine> <nombre>, pour lancer plusieurs parts en même temps)
// Des parties entières au hasard : elles finissent toujours, rien d'incohérent.
const joues = {}; let donnes = 0; const parTitre = {}; let premiers = 0, manches = 0, complices = 0;
const debut = Number(process.argv[2]) || 1, combien = Number(process.argv[3]) || 150;
for (let s = debut; s < debut + combien; s++) {
  graine(s * 7919); const n = 4 + Math.floor(M.hasard() * 9), S = partie(n, { nb: 1 + s % 2, mode: ['proche', 'sait', 'hasard', 'surprise'][s % 4], manches: [3, 5, 7][s % 3], tours: 1 + s % 3, appui: s % 2 === 0, complice: s % 3 !== 0, themes: s % 4 ? null : M.themesDe(s % 8 ? 'amis' : 'tous') });
  let pas = 0; const present = new Set(ids(n));
  while (S.phase !== 'fin' && ++pas < 20000) {
    if (pas > 2500 && S.phase !== 'salon' && S.phase !== 'resultat' && force(S)) continue; // des joueurs trop lents : l'organisateur avance
    const h = M.hasard(), l = Array.from(present), id = l[Math.floor(M.hasard() * l.length)];
    if (h < 0.004 && present.size > 4) { present.delete(id); M.synchro(S, liste(Array.from(present))); }
    else if (h < 0.008) { present.add('n' + pas); M.synchro(S, liste(Array.from(present))); if (!M.joueur(S, 'n' + pas) || !M.joueur(S, 'n' + pas).la) present.delete('n' + pas); }
    else if (h < 0.02) force(S);
    else if (S.phase === 'salon' || S.phase === 'resultat') {
      if (M.derniere(S)) { M.finir(S); break; }
      if (S.phase === 'resultat' && !S.annule) { const cles = Object.keys(S.gains); ok(cles.length >= 3 && cles.every((k) => S.gains[k] >= (S.reglages.appui ? -1 : 0) && S.gains[k] <= 4), 'gains'); }
      if (S.phase !== 'salon') { ok(!S.complice || S.reglages.complice && S.imp.indexOf(S.complice) < 0, 'complice jamais imposteur'); if (S.complice) complices++; }
      ok(M.manche(S), 'manche suivante'); manches++; if (S.imp.indexOf(S.ordre[0]) >= 0) premiers++; joues[S.mot] = 1;
    }
    else if (S.phase === 'debat') force(S);
    else if (S.phase === 'vote') { const ok2 = M.votables(S).filter((x) => x !== id); const v = []; v[S.vote] = M.melanger(ok2).slice(0, M.aDesigner(S, id)); if (S.vote) v[0] = []; M.coup(S, id, { r: S.r, v, sur: M.hasard() < 0.4 }); }
    else M.coup(S, id, { r: S.r, vu: true, t: S.t, d: M.tirer(S.choix) });
    if (S.phase !== 'salon') ok(S.imp.length >= 1 && S.imp.every((x) => S.ordre.indexOf(x) >= 0), 'imposteur dans la manche');
  }
  ok(S.phase === 'fin', 'la partie ' + s + ' se termine (' + S.phase + ')');
  { const t = M.vue(S).titres, l = Object.keys(t), la = M.presents(S).filter((j) => j.st), bas = Math.min(...la.map((j) => j.pts)); donnes += l.length; l.forEach((k) => { parTitre[t[k]] = (parTitre[t[k]] || 0) + 1; });
    ok(new Set(l.map((k) => t[k])).size === l.length && l.every((k) => M.TITRES[t[k]] && M.joueur(S, k).la), 'un titre par personne, chacun donné une fois');
    ok(la.every((j) => j.pts === Math.max(...la.map((x) => x.pts))) || la.some((j) => j.pts === bas && t[j.id]), 'la dernière place a un titre'); }
  ok(S.joueurs.every((j) => Number.isFinite(j.pts) && (S.reglages.appui || j.pts >= 0)), 'points');
  ok(JSON.stringify(M.vue(S)).length < 20000 && JSON.stringify(S).length < 60000, 'taille');
}
{ // aucun mot oublié par la pioche : on tire longtemps, sans jouer les manches
  graine(11); const S = partie(5, { themes: M.themesDe('tous') }), sortis = new Set(); for (let i = 0; i < 9000; i++) { M.piocher(S); sortis.add(S.mot); }
  ok(sortis.size === new Set(tous).size, 'tous les mots sortent un jour : ' + sortis.size + ' sur ' + new Set(tous).size);
}
{ // groupes de thèmes : « En famille » par défaut, sans aucun mot « entre amis », même au hasard
  const nb = (g) => M.themesDe(g).length, amis = new Set([].concat(...App.MOTS.filter((t) => t.pour === 'amis').map((t) => t.paires.join('|').split('|')))), jamais = new Set([].concat(...App.MOTS.filter((t) => !t.pour).map((t) => t.paires.join('|').split('|'))));
  ok(nb('famille') === 21 && nb('amis') === 17 && nb('tous') === 28, 'taille des groupes');
  ['famille', 'amis', 'tous'].forEach((g) => { const r = M.reglages({ themes: M.themesDe(g) }); ok(M.groupe(r.themes) === g && (r.themes === null) === (g === 'famille'), 'groupe ' + g); });
  ok(M.groupe(['noel']) === '' && M.groupe([]) === '', 'choix à la main');
  graine(5); const F = partie(5, { mode: 'hasard' }), A = partie(5, { mode: 'hasard', themes: M.themesDe('amis') }), N = partie(5, { mode: 'hasard', themes: ['noel'] }), Q = partie(5, { mode: 'hasard', themes: ['marques'] });
  for (let i = 0; i < 1500; i++) {
    [F, A, N, Q].forEach((S) => { M.piocher(S); ok(S.theme !== S.themeAutre, 'hasard : autre thème'); });
    ok(!amis.has(F.mot) && !amis.has(F.autre) && !amis.has(N.autre), 'en famille : aucun mot entre amis'); ok(!jamais.has(A.mot) && !jamais.has(A.autre) && !jamais.has(Q.autre), 'entre amis : pas de mot du groupe famille');
  }
}
{ // vote appuyé : +1 si juste, -1 sinon ; seulement le premier vote, seulement si l'option est choisie
  const jouer = (n, reg, choix) => { const S = partie(n, reg); versVote(S); S.ordre.slice().forEach((id) => { const c = choix(S, id); M.coup(S, id, { r: S.r, v: [c.v], sur: c.sur }); }); while (S.phase === 'vote' || S.phase === 'devine') force(S); return S; };
  const autre = (S, id) => S.ordre.find((x) => x !== id && S.imp.indexOf(x) < 0);
  graine(3); let S = jouer(6, { appui: true }, (S, id) => { const inn = S.ordre.filter((x) => S.imp.indexOf(x) < 0); return id === S.imp[0] ? { v: [inn[0]], sur: true } : { v: [id === inn[4] ? inn[1] : S.imp[0]], sur: id === inn[0] || id === inn[4] }; });
  const inn = S.ordre.filter((x) => S.imp.indexOf(x) < 0); ok(S.gains[inn[0]] === 3 && S.gains[inn[1]] === 2 && S.gains[inn[4]] === 0 && S.gains[S.imp[0]] === 0, 'appuyé juste +1, faux -1, sans effet pour l\'imposteur : ' + JSON.stringify(S.gains));
  ok(M.vue(S).surs.length === 3, 'votes appuyés montrés au résultat');
  S = jouer(6, { appui: true }, (S, id) => ({ v: [autre(S, id)], sur: true })); ok(S.ordre.every((id) => S.imp.indexOf(id) >= 0 || S.gains[id] === -1) && S.joueurs.some((j) => j.pts === -1), 'moins un point');
  S = jouer(6, {}, (S, id) => ({ v: [autre(S, id)], sur: true })); ok(S.ordre.every((id) => S.gains[id] >= 0) && !M.vue(S).surs.length, 'option coupée : sans effet');
  S = jouer(8, { appui: true, nb: 2 }, (S, id) => { const i = S.ordre.filter((x) => S.imp.indexOf(x) < 0); return S.imp.indexOf(id) >= 0 ? { v: [i[0], i[1]] } : id === i[2] ? { v: [S.imp[0], i[0]], sur: true } : { v: S.imp.slice(), sur: id === i[3] }; });
  { const i = S.ordre.filter((x) => S.imp.indexOf(x) < 0); ok(S.gains[i[2]] === 1 && S.gains[i[3]] === 4, 'deux imposteurs : il faut les deux'); }
  S = partie(5, { appui: true }); versVote(S); S.vote = 1; S.sieges = 1; S.candidats = S.ordre.slice(0, 2); M.coup(S, S.ordre[2], { r: S.r, v: [[], [S.ordre[0]]], sur: true }); ok(!S.surs[S.ordre[2]], 'pas au second vote');
}
{ // complice : à partir de 6 (9 à deux imposteurs), une carte à part, personne d'autre ne le sait
  const a = (n, nb) => { let k = 0; for (let s = 1; s < 30; s++) { graine(s); const S = partie(n, { nb, complice: true }); M.manche(S); if (S.complice) k++; ok(S.imp.indexOf(S.complice) < 0, 'complice innocent'); } return k; };
  ok(a(5, 1) === 0 && a(6, 1) === 29 && a(8, 2) === 0 && a(9, 2) === 29, 'nombre de joueurs pour un complice');
  graine(9); let S = partie(9, { nb: 2, complice: true }); M.manche(S);
  S.ordre.forEach((id) => { const c = M.carte(S, id); ok(id === S.complice ? c.mot === S.mot && c.avec.join() === S.imp.join() : c.avec === undefined && JSON.stringify(c).indexOf('omplice') < 0, 'carte du complice'); });
  while (S.phase !== 'resultat') { const p = M.vue(S), sauve = S.complice; ok(p.compl === true && p.complice === undefined && p.surs === undefined, 'complice caché en ' + S.phase); S.complice = S.ordre.find((x) => x !== sauve && S.imp.indexOf(x) < 0); ok(JSON.stringify(M.vue(S)) === JSON.stringify(p), 'rien ne trahit le complice'); S.complice = sauve; force(S); }
  ok(M.vue(S).complice === S.complice, 'complice dévoilé au résultat');
  const fin = (viser, mot) => { graine(21); const S = partie(6, { complice: true }); versVote(S); const x = S.ordre.find((i) => S.imp.indexOf(i) < 0 && i !== S.complice), y = S.ordre.find((i) => S.imp.indexOf(i) < 0 && i !== x); S.ordre.slice().forEach((id) => vote(S, id, [viser ? (id === S.imp[0] ? x : S.imp[0]) : (id === x ? y : x)])); if (S.phase === 'devine') M.coup(S, S.imp[0], { r: S.r, d: mot ? S.mot : S.choix.find((m) => m !== S.mot) }); return S; };
  S = fin(false); ok(S.phase === 'resultat' && S.gains[S.complice] === 2, 'imposteur caché : 2 points au complice'); S = fin(true, true); ok(S.gains[S.complice] === 1, 'mot retrouvé : 1 point'); S = fin(true, false); ok(S.gains[S.complice] === 0, 'battus : 0 point');
  // partie d'une ancienne version, sans ces champs
  S = partie(6, {}); versVote(S); delete S.surs; delete S.complice; delete S.reglages.appui; delete S.reglages.complice; S.ordre.slice().forEach((id) => vote(S, id, [S.ordre.find((x) => x !== id)])); while (S.phase !== 'resultat') force(S); ok(M.vue(S).complice === '' && M.manche(S), 'ancienne partie reprise');
  // le complice s'en va : la manche continue
  graine(4); S = partie(7, { complice: true }); versVote(S); { const c = S.complice; M.synchro(S, liste(ids(7).filter((x) => x !== c))); while (S.phase !== 'resultat') force(S); ok(!S.annule && M.manche(S) && S.complice && S.complice !== c, 'complice parti'); }
}
console.log('titres :', donnes, JSON.stringify(parTitre));
console.log('manches jouées : ' + manches + ', imposteur en premier : ' + Math.round(100 * premiers / manches) + ' %, avec complice : ' + complices);
console.log(fails ? fails + ' échec(s)' : 'moteur : tout est bon (' + tous.length + ' mots)');
process.exitCode = fails ? 1 : 0;
