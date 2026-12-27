// Les jeux de Ramdam : choix du jeu, règles, secret, départs, et ce que lisent les autres téléphones.
const load = require('./load.js'), A = load(['js/jeu/mots.js', 'js/jeu/moteur.js', 'js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/jeux.js', 'js/jeu/table.js'], {}), M = A.moteur || A.App && A.App.moteur;
const App = A.table ? A : A.App, T = App.table; let ko = 0;
const ok = (n, v) => { if (!v) { ko++; console.log('ÉCHEC : ' + n); } };
const partie = (n) => { const S = App.moteur.nouvelle({}, [], []), l = {}; for (let i = 0; i < n; i++) l['j' + i] = 'Joueur' + i; T.synchro(S, l); S._l = l; return S; };
const tous = (S, f) => T.doit(S).slice().forEach((id) => T.coup(S, id, { r: S.r, a: f(id) }));
const suite = (S) => T.forcer(S, T.repere(S)), bon = (id) => typeof id === 'string';
// Jeux possibles selon le nombre
ok('à 1 : rien', T.possibles(1).length === 0 && !T.voter(partie(1)));
ok('à 2', T.possibles(2).join() === 'onde,connais,meme'); ok('à 3', T.possibles(3).join() === 'qui,debat,onde'); ok('à 4', T.possibles(4).join() === 'imposteur,qui,debat,onde'); ok('à 12', T.possibles(12).length === 4);
// Vote
{ const S = partie(4); ok('voter', T.voter(S) && S.phase === 'choix'); ok('jeu inventé refusé', !T.coup(S, 'j0', { r: S.r, a: 'zzz' }));
  T.coup(S, 'j0', { r: S.r, a: 'qui' }); ok('un seul vote', !T.coup(S, 'j0', { r: S.r, a: 'onde' })); T.coup(S, 'j1', { r: S.r, a: 'qui' }); T.coup(S, 'j2', { r: S.r, a: 'onde' });
  ok('votes cachés', !/rep/.test(JSON.stringify(T.vue(S)))); T.coup(S, 'j3', { r: S.r, a: 'imposteur' }); ok('le plus demandé', S.jeu === 'qui' && S.phase === 'salon'); }
{ const S = partie(5); T.prendre(S, 'imposteur'); ok('Imposteur choisi : on reste au salon pour régler', S.phase === 'salon' && T.vue(S).jeu === 'imposteur'); ok('puis on commence', T.lancer(S, 'imposteur') && S.phase === 'cartes'); }
{ const S = partie(5); T.prendre(S, 'onde'); ok('jeu sans réglage : part tout de suite', S.phase === 'jeu'); }
{ const S = partie(5); T.prendre(S, 'imposteur'); T.salon(S); ok('changer de jeu', T.vue(S).jeu === ''); }
{ const S = partie(5); T.lancer(S, 'imposteur'); ok('Imposteur se lance', S.phase === 'cartes' && T.vue(S).jeu === 'imposteur'); ok('pas de jeu en cours de manche', !T.lancer(S, 'qui') && !T.voter(S)); }
{ const S = partie(3); T.voter(S); suite(S); ok('sans vote : tirage', !!S.jeu && S.phase !== 'choix'); }
{ const S = partie(4); let pareil = 0, avant = ''; for (let i = 0; i < 40; i++) { S.phase = 'salon'; T.hasard(S); if (S.jeu === avant) pareil++; avant = S.jeu; } ok('hasard : jamais deux fois de suite', pareil === 0); }
// Qui de nous
{ const S = partie(3); T.lancer(S, 'qui'); const vues = new Set();
  for (let i = 0; i < 8; i++) { vues.add(S.x.q); ok('soi-même permis, inconnu refusé', T.jeu(S).lire(S, 'x') === undefined); const v = T.vue(S); ok('pas de voix avant', !Object.keys(v.x.voix).length);
    tous(S, (id) => (id === 'j2' ? 'j2' : 'j1')); ok('bilan', S.x.e === 'b' && S.x.haut.join() === 'j1'); suite(S); }
  ok('8 questions différentes', vues.size === 8); ok('fin et points', S.phase === 'fin' && S.joueurs.find((j) => j.id === 'j0').pts === 8 && S.joueurs.find((j) => j.id === 'j2').pts === 0); ok('soirée', S.soiree && S.soiree.n === 1);
  ok('jeu suivant : points à zéro', T.lancer(S, 'onde') && S.joueurs.every((j) => j.pts === 0) && S.soiree.n === 1); }
{ const S = partie(3); T.lancer(S, 'qui'); T.doit(S).slice().forEach((id, i) => T.coup(S, id, { r: S.r, a: 'j' + i })); ok('tous différents : aucun point', !S.x.haut.length && S.joueurs.every((j) => !j.pts)); }
// Longueur d'onde
{ const S = partie(2); T.lancer(S, 'onde'); const g = S.x.guide, o = g === 'j0' ? 'j1' : 'j0', c = S.x.cible;
  ok('cible secrète', T.vue(S).x.cible === -1 && T.carte(S, g).x === c && T.carte(S, o).x === undefined); ok('le guide ne joue pas', !T.coup(S, g, { r: S.r, a: 5 })); ok('valeurs refusées', !T.coup(S, o, { r: S.r, a: 101 }) && !T.coup(S, o, { r: S.r, a: '5' }));
  for (let i = 0; i < 6; i++) { tous(S, () => S.x.cible); ok('4 points', T.vue(S).x.cible === S.x.cible); suite(S); } ok('à deux : 24', S.x.e === 'fin' && S.x.total === 24 && !S.soiree); ok('retour au salon', T.salon(S) && S.phase === 'salon'); }
{ const S = partie(3); T.lancer(S, 'onde'); const g = S.x.guide, r = S.r; ok('6 manches à 3', S.x.tot === 6); tous(S, () => S.x.cible); ok('le guide marque', S.x.gains[g] === 4); suite(S); const g2 = S.x.guide; delete S._l[g2]; S._l.j9 = 'Neuf'; T.synchro(S, S._l); ok('guide parti : on passe', S.x.guide !== g2 && S.r > r); }
ok('barème', [5, 6, 12, 13, 20, 21].map((e) => App.JEUX.onde.points(e)).join() === '4,3,3,2,2,0');
// Tu me connais
{ const S = partie(2); T.lancer(S, 'connais'); for (let i = 0; i < 10; i++) { const s = S.x.sujet; ok('rien ne fuit', T.vue(S).x.vrai === -1); T.coup(S, s, { r: S.r, a: 1 }); ok('pas de résultat à moitié', !suite(S)); tous(S, (id) => (id === s ? 1 : i % 2)); suite(S); } ok('score 5 sur 10', S.x.e === 'fin' && S.x.total === 5); }
// Même mot
{ const k = (a) => App.JEUX.meme.cle(a); ok('mots équivalents', k('Forêts') === k('foret') && k('Œuf') === k('oeufs') && k('bus') !== k('bol') && k('  !') === '');
  const S = partie(2); T.lancer(S, 'meme'); tous(S, (id) => 'mot' + id); ok('raté : on continue', S.x.e === 'q' && S.x.n === 2 && T.vue(S).x.mots.length === 1); tous(S, (id) => (id === 'j0' ? 'Sapin' : 'sapins')); ok('trouvé', S.x.trouve && S.x.e === 'fin');
  T.lancer(S, 'meme'); for (let i = 0; i < 12; i++) tous(S, (id) => 'mot' + id + i); ok('12 essais', S.x.e === 'fin' && !S.x.trouve); }
