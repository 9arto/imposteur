/* Joue une soirée Ramdam entière (salon, choix du jeu, chaque jeu, retour au salon) dans deux téléphones affichés + robots,
   photographie chaque écran et le contrôle. Lancer : node tools/soiree.js [chromium] [petit] [sombre] [joueurs=5] [dessin] [reveillon] [nouveaux]
   nouveaux : Petit bac, Mimes, programme, podium et minuit.
   dessin : seulement le Téléphone dessiné, dessiné pour de vrai à la souris (et au doigt dans Chromium).
   joueurs=2 : jeux à deux. Le serveur est le faux Firebase local. */
const path = require('path'), fs = require('fs');
const { controle, lancer, normale } = require('./controle.js'), serveur = require('./serveur_essai.js'), { telephone, robot, ref } = require('../tests/telephone.js');
const A = process.argv.slice(2), a = (n) => A.includes(n), N = +(A.find((x) => /^joueurs=/.test(x)) || '=5').split('=')[1], moteur = a('chromium') ? 'chromium' : 'webkit';
const nom = ['soiree', moteur, a('petit') ? 'petit' : 'grand', a('sombre') ? 'sombre' : 'clair', N].concat(a('dessin') ? 'dessin' : [], a('reveillon') ? 'reveillon' : [], a('nouveaux') ? 'nouveaux' : []).join('-'), dossier = path.join(require('os').tmpdir(), 'imposteur-ecrans', nom);
const NOMS = ['Emma', 'Marie-Christine', 'Papi', 'Mamie Jo', 'Léa', 'Tonton Bernard', 'Zoé', 'Jean-Baptiste', 'Hugo', 'Tata Françoise', 'Inès', 'Maximilien-Paul'];
const alertes = [], alerte = (x) => { if (!alertes.includes(x)) { alertes.push(x); console.log('ALERTE', x); } }, dodo = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true });
  const E = ref.E = await serveur({ sansSW: true }).pret, nav = await lancer(moteur), T = []; let n = 0;
  const page = async (qui) => {
    const c = await nav.newContext({ viewport: a('petit') ? { width: 375, height: 667 } : { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, colorScheme: a('sombre') ? 'dark' : 'light', locale: 'fr-FR' }), p = await c.newPage(); p.qui = qui; p.setDefaultTimeout(12000);
    p.on('pageerror', (e) => alerte(qui + ' erreur : ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !normale(m)) alerte(qui + ' console : ' + m.text().slice(0, 200)); }); return p;
  };
  const voir = async (p, id) => { await dodo(750); await p.waitForFunction(() => document.getAnimations().every((x) => x.playState !== 'running'), null, { polling: 60 }); const f = String(++n).padStart(2, '0') + '-' + p.qui + '-' + id; await p.screenshot({ path: path.join(dossier, f + '.png') }); (await p.evaluate(controle)).filter((y) => !(/album|dessin-fin/.test(id) && /^défile/.test(y))).forEach((y) => alerte(f + ' : ' + y)); }; // l'album défile, c'est voulu
  const clic = async (p, act, arg) => { await dodo(350); const f = await p.evaluate(() => !!App.fenetre); await p.locator((f ? '#fenetre ' : '#main ') + '[data-act="' + act + '"]' + (arg != null ? '[data-arg="' + arg + '"]' : '')).first().click(); };
  const phase = (p, ph, e, r) => p.waitForFunction(([ph, e, r]) => { const x = App.partie.pub; return x && x.phase === ph && (!e || x.x.e === e) && (!r || x.r > r); }, [ph, e || '', r || 0]);
  try {
    const H = await page('hote'), I = await page('invite'), D = [H, I];
    await H.goto(E.adresse); await voir(H, 'accueil'); await clic(H, 'accueil.creer'); await H.fill('#nom', NOMS[0]); await clic(H, 'accueil.valider'); await phase(H, 'salon'); await voir(H, 'salon-seul');
    const code = await H.evaluate(() => App.partie.code); await I.goto(E.adresse + '#p=' + code); await I.fill('#nom', NOMS[1]); await clic(I, 'accueil.valider'); await phase(I, 'salon');
    for (let i = 2; i < N; i++) { const t = telephone(); T.push(t); await t.P.rejoindre(code, NOMS[i]); }
    await H.waitForFunction((k) => App.partie.pub.joueurs.length === k, N); for (const p of D) await voir(p, 'salon');
    if (a('reveillon')) { await clic(H, 'ui.ouvrir', 'ambiance'); await voir(H, 'ambiances'); await clic(H, 'salon.sansAmbiance'); await clic(H, 'salon.ambiance', 'reveillon'); await clic(H, 'ui.close'); await dodo(300); await voir(H, 'salon-reveillon'); }
    await clic(H, 'ui.ouvrir', 'menu'); await voir(H, 'menu'); await clic(H, 'ui.close'); await clic(I, 'ui.ouvrir', 'regles'); await voir(I, 'jeux-regles'); await clic(I, 'ui.close');
    // Réponse d'un téléphone affiché, comme une personne : on touche ce que l'écran montre
    const repondre = async (p, photo) => {
      const x = await p.evaluate(() => { const P = App.partie, q = P.pub; return { doit: q.doit.includes(P.moi()), jeu: q.phase === 'choix' ? 'choix' : q.jeu, n: q.x.n }; });
      if (photo) await voir(p, x.jeu + (x.doit ? '-repondre' : '-attendre'));
      if (!x.doit) { if (x.jeu === 'onde') { await clic(p, 'jeux.cible'); if (photo) await voir(p, 'onde-cible'); } return; }
      if (x.jeu === 'onde') { await p.locator('#curseur').fill('72'); await dodo(100); if (photo) await voir(p, 'onde-curseur'); await clic(p, 'jeux.placer'); }
      else if (x.jeu === 'meme') { await p.fill('#motJeu', x.n > 2 ? 'Forêt' : p.qui + x.n); await clic(p, 'jeux.ecrire'); }
      else { await p.locator('#main [data-act="manche.choisir"]').first().click(); if (photo) await voir(p, x.jeu + '-choisi'); await clic(p, 'jeux.repondre'); }
      if (photo) await voir(p, x.jeu + '-envoye');
    };
    const robots = async () => { for (let i = 0; i < 12; i++) { T.forEach(robot); await dodo(60); } };
    const jouer = async (jeu) => {
      await phase(H, 'jeu', 'q'); if (await H.evaluate(() => App.partie.pub.jeu) !== jeu) alerte('mauvais jeu à la place de ' + jeu); let fini = false; for (const p of D) { await dodo(300); if (await p.evaluate(() => App.fenetre === 'tuto')) { await voir(p, jeu + '-tuto'); await clic(p, 'ui.close'); } }
      if (jeu === 'meme') { await voir(H, 'meme-depart'); await clic(H, 'jeux.deuxmots'); for (const p of D) await p.waitForFunction(() => App.partie.pub.x.mots.length === 1); await dodo(300); await voir(H, 'meme-hasard'); await I.fill('#motJeu', 'Pont'); await clic(I, 'jeux.ecrire'); await H.waitForFunction(() => App.partie.pub.ont.length === 1); await dodo(300); await voir(H, 'meme-deja-repondu'); await H.fill('#motJeu', 'Pont'); await clic(H, 'jeux.ecrire'); }
      for (let t = 1; !fini && t < 15; t++) {
        if (await H.evaluate(() => App.partie.pub.x.e === 'd')) { if (t < 4) for (const p of D) await voir(p, 'debat-camps'); const r0 = await H.evaluate(() => App.partie.pub.r); await clic(H, 'manche.forcer'); for (const p of D) await phase(p, 'jeu', 'r', r0); }
        const r = await H.evaluate(() => App.partie.pub.r); const ordre = jeu === 'onde' && await H.evaluate(() => !App.partie.pub.doit.includes(App.partie.moi())) ? D : jeu === 'onde' ? [I, H] : D;
        if (t === 1) { await clic(I, 'ui.ouvrir', 'regles'); await voir(I, 'regles-' + jeu); await clic(I, 'ui.close'); }
        for (const p of ordre) await repondre(p, t < 3); await robots();
        await H.waitForFunction((r) => { const q = App.partie.pub; return q.phase === 'fin' || q.r > r || (q.x.e !== 'q' && q.x.e !== 'r'); }, r); await dodo(300);
        if (await H.evaluate(() => { const q = App.partie.pub; return q.phase === 'jeu' && q.x.e === 'b'; })) { if (t < 3) for (const p of D) await voir(p, jeu + '-bilan'); await clic(H, 'manche.forcer'); await H.waitForFunction((r) => { const q = App.partie.pub; return q.phase === 'fin' || q.r > r || q.x.e === 'fin'; }, r); }
        else if (t === 2) for (const p of D) await voir(p, jeu + '-suite');
        await dodo(300); fini = await H.evaluate(() => { const q = App.partie.pub; return q.phase === 'fin' || q.x.e === 'fin'; });
      }
      if (!fini) alerte(jeu + ' ne finit pas'); for (const p of D) await voir(p, jeu + '-fin');
    };
    // Téléphone dessiné : écrire, dessiner avec tous les outils, décrire, puis l'album
    const trait = async (p, pts, doigt) => {
      const b = await p.locator('#toile').boundingBox(), q = pts.map(([x, y]) => ({ x: b.x + x * b.width, y: b.y + y * b.height }));
      if (doigt) { const c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [q[0]] }); for (const z of q.slice(1)) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [z] }); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
      else { await p.mouse.move(q[0].x, q[0].y); await p.mouse.down(); for (const z of q.slice(1)) await p.mouse.move(z.x, z.y, { steps: 3 }); await p.mouse.up(); }
    };
    const rond = (x, y, r) => Array.from({ length: 25 }, (_, i) => [x + r * Math.cos(i / 24 * 6.283), y + r * Math.sin(i / 24 * 6.283)]);
    const nb = (p) => p.evaluate(() => App.toile.traits.length), attendu = async (p, n, m) => { await dodo(80); const k = await nb(p); if (k !== n) alerte(p.qui + ' ' + m + ' : ' + k + ' trait(s) au lieu de ' + n); };
    const pixel = (p, x, y) => p.evaluate(([x, y]) => [...document.getElementById('toile').getContext('2d').getImageData(x, y, 1, 1).data].slice(0, 3).join(), [x, y]);
    const dessinJeu = async () => {
      await phase(H, 'jeu', 'q'); let dessine = 0;
      for (let t = 1; t < 9; t++) {
        const r = await H.evaluate(() => App.partie.pub.r); if (await H.evaluate(() => App.partie.pub.x.e !== 'q')) break;
        for (const p of D) {
          if (t > 1) await p.waitForFunction(() => { const P = App.partie; return P.carte && P.carte.x && P.carte.r === P.pub.r && (P.carte.x.k ? document.getElementById('toile') : document.getElementById('phrase')); });
          const photo = t < 4;
          if (await p.locator('#toile').count()) {
            if (photo) await voir(p, 'dessin-feuille'); const doigt = moteur === 'chromium' && p === I, haut = await p.evaluate(() => { const c = document.querySelector('.corps'); return [c.scrollTop, scrollY].join(); });
            await trait(p, rond(0.5, 0.4, 0.25), doigt); await attendu(p, 1, 'premier trait'); if (await pixel(p, 750, 400) !== '27,27,27') alerte(p.qui + ' le trait ne suit pas le doigt : ' + await pixel(p, 750, 400));
            await clic(p, 'toile.couleur', 1); await clic(p, 'toile.largeur', 2); await trait(p, [[0.35, 0.5], [0.5, 0.58], [0.65, 0.5]], doigt); await clic(p, 'toile.couleur', 4); await clic(p, 'toile.largeur', 0); await trait(p, [[0.4, 0.33], [0.4, 0.33]], doigt); await trait(p, [[0.6, 0.33], [0.6, 0.33]], doigt); await attendu(p, 4, 'bouche et yeux');
            await clic(p, 'toile.annuler'); await attendu(p, 3, 'annuler'); await clic(p, 'toile.effacer'); await attendu(p, 0, 'effacer'); if (await pixel(p, 750, 400) !== '255,255,255') alerte('la feuille n\'est pas effacée'); await clic(p, 'toile.annuler'); await attendu(p, 3, 'récupérer');
            await clic(p, 'toile.couleur', 7); await clic(p, 'toile.largeur', 2); await trait(p, [[0.75, 0.3], [0.75, 0.5]], doigt); if (await pixel(p, 750, 400) !== '255,255,255') alerte('la gomme n\'efface pas');
            await trait(p, [[0.1, 0.9], [1.2, 0.9]], doigt); await attendu(p, 5, 'trait qui sort de la feuille'); if (haut !== await p.evaluate(() => { const c = document.querySelector('.corps'); return [c.scrollTop, scrollY].join(); })) alerte(p.qui + ' la page bouge pendant le dessin');
            if (photo) await voir(p, 'dessin-fait'); await clic(p, 'toile.envoyer'); dessine++;
          } else {
            if (photo) await voir(p, t === 1 ? 'dessin-ecrire' : 'dessin-decrire'); if (t === 1) { await clic(p, 'dessin.idee'); if (!await p.inputValue('#phrase')) alerte('pas d\'idée donnée'); }
            if (t === 1 && p === H) await p.fill('#phrase', 'Tata Françoise <b>danse</b> la valse avec un ours polaire & un très grand sapin'); if (t > 1) await p.fill('#phrase', 'Un clown qui a perdu un œil, étape ' + t); await p.press('#phrase', 'Enter');
          }
          await p.waitForFunction((r) => { const P = App.partie; return P.pub.r > r || P.mien.a !== undefined; }, r); if (photo) await voir(p, 'dessin-envoye');
        }
        await robots(); await H.waitForFunction((r) => App.partie.pub.r > r || App.partie.pub.x.e !== 'q', r); await dodo(300);
      }
      if (!dessine) alerte('personne n\'a dessiné'); for (const p of D) await phase(p, 'jeu', 'b');
      for (let i = 0; i < 90 && await H.evaluate(() => App.partie.pub.x.e === 'b'); i++) {
        if (i < 7) { for (const p of D) await voir(p, 'album'); const f = await I.evaluate(() => { const c = document.querySelector('.album').closest('.corps'), l = document.querySelector('.album').lastElementChild.getBoundingClientRect(), z = c.getBoundingClientRect(); return l.bottom <= z.bottom + 2; }); if (!f) alerte('album : la suite reste cachée sous l\'écran (' + i + ')'); }
        const r = await H.evaluate(() => JSON.stringify([App.partie.pub.r, App.partie.pub.x])); await H.locator('#main [data-act="manche.forcer"]').first().click(); await H.waitForFunction((r) => JSON.stringify([App.partie.pub.r, App.partie.pub.x]) !== r, r); if (i >= 7) await dodo(60); else await dodo(400);
      }
      for (const p of D) { await phase(p, 'jeu', 'fin'); if (await p.locator('.feuille.vide').count()) { await dodo(2500); if (await p.locator('.feuille.vide').count()) alerte(p.qui + ' dessin manquant'); } await voir(p, 'dessin-fin'); }
    };
    const lancer1 = async (k) => { await H.evaluate((k) => App.partie.commander((m, S) => App.table.lancer(S, k)), k); for (const p of D) { await phase(p, 'jeu', 'q'); await dodo(400); if (await p.evaluate(() => App.fenetre === 'tuto')) { await voir(p, k + '-tuto'); await clic(p, 'ui.close'); } } };
    const pub = () => H.evaluate(() => App.partie.pub), attendre = (f, v) => H.waitForFunction(f, v), suivre = async () => { const r = await H.evaluate(() => JSON.stringify([App.partie.pub.r, App.partie.pub.phase, App.partie.pub.x && App.partie.pub.x.e])); await clic(H, 'manche.forcer'); await attendre((r) => JSON.stringify([App.partie.pub.r, App.partie.pub.phase, App.partie.pub.x && App.partie.pub.x.e]) !== r, r); await dodo(200); };
    const nouveaux = async () => {
      await clic(H, 'salon.choisit', 'programme'); await dodo(300); await voir(H, 'salon-programme'); await clic(H, 'ui.ouvrir', 'ambiance'); await voir(H, 'ambiances'); await clic(H, 'salon.ambiance', 'ete'); await clic(H, 'salon.niveau', '3'); await dodo(300); await voir(H, 'ambiances-deux-difficile'); await clic(H, 'ui.close'); await dodo(300); await voir(H, 'salon-difficile');
      await lancer1('bac');
      for (let t = 1; t <= 3; t++) {
        for (const p of D) { await phase(p, 'jeu', 'q'); if (t === 1) await voir(p, 'bac-ecrire'); const l = await p.evaluate(() => App.partie.pub.x.l), n = await p.evaluate(() => App.partie.pub.x.cats.length); for (let i = 0; i < n; i++) await p.fill('#bac' + i, l + (p.qui === 'hote' ? 'rrrrrrrrrrrrrrrrrrr' : 'ar ' + i)); await clic(p, 'jeux.bac'); if (t === 1) await voir(p, 'bac-envoye'); }
        await robots(); for (const p of D) await phase(p, 'jeu', 'v');
        for (let k = 0, n = await H.evaluate(() => App.partie.pub.x.cats.length); k < n; k++) { if (t === 1 && k < 2) { if (!k) { await H.locator('#main [data-act="jeux.refuser"]').first().click(); await dodo(300); } for (const p of D) await voir(p, 'bac-verif' + k); } await suivre(); }
        for (const p of D) { await phase(p, 'jeu', 'b'); if (t === 1) await voir(p, 'bac-points'); } await suivre();
      }
      for (const p of D) { await phase(p, 'fin'); await voir(p, 'bac-fin'); }
      await clic(H, 'jeux.salon'); for (const p of D) await phase(p, 'salon');
      await lancer1('mimes'); const vus = {};
      for (let t = 0; t < 30 && (await pub()).phase === 'jeu'; t++) {
        const g = await H.evaluate(() => App.partie.pub.x.guide);
        let joue = null; for (const p of D) if (await p.evaluate((g) => App.partie.moi() === g, g)) joue = p;
        if (joue) { await phase(joue, 'jeu', 'q'); if (!vus.mime) { await voir(joue, 'mime-cache'); await voir(D.find((p) => p !== joue), 'mime-devine'); } await clic(joue, 'jeux.cible'); await dodo(300); if (!vus.mime) await voir(joue, 'mime-mot'); vus.mime = 1; await joue.locator('#main [data-act="manche.choisir"]').first().click(); await clic(joue, 'jeux.mime'); } else await robots();
        for (const p of D) await phase(p, 'jeu', 'b'); if (t < 1) for (const p of D) await voir(p, 'mime-bilan'); await suivre(); await dodo(300);
      }
      for (const p of D) { await phase(p, 'fin'); await voir(p, 'mimes-fin'); }
      await clic(H, 'podium.montrer'); for (const p of D) { await p.waitForFunction(() => App.fenetre === 'podium'); await voir(p, 'podium'); await p.evaluate(() => App.fermer()); }
      await clic(H, 'jeux.programme'); await dodo(600); await voir(H, 'programme-1');
      for (const p of D) { await p.evaluate(() => App.actions['minuit.essai']()); await voir(p, 'minuit'); } await dodo(9000); for (const p of D) { await voir(p, 'bonne-annee'); await p.locator('#minuit button').click(); if (await p.locator('#minuit').count()) alerte(p.qui + ' : minuit ne se ferme pas'); }
    };
    if (a('nouveaux')) await nouveaux(); else if (a('dessin')) { await clic(H, 'salon.choisit', 'moi'); await clic(H, 'ui.ouvrir', 'jeux'); await voir(H, 'jeux'); await clic(H, 'jeux.lancer', 'dessin'); for (const p of D) { await dodo(300); if (await p.evaluate(() => App.fenetre === 'tuto')) { await voir(p, 'dessin-tuto'); await clic(p, 'ui.close'); } } await clic(I, 'ui.ouvrir', 'regles'); await voir(I, 'regles-dessin'); await clic(I, 'ui.close'); await dessinJeu(); await clic(H, 'jeux.salon'); for (const p of D) await phase(p, 'salon'); } else {
    // 1. Par vote : les deux téléphones et les robots votent
    await clic(H, 'jeux.voter'); for (const p of D) await phase(p, 'choix'); for (const p of D) await repondre(p, true); await robots(); await H.waitForFunction(() => App.partie.pub.phase !== 'choix'); await dodo(500);
    await H.evaluate(() => { App.partie.commander((m, S) => { App.table.salon(S); return true; }); }); await phase(I, 'salon');
    // 2. « Moi » : l'organisateur choisit dans la liste, puis enchaîne tous les jeux
    await clic(H, 'salon.choisit', 'moi'); await I.waitForFunction(() => App.partie.pub.choisit === 'moi'); await voir(I, 'salon-moi');
    for (const jeu of (N === 2 ? ['connais', 'meme', 'onde'] : ['debat', 'qui', 'onde'])) { await clic(H, 'ui.ouvrir', 'jeux'); await voir(H, 'jeux'); await clic(H, 'jeux.lancer', jeu);
      if (jeu === 'qui' || jeu === 'debat') { await phase(H, 'salon'); await dodo(300); await voir(H, 'reglages-' + jeu); await clic(H, 'salon.themeQ', 'amis'); await dodo(200); await clic(H, 'ui.ouvrir', 'maison'); await voir(H, 'maison-' + jeu); if (jeu === 'qui') { await H.fill('#question', 'finirait la raclette de Papi ?'); await clic(H, 'maison.ajouter'); await dodo(300); await voir(H, 'maison-ajoutee'); } await clic(H, 'ui.close'); await clic(H, 'jeux.rejouer', jeu); }
      await jouer(jeu); }
    await clic(H, 'jeux.salon'); for (const p of D) await phase(p, 'salon');
    // Palmarès : chacun des deux téléphones a noté les mêmes parties.
    for (const p of D) { await p.evaluate(() => App.actions['classement.voir']('toujours')); await voir(p, 'palmares'); await p.evaluate(() => App.fermer()); }
    const notes = await Promise.all(D.map((p) => p.evaluate(() => JSON.stringify(App.db.data.historique)))); if (notes[0] !== notes[1] || (notes[0] === '[]' && N > 2)) alerte('palmarès différent ou vide : ' + notes.join(' / '));
    await clic(H, 'salon.choisit', 'hasard'); await clic(H, 'jeux.hasard'); await I.waitForFunction(() => App.partie.pub.phase !== 'salon' || App.partie.pub.jeu); await Promise.all(D.map((p) => p.waitForSelector('#roue.arretee', { timeout: 8000 }).catch(() => alerte(p.qui + ' : pas de roue')))); await voir(H, 'roue'); await Promise.all(D.map((p) => p.waitForSelector('#roue', { state: 'detached', timeout: 8000 }).catch(() => alerte(p.qui + ' : la roue reste'))));
    }
  } catch (e) { alerte('ARRÊT ' + e.stack.split('\n').slice(0, 6).join(' | ')); for (const c of nav.contexts()) for (const p of c.pages()) await p.screenshot({ path: path.join(dossier, 'zz-arret-' + p.qui + '.png') }).catch(() => {}); }
  const l = fs.readdirSync(dossier).filter((f) => /png$/.test(f)).sort(), q = await (await nav.newContext({ viewport: { width: 6 * 330, height: 740 } })).newPage();
  for (let i = 0; i < l.length; i += 6) { await q.setContent('<body style="margin:0;display:flex;gap:6px;background:#888;font:12px sans-serif">' + l.slice(i, i + 6).map((f) => '<div>' + f + '<br><img style="width:324px" src="data:image/png;base64,' + fs.readFileSync(path.join(dossier, f)).toString('base64') + '"></div>').join('')); await q.screenshot({ path: path.join(dossier, 'planche-' + String(i / 6 + 1).padStart(2, '0') + '.png') }); }
  T.forEach((x) => x.P._arreter()); await nav.close(); E.fermer(); console.log(nom, ':', n, 'écrans,', alertes.length, 'alerte(s) ->', dossier); process.exit(alertes.length ? 1 : 0);
})();
