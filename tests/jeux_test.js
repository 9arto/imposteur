// Les jeux de Ramdam : choix du jeu, règles, secret, départs, et ce que lisent les autres téléphones.
const load = require('./load.js'), A = load(['js/jeu/mots.js', 'js/jeu/moteur.js', 'js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/questions_perso.js', 'js/jeu/questions_encore.js', 'js/jeu/questions_lot1.js', 'js/jeu/questions_pref.js', 'js/jeu/questions_tu.js', 'js/jeu/jeux.js', 'js/jeu/table.js'], {}), M = A.moteur || A.App && A.App.moteur;
const App = A.table ? A : A.App, T = App.table; let ko = 0;
const HORS = () => new Date(2027, 2, 15); T.jour = HORS; // hors saison : les essais ne dépendent pas du jour où on les lance
const ok = (n, v) => { if (!v) { ko++; console.log('ÉCHEC : ' + n); } };
const partie = (n) => { const S = App.moteur.nouvelle({}, [], []), l = {}; for (let i = 0; i < n; i++) l['j' + i] = 'Joueur' + i; T.synchro(S, l); S._l = l; return S; };
const tous = (S, f) => T.doit(S).slice().forEach((id) => T.coup(S, id, { r: S.r, a: f(id) }));
const suite = (S) => T.forcer(S, T.repere(S)), bon = (id) => typeof id === 'string';
// Jeux possibles selon le nombre
ok('à 1 : rien', T.possibles(1).length === 0 && !T.voter(partie(1)));
ok('à 2', T.possibles(2).join() === 'onde,connais,meme,bac'); ok('à 3', T.possibles(3).join() === 'qui,debat,pref,onde,mimes,bac'); ok('à 4', T.possibles(4).join() === 'imposteur,qui,debat,pref,onde,mimes,bac'); ok('à 12', T.possibles(12).length === 7);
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
{ const M = App.moteur, de = (r) => JSON.stringify(M.ambiancesDe(M.reglages(r)));
  ok('ambiance : chacune se reconnaît', M.AMBIANCES.every((a) => de(M.ambiances([a])) === JSON.stringify([a])));
  ok('ambiance : départ = Famille, réglé à la main = aucune reconnue', de({}) === '["famille"]' && de({ themes: ['ete'] }) === 'null');
  const deux = M.ambiances(['famille', 'couple']), un = (l, t) => { const x = M.reglages(Object.assign({}, M.ambiances(l), t)); return x.themesQ.join() + '/' + (x.themes ? x.themes.length : 'famille'); };
  ok('un seul mode : Famille + Couple gardés passent à Famille', un(['famille', 'couple']) === 'famille/famille');
  ok('un seul mode : tout coché passe à Amis', un(['famille', 'amis', 'couple']) === 'amis/' + M.themesDe('amis').length);
  ok('un seul mode : mots choisis à la main gardés', un(['famille', 'amis'], { themes: ['cuisine'] }) === 'amis/1');
  ok('mode affiché', M.AMBIANCES.every((a) => M.modeDe(M.reglages(M.ambiances([a]))) === a));
  ok('deux ambiances : mots et questions additionnés', deux.themes.length === App.MOTS.length && deux.themesQ.join() === 'famille,couple');
  ok('trois ambiances', M.AMBIANCES.join() === 'famille,amis,couple' && M.THEMES_Q.join() === 'famille,amis,couple');
  ok('ancien réglage Réveillon : passe à Famille', de({ ambiances: ['reveillon'], themes: ['noel', 'reveillon'], themesQ: ['reveillon', 'fetes'] }) === '["famille"]' || de({ ambiances: ['reveillon'], themes: ['noel', 'reveillon'], themesQ: ['reveillon', 'fetes'] }) === '[]');
  ok('ancien réglage Réveillon + Amis : reste Amis', de({ ambiances: ['reveillon', 'amis'], themes: ['noel', 'reveillon'].concat(M.themesDe('amis')), themesQ: ['reveillon', 'amis', 'boulot', 'souvenirs', 'fetes'] }) === '["amis"]');
  ok('mots choisis à la main : gardés', M.reglages({ ambiances: ['reveillon'], themes: ['noel', 'cuisine'], themesQ: ['reveillon'] }).themes.join() === 'noel,cuisine');
  ok('tout décoché : En famille', M.reglages(M.ambiances([])).themes === null && de(M.ambiances([])) === '[]'); }