// Départs
{ const S = partie(2); T.lancer(S, 'connais'); delete S._l.j1; T.synchro(S, S._l); ok('l\'autre part : salon', S.phase === 'salon'); }
{ const S = partie(3); T.voter(S); T.coup(S, 'j0', { r: S.r, a: 'qui' }); T.coup(S, 'j1', { r: S.r, a: 'qui' }); delete S._l.j2; T.synchro(S, S._l); ok('à deux, choix à refaire', S.phase === 'choix' && S.x.l.indexOf('qui') < 0 && !Object.keys(S.x.rep).length); }
{ const S = partie(3); T.voter(S); T.coup(S, 'j0', { r: S.r, a: 'qui' }); T.coup(S, 'j1', { r: S.r, a: 'qui' }); S._l.j7 = 'Tard'; T.synchro(S, S._l); ok('un retardataire vote', T.doit(S).length === 4 && S.phase === 'choix'); }
{ const S = partie(3); T.lancer(S, 'qui'); T.finir(S); ok('arrêt sans point : salon', S.phase === 'salon'); T.lancer(S, 'qui'); tous(S, () => 'j1'); T.finir(S); ok('arrêt avec points : fin', S.phase === 'fin'); }
// Téléphones des autres : tout champ abîmé devient une valeur sûre
{ const S = partie(3); T.lancer(S, 'onde'); const p = T.vue(S); p.x = { e: 4, n: 'a', g: {}, d: null, guide: 9, cible: 'x', places: [1], gains: 'q', coop: 'oui' }; const q = T.lireX(p, bon); ok('lecture sûre', q.g === '' && q.guide === '' && q.cible === 0 && q.coop === false && q.e === ''); ok('sans x', T.lireX({ phase: 'choix' }, bon).l.length === 0); }
// Taille : 12 joueurs aux identifiants longs
{ const S = App.moteur.nouvelle({}, [], []), l = {}; for (let i = 0; i < 12; i++) l['abcdefghijklmnopqrstuvwxyz' + (10 + i)] = 'Prénom très long' + i; T.synchro(S, l); ['qui', 'onde'].forEach((k) => { T.lancer(S, k); tous(S, (id) => (k === 'qui' ? id : 50)); ok('taille ' + k, JSON.stringify(T.vue(S)).length < 12000); S.phase = 'salon'; }); }
// Questions
/* Le Débat : vote, débat, second vote ; le camp qui grossit marque. */
{ const S = partie(4); S.reglages.prenoms = false; T.lancer(S, 'debat'); tous(S, (id) => (id === 'j0' ? 0 : 1)); ok('débat après le vote', S.x.e === 'd' && T.doit(S) === null && T.vue(S).x.camps.j0 === 0);
  ok('revoter', T.forcer(S, T.repere(S)) && S.x.e === 'r' && !Object.keys(T.vue(S).x.camps).length); tous(S, (id) => (id === 'j1' ? 0 : 1) && (id === 'j0' || id === 'j1' ? 0 : 1));
  ok('le camp grossi marque', S.x.e === 'b' && S.x.gains.j0 === 1 && S.x.gains.j1 === 1 && S.x.gains.j2 === 0); }
{ const S = partie(3); T.lancer(S, 'debat'); for (let i = 0; i < 60 && S.phase === 'jeu'; i++) { if (T.doit(S)) tous(S, () => 0); else T.forcer(S, T.repere(S)); } ok('débat : jusqu\'au classement', S.phase === 'fin'); }
/* Mémoire des questions : jamais deux fois avant d'avoir tout vu, même d'une soirée à l'autre. */
{ const l = ['a', 'b', 'c', 'd'], S = partie(3), x = [T.piocher(S, 'k', l), T.piocher(S, 'k', l)], S2 = partie(3); S2.faites = JSON.parse(JSON.stringify(S.faites)); x.push(T.piocher(S2, 'k', l), T.piocher(S2, 'k', l)); ok('pas de redite', new Set(x).size === 4); ok('puis on recommence', l.indexOf(T.piocher(S2, 'k', l)) >= 0); }
{ const S = partie(3); S.reglages.themesQ = ['couple']; S.maison = App.moteur.maison([{ j: 'qui', q: 'fait la sieste ?' }, { j: 'x', q: 'non' }]); const p = T.paquet(S, 'qui'); ok('thème et questions maison', p.indexOf('fait la sieste ?') >= 0 && p.length === App.QUESTIONS.paquets.couple.qui.length + 1); }
{ const P = App.QUESTIONS.paquets, tout = Object.keys(P).map((k) => P[k]); ok('paquets : doublons', ['qui', 'debat'].every((j) => { const a = [].concat(...tout.map((p) => p[j])); return new Set(a).size === a.length; })); ok('débats : deux camps', [].concat(App.QUESTIONS.debatNom, ...tout.map((p) => p.debat)).every((x) => x.split('|').length === 3)); ok('thèmes connus', Object.keys(P).join() === App.moteur.THEMES_Q.join()); }
{ const Q = App.QUESTIONS, u = (l) => new Set(l).size === l.length; ok('doublons', u(Q.qui) && u(Q.onde) && u(Q.connais)); ok('onde : deux bouts', Q.onde.every((x) => x.split('|').length === 2)); ok('connais : 4 réponses', Q.connais.every((x) => x.split('|').length === 5 && x.includes('{n}') && x.split('|')[0].length < 160)); console.log([Q.qui, Q.onde, Q.connais].map((l) => l.length).join(' / ') + ' questions'); }
console.log(ko ? ko + ' échec(s)' : 'jeux : tout est bon'); process.exit(ko ? 1 : 0);
