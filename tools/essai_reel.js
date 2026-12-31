/* Partie d'essai sur la VRAIE base Firebase : 5 téléphones simulés, une manche d'Imposteur, tentatives de triche, les autres jeux, puis tout est effacé.
   Lancer à la main : node tools/essai_reel.js (jamais à la publication ; Firebase limite à 100 nouveaux téléphones par heure et par adresse). */
const { telephone, robot, ref, gribouillis } = require('../tests/telephone.js'); ref.reel = true;
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log(c ? 'bon  ' : 'ÉCHEC', m); };
const dodo = (ms) => new Promise((r) => setTimeout(r, ms));
const attendre = async (f, m, ms) => { const t = Date.now(); while (!f()) { if (Date.now() - t > (ms || 20000)) { ok(false, 'trop long : ' + m); return false; } await dodo(30); } ok(true, m + ' (' + (Date.now() - t) + ' ms)'); return true; };
(async () => {
  const T = Array.from({ length: 5 }, () => telephone()), H = T[0], V = T[1]; let code = '';
  try {
    await H.P.creer('Essai 0', { manches: 3, tours: 1 }, []); code = H.P.code; ok(!!code, 'partie créée');
    await Promise.all(T.slice(1).map((A, i) => A.P.rejoindre(code, 'Essai ' + (i + 1))));
    await attendre(() => T.every((A) => A.P.pub && A.P.pub.joueurs.length === 5), 'les 5 se voient');
    H.P.commander((m, S) => m.manche(S));
    await attendre(() => T.every((A) => A.P.carte), 'cartes reçues');
    const S = H.P.S; ok(T.every((A) => !!A.P.carte.imp === (S.imp.indexOf(A.P.moi()) >= 0) && (A.P.carte.imp || A.P.carte.mot === S.mot)), 'chacun a la bonne carte');
    console.log('code', code); const c = H.P.chemin(), refus = async (f, m) => { let r = 'accepté'; await f().catch((e) => { r = e.type; }); ok(r === 'refus', 'refusé : ' + m + (r === 'refus' ? '' : ' -> ' + r)); };
    await Promise.all([
      refus(() => V.reseau.lire(c + '/cartes/' + T[2].P.moi()), 'lire la carte d\'un autre'), refus(() => V.reseau.lire(c + '/cartes'), 'lire toutes les cartes'),
      refus(() => V.reseau.lire(c + '/secret'), 'lire le secret'), refus(() => V.reseau.lire(c + '/coups'), 'lire les votes'), refus(() => V.reseau.lire('parties'), 'lister les parties'),
      refus(() => V.reseau.ecrire(c + '/salon/pub', '{}'), 'écrire la partie'), refus(() => V.reseau.ecrire(c + '/coups/' + T[2].P.moi(), 'x'), 'jouer pour un autre')
    ]);
    const r = setInterval(() => T.forEach(robot), 200);
    await attendre(() => T.every((A) => A.P.pub.phase === 'resultat'), 'manche terminée partout', 60000); clearInterval(r);
    ok(new Set(T.map((A) => JSON.stringify(A.P.pub.joueurs.map((j) => j.pts)))).size === 1, 'mêmes points partout');
    const avant = V.reseau.moi.court; await V.reseau.jeton(true); ok(V.reseau.moi.court && V.reseau.moi.uid, 'identité renouvelée' + (V.reseau.moi.court === avant ? ' (même jeton)' : ''));
    const mot = S.mot;
    if (process.argv[2] !== 'reprise') { // les autres jeux de Ramdam, jusqu'au bout ; à deux pour les derniers
      for (const k of ['dessin', 'qui', 'pref', 'onde', 'connais', 'meme']) {
        if (k === 'connais') { for (const A of T.slice(2)) await A.P.quitter(); await attendre(() => H.table.ici(H.P.S).indexOf('connais') >= 0, 'plus que deux joueurs'); }
        const la = T.filter((A) => A.P.pub && A.P.code); ok(H.P.commander((m, S) => { H.table.salon(S); return H.table.lancer(S, k); }), 'lancer ' + k + ' à ' + la.length);
        if (k === 'onde') { await attendre(() => { const g = T.find((A) => A.P.moi() === H.P.S.x.guide); return g.P.carte && g.P.carte.x === H.P.S.x.cible; }, 'cible reçue par le guide'); await dodo(1500); ok(la.every((A) => A.P.pub.x.cible === -1), 'cible absente de ce que tout le monde lit'); }
        if (k === 'dessin') { // droits des dessins, puis partie entière et album lu par tous
          const e = setInterval(() => la.forEach((A) => { if (A.P.pub.x && A.P.pub.x.n === 1) robot(A); }), 200); await attendre(() => la.every((A) => A.P.pub.x.n === 2 && A.P.carte && A.P.carte.x && A.P.carte.x.k), 'une phrase à dessiner chacun'); clearInterval(e);
          const W = T[2], kv = V.P.carte.x.k, kw = W.P.carte.x.k, d = gribouillis(V, 1);
          await Promise.all([refus(() => V.reseau.ecrire(c + '/dessins/' + kw, d), 'dessiner sur la feuille d\'un autre'), refus(() => V.reseau.ecrire(c + '/dessins/' + kv, '<b>'), 'dessin abîmé'), refus(() => V.reseau.ecrire(c + '/dessins/' + kv, 'a'.repeat(16000)), 'dessin trop lourd'), refus(() => V.reseau.lire(c + '/dessins'), 'lister les dessins'), refus(() => V.reseau.lire(c + '/toiles'), 'lire les feuilles'), refus(() => V.reseau.ecrire(c + '/toiles/' + kw, V.P.moi()), 'prendre la feuille d\'un autre')]);
        }
        const j = setInterval(() => la.forEach(robot), 200), f = setInterval(() => H.P.pub.phase === 'jeu' && H.P.commander((m, S) => H.P.S.x.e === 'b' && H.table.forcer(S, H.table.repere(S))), 400);
        await attendre(() => la.every((A) => A.P.pub.phase === 'fin' || (A.P.pub.phase === 'jeu' && A.P.pub.x.e === 'fin')), k + ' joué jusqu\'au bout', 90000); if (k === 'dessin') { const l = H.P.S.x.fils.flatMap((f) => f.filter((y) => y.d).map((y) => y.d)); ok(l.length === 10, l.length + ' dessins'); await attendre(() => la.every((A) => l.every((y) => A.P.dessin(y))), 'tous les dessins lus par les 5'); } clearInterval(j); clearInterval(f);
      }
    }
    if (process.argv[2] === 'reprise') { // l'organisateur disparaît : un joueur prend la suite après 45 s
      let r0 = 'acceptée'; await V.P.reprendre().catch((e) => { r0 = e.type; }); ok(r0 === 'refus', 'reprise refusée tant que l\'organisateur est là');
      H.tel.couper(true); await attendre(() => V.P.hoteAbsent(), 'absence vue', 90000);
      let fait = false; for (let i = 0; i < 12 && !fait; i++) { await V.P.reprendre().then(() => { fait = true; }, () => dodo(5000)); } ok(fait, 'un joueur prend la suite');
      H.tel.couper(false); H.P.reveil(); await attendre(() => !H.P.hote && H.P.pub, 'l\'ancien organisateur redevient joueur');
      await attendre(() => V.P.hote, 'le nouvel organisateur a récupéré la partie'); ok(V.P.S.mot === mot, 'même partie, même mot');
      ok(V.P.commander((m, S) => m.manche(S)), 'manche 2 lancée'); await attendre(() => T.every((A) => A.P.carte && A.P.carte.r === 2), 'manche 2 distribuée par le nouvel organisateur');
    }
  } catch (e) { ok(false, e.stack || JSON.stringify(e)); }
  // Ménage : partie effacée, puis identités d'essai supprimées.
  for (const A of T.filter((A) => A.P.code).sort((a, b) => a.P.hote - b.P.hote)) await A.P.quitter().catch(() => ok(false, 'quitter'));
  if (code) ok((await T[0].reseau.lire('parties/' + code + '/salon').catch((e) => e.type || 'erreur')) === null, 'partie effacée de la base');
  let n = 0; for (const A of T) { const j = await A.reseau.jeton().catch(() => null); if (!j) continue; const x = await fetch(A.CONFIG.compte + '/accounts:delete?key=' + A.CONFIG.cle, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: j }) }); if (x.ok) n++; }
  ok(n === 5, n + ' identités d\'essai supprimées'); T.forEach((A) => A.P._arreter());
  console.log(fails ? fails + ' échec(s)' : 'vraie base : tout est bon'); process.exit(fails ? 1 : 0);
})();