// Trois difficultés
{ const J = App.JEUX, jeu = (k, niveau, n) => { const S = partie(n || 2); S.reglages.niveau = niveau; T.lancer(S, k); return S; };
  ok('onde : cible plus petite en difficile', J.onde.points(8, 1) === 4 && J.onde.points(8, 2) === 3 && J.onde.points(9, 3) === 2 && J.onde.points(15, 3) === 0);
  ok('même mot : essais', [1, 2, 3].map((n) => jeu('meme', n).x.tot).join() === '15,12,6');
  ok('petit bac : catégories', [1, 2, 3].map((n) => jeu('bac', n).x.cats.length).join() === '3,4,6');
  ok('mimes : mots selon la difficulté', App.QUESTIONS.mimesFacile.indexOf(jeu('mimes', 1, 3).x.mot) >= 0 && App.QUESTIONS.mimesDifficile.indexOf(jeu('mimes', 3, 3).x.mot) >= 0);
  const S = jeu('meme', 3); ok('difficulté envoyée aux téléphones', T.vue(S).x.niv === 3);
  ok('deux mots au hasard', J.meme.tirer(S) && S.x.mots.length === 1 && S.x.mots[0][0] !== S.x.mots[0][1] && S.x.tire === 1 && !J.meme.tirer(S));
  const S2 = jeu('meme', 2); T.coup(S2, 'j0', { r: S2.r, a: 'sapin' }); ok('pas de tirage si un mot est déjà parti', !J.meme.tirer(S2)); }
{ const S = partie(3), Q = App.QUESTIONS, soir = Q.ondeReveillon.concat(Q.ondeFetes || []), n = soir.length + Q.persoOnde.famille.length; T.jour = () => new Date(2026, 11, 31);
  const l = Array.from({ length: n }, () => T.piocherSoir(S, 'onde', Q.onde)); ok('le 31 : questions du réveillon et de la famille d\'abord, sans redite', new Set(l).size === n && soir.every((t) => l.indexOf(t) >= 0));
  const reste = Q.onde.concat(Q.ondeAnniversaire); ok('épuisées : questions habituelles', reste.indexOf(T.piocherSoir(S, 'onde', Q.onde)) >= 0); T.jour = HORS; }
{ const P = App.QUESTIONS.paquets, tout = Object.keys(P).map((k) => P[k]); ok('paquets : doublons', ['qui', 'debat'].every((j) => { const a = [].concat(...tout.map((p) => p[j])); return new Set(a).size === a.length; })); ok('débats : deux camps', [].concat(App.QUESTIONS.debatNom, ...tout.map((p) => p.debat)).every((x) => x.split('|').length === 3)); { const range = new Set([].concat(...Object.values(T.CONTENU), Object.keys(T.SAISONS))); ok('aucun paquet oublié', Object.keys(P).every((k) => range.has(k)) && [...range].every((k) => P[k])); } }
{ const Q = App.QUESTIONS, u = (l) => new Set(l).size === l.length; ok('doublons', u(Q.qui) && u(Q.onde) && u(Q.connais)); ok('onde : deux bouts', Q.onde.every((x) => x.split('|').length === 2)); ok('connais : 4 réponses', Q.connais.every((x) => x.split('|').length === 5 && x.includes('{n}') && x.split('|')[0].length < 160)); console.log([Q.qui, Q.onde, Q.connais].map((l) => l.length).join(' / ') + ' questions'); }
// Mimes
{ const S = partie(3); T.lancer(S, 'mimes'); const g = S.x.guide, a = S.ordre.find((i) => i !== g); ok('mimes : 6 tours à 3', S.x.tot === 6);
  ok('mimes : mot secret', T.carte(S, g).x === S.x.mot && T.carte(S, a).x === undefined && T.vue(S).x.mot === '' && JSON.stringify(T.vue(S)).indexOf(S.x.mot) < 0);
  ok('mimes : seul le mime désigne', !T.coup(S, a, { r: S.r, a }) && !T.coup(S, g, { r: S.r, a: g }) && T.coup(S, g, { r: S.r, a }));
  ok('mimes : 2 et 1', S.x.e === 'b' && S.x.gains[a] === 2 && S.x.gains[g] === 1 && T.vue(S).x.mot === S.x.mot);
  for (let i = 0; i < 20 && S.phase === 'jeu'; i++) suite(S); ok('mimes : se termine', S.phase === 'fin'); }
