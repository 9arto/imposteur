/* Joue une vraie partie dans deux téléphones affichés (organisateur + invité par le lien) et des robots,
   photographie chaque écran et contrôle : débordement, zones à toucher, textes trop petits, contraste, erreurs.
   Lancer : node tools/ecrans.js [webkit|chromium] [petit] [sombre] [joueurs=5] [nb=2] [proche|hasard|imprevu] [forme=mots|questions|mime|histoire] [debat=1|2|3] [amis] [appui] [complice] [dossier=...] [reel]
   reel = une seule manche contre la VRAIE base Firebase, effacée à la fin ; site = pareil, mais sur le site publié. */
const path = require('path'), fs = require('fs');
const { controle, lancer, normale } = require('./controle.js'), serveur = require('./serveur_essai.js'), { telephone, robot, ref } = require('../tests/telephone.js');
const A = process.argv.slice(2), a = (n) => A.includes(n), val = (n, d) => { const x = A.find((y) => y.startsWith(n + '=')); return x ? x.slice(n.length + 1) : d; };
const forme = val('forme', ''), moteur = a('chromium') ? 'chromium' : 'webkit', N = +val('joueurs', 5), nb = +val('nb', 1), petit = a('petit'), theme = a('sombre') ? 'dark' : 'light', site = a('site'), reel = ref.reel = a('reel') || site;
const nom = [moteur, petit ? 'petit' : 'grand', a('sombre') ? 'sombre' : 'clair', N, nb].concat(a('proche') ? 'proche' : a('hasard') ? 'hasard' : a('imprevu') ? 'imprevu' : [], forme || [], ['amis', 'appui', 'complice'].filter(a)).join('-');
const dossier = path.join(val('dossier', path.join(require('os').tmpdir(), 'imposteur-ecrans')), nom);
const NOMS = ['Jérémy', 'Marie-Christine', 'Papi', 'Mamie Jo', 'Léa', 'Tonton Bernard', 'Zoé', 'Jean-Baptiste', 'Hugo', 'Tata Françoise', 'Inès', 'Maximilien-Paul'];
const alertes = [], dodo = (ms) => new Promise((r) => setTimeout(r, ms));
const alerte = (x) => { if (!alertes.includes(x)) { alertes.push(x); console.log('ALERTE', x); } };


