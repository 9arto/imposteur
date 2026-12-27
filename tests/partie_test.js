// Plusieurs téléphones simulés reliés au serveur d'essai : parties complètes, pannes, triche. Lancer : node tests/partie_test.js
const { telephone, robot, ref, gribouillis } = require('./telephone.js'), serveur = require('../tools/serveur_essai.js');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('ÉCHEC :', m); } };
const dodo = (ms) => new Promise((r) => setTimeout(r, ms));
const attendre = async (f, m, ms) => { const t = Date.now(); while (!f()) { if (Date.now() - t > (ms || 15000)) { ok(false, 'trop long : ' + m); return false; } await dodo(15); } return true; };

let E;
const jusqua = async (T, f, m, ms) => { const r = setInterval(() => T.forEach(robot), 20); const x = await attendre(f, m, ms); clearInterval(r); return x; };
const table = async (n, reglages) => {
  const T = Array.from({ length: n }, () => telephone());
  await T[0].P.creer('Joueur 0', reglages, []);
  await Promise.all(T.slice(1).map((A, i) => A.P.rejoindre(T[0].P.code, 'Joueur ' + (i + 1))));
  await attendre(() => T.every((A) => A.P.pub && A.P.pub.joueurs.length === n), 'tout le monde se voit');
  return T;
};
const fermer = (T) => T.forEach((A) => A.P._arreter());
const manche = (A) => A.P.commander((m, S) => m.manche(S));