// Jamais deux fois la même chose, d'une partie et d'une soirée à l'autre (la mémoire repasse par le téléphone), et dans un ordre différent à chaque fois
['famille', 'amis', 'couple'].forEach((m) => {
  let S = partie(4); Object.assign(S.reglages, App.moteur.ambiances([m])); const vus = {}, note = (k, t) => { vus[k] = vus[k] || []; vus[k].push(t); }, soir = () => { const f = JSON.parse(JSON.stringify(S.faites || {})), j = S.joues.slice(); S = partie(4); Object.assign(S.reglages, App.moteur.ambiances([m]), { modes: ['hasard'] }); S.faites = f; S.joues = j; };
  for (let s = 0; s < 6; s++) { soir();
    for (let i = 0; i < 12; i++) ['qui', 'debat', 'pref', 'mimes', 'dessin'].forEach((k) => note(k, T.piocherSoir(S, k, k === 'qui' || k === 'debat' ? T.paquet(S, k) : App.QUESTIONS[k])));
    for (let i = 0; i < 12; i++) ['onde', 'connais'].forEach((k) => note(k, T.piocherSoir(S, k, T.amis(S, k))));
    for (let i = 0; i < 15; i++) { App.moteur.piocher(S); note('imposteur', S.mot); note('imposteur', S.autre); }
    for (let i = 0; i < 3; i++) { S.x = { e: 'q', mots: [], rep: {}, n: 1 }; App.JEUX.meme.tirer(S); S.x.mots[0].forEach((t) => note('meme', t)); } }
  Object.keys(vus).forEach((k) => ok('six soirées ' + m + ', ' + k + ' : rien ne revient (' + (vus[k].length - new Set(vus[k]).size) + ')', new Set(vus[k]).size === vus[k].length));
  const debut = () => { const N = partie(4); Object.assign(N.reglages, App.moteur.ambiances([m])); return Array.from({ length: 8 }, () => T.piocherSoir(N, 'qui', T.paquet(N, 'qui'))).join(); }; ok('ordre au hasard : ' + m, new Set([debut(), debut(), debut()]).size === 3);
});
{ const S = partie(3), l = []; for (let g = 0; g < 6; g++) { S.faites = JSON.parse(JSON.stringify(S.faites || {})); S.phase = 'salon'; T.lancer(S, 'bac'); l.push(S.x.l); } ok('petit bac : la lettre change à chaque partie (' + l + ')', new Set(l).size === 6); }
{ const M = App.moteur, S = partie(4); Object.assign(S.reglages, M.ambiances(['amis'])); S.joues = ['Mamie Jo'].concat(...App.MOTS.filter((t) => M.themesDuSoir(S.reglages).indexOf(t.id) >= 0).map((t) => t.paires.join('|').split('|'))); M.piocher(S); ok('tout joué dans un mode : les autres gardent leur mémoire', S.joues[0] === 'Mamie Jo' && S.joues.length < 4); }
// Mots de saison (Imposteur, Même mot) : à leur date ; choisis à la main, toujours
{ const M = App.moteur, S4 = ['noel', 'reveillon', 'ete', 'halloween'], le = (m, j) => { T.jour = () => new Date(2027, m - 1, j); }, soir = (r) => M.themesDuSoir(M.reglages(r)).filter((t) => S4.indexOf(t) >= 0).join();
  const attendu = (n, m, j, f, a) => { le(m, j); ok('mots ' + n + ' : Famille', soir(M.ambiances(['famille'])) === f); ok('mots ' + n + ' : Amis', soir(M.ambiances(['amis'])) === a); ok('mots ' + n + ' : Couple', soir(M.ambiances(['couple'])) === f); };
  attendu('en mars', 3, 15, '', ''); attendu('10 décembre', 12, 10, 'noel', ''); attendu('31 décembre', 12, 31, 'noel,reveillon', 'reveillon'); attendu('juillet', 7, 14, 'ete', 'ete'); attendu('31 octobre', 10, 31, 'halloween', 'halloween');
  le(3, 15); ok('mots choisis à la main : gardés', soir({ themes: ['noel', 'cuisine'] }) === 'noel');
  const noms = App.MOTS.filter((t) => S4.indexOf(t.id) >= 0), mots = new Set([].concat(...noms.map((t) => t.paires.join('|').split('|')))), autres = new Set([].concat(...App.MOTS.filter((t) => noms.indexOf(t) < 0).map((t) => t.paires.join('|').split('|')))), sort = (r) => { const S = M.nouvelle(r, [], []); let n = 0; for (let i = 0; i < 1500; i++) { M.piocher(S); [S.mot, S.autre].forEach((m) => { if (mots.has(m) && !autres.has(m)) n++; }); } return n; };
  ['famille', 'amis', 'couple'].forEach((m) => { const r = Object.assign({ modes: ['hasard'] }, M.ambiances([m])); le(3, 15); ok('tirage en mars (' + m + ') : aucun mot de saison', sort(r) === 0); le(12, 31); ok('tirage le 31 (' + m + ') : il y en a', sort(r) > 0); });
  T.jour = HORS; }
