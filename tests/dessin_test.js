// Téléphone dessiné : format des dessins, déroulé à 3-12 joueurs, départs, droits de la base. Lancer : node tests/dessin_test.js
const fs = require('fs'), path = require('path');
const load = require('./load.js'), L = ['js/jeu/mots.js', 'js/jeu/moteur.js', 'js/jeu/questions.js', 'js/jeu/jeux.js', 'js/jeu/dessin.js', 'js/jeu/table.js'], A = load(L, {}), T = A.table, D = A.JEUX.dessin, t = A.trait;
let ko = 0; const ok = (v, n) => { if (!v) { ko++; console.log('ÉCHEC :', n); } };
// Caché sans le réglage
ok(![3, 6, 12].some((n) => T.possibles(n).includes('dessin')) && !T.liste().includes('dessin'), 'caché tant que le réglage n\'est pas mis');
{ const V = load(['js/config.js'], {}); ok(V.CONFIG.dessin === true, 'montré dans l\'appli publiée'); ok(JSON.parse(fs.readFileSync(path.join(__dirname, '../docs/firebase-regles.json'), 'utf8')).rules.parties.$code.dessins, 'et ses règles sont dans le fichier du serveur'); }
A.CONFIG = { dessin: 'oui' }; ok(!T.liste().includes('dessin'), 'seulement true'); A.CONFIG = { dessin: true };
ok(!T.possibles(2).includes('dessin') && [3, 12].every((n) => T.possibles(n).includes('dessin')), 'de 3 à 12');
// Format
const l = [{ c: 0, l: 0, p: [0, 0, 999, 999] }, { c: 7, l: 2, p: [500, 3] }], s = t.ecrire(l);
ok(s === '000000rrrr.72dw03' && JSON.stringify(t.lire(s)) === JSON.stringify(l), 'aller-retour : ' + s); ok(/^[0-9a-z.]+$/.test(s), 'signes admis');
ok(['', null, 3, [], '.', '00', '000', '0000001', '800000', '030000', '00000<', '000000.', '0'.repeat(16001), '000000rrrr..000000'].every((x) => t.lire(x) === null), 'dessins abîmés refusés');
ok(t.lire('00zzzz')[0].p.join() === '999,999', 'point hors de la feuille ramené au bord');
{ const p = []; for (let i = 0; i < 2000; i++) p.push(t.borne(500 + 400 * Math.cos(i / 318)), t.borne(500 + 400 * Math.sin(i / 318))); const q = t.alleger(p, 2);
  ok(q.length < 200 && q.length > 20, 'cercle allégé : ' + p.length / 2 + ' -> ' + q.length / 2 + ' points'); let pire = 0; for (let i = 0; i < q.length; i += 2) pire = Math.max(pire, Math.abs(Math.hypot(q[i] - 500, q[i + 1] - 500) - 400)); ok(pire < 3, 'forme gardée');
  ok(t.alleger([1, 1], 2).length === 2 && t.alleger([5, 5, 5, 5, 5, 5], 2).length === 4, 'point seul'); }