(async () => {
  fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true });
  const E = ref.E = await serveur({ sansSW: true, reel }).pret, nav = await lancer(moteur), adresse = site ? 'https://9arto.github.io/ramdam/' : E.adresse, t0 = Date.now();
  const page = async (qui) => {
    const c = await nav.newContext({ viewport: petit ? { width: 375, height: 667 } : { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, colorScheme: theme, locale: 'fr-FR' });
    const p = await c.newPage(); p.qui = qui; p.setDefaultTimeout(15000);
    p.on('pageerror', (e) => alerte(qui + ' erreur : ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !normale(m)) alerte(qui + ' console : ' + m.text().slice(0, 200) + ' ' + (m.location().url || '')); });
    return p;
  };
  let n = 0;
  let enPhoto = 0; const voir = async (p, id) => { enPhoto++; await dodo(250); await p.waitForFunction(() => document.getAnimations().every((x) => x.playState !== 'running'), null, { polling: 60 }); await p.waitForFunction(() => Date.now() - App._neufA >= 700, null, { polling: 60, timeout: 3000 }).catch(() => {}); const f = String(++n).padStart(2, '0') + '-' + p.qui + '-' + id;
    for (let e = 0; e < 3; e++) { // l'écran a changé pendant la photo (arrivée du réseau) : on attend la fin de l'animation et on recommence
      const avant = await p.evaluate(() => App._neufA); await p.screenshot({ path: path.join(dossier, f + '.png') }); const x = await p.evaluate(controle);
      if (e < 2 && avant !== await p.evaluate(() => App._neufA) || e < 2 && await p.evaluate(() => Date.now() - App._neufA < 700)) { console.log('écran changé pendant la photo', f); await dodo(900); continue; }
      x.forEach((y) => alerte(f + ' : ' + y)); break;
    } enPhoto--; };
  const clic = async (p, act, arg) => { await dodo(400); const q = '[data-act="' + act + '"]' + (arg != null ? '[data-arg="' + arg + '"]' : ''), f = await p.evaluate(() => !!App.fenetre); await p.locator((f ? '#fenetre ' : '#main ') + q).first().click(); };
  const ecran = (p, re) => p.waitForFunction((r) => new RegExp(r).test(App._ecran), re, { timeout: 25000 });
  // Aide de départ : les 3 pages, puis fermée (les rappels de la première manche restent)
  const aide = async (p, fin) => { await p.waitForFunction(() => App.fenetre === 'depart'); for (let i = 1; i < 4; i++) { await voir(p, 'aide-' + i); if (i < 3) await clic(p, 'aide.page'); } await clic(p, fin); };
  const fenetre = async (p, id, act) => { await clic(p, 'ui.ouvrir', act || id); await voir(p, id); };
  let T = []; const minuteur = setInterval(() => { if (!enPhoto) T.forEach(robot); }, 200) /* les robots attendent pendant une photo */;
  try {
    const H = await page('hote'), I = await page('invite');
    await H.goto(adresse); await voir(H, 'accueil');
    await fenetre(H, 'regles'); await clic(H, 'ui.close'); await fenetre(H, 'appli'); await clic(H, 'ui.close');
    await clic(H, 'accueil.creer'); await H.fill('#nom', NOMS[0]); await voir(H, 'prenom'); await clic(H, 'accueil.valider'); await ecran(H, 'salon'); await voir(H, 'salon-seul');
    const code = await H.evaluate(() => App.partie.code);
    await I.goto(adresse + '#p=' + code); await ecran(I, 'prenom'); await voir(I, 'rejoindre'); await I.fill('#nom', NOMS[1]); await clic(I, 'accueil.valider'); await ecran(I, 'salon');
    T = Array.from({ length: N - 2 }, () => telephone()); for (let i = 0; i < T.length; i++) await T[i].P.rejoindre(code, NOMS[i + 2]);
    await H.waitForFunction((k) => App.partie.pub.joueurs.length === k, N); await voir(H, 'salon'); await voir(I, 'salon');
    await fenetre(H, 'qr'); await clic(H, 'ui.close'); await clic(H, 'salon.ambiance', a('amis') ? 'amis' : 'famille'); await H.evaluate(() => { App.actions['jeux.lancer']('imposteur'); }); await H.waitForFunction(() => App.partie.pub.jeu === 'imposteur'); await voir(H, 'reglages'); await voir(I, 'attente-reglages');
    await clic(H, 'salon.plus'); // le reste des réglages est replié (ouvert : ça défile, c'est voulu)
    if (nb === 2) await clic(H, 'salon.nb', 2); for (const x of a('imprevu') ? ['proche', 'hasard'] : a('proche') ? ['proche', 'sait'] : a('hasard') ? ['hasard', 'sait'] : ['sait']) await clic(H, 'salon.mode', x); // imprevu = les trois modes ; sinon un seul
    { const veut = a('imprevu') ? 'sait,proche,hasard' : a('proche') ? 'proche' : a('hasard') ? 'hasard' : 'sait', lu = await H.evaluate(() => App.partie.S.reglages.modes.join() + '|' + [...document.querySelectorAll('#main [data-act="salon.mode"][aria-pressed="true"]')].map((b) => b.dataset.arg).join() + '|' + (App.db.data.reglages.modes || App.partie.S.reglages.modes)); if (lu !== [veut, veut, veut].join('|')) alerte('modes choisis : ' + lu); } if (forme) await clic(H, 'salon.forme', forme); if (val('debat')) await clic(H, 'salon.debat', val('debat'));  if (a('appui')) await clic(H, 'salon.appui', 'oui'); if (a('complice')) await clic(H, 'salon.complice', 'oui'); await clic(H, 'salon.manches', 3); await clic(H, 'salon.plus'); await voir(H, 'partie-changee');
    { const lu = await H.evaluate(() => { const r = App.partie.S.reglages; return [App.moteur.groupe(r.themes), r.appui, r.complice].join(); }), veut = [a('amis') ? 'amis' : 'famille', a('appui'), a('complice')].join(); if (lu !== veut) alerte('options : ' + lu); }
    if (a('complice')) await H.evaluate(([h, i]) => { const M = App.moteur, avant = M.manche; M.manche = function (S) { const r = avant.call(M, S), id = [i, h][S.manche % 2]; if (r && S.complice && S.imp.indexOf(id) < 0) S.complice = id; return r; }; }, [await H.evaluate(() => App.partie.moi()), await I.evaluate(() => App.partie.moi())]); // pour voir la carte du complice sur un écran filmé
    if (forme || a('proche') || a('hasard') || a('imprevu') || nb === 2) { await fenetre(I, 'regles'); await clic(I, 'jeux.regles', 'imposteur'); await voir(I, 'regles-imposteur'); await clic(I, 'aide.revoir'); await aide(I, 'ui.close'); await voir(I, 'salon-regle'); }
    await clic(H, 'salon.plus'); await fenetre(H, 'themes'); await clic(H, 'ui.ouvrir', 'partie'); await clic(H, 'ui.ouvrir', 'famille');
    for (const m of ['Raclette de Papi', 'Médor', 'Camping des Flots']) { await H.fill('#mot', m); await clic(H, 'famille.ajouter'); } await voir(H, 'famille'); await clic(H, 'ui.close');
    await fenetre(H, 'menu'); await fenetre(H, 'retirer'); await clic(H, 'ui.ouvrir', 'menu'); await fenetre(H, 'quitter'); await clic(H, 'ui.close');
    for (let m = 1; m <= (reel ? 1 : 3); m++) {
      const photo = m === 1 || !forme || a('imprevu') || (m === 2 && (a('proche') || a('hasard')));
      if (m === 1) await H.evaluate(() => { App.actions['jeux.rejouer']('imposteur'); }).then(async () => { if (await H.evaluate(() => !App.db.data.aide.vu || App.fenetre === 'depart')) await aide(H, 'ui.close'); if (await I.evaluate(() => !App.db.data.aide.vu || App.fenetre === 'depart')) await aide(I, 'ui.close'); }); else await clic(H, 'resultat.suite');
      if (m === 1) { // « Changer de mot » depuis le menu : même manche redistribuée, les deux téléphones reviennent à la carte
        await ecran(H, '^cartes'); await ecran(I, '^cartes'); const r = await H.evaluate(() => [App.partie.S.r, App.partie.S.mot]);
        await fenetre(H, 'menu'); await fenetre(H, 'changerMot'); await clic(H, 'manche.changerMot');
        const s = await H.evaluate(() => [App.partie.S.r, App.partie.S.mot, App.partie.S.manche]);
        if (s[0] !== r[0] + 1 || s[1] === r[1] || s[2] !== 1) alerte('changer de mot : sans effet');
        await I.waitForFunction((n) => App.partie.carte && App.partie.carte.r === n, s[0]); await voir(I, 'mot-change');
      }
      for (const p of [H, I]) {
        await ecran(p, '^cartes' + (m + 1) + '$'); if (photo) await voir(p, 'cartes'); if (photo) { await fenetre(p, 'choisies'); await clic(p, 'ui.close'); } // cartes m+1 : le mot a été changé à la première manche
        await p.waitForFunction(() => App.partie.carte && !document.querySelector('[data-carte]').disabled); await dodo(400);
        const b = await p.locator('[data-carte]').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await voir(p, 'carte-tenue-' + m);
        if (!(await p.locator('.face strong').count())) alerte(p.qui + ' : carte vide'); if ((await p.locator('.rappel').count()) !== (m === 1 ? 1 : 0)) alerte(p.qui + ' : rappel attendu seulement à la première manche (' + m + ')'); await p.mouse.up(); await dodo(100);
        if (await p.locator('.face strong').count()) alerte(p.qui + ' : le mot reste dans la page'); await clic(p, 'manche.vu'); if (photo && p === H) await voir(p, 'cartes-vue');
      }
      const vus = {}; // indices, débat, vote : on suit les deux écrans jusqu'au résultat
      for (let fini = false; !fini;) {
        fini = true;
        for (const p of [H, I]) {
          const id = await p.evaluate(() => App._ecran + (App.partie.parleur && App.partie.pub.phase === 'indices' && App.partie.parleur() === App.partie.moi() ? 'MOI' : ''));
          const g = id.replace(/[\d.]+/g, '-'), k = p.qui + g; if (!/^resultat/.test(id)) fini = false;
          if (!vus[k]) { vus[k] = 1; if (photo || /^(devine|resultat)/.test(id)) await voir(p, g + m);
            if (/^resultat/.test(id)) { // le tirage ne donne pas toujours les prénoms les plus longs : on les essaie ici
              const px = await p.evaluate(() => { const h = document.querySelector('.coupable'), b = document.querySelector('.titre .apres'), c = document.querySelector('.corps'); if (!h || !b) return 0; const a = [h.textContent, b.textContent], d = App.partie.pub.imp.length > 1; h.textContent = d ? 'Marie-Christine et Maximilien-Paul' : 'Marie-Christine'; b.textContent = (d ? 'Vous avez accusé Jean-Baptiste et Tonton Bernard.' : 'Vous avez accusé Maximilien-Paul.') + (App.partie.pub.complice ? ' Complice : Marie-Antoinette.' : ''); const r = c.scrollHeight - c.clientHeight; h.textContent = a[0]; b.textContent = a[1]; return r; });
              // petit défi : attendu sauf à la dernière manche ou si tout le monde a marqué ; le plus long, avec un prénom long, doit tenir
              const df = await p.evaluate(() => { const P = App.partie.pub, d = document.querySelector('.defi'), c = document.querySelector('.corps'); if (P.annule) return ''; const du = !P.derniere && Object.values(P.gains).some((x) => x <= 0); if (du !== !!d) return 'défi ' + (d ? 'en trop' : 'absent'); if (!d) return ''; const s = d.querySelector('span'), avant = s.innerHTML; const z = [...document.querySelectorAll('.nombreux .zero')].slice(0, Math.max(0, 10 - document.querySelectorAll('.nombreux li:not(.zero)').length)); z.forEach((x) => x.classList.remove('zero')); s.innerHTML = '<b>Petit défi pour Maximilien-Paul</b>' + App.DEFIS.slice().sort((x, y) => y.length - x.length)[0]; const r = c.scrollHeight - c.clientHeight; s.innerHTML = avant; z.forEach((x) => x.classList.add('zero')); return r > 1 ? 'défi long, défile de ' + r + ' px' : ''; });
              if (df) alerte(p.qui + ' : ' + df);
              if (px > 1) alerte(p.qui + ' : résultat avec prénoms longs, défile de ' + px + ' px');
            }
            if (/^debat/.test(id) && val('debat') && m === 1) { // minuteur : il tourne, puis arrive à zéro sans lancer le vote
              const lu = () => p.locator('.minuteur').textContent(), t1 = await lu(); await dodo(2500); if (!/^\d:\d\d$/.test(t1) || t1 === await lu()) alerte(p.qui + ' : minuteur arrêté ' + t1);
              await p.evaluate(() => { App.minuteur.debut = Date.now() - App.partie.pub.debat * 60000 + 9900; App.render(); }); const t2 = await lu(); if (!/^0:(10|0[1-9])$/.test(t2)) alerte(p.qui + ' : dernières secondes ' + t2); await voir(p, 'minuteur-bientot'); await p.evaluate(() => { App.minuteur.debut -= 10000; }); await dodo(1500); await voir(p, 'minuteur-zero');
              if (await lu() !== 'C\'est l\'heure de voter' || !/^debat/.test(await p.evaluate(() => App._ecran))) alerte(p.qui + ' : fin du minuteur');
            } }
          const la = await p.evaluate(() => App._ecran + (App.partie.pub.phase === 'indices' && App.partie.parleur() === App.partie.moi() ? 'MOI' : '')); if (la !== id) continue;
          if (/^indices.*MOI/.test(id)) { const d = p.locator('[data-act="manche.dit"]:not(:disabled)'); if (await d.count()) await d.click().catch(() => {}); }
          else if (/^debat/.test(id) && p === H) await clic(H, 'manche.forcer');
          else if (/^(vote|devine)/.test(id) && !/(ok|att)$/.test(id)) {
            await dodo(400); const s = await p.evaluate(() => App.nbChoix), c = p.locator('.choisir'); for (let i = 0; i < s; i++) await c.nth(i).click();
            { const b = p.locator('[data-act="manche.appuyer"]'), du = a('appui') && /^vote[\d]+\.0/.test(id); if (!!(await b.count()) !== du) alerte(p.qui + ' : bouton « j\'appuie » ' + id); else if (du && (p === I || m === 2)) await b.click(); }
            if (photo) await voir(p, 'choisi'); await p.locator('.pied .btn-primary').click();
          }
        }
        await dodo(150);
      }
      // Votes : une ligne par joueur, conforme à ce que l'organisateur a compté
      for (const p of m === 1 ? [I, H] : [H]) {
        await fenetre(p, 'votes'); const attendu = await H.evaluate(() => { const S = App.partie.S, l = (x) => (x && x.length ? App.liste(x.map(App.vraiNom)) : 'pas de vote'); return S.ordre.map((id) => App.vraiNom(id) + '>' + l(S.votes[0][id]) + (S.surs && S.surs[id] ? ', appuyé' : '') + (S.vote === 1 ? ', puis ' + l(S.votes[1][id]) : '')).join('|'); });
        const lu = await p.evaluate(() => [...document.querySelectorAll('.bulletins div')].map((x) => x.querySelector('dt').textContent + '>' + x.querySelector('dd').textContent).join('|')); if (lu !== attendu) alerte(p.qui + ' votes : ' + lu + ' au lieu de ' + attendu);
        await clic(p, 'ui.close');
      }
      if (m === 1) { await fenetre(I, 'scores'); await clic(I, 'ui.close'); }
      if (m === 1) for (const p of [H, I]) { // dernière chance : le tirage la montre rarement ici, et jamais avec les 12 mots les plus longs
        await p.evaluate(() => { const P = App.partie, vrai = App.render, d = P.mien.d, l = App.MOTS.flatMap((t) => t.paires).flatMap((x) => x.split('|')); P.mien.d = null;
          const e = App.ecrans.devine(Object.assign({}, P.pub, { phase: 'devine', pris: [P.moi()], ont: [], choix: [...new Set(l)].sort((x, y) => y.length - x.length).slice(0, App.moteur.CHOIX) })); P.mien.d = d;
          document.getElementById('main').replaceChildren(App._modele('<div class="haut">' + e.haut + '</div><div class="corps ' + e.c + '">' + e.corps + '</div><div class="pied">' + e.pied + '</div>')); App.render = () => {}; App._remettre = () => { App.render = vrai; App._ecran = ''; vrai(); }; });
        const n = await p.locator('.choisir').count(); if (n !== 12) alerte(p.qui + ' : dernière chance avec ' + n + ' mots'); await voir(p, 'derniere-chance-longue'); await p.evaluate(() => App._remettre());
      }
    }
    if (!reel) { await clic(H, 'resultat.fin'); for (const p of [H, I]) { await ecran(p, '^fin'); if (!(await p.locator('.score em').count())) alerte(p.qui + ' : aucun titre'); await voir(p, 'fin'); }
      // Scores de la soirée : rien de plus après une seule partie ; après la deuxième, tout doit tenir avec les pires cas (3 chiffres, victoires, personne partie)
      const bouton = (p) => p.locator('.pied [data-act="classement.voir"][data-arg="soir"]').count(), attendus = await H.evaluate(() => App.partie.S.joueurs.length);
      for (const p of [H, I]) if (await bouton(p)) alerte(p.qui + ' : soirée affichée après une seule partie');
      await clic(H, 'jeux.salon');
      for (const p of [H, I]) { await ecran(p, '^salon'); await fenetre(p, 'menu'); await clic(p, 'classement.voir', ''); const k = await p.locator('.score li').count(); if (k !== attendus) alerte(p.qui + ' : soirée à ' + k + ' noms'); await voir(p, 'soiree-salon'); await clic(p, 'ui.close'); }
      await H.evaluate(() => { const P = App.partie; P.commander((m, S) => m.manche(S)); P.commander((m, S) => { S.joueurs.forEach((j, i) => { j.pts = i % 3 ? i : 11; j.st = { n: 1, b: 1 }; }); S.soiree.j.forEach((x, i) => { x.v += 11; x.pts += i === 2 ? -140 : 120; }); S.soiree.n = 14; S.soiree.j.push({ id: 'parti', nom: 'Maximilien-Paul', pts: 131, v: 12 }); return m.finir(S); }); });
      for (const p of [H, I]) { await ecran(p, '^fin'); await p.waitForSelector('.pied [data-act="classement.voir"][data-arg="soir"]', { timeout: 5000 }).catch(() => alerte(p.qui + ' : bouton de la soirée absent')); await dodo(900); await voir(p, 'fin-2'); await clic(p, 'classement.voir', 'soir'); await voir(p, 'soiree'); const c = await p.evaluate(() => [...document.querySelectorAll('#fenetre .score span')].filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent).join()); if (c) alerte(p.qui + ' : prénoms coupés dans la soirée : ' + c); if (p === I && await p.locator('[data-arg="soireeZero"]').count()) alerte('invité : peut remettre à zéro'); await clic(p, 'ui.close'); }
      await clic(H, 'classement.voir', 'soir'); await clic(H, 'ui.ouvrir', 'soireeZero'); await voir(H, 'soiree-zero'); await clic(H, 'resultat.soireeZero'); await I.waitForFunction(() => !App.partie.pub.soiree, null, { timeout: 5000 }).catch(() => alerte('invité : soirée pas effacée')); await dodo(300);
      if (await bouton(H) || await H.evaluate(() => App.db.data.soiree || JSON.parse(localStorage.getItem('imposteur_data')).soiree)) alerte('soirée pas remise à zéro');
    }
    await fenetre(I, 'menu'); await clic(I, 'ui.ouvrir', 'quitter'); await voir(I, 'quitter'); await clic(I, 'menu.quitter'); await ecran(I, 'accueil'); await voir(I, 'accueil-retour');
  } catch (e) { alerte('ARRÊT ' + e.stack.split('\n').slice(0, 6).join(' | ')); for (const c of nav.contexts()) for (const p of c.pages()) await p.screenshot({ path: path.join(dossier, 'arret-' + p.qui + '.png') }).catch(() => {}); }
  if (reel) { // ménage : l'organisateur part en dernier et efface la partie, puis les identités d'essai sont supprimées
    clearInterval(minuteur); for (const x of T) await x.P.quitter();
    const partir = async (eff) => { const c = App.partie.code; if (App.partie.etat === 'joue') { if (eff) for (let i = 0; i < 50 && App.partie.pub.joueurs.filter((j) => j.la).length > 1; i++) await new Promise((ok) => setTimeout(ok, 100)); await App.partie.quitter(); } const j = await App.reseau.jeton(), C = App.CONFIG, reste = eff ? await App.reseau.lire('parties/' + c + '/salon') : null; await fetch(C.compte + '/accounts:delete?key=' + C.cle, { method: 'POST', referrerPolicy: 'origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: j }) }); return reste; };
    const P = nav.contexts().flatMap((c) => c.pages()).reverse(); for (const p of P) { const x = await p.evaluate(partir, p.qui === 'hote').catch((e) => e.message); if (x) alerte('partie pas effacée : ' + JSON.stringify(x).slice(0, 200)); }
    for (const x of T) await fetch(x.CONFIG.compte + '/accounts:delete?key=' + x.CONFIG.cle, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: await x.reseau.jeton() }) });
  }
  try { // planches : 6 écrans par image, plus rapides à relire
    const l = fs.readdirSync(dossier).filter((f) => /png$/.test(f)).sort(), c = await nav.newContext({ viewport: { width: 6 * 330, height: 740 } }), q = await c.newPage();
    for (let i = 0; i < l.length; i += 6) {
      await q.setContent('<body style="margin:0;display:flex;gap:6px;background:#888;font:12px sans-serif">' + l.slice(i, i + 6).map((f) => '<div>' + f + '<br><img style="width:324px" src="data:image/png;base64,' + fs.readFileSync(path.join(dossier, f)).toString('base64') + '"></div>').join(''));
      await q.screenshot({ path: path.join(dossier, 'planche-' + String(i / 6 + 1).padStart(2, '0') + '.png') });
    }
  } catch (e) { console.log('planches : ' + e.message); }
  clearInterval(minuteur); T.forEach((x) => x.P._arreter()); await nav.close(); E.fermer();
  console.log(nom, ':', n, 'écrans,', alertes.length, 'alerte(s),', Math.round((Date.now() - t0) / 1000), 's ->', dossier); process.exit(alertes.length ? 1 : 0);
})();