// Saisons : à leur date, jamais en Couple seul ; les anciens thèmes restent joignables
{ const S = partie(3), le = (m, j) => { T.jour = () => new Date(2027, m - 1, j); return T.saison().join(); };
  ok('saisons', le(12, 31) === 'fetes,reveillon' && le(1, 1) === 'fetes,reveillon' && le(1, 2) === 'fetes' && le(1, 7) === '' && le(11, 30) === '' && le(7, 14) === 'ete' && le(10, 31) === 'halloween');
  le(12, 31); S.reglages.themesQ = ['couple']; ok('couple : pas de saison', T.contenu(S).join() === 'couple'); S.reglages.themesQ = ['famille', 'amis']; ok('contenu sans double', T.contenu(S).join() === 'famille,souvenirs,anniversaire,amis,boulot,fetes,reveillon');
  T.jour = HORS; S.reglages.themesQ = ['amis']; const p = T.paquet(S, 'qui'), P = App.QUESTIONS.paquets; ok('Amis contient Boulot et Souvenirs, pas Noël', p.indexOf(P.boulot.qui[0]) >= 0 && p.indexOf(P.souvenirs.qui[0]) >= 0 && p.indexOf(P.fetes.qui[0]) < 0);
  ['famille', 'amis', 'couple'].forEach((m) => { const s = partie(3); s.reglages.themesQ = [m]; const l = App.QUESTIONS['pref' + m[0].toUpperCase() + m.slice(1)], t = l.map(() => T.piocherSoir(s, 'pref', App.QUESTIONS.pref)); ok('pref ' + m + ' : ses dilemmes d\'abord', l.length >= 38 && new Set(t).size === l.length && t.every((x) => l.indexOf(x) >= 0)); }); }