// Phrases
ok(D.propre('  a\u0000\u202e  b\n ') === 'a b' && D.propre('x'.repeat(200)).length === 80 && D.propre('\ud83d') === '' && D.propre('a'.repeat(79) + '😀').length === 79 && D.propre('<b>') === '<b>', 'phrases nettoyées');
ok(A.QUESTIONS.dessin.length >= 60 && A.QUESTIONS.dessin.every((x) => D.propre(x) === x), 'phrases toutes prêtes');
// Déroulé
const partie = (n) => { const S = A.moteur.nouvelle({}, [], []), j = {}; for (let i = 0; i < n; i++) j['j' + i] = 'Joueur' + i; T.synchro(S, j); S._l = j; T.lancer(S, 'dessin'); return S; };
const suite = (S) => T.forcer(S, T.repere(S)), rep = (S, id) => { const c = D.secret(S, id); return S.x.n === 1 ? 'phrase de ' + id : c && c.k ? 1 : c ? 'vu ' + id + S.x.n : 'rien'; };
const jouer = (S, sauf) => { const r = S.r; T.doit(S).slice().forEach((id) => { if (S.r === r && !(sauf && sauf(id))) T.coup(S, id, { r, a: rep(S, id) }); }); if (S.r === r) suite(S); };
for (let n = 3; n <= 12; n++) {
  const S = partie(n), tot = Math.min(n, 6);
  for (let e = 1; e <= tot; e++) {
    ok(S.x.e === 'q' && S.x.n === e, n + ' joueurs, étape ' + e); const v = JSON.stringify(T.vue(S));
    if (e > 1) { const cs = S.ordre.map((id) => D.secret(S, id)); ok(cs.every((c) => c && D.lireCarte(c)), 'carte pour tous'); ok(new Set(cs.map((c) => c.t || c.v)).size === n, 'une histoire différente chacun');
      ok(!cs.some((c) => v.includes(c.t || c.v) || (c.k && v.includes(c.k))), 'rien de secret dans la vue'); const k = Object.keys(D.toiles(S)); ok(k.length === (e % 2 ? 0 : n) && k.every((x) => D.bonneCle(x)), 'droits de dessiner'); ok(S.ordre.every((id) => JSON.stringify(T.carte(S, id)).length < 300), 'carte assez courte'); }
    jouer(S);
  }
  ok(S.x.e === 'b' && S.x.fils.every((f, i) => f.length === tot && f[0].t === 'phrase de ' + S.ordre[i] && new Set(f.map((y) => y.id)).size === tot && f.every((y, j) => !!y.d === (j % 2 === 1))), n + ' : phrase, dessin, phrase… par des personnes différentes');
  let pas = 0; const vues = new Set(); while (S.x.e === 'b' && pas < 99) { const v = T.vue(S).x; vues.add(v.fil + '/' + v.album.length); ok(v.album.length === v.noms.length && v.de === 'Joueur' + S.ordre[v.fil - 1].slice(1), 'noms'); suite(S); pas++; }
  ok(pas === n * tot && vues.size === pas && S.x.e === 'fin' && T.libre(S), n + ' : album en ' + pas + ' temps'); ok(JSON.stringify(T.vue(S)).length < 20000 && JSON.stringify(S).length < 60000, 'tient dans la base');
}
// Réponses refusées
{ const S = partie(4); ok([1, '', '  ', null, {}, ['a'], 7].every((a) => !T.coup(S, 'j0', { r: S.r, a })), 'phrase refusée'); jouer(S); ok(['texte', 0, true, null, {}].every((a) => !T.coup(S, 'j0', { r: S.r, a })), 'dessin refusé'); ok(!T.coup(S, 'zz', { r: S.r, a: 1 }), 'inconnu refusé'); jouer(S); ok(!T.coup(S, 'j0', { r: S.r, a: 1 }), 'description attendue, pas un dessin'); }
// Réponses manquantes : phrase toute prête, puis étape sautée
{ const S = partie(5); jouer(S, (id) => id === 'j1'); const f = S.x.fils[S.ordre.indexOf('j1')]; ok(f[0].id === '' && A.QUESTIONS.dessin.includes(f[0].t), 'phrase toute prête'); jouer(S, (id) => id === 'j2'); ok(S.x.fils.some((g) => g.length === 1) && S.x.fils.filter((g) => g.length === 2).length === 4, 'dessin manquant : sauté'); while (S.x.e === 'q') jouer(S, () => true); ok(S.x.e === 'b', 'personne ne répond : on arrive à l\'album'); while (S.x.e === 'b') { ok(T.vue(S).x.album.length > 0, 'jamais vide'); suite(S); } ok(S.x.e === 'fin', 'fin quand même'); }
// Départs : on continue à 2, on arrête à 1 ; pendant l'album aussi
{ const S = partie(4), part = (id) => { delete S._l[id]; T.synchro(S, S._l); }; jouer(S); part('j1'); ok(S.phase === 'jeu' && S.x.n === 2, 'un départ ne coupe rien'); part('j2'); ok(S.phase === 'jeu', 'encore à deux'); jouer(S); jouer(S); while (S.x.e === 'q') jouer(S); const n = T.vue(S).x; ok(n.fils === 4 && S.x.fils.every((f) => f.length), 'les histoires des personnes parties restent'); suite(S); ok(JSON.stringify(S.x.noms).includes('Joueur1'), 'leur nom aussi'); part('j3'); ok(S.phase === 'fin' || S.phase === 'salon' || S.phase === 'jeu', 'seul : ' + S.phase); }
// Cartes piégées
ok([null, 3, 'x', {}, { t: 'a' }, { t: 'a', k: 'court' }, { v: '<b>' }, { t: 5, k: 'a'.repeat(20) }, { v: ['a'.repeat(20)] }].every((c) => D.lireCarte(c) === null), 'cartes abîmées refusées');
// Règles de la base
{ const R = require('../tools/regles.js')(), V = { '.sv': 'timestamp' }, P = 'parties/ABCDE/', u = (id) => (id ? { uid: id } : null), k = 'a'.repeat(20), k2 = 'b'.repeat(20), k3 = 'c'.repeat(20), d = s; let base = null, now = 1e12;
  const ecr = (id, m) => { const x = {}; Object.keys(m).forEach((y) => { x[P + y] = m[y]; }); const r = R.ecrire(base, x, u(id), now); if (r) base = r.base; return !!r; }, lit = (id, c) => R.lire(base, P + c, u(id), now);
  ok(ecr('tom', { 'salon/meta': { hote: 'tom', vu: V }, 'salon/joueurs/tom': { nom: 'Tom' }, 'salon/presence/tom': V }) && ecr('eva', { 'salon/joueurs/eva': { nom: 'Eva' }, 'salon/presence/eva': V }) && ecr('leo', { 'salon/joueurs/leo': { nom: 'Leo' }, 'salon/presence/leo': V }), 'partie créée');
  ok(!ecr('eva', { toiles: { [k]: 'eva' } }) && !ecr('eva', { ['toiles/' + k]: 'eva' }), 'un joueur ne se donne pas de feuille'); ok(!ecr('tom', { toiles: { court: 'eva' } }) && !ecr('tom', { toiles: { [k]: 5 } }), 'feuille mal formée'); ok(ecr('tom', { dessins: null, toiles: { [k]: 'eva', [k2]: 'leo' } }), 'l\'organisateur donne les feuilles');
  ok(!lit('eva', 'toiles') && !lit('eva', 'toiles/' + k2) && !lit('eva', 'dessins') && !lit('tom', 'dessins'), 'feuilles et liste des dessins illisibles');
  ok(!ecr('eva', { ['dessins/' + k2]: d }) && !ecr('eva', { ['dessins/' + k3]: d }) && !ecr('eva', { dessins: { [k]: d } }) && !ecr(null, { ['dessins/' + k]: d }) && !ecr('zoe', { ['dessins/' + k]: d }), 'seulement sur sa feuille');
  ok(!ecr('eva', { ['dessins/' + k]: '<b>' }) && !ecr('eva', { ['dessins/' + k]: 'a'.repeat(16000) }) && !ecr('eva', { ['dessins/' + k]: { a: 1 } }) && !ecr('eva', { ['dessins/' + k]: 5 }), 'contenu refusé'); ok(ecr('eva', { ['dessins/' + k]: d, 'coups/eva': '{}' }), 'dessin et coup ensemble');
  ok(!ecr('leo', { ['dessins/' + k]: d }) && !ecr('leo', { ['dessins/' + k]: null }) && !ecr('leo', { dessins: null }) && !ecr('eva', { ['dessins/' + k]: null }), 'personne n\'efface ni ne remplace'); ok(lit('leo', 'dessins/' + k) && !lit('zoe', 'dessins/' + k) && !lit(null, 'dessins/' + k), 'lu avec la clé, par un joueur de la partie');
  ok(ecr('tom', { toiles: { [k3]: 'leo' }, ['dessins/' + k2]: d }), 'dessin de l\'organisateur avec l\'étape suivante'); ok(!ecr('eva', { ['dessins/' + k]: '000101' }), 'étape passée : dessin figé'); ok(ecr('tom', { 'salon/joueurs/leo': null }) && !ecr('leo', { ['dessins/' + k3]: d }) && !lit('leo', 'dessins/' + k), 'joueur retiré : plus aucun droit');
  ok(ecr('tom', { dessins: null, toiles: null }) && !lit('zoe', 'dessins/' + k), 'l\'organisateur efface tout');
}
console.log(ko ? ko + ' échec(s)' : 'dessin : tout est bon'); process.exitCode = ko ? 1 : 0;