const ESSAIS = {
  async complete() {
    const T = await table(7, { manches: 3, nb: 2, tours: 1 }), H = T[0];
    for (let i = 1; i <= 3; i++) {
      ok(manche(H), 'manche ' + i);
      await attendre(() => T.every((A) => A.P.carte && A.P.carte.r === i), 'cartes ' + i);
      const S = H.P.S; ok(T.every((A) => !!A.P.carte.imp === (S.imp.indexOf(A.P.moi()) >= 0) && (A.P.carte.imp || A.P.carte.mot === S.mot)), 'bonnes cartes');
      ok(T.slice(1).every((A) => JSON.stringify([A.P.salon, A.P.pub]).indexOf('"' + S.mot) < 0), 'mot absent de ce que lisent les autres');
      await jusqua(T, () => T.every((A) => A.P.pub.phase === 'resultat' && A.P.pub.manche === i), 'résultat ' + i, 25000);
    }
    ok(H.P.pub.derniere, 'dernière'); H.P.commander((m, S) => m.finir(S));
    await attendre(() => T.every((A) => A.P.pub.phase === 'fin'), 'fin');
    ok(new Set(T.map((A) => JSON.stringify(A.P.pub.joueurs.map((j) => j.pts)))).size === 1, 'mêmes scores partout');
    ok(Object.keys(H.P.pub.titres).length > 0 && new Set(T.map((A) => JSON.stringify(A.P.pub.titres))).size === 1, 'mêmes titres partout');
    ok(T.every((A) => A.P.pub.soiree && A.P.pub.soiree.n === 1) && new Set(T.map((A) => JSON.stringify(A.P.pub.soiree))).size === 1, 'mêmes scores de la soirée partout');
    ok(H.P.commander((m, S) => m.rejouer(S)), 'rejouer');
    await attendre(() => T.every((A) => A.P.pub.phase === 'salon' && A.P.pub.soiree), 'la soirée reste au salon');
    const P = H.P, s = P.S.soiree, h = 3600000;
    ok(P.soireeEnCours(s).n === 1 && P.soireeEnCours(Object.assign({}, s, { le: Date.now() - 7 * h })) && !P.soireeEnCours(Object.assign({}, s, { le: Date.now() - 9 * h })) && !P.soireeEnCours(Object.assign({}, s, { le: Date.now() + h })), 'même soirée : moins de 8 heures');
    ok([null, 3, 'x', [], {}, { n: 1 }, { n: 0, j: s.j }, { n: 1, j: [null, 4, { id: '__proto__', pts: 1 }, { id: 'a/b' }] }].every((x) => P.lireSoiree(x) === null), 'soirée abîmée : ignorée');
    const sale = P.lireSoiree({ n: 2, j: [{ id: 'a', nom: '<b>' + 'x'.repeat(50), pts: '9', v: -4 }, { id: 'a', nom: 'double' }].concat(Array.from({ length: 99 }, (_, i) => ({ id: 'b' + i, pts: 1 / 0 }))) });
    ok(sale.j.length === 40 && sale.j[0].nom.length === 16 && sale.j[0].pts === 0 && sale.j[0].v === 0 && sale.j[1].id === 'b0' && sale.j[1].pts === 0, 'soirée piégée : nettoyée');
    for (const A of T.slice(1)) await A.P.quitter();
    await attendre(() => H.P.pub.joueurs.length === 1, 'les autres sont partis');
    ok(H.P.pub.soiree.j.length === 7, 'les personnes parties restent dans la soirée');
    const code = H.P.code, garde = JSON.parse(JSON.stringify(H.P.S.soiree)); await H.P.quitter(); ok(!E.base || !E.base.parties || !E.base.parties[code], 'partie effacée quand le dernier part');
    await H.P.creer('Joueur 0', {}, [], [], garde); ok(H.P.code !== code && H.P.pub.soiree.n === 1 && H.P.pub.soiree.j.length === 7, 'nouveau code, même soirée'); await H.P.quitter(); fermer(T);
  },
  async coupures() {
    const T = await table(5, { manches: 3, tours: 1 }), H = T[0]; manche(H);
    T[2].tel.couper(true);
    await jusqua(T, () => H.P.pub.vus.length === 4, 'quatre cartes vues'); await dodo(300);
    ok(H.P.pub.phase === 'cartes' && !T[2].P.lien, 'on attend le joueur coupé, qui le sait');
    T[2].tel.couper(false); T[2].P.reveil();
    H.tel.couper(true); await dodo(200); H.tel.couper(false); // l'organisateur aussi
    E.couperFlux(); E.expirer(); // et la base coupe tout, avec des identités périmées
    T.forEach((A) => { A.reseau.moi.fin = Date.now() + 1e9; });
    await jusqua(T, () => T.every((A) => A.P.pub.phase === 'resultat'), 'la partie se termine malgré tout', 30000);
    E.panne = true; await dodo(100); manche(H); await dodo(500); ok(H.P.enRetard, 'retard signalé'); E.panne = false;
    await attendre(() => T.every((A) => A.P.carte && A.P.carte.r === 2), 'manche 2 reçue après la panne'); fermer(T);
  },
  async recharger() {
    let T = await table(5, { manches: 3, tours: 2 }); manche(T[0]);
    await jusqua(T, () => T.every((A) => A.P.pub.phase === 'indices' && A.P.pub.t > 2), 'indices');
    for (const i of [1, 0]) { const m = T[i].localStorage._d; T[i].P._arreter(); T[i].P.etat = ''; T[i] = telephone(m); ok(await T[i].P.revenir(), 'retour ' + i); }
    await attendre(() => T[0].P.hote && T.every((A) => A.P.carte), 'organisateur et cartes retrouvés');
    await jusqua(T, () => T.every((A) => A.P.pub.phase === 'resultat'), 'suite après rechargement'); fermer(T);
  },
  async reprise() {
    const T = await table(5, { manches: 3, tours: 2 }), H = T[0]; H.P.S.soiree = { n: 3, le: Date.now(), j: [{ id: H.P.moi(), nom: 'Joueur 0', pts: 7, v: 2 }] }; manche(H);
    await jusqua(T, () => T.every((A) => A.P.pub.phase === 'indices' && A.P.pub.t > 1), 'indices');
    const mot = H.P.S.mot, points = H.P.pub.t;
    let refus = false; await T[1].P.reprendre().catch((e) => { refus = e.type === 'refus'; }); ok(refus, 'reprise refusée si l\'organisateur est là');
    H.tel.couper(true); ok(!T[1].P.hoteAbsent(), 'pas absent tout de suite');
    await attendre(() => T.slice(1).every((A) => A.P.hoteAbsent()), 'absence vue par tous');
    E.decalage += 46000; const r = await Promise.allSettled([T[1].P.reprendre(), T[2].P.reprendre()]);
    ok(r.filter((x) => x.status === 'fulfilled').length === 1, 'deux reprises en même temps : une seule passe');
    await attendre(() => T.slice(1).filter((A) => A.P.hote).length === 1, 'nouvel organisateur');
    const N = T.slice(1).find((A) => A.P.hote); ok(N.P.S.mot === mot && N.P.pub.t >= points, 'même manche, même mot'); ok(N.P.S.soiree && N.P.S.soiree.n === 3 && N.P.pub.soiree.j[0].pts === 7, 'scores de la soirée repris');
    H.tel.couper(false); H.P.reveil();
    await attendre(() => !H.P.hote && H.P.pub, 'l\'ancien redevient joueur');
    await jusqua(T, () => T.every((A) => A.P.pub && A.P.pub.phase === 'resultat'), 'fin de manche', 25000);
    ok(T.filter((A) => A.P.hote).length === 1, 'un seul organisateur'); fermer(T);
  },
  async departs() {
    const T = await table(6, { manches: 3, tours: 1 }), H = T[0];
    manche(H); await attendre(() => T.every((A) => A.P.carte), 'cartes');
    const imp = H.P.S.imp[0], innocents = T.slice(1).filter((A) => A.P.moi() !== imp);
    H.P.retirer(innocents[0].P.moi()); await attendre(() => innocents[0].P.etat === 'retire', 'joueur retiré prévenu');
    ok(innocents[0].P._lire() === null, 'pas de retour automatique');
    const avant = H.P.S.mot; await H.P.quitter();
    await attendre(() => T.slice(1).some((A) => A.P.hote), 'la main est passée'); const N = T.find((A) => A.P.hote);
    ok(N && N.P.S.mot === avant, 'même mot après passage de main');
    await jusqua(T, () => T.filter((A) => A.P.etat === 'joue').every((A) => A.P.pub.phase === 'resultat'), 'fin de manche à 4');
    if (H.P.S === null && imp === H.P.moi()) ok(N.P.pub.annule === 'imposteur', 'annulée si l\'imposteur part');
    const tard = telephone(); await tard.P.rejoindre(N.P.code, '<b>Tard</b>'); await attendre(() => N.P.pub.joueurs.some((j) => j.id === tard.P.moi()), 'arrivée en cours');
    let m = ''; await telephone().P.rejoindre('ZZZZZ', 'X').catch((e) => { m = e.type; }); ok(m === 'absente', 'code inconnu');
    fermer(T.concat(tard));
  },
  async jeux() { // chaque jeu joué jusqu'au bout par le réseau, puis retour au salon
    for (const [k, n] of [['qui', 5], ['onde', 4], ['onde', 2], ['connais', 2], ['meme', 2]]) {
      const T = await table(n, {}), H = T[0]; ok(H.P.commander((m, S) => H.table.lancer(S, k)), 'lancer ' + k);
      if (k === 'onde') { const g = () => H.P.S.x.guide; await attendre(() => T.some((A) => A.P.moi() === g() && A.P.carte && A.P.carte.x === H.P.S.x.cible), 'cible reçue par le guide'); await attendre(() => T.every((A) => A.P.pub.x && A.P.pub.phase === 'jeu'), 'jeu affiché partout'); ok(T.every((A) => A.P.pub.x.cible === -1 && (A.P.moi() === g() || !A.P.carte || A.P.carte.x === undefined)), 'cible cachée aux autres'); }
      const e = setInterval(() => H.P.pub.phase === 'jeu' && H.P.commander((m, S) => H.table.forcer(S, H.table.repere(S))), 60);
      await jusqua(T, () => T.every((A) => A.P.pub.phase === 'fin' || (A.P.pub.phase === 'jeu' && A.P.pub.x.e === 'fin')), 'fin de ' + k + ' à ' + n, 40000); clearInterval(e);
      ok(H.P.commander((m, S) => H.table.salon(S)), 'retour ' + k); await attendre(() => T.every((A) => A.P.pub.phase === 'salon'), 'tous au salon après ' + k); fermer(T);
    }
  },
  async dessin() { // Téléphone dessiné : secret pendant le jeu, coupures, départ de l'organisateur, album lu partout
    const T = await table(5, {}), H = T[0], c = H.P.chemin(); ok(H.P.commander((m, S) => H.table.lancer(S, 'dessin')), 'lancer le dessin');
    const ecrit = setInterval(() => T.forEach((A) => { if (A.P.pub.x && A.P.pub.x.n === 1) robot(A); }), 20); // les robots n'écrivent que la phrase : personne n'a encore dessiné
    await attendre(() => T.every((A) => A.P.pub.x && A.P.pub.x.n === 2 && A.P.carte && A.P.carte.x && A.P.carte.x.k), 'une phrase chacun', 20000); clearInterval(ecrit);
    const V = T[1], W = T[2], k = V.P.carte.x.k, k2 = W.P.carte.x.k, d = gribouillis(V, 1), non = async (f, m) => { let r = false; await f().catch((e) => { r = e.type === 'refus'; }); ok(r, m); };
    ok(new Set(T.map((A) => A.P.carte.x.t)).size === 5 && T.every((A) => JSON.stringify(A.P.pub).indexOf(A.P.carte.x.t) < 0 && !T.some((B) => JSON.stringify(A.P.pub).indexOf(B.P.carte.x.k) >= 0)), 'phrases et clés absentes de ce que tous lisent');
    await non(() => V.reseau.lire(c + '/dessins'), 'lister les dessins'); await non(() => V.reseau.lire(c + '/toiles'), 'lire les droits de dessiner'); await non(() => V.reseau.ecrire(c + '/dessins/' + k2, d), 'dessiner sur la feuille d\'un autre'); await non(() => V.reseau.ecrire(c + '/dessins/' + k, '<b>'), 'dessin abîmé');
    V.tel.couper(true); V.P.jouer({ a: 1, trace: { k, d } }); await dodo(200); ok(!V.P.pub.ont.includes(V.P.moi()), 'dessin en attente du réseau');
    const mem = V.localStorage._d; V.P._arreter(); V.P.etat = ''; const V2 = T[1] = telephone(mem); ok(await V2.P.revenir(), 'retour après coupure et rechargement'); await attendre(() => H.P.S.x.rep[V2.P.moi()] === 1 || H.P.S.x.n > 2, 'le dessin repart tout seul'); ok(V2.P.dessins && E.base.parties[H.P.code].dessins[k] === d, 'dessin rangé en entier');
    // Étape fermée par l'organisateur pendant une coupure : le dessin en retard est refusé, sans bloquer la suite
    W.tel.couper(true); W.P.jouer({ a: 1, trace: { k: k2, d } }); await jusqua([H, V2, T[3], T[4]], () => H.P.pub.ont.length === 4, 'les quatre autres'); H.P.commander((m, S) => H.table.forcer(S, H.table.repere(S)));
    await attendre(() => V2.P.pub.x.n === 3, 'étape 3'); W.tel.couper(false); W.P.reveil(); await attendre(() => W.P.pub.x.n === 3, 'le retardataire suit'); await dodo(400); ok(!E.base.parties[H.P.code].dessins[k2], 'dessin en retard refusé');
    ok(await H.P.quitter() !== false, 'l\'organisateur part'); const R = T.slice(1); await attendre(() => R.some((A) => A.P.hote), 'nouvel organisateur'); const N = R.find((A) => A.P.hote);
    const tard = telephone(); await tard.P.rejoindre(N.P.code, 'Tard');
    await jusqua(R, () => R.every((A) => A.P.pub.phase === 'jeu' && A.P.pub.x.e === 'b'), 'album', 30000); const vus = new Set();
    for (let i = 0; i < 60 && N.P.pub.x.e === 'b'; i++) { N.P.pub.x.album.forEach((y) => { if (y[0] === 'd') vus.add(y.slice(2)); }); N.P.commander((m, S) => N.table.forcer(S, N.table.repere(S))); }
    ok(N.P.pub.x.e === 'fin' && vus.size >= 6, 'album fini : ' + vus.size + ' dessins'); const tous = R.concat(tard); await attendre(() => tous.every((A) => A.P.pub && A.P.pub.x && A.P.pub.x.e === 'fin'), 'fin vue par tous');
    await attendre(() => tous.every((A) => [...vus].every((y) => A.P.dessin(y))), 'dessins lus par tous, même arrivé en retard'); ok(tard.P.dessin('a'.repeat(20)) === undefined, 'dessin absent : cherché'); await attendre(() => tard.P.dessin('a'.repeat(20)) === '', 'dessin absent : dit');
    const code = N.P.code, avant = Object.keys(E.base.parties[code].dessins); ok(N.P.commander((m, S) => N.table.lancer(S, 'dessin')), 'rejouer'); await attendre(() => !E.base.parties[code].dessins, 'anciens dessins effacés');
    await jusqua(tous, () => tous.every((A) => A.P.pub.x.e === 'b'), 'deuxième partie', 30000); ok(Object.keys(E.base.parties[code].dessins).every((y) => avant.indexOf(y) < 0), 'nouvelles clés');
    fermer(tous);
  },
  async dessin12() { const T = await table(12, {}), H = T[0]; H.P.commander((m, S) => H.table.lancer(S, 'dessin')); await jusqua(T, () => T.every((A) => A.P.pub.phase === 'jeu' && A.P.pub.x.e === 'b'), 'album à 12', 40000); ok(H.P.S.x.fils.every((f) => f.length === 6) && Object.keys(E.base.parties[H.P.code].dessins).length === 36, 'à 12 : 12 histoires de 6, 36 dessins'); fermer(T); },
  async complet() {
    const T = await table(12, {}); let m = ''; const X = telephone();
    await X.P.rejoindre(T[0].P.code, 'Treize').catch((e) => { m = e.type; }); ok(m === 'complete', 'treizième refusé'); fermer(T.concat(X));
  },
  async triche() {
    const T = await table(4, { mode: 'proche', manches: 3, tours: 1 }), H = T[0], V = T[1]; manche(H); await attendre(() => T.every((A) => A.P.carte), 'cartes');
    const c = H.P.chemin(), non = async (f, m) => { let r = false; await f().catch((e) => { r = e.type === 'refus'; }); ok(r, m); };
    await non(() => V.reseau.lire(c + '/secret'), 'lire le secret'); await non(() => V.reseau.lire(c + '/cartes'), 'lire les cartes'); await non(() => V.reseau.lire(c + '/coups'), 'lire les votes');
    await non(() => V.reseau.lire(c + '/cartes/' + T[2].P.moi()), 'lire la carte d\'un autre'); await non(() => V.reseau.lire('parties'), 'lister les parties');
    await non(() => V.reseau.ecrire(c + '/salon/pub', '{}'), 'écrire la partie'); await non(() => V.reseau.ecrire(c + '/coups/' + T[2].P.moi(), 'x'), 'jouer pour un autre');
    ok(T.every((A) => !A.P.carte.imp), 'mode mot proche : rien ne révèle l\'imposteur');
    for (const x of ['{', 'null', '[]', '"a"', JSON.stringify({ r: 1, v: 'x', t: {}, d: [] }), JSON.stringify({ r: 1, vu: true, v: [[V.P.moi(), '__proto__', 'x']] })]) await V.reseau.ecrire(c + '/coups/' + V.P.moi(), x);
    ['{', '1', '{"phase":"x"}', '{"phase":"vote","joueurs":[null,{"id":"__proto__"},{"id":"a","nom":{}}],"votables":3,"qui":4,"devine":"z"}', '{"phase":"fin","joueurs":[],"debat":"9","titres":{"a":"<b>","__proto__":"limier"}}', '{"phase":"fin","joueurs":[],"titres":7}'].forEach((x) => { try { const q = V.P.lirePub(x); ok(!q || (JSON.stringify(q.titres) === '{}' && q.debat === 0), 'titres ou minuteur abîmés : ' + x); } catch (e) { ok(false, 'pub abîmée : ' + e.message); } });
    const defi = (d, m) => V.P.lirePub(JSON.stringify({ phase: 'resultat', joueurs: [], defi: d, mode: m }));
    ok([7, 'x', null, { id: '<b>', n: 1 }, { id: 'abc', n: 99 }, { id: 'abc', n: -1 }, { id: 'abc', n: '1' }].every((d) => defi(d).defi === null) && defi({ id: H.P.moi(), n: 3 }).defi.n === 3 && defi(null, 'hasard').mode === 'hasard' && defi(null, 'surprise').mode === 'sait' && defi(null, '<b>').mode === 'sait', 'défi et mode vérifiés');
    const q2 = (x) => V.P.lirePub(JSON.stringify({ phase: 'resultat', joueurs: [], qui: x, qui2: x })), moi = H.P.moi();
    ok(q2(null).qui2 === null && JSON.stringify(q2(7).qui) === '{}' && q2('x').qui2 === null && JSON.stringify(q2({ [moi]: [moi, '<b>', 4], '<i>': [moi] }).qui2) === JSON.stringify({ [moi]: [moi] }) && q2({ [moi]: 'x' }).qui2[moi].length === 0, 'votes montrés : vérifiés');
    { const c = (x) => V.P.lirePub(JSON.stringify({ phase: 'resultat', joueurs: [], complice: x, surs: x, compl: x })); ok(c('<b>').complice === '' && c('<b>').surs.length === 0 && c(3).compl === false && c(moi).complice === moi && c([moi, '<i>']).surs.join() === moi, 'complice et votes appuyés : vérifiés'); }
    const reg = (g) => V.P.lirePub(JSON.stringify({ phase: 'cartes', joueurs: [], mode: 'proche', forme: 'mime', reg: g })).reg;
    ok(reg(undefined) === null && reg(7) === null && JSON.stringify(reg({ modes: ['<b>', 3], forme: 'toString', defis: 'oui', th: '<i>' })) === JSON.stringify({ modes: ['proche'], forme: 'mime', defis: false, th: 0, pour: '', appui: false, complice: false }) && reg({ pour: '<b>', appui: 'oui', complice: 1 }).pour === '' && reg({ pour: 'amis', appui: true, complice: true }).complice === true && reg({ mode: 'surprise', forme: 'surprise', defis: true, th: 4 }).th === 4 && reg({ mode: 'surprise' }).modes.length === 3 && reg({ modes: ['hasard', 'sait'] }).modes.join() === 'sait,hasard', 'réglages montrés : vérifiés');
    await jusqua(T, () => T.every((A) => A.P.pub.phase === 'resultat'), 'la partie survit à la triche'); fermer(T);
  }
};
(async () => {
  E = ref.E = await serveur({}).pret;
  const noms = process.argv[2] ? [process.argv[2]] : Object.keys(ESSAIS).filter((n) => !process.env.SANS_DESSIN || !/^dessin/.test(n)); // SANS_DESSIN=1 : jeu de dessin caché
  for (const n of noms) { const t = Date.now(); try { await ESSAIS[n](); } catch (e) { ok(false, n + ' : ' + e.stack); } console.log('·', n, Date.now() - t, 'ms'); E.panne = false; E.decalage = 0; }
  E.fermer(); console.log(fails ? fails + ' échec(s)' : 'parties en ligne : tout est bon'); process.exit(fails ? 1 : 0);
})();