// Tu préfères ? : majorité, égalité qui double la suite, et de temps en temps « Que voterait Max ? »
{ const S = partie(4), vus = new Set(), sujets = []; T.lancer(S, 'pref'); let v = T.vue(S).x;
  ok('pref : deux choix, rien ne fuit', v.o.length === 2 && typeof v.q === 'string' && !v.sujet && v.haut === -1); ok('pref : réponses refusées', !T.coup(S, 'j0', { r: S.r, a: 2 }) && !T.coup(S, 'j0', { r: S.r, a: '1' }));
  T.coup(S, 'j0', { r: S.r, a: 1 }); v = T.vue(S).x; ok('pref : vote caché', !Object.keys(v.camps).length && !Object.keys(v.gains).length && v.haut === -1); vus.add(S.x.o.join());
  tous(S, (id) => (id === 'j3' ? 0 : 1)); ok('pref : la majorité marque 1', S.x.haut === 1 && S.x.gains.j0 === 1 && S.x.gains.j3 === 0); suite(S); vus.add(S.x.o.join());
  tous(S, (id) => (id < 'j2' ? 0 : 1)); ok('pref : égalité, aucun point', S.x.haut === -1 && Object.values(S.x.gains).every((g) => g === 0)); suite(S); vus.add(S.x.o.join());
  const s = S.x.sujet, autres = S.ordre.filter((i) => i !== s); ok('pref : 3e question sur quelqu\'un, compte double', !!s && S.x.mise === 2 && T.vue(S).x.sujet === s);
  tous(S, (id) => (id === s || id === autres[0] ? 0 : 1)); ok('pref : seul le bon devineur marque, pas la personne', S.x.gains[autres[0]] === 2 && S.x.gains[autres[1]] === 0 && S.x.gains[s] === 0); suite(S); ok('pref : retour à 1 point et à la table', S.x.mise === 1 && !S.x.sujet);
  sujets.push(s); for (let i = 0; i < 30 && S.phase === 'jeu'; i++) { if (T.doit(S)) { vus.add(S.x.o.join()); if (S.x.sujet) sujets.push(S.x.sujet); tous(S, () => 0); if (S.x.sujet) ok('pref : la personne marque si la moitié trouve', S.x.gains[S.x.sujet] === 1); } else suite(S); }
  ok('pref : 10 questions, 3 personnes différentes', S.phase === 'fin' && vus.size === 10 && new Set(sujets).size === 3 && sujets.length === 3); }
{ const S = partie(4); T.lancer(S, 'pref'); suite(S); ok('pref : personne n\'a voté', S.x.haut === -1); for (let i = 0; i < 3; i++) suite(S); const s = S.x.sujet, r = S.r;
  T.coup(S, S.ordre.find((i) => i !== s), { r, a: 0 }); suite(S); ok('pref : la personne n\'a pas répondu, aucun point', !!s && S.x.e === 'b' && S.x.haut === -1 && Object.values(S.x.gains).every((g) => g === 0)); }
{ const S = partie(4); T.lancer(S, 'pref'); for (let i = 0; i < 4; i++) suite(S); const s = S.x.sujet, r = S.r; T.coup(S, S.ordre.find((i) => i !== s), { r, a: 0 }); delete S._l[s]; T.synchro(S, S._l);
  ok('pref : la personne part, on revote comme la table', S.phase === 'jeu' && S.x.e === 'q' && !S.x.sujet && S.r > r && !Object.keys(S.x.rep).length); }
{ const Q = App.QUESTIONS, l = [].concat(...Object.keys(Q).filter((k) => /^pref/.test(k)).map((k) => Q[k])); console.log(l.length + ' dilemmes');
  ok('pref : deux choix, sans doublon', l.length >= 150 && new Set(l).size === l.length && l.every((t) => [2, 3].includes(t.split('|').length) && t.split('|').every(Boolean) && t.split('|').slice(-2).every((c) => c.length <= 48)));
  l.forEach((t) => ok('pref : ni « tu » ni « ton » : ' + t, !/(^|[ |'])(tu|ton|ta|tes|toi)(?![a-zà-ÿ])/i.test(t))); }
// Petit bac
{ const S = partie(3), J = App.JEUX.bac; T.lancer(S, 'bac'); const l = S.x.l, m = (t) => [l + t, l + t, 'zzz', ''];
  ok('bac : 4 catégories', new Set(S.x.cats).size === 4); ok('bac : réponse mal formée', !T.coup(S, 'j0', { r: S.r, a: ['x'] }) && !T.coup(S, 'j0', { r: S.r, a: 'x' }));
  T.coup(S, 'j0', { r: S.r, a: m('ours') }); ok('bac : mots cachés', JSON.stringify(T.vue(S).x.mots) === '{}'); T.coup(S, 'j1', { r: S.r, a: ['le ' + l + 'ours', l + 'olive', '', ''] }); T.coup(S, 'j2', { r: S.r, a: m('ami') });
  ok('bac : vérification', S.x.e === 'v' && S.x.k === 0 && Object.keys(T.vue(S).x.mots).length === 3);
  ok('bac : refus d\'une autre catégorie', !J.refuser(S, 'j2:1')); ok('bac : refus', J.refuser(S, 'j2:0') && S.x.non.length === 1);
  for (let i = 0; i < 4; i++) suite(S); ok('bac : points', S.x.e === 'b' && S.x.gains.j0 === 1 + 2 && S.x.gains.j1 === 1 + 2 && S.x.gains.j2 === 2);
  for (let i = 0; i < 30 && S.phase === 'jeu'; i++) suite(S); ok('bac : se termine', S.phase === 'fin');
  ok('bac : article et accents', J.cle('L’Éléphants') === J.cle('elephant') && J.bon('E', 'un éléphant') && !J.bon('E', '')); }
// Orthographe tolérée (accents, accords, petit mot devant, faute légère), sans confondre deux mots
[['Éléphant', 'elefan'], ['pharmacie', 'Farmacie'], ['chapeau', 'chapo'], ['Les Chaussures', 'chaussure'], ['porte-clé', 'porteclés'], ['appartement', 'apartement'], ['crocodile', 'crocodil'], ['pantalon', 'pentalon'], ['ballon', 'balon'], ['guitare', 'guittare'], ['mère Noël', 'mere noel'], ['garçon', 'garson'], ['ordinateur', 'ordinatuer'], ['ordinateur', 'ordinatur'],
  ['ami', 'amie'], ['vert', 'verte'], ['petit', 'petite'], ['chien', 'chienne'], ['vendeur', 'vendeuse'], ['acteur', 'actrice'], ['ma maison', 'maison'], ['du pain', 'Pain'], ['l’école', 'ecoles'], ['des pommes', 'une pomme'], ['cette voiture', 'voitures']]
  .forEach(([a, b]) => ok('pareil : ' + a + ' / ' + b, App.pareil(a, b) && App.pareil(b, a)));
[['maison', 'saison'], ['poisson', 'poison'], ['désert', 'dessert'], ['chat', 'char'], ['poule', 'boule'], ['poule', 'poulet'], ['chapeau', 'château'], ['montre', 'monstre'], ['marteau', 'manteau'], ['balcon', 'ballon'], ['pain', 'bain'], ['pain', 'pin'], ['vent', 'vin'], ['vin', 'vingt'], ['mer', 'mère'], ['port', 'porc'], ['tasse', 'tas'], ['verre', 'vert'], ['plan', 'plante'], ['balle', 'bal'],
  ['lapin', 'sapin'], ['cochon', 'cocon'], ['car', 'gare'], ['rose', 'rosse'], ['cartable', 'portable'], ['couteau', 'coteau'], ['chanson', 'chausson'], ['signe', 'singe'], ['', 'a']]
  .forEach(([a, b]) => ok('différents : ' + a + ' / ' + b, !App.pareil(a, b) && !App.pareil(b, a)));
// Questions personnelles de chaque mode : elles sortent d'abord
['couple', 'amis', 'famille'].forEach((m) => ['qui', 'connais', 'onde', 'debat'].forEach((k) => {
  const S = partie(3), Q = App.QUESTIONS, l = Q['perso' + k[0].toUpperCase() + k.slice(1)][m]; S.reglages.themesQ = [m];
  const tirees = l.slice(0, 8).map(() => T.piocherSoir(S, k, ['générale']));
  ok('mode ' + m + ' / ' + k + ' : personnel d\'abord, sans redite', tirees.every((q) => q !== 'générale') && new Set(tirees).size === tirees.length);
}));
{ const Q = App.QUESTIONS, tout = [].concat(...['persoQui', 'persoConnais', 'persoOnde', 'persoDebat'].map((k) => [].concat(...Object.values(Q[k])))); ok('questions personnelles : aucun doublon', new Set(tout).size === tout.length);
  ok('questions personnelles : bien formées', Object.values(Q.persoConnais).every((l) => l.every((x) => x.split('|').length === 5)) && Object.values(Q.persoOnde).every((l) => l.every((x) => x.split('|').length === 2)) && Object.values(Q.persoDebat).every((l) => l.every((x) => x.split('|').length === 3))); }
// Mémoire des questions : plafonnée (l'état envoyé au serveur doit rester sous 60 000 caractères), les plus récentes gardées
{ const S = partie(3); S.faites = {}; ['qui', 'debat', 'connais', 'onde', 'mimes', 'dessin', 'bac'].forEach((k) => { S.faites[k] = Array.from({ length: 1500 }, (_, i) => T.trace(k + i)); });
  const q = T.piocher(S, 'qui', ['toute nouvelle ?']); ok('mémoire des questions plafonnée', JSON.stringify(S.faites).length <= T.MEMOIRE && S.faites.qui[S.faites.qui.length - 1] === T.trace(q) && S.faites.bac[S.faites.bac.length - 1] === T.trace('bac1499') && Object.values(S.faites).every((l) => l.length > 200)); }
// Réveillon + Famille : ni les questions du mode ni celles de l'occasion ne cachent les autres
['qui', 'debat', 'connais', 'onde'].forEach((k) => {
  const Q = App.QUESTIONS, K = k[0].toUpperCase() + k.slice(1), n = { p: 0, o: 0 }, occ = new Set([].concat(Q[k + 'Reveillon'] || [], Q[k + 'Fetes'] || [], ...['reveillon', 'fetes'].map((t) => Q.paquets[t][k] || []))), perso = new Set(Q['perso' + K].famille);
  for (let i = 0; i < 60; i++) { const S = partie(3); S.reglages.themesQ = ['famille']; T.jour = () => new Date(2026, 11, 31); for (let j = 0; j < 8; j++) { const q = T.piocherSoir(S, k, ['générale']); if (perso.has(q)) n.p++; else if (occ.has(q)) n.o++; } }
  ok('réveillon + famille, mélange : ' + k + ' ' + JSON.stringify(n), n.p + n.o === 480 && n.p > 160 && n.o > 160); T.jour = HORS;
  const S = partie(3); S.reglages.themesQ = ['famille']; S.maison = [{ j: k, q: 'maison ?' }]; const l = []; for (let j = 0; j < 40; j++) l.push(T.piocherSoir(S, k, ['générale'])); if (k === 'qui' || k === 'debat') ok('questions maison : elles sortent vite : ' + k, l.some((q) => q.startsWith('maison')));
});
// Assez de stock pour enchaîner les parties
{ const Q = App.QUESTIONS; ok('stock', Q.bac.length >= 100 && Q.mimes.length >= 130 && Q.mimesFacile.length >= 55 && Q.mimesDifficile.length >= 55 && Q.dessin.length >= 200 && Q.onde.length >= 140 && Object.values(Q.paquets).every((p) => p.debat.length >= 11 && p.qui.length >= 19) && ['couple', 'amis', 'famille'].every((m) => Q.persoMimes[m].length >= 15 && Q.persoDessin[m].length >= 12 && Q.persoBac[m].length >= 12));
  ['bac', 'mimes', 'dessin', 'qui', 'debat', 'onde', 'mimesFacile', 'mimesDifficile'].forEach((k) => { const l = k === 'qui' || k === 'debat' ? [].concat(...Object.values(Q.paquets).map((p) => p[k])) : Q[k]; ok('sans doublon : ' + k, new Set(l).size === l.length); }); }
{ const Q = App.QUESTIONS; ['couple', 'amis', 'famille'].forEach((m) => { const n = ['persoQui', 'persoConnais', 'persoOnde', 'persoDebat', 'persoMimes', 'persoDessin', 'persoBac'].reduce((t, k) => t + Q[k][m].length, 0) + Q.paquets[m].qui.length * (m !== 'famille') + Q.paquets[m].debat.length * (m !== 'famille'); ok('mode ' + m + ' : au moins 300 (' + n + ')', n >= 300 && Q.persoConnais[m].length >= 95); }); }
// Programme de soirée et podium
{ const S = partie(5); S.reglages.choisit = 'programme'; ok('programme : démarre', T.programme(S) && S.prog.i === 1 && S.prog.l.length === T.PROG && S.jeu === S.prog.l[0]);
  ok('programme : public', T.vue(S).prog.l.length === T.PROG); ok('podium : rien sans scores', !T.podium(S));
  T.salon(S); T.programme(S); ok('programme : suite', S.prog.i === 2 && S.jeu === S.prog.l[1]); }
// Tu me connais ? : chaque question a sa version « tu », clé sans collision, 4 réponses.
{ const Q = App.QUESTIONS, t = new Set(); const voir = (o, c) => { if (Array.isArray(o)) { if (/connais/i.test(c)) o.forEach((x) => t.add(x)); } else if (o && typeof o === 'object') Object.keys(o).forEach((k) => voir(o[k], c + '.' + k)); }; voir(Q, 'Q');
  const cles = [...t].map((x) => x.split('|')[0]), sans = cles.filter((c) => !App.TU[c]);
  ok('tu : chaque question connais a sa version ' + sans.slice(0, 3).join(' / '), !sans.length);
  ok('tu : pas deux fois la même question', new Set(cles).size === cles.length);
  ok('tu : bonne forme', Object.keys(App.TU).every((k) => cles.indexOf(k) >= 0 && [1, 5].indexOf(App.TU[k].split('|').length) >= 0 && !App.TU[k].includes('{n}'))); }
console.log(ko ? ko + ' échec(s)' : 'jeux : tout est bon'); process.exit(ko ? 1 : 0);
