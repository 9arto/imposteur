/* Essais de panne et de malveillance dans un vrai navigateur : une partie séparée par essai, toutes en même temps.
   Lancer : node tools/pannes.js [webkit|chromium] [seul=ABC] [ensemble=4] [dossier=...] */
const path = require('path'), fs = require('fs');
const { controle, lancer, normale } = require('./controle.js'), serveur = require('./serveur_essai.js'), { telephone, robot, ref } = require('../tests/telephone.js');
const A = process.argv.slice(2), val = (n, d) => { const x = A.find((y) => y.startsWith(n + '=')); return x ? x.slice(n.length + 1) : d; };
const moteur = A.includes('chromium') ? 'chromium' : 'webkit', dossier = path.join(val('dossier', path.join(require('os').tmpdir(), 'imposteur-pannes')), moteur), seul = val('seul', '');
const dodo = (ms) => new Promise((r) => setTimeout(r, ms)), bilan = [];

(async () => {
  fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true });
  const E = ref.E = await serveur({ sansSW: true }).pret, E2 = await serveur({ sansSW: true }).pret, nav = await lancer(moteur), t0 = Date.now(), robots = new Set();
  const minuteur = setInterval(() => robots.forEach((x) => { if (!x.pause) robot(x); }), 250);

  const essai = async (lettre, titre, faire) => {
    if (seul && !seul.includes(lettre)) return;
    const soucis = [], ctxs = [], miens = []; let n = 0;
    const o = {
      dire: (x) => soucis.push(x), vrai: (x, q) => { if (!x) soucis.push(q); },
      contexte: async (plus) => { const c = await nav.newContext(Object.assign({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true, locale: 'fr-FR' }, plus)); ctxs.push(c); return c; },
      page: async (c, url, coupures) => {
        const p = await (c || await o.contexte()).newPage(); p.setDefaultTimeout(30000);
        p.on('pageerror', (e) => { if (!/access control checks/.test(e.message)) soucis.push('erreur : ' + e.message); }); // WebKit : envoi interrompu par un rechargement
        p.on('dialog', (d) => { soucis.push('dialogue : ' + d.message()); d.dismiss(); });
        // Essai E : le joueur retiré signale parfois encore sa présence dans la seconde ; le serveur doit la refuser.
        p.on('console', (m) => { if (m.type() === 'error' && !normale(m) && !(lettre === 'E' && /401/.test(m.text()) && /\/salon\/presence\/\w+\.json/.test(m.location().url)) && !(coupures && /Failed to load|network|EventSource|access control|offline|Fetch API/i.test(m.text()))) soucis.push('console : ' + m.text().slice(0, 160) + ' ' + (m.location().url || '').replace(/\?.*/, '')); });
        await p.goto(url || E.adresse); await p.waitForFunction(() => window.App && App._ecran); return p;
      },
      regler: (p) => p.evaluate(() => { Object.assign(App.partie.DELAIS, { battement: 1500, presence: 1000, absent: 15000, hoteAbsent: 9000, reprises: [200, 300, 400, 500] }); }),
      ecran: (p, re) => p.waitForFunction((r) => new RegExp(r).test(App._ecran), re).catch(async () => { throw new Error('écran attendu ' + re + ', vu ' + await p.evaluate(() => App._ecran)); }),
      texte: (p, t) => p.waitForFunction((x) => document.body.innerText.replace(/\s+/g, ' ').includes(x), t).catch(async () => { throw new Error('texte absent « ' + t + ' » ; vu : ' + (await p.evaluate(() => document.getElementById('main').innerText)).replace(/\s+/g, ' ').slice(0, 200)); }),
      clic: async (p, act, arg) => { await dodo(450); const f = await p.evaluate(() => !!App.fenetre); await p.locator((f ? '#fenetre ' : '#main ') + '[data-act="' + act + '"]' + (arg != null ? '[data-arg="' + arg + '"]' : '')).first().click(); },
      voir: async (p, id, saut) => { miens.forEach((x) => { x.pause = true; }); await dodo(300); await p.waitForFunction(() => document.getAnimations().every((x) => x.playState !== 'running'), null, { polling: 80 }); const f = lettre + ++n + '-' + id; await p.screenshot({ path: path.join(dossier, f + '.png') }); (await p.evaluate(controle)).forEach((x) => soucis.push(f + ' : ' + x)); if (!saut) miens.forEach((x) => { x.pause = false; }); },
      passer: (p) => p.evaluate(() => { App.aide.noter({ vu: true, manche: 'non', jeux: ['qui', 'onde', 'connais', 'meme', 'dessin'] }); }),
      creer: async (p, nom, garde) => { await o.regler(p); await o.clic(p, 'accueil.creer'); await p.fill('#nom', nom || 'Jérémy'); await o.clic(p, 'accueil.valider'); await o.ecran(p, 'salon'); if (!garde) await o.passer(p); return p.evaluate(() => App.partie.code); },
      entrer: async (p, code, nom) => { await p.goto(E.adresse + '#p=' + code); await o.regler(p); await o.ecran(p, 'prenom'); await p.fill('#nom', nom); await o.clic(p, 'accueil.valider'); await o.passer(p); },
      robots: async (code, noms) => { const l = noms.map(() => telephone()); for (let i = 0; i < l.length; i++) { Object.assign(l[i].P.DELAIS, { absent: 15000, hoteAbsent: 60000, presence: 1000 }); await l[i].P.rejoindre(code, noms[i]).catch(async (e) => { if (e.type !== 'reseau') throw e; await dodo(500); await l[i].P.rejoindre(code, noms[i]); }); robots.add(l[i]); miens.push(l[i]); } return l; },
      lancer: async (p, combien) => { await p.waitForFunction((k) => App.partie.pub.joueurs.length === k, combien); await p.evaluate(() => { App.actions['jeux.rejouer']('imposteur'); }); await o.ecran(p, 'cartes'); },
      carte: (p) => p.waitForFunction(() => App.partie.carte).then(() => p.evaluate(() => { const c = App.partie.carte; return JSON.stringify([c.r, !!c.imp, c.mot || '', c.theme]); })),
      forcer: (p) => p.evaluate(() => App.actions['manche.forcer'](App.moteur.repere(App.partie.S))),
      pause: (x) => miens.forEach((r) => { r.pause = x; })
    };
    const t = Date.now();
    try { await faire(o); } catch (e) { soucis.push('ARRÊT ' + e.message.split('\n').slice(0, 3).join(' ') + ' @' + ((e.stack.match(/pannes\.js:(\d+)/g) || []).join(','))); let k = 0; for (const c of ctxs) for (const p of c.pages()) await p.screenshot({ path: path.join(dossier, lettre + '-arret' + ++k + '.png') }).catch(() => {}); }
    miens.forEach((x) => { robots.delete(x); x.P._arreter(); }); for (const c of ctxs) await c.close().catch(() => {});
    bilan.push(soucis.length); console.log((soucis.length ? 'SOUCI ' : 'bon   ') + lettre + '. ' + titre + ' (' + Math.round((Date.now() - t) / 1000) + ' s)' + [...new Set(soucis)].map((x) => '\n        ' + x).join(''));
  };

  // Par petits groupes : les douze à la fois chargeaient le Mac au point de se ralentir et de donner de faux soucis. Le plus long (L) d'abord.
  const file = [
    () => essai('A', 'réseau de l\'invité coupé puis revenu', async (o) => {
      const h = await o.page(), code = await o.creer(h), ci = await o.contexte(), i = await o.page(ci, null, true); await o.entrer(i, code, 'Papi'); await o.robots(code, ['Léa', 'Zoé']);
      o.pause(true); await o.lancer(h, 4); await o.ecran(i, 'cartes'); const c = await o.carte(i);
      await ci.setOffline(true); await i.evaluate(() => { App.partie._flux.rouvrir(); }); await o.texte(i, 'Connexion perdue'); await o.voir(i, 'coupe', true);
      await i.evaluate(() => { App.actions['manche.vu'](); }); await o.forcer(h); await o.ecran(h, 'indices'); await ci.setOffline(false);
      await o.ecran(i, 'indices'); await i.waitForFunction(() => !document.querySelector('.bandeau')); o.vrai(await o.carte(i) === c, 'la carte a changé'); await o.voir(i, 'revenu');
    }),
    () => essai('B', 'invité puis organisateur rechargent la page en pleine manche', async (o) => {
      const h = await o.page(), code = await o.creer(h), i = await o.page(); await o.entrer(i, code, 'Papi'); await o.robots(code, ['Léa', 'Zoé']); o.pause(true); await o.lancer(h, 4);
      const ci = await o.carte(i), ch = await o.carte(h);
      await i.reload(); await o.ecran(i, 'cartes'); o.vrai(await o.carte(i) === ci, 'carte de l\'invité changée');
      await h.reload(); await o.ecran(h, 'cartes'); o.vrai(await o.carte(h) === ch, 'carte de l\'organisateur changée'); await h.waitForFunction(() => App.partie.hote);
      await o.forcer(h); await o.ecran(i, 'indices'); o.vrai(await i.evaluate(() => App.partie.pub.joueurs.length) === 4, 'joueur en double');
    }),
    () => essai('C', 'organisateur disparu : un joueur prend la suite', async (o) => {
      const ch = await o.contexte(), h = await o.page(ch), code = await o.creer(h, 'Jean-Baptiste-Max'), i = await o.page(); await o.entrer(i, code, 'Papi'); await o.robots(code, ['Léa', 'Zoé', 'Hugo']); o.pause(true); await o.lancer(h, 5);
      const c = await o.carte(i); await ch.close(); await o.texte(i, 'ne répond plus'); await o.voir(i, 'hote-absent', true); E.decalage += 60000; await o.clic(i, 'menu.reprendre'); await i.waitForFunction(() => App.partie.hote);
      o.vrai(await o.carte(i) === c, 'carte changée'); o.pause(false); await o.forcer(i); await o.ecran(i, 'indices|debat|vote');
      o.pause(true); for (let k = 0; k < 30 && await i.evaluate(() => App.partie.pub.phase) !== 'vote'; k++) { await o.forcer(i); await dodo(60); }
      await o.ecran(i, 'vote'); await o.voir(i, 'nouvel-hote-vote');
    }),
    () => essai('D', 'prénoms malveillants, vides ou trop longs', async (o) => {
      const h = await o.page(), code = await o.creer(h, '<img src=x onerror=alert(1)>'), i = await o.page();
      await i.goto(E.adresse + '#p=' + code); await o.ecran(i, 'prenom'); await i.fill('#nom', '\u200b\u202e  '); await o.clic(i, 'accueil.valider'); await o.texte(i, 'Écris ton prénom'); await i.fill('#nom', 'WWWWWWWWWWWWWWWWWWWWWWW'); await o.clic(i, 'accueil.valider'); await o.ecran(i, 'salon');
      const r = await o.robots(code, ['"><b>x</b>', '&lt;i&gt;']); await h.waitForFunction(() => App.partie.pub.joueurs.length === 4); await o.voir(h, 'noms'); o.vrai(!(await h.locator('#main img, #main b b, #main ul b, #main ul i').count()), 'du code a été affiché comme du code');
      // un joueur écrit directement dans la base des choses absurdes
      const P = r[0].P; for (const x of ['[]', '{"r":1,"v":"x"}', '{"r":1,"v":[["__proto__"]],"t":1e99,"vu":1}', 'pas du json']) await r[0].reseau.ecrire('parties/' + code + '/coups/' + P.moi(), x).catch(() => {});
      let refus = 0; for (const ch of ['secret', 'cartes/' + r[1].P.moi(), 'coups/' + r[1].P.moi()]) await r[0].reseau.lire('parties/' + code + '/' + ch).catch(() => { refus++; }); await r[0].reseau.ecrire('parties/' + code + '/salon/pub', '{}').catch(() => { refus++; }); await r[0].reseau.ecrire('parties/' + code + '/salon/meta', { hote: P.moi(), vu: r[0].reseau.HEURE }).catch(() => { refus++; });
      o.vrai(refus === 5, 'refus attendus 5, obtenus ' + refus); await o.lancer(h, 4); await o.voir(h, 'cartes-noms');
    }),
    () => essai('E', 'joueur retiré, puis revenu', async (o) => {
      const h = await o.page(), code = await o.creer(h), i = await o.page(); await o.entrer(i, code, 'Papi'); await o.robots(code, ['Léa', 'Zoé', 'Hugo']); o.pause(true); await o.lancer(h, 5);
      const id = await i.evaluate(() => App.partie.moi()); await o.clic(h, 'ui.ouvrir', 'menu'); await o.clic(h, 'ui.ouvrir', 'retirer'); await o.clic(h, 'menu.choisirRetirer', id); await o.voir(h, 'confirmer', true); await o.clic(h, 'menu.retirer', id);
      await o.ecran(i, 'arret-retire'); await o.voir(i, 'retire', true); await o.clic(i, 'accueil.debut'); await o.ecran(i, '^accueil$'); await o.clic(i, 'accueil.rejoindre'); await i.fill('#code', code.toLowerCase()); await o.clic(i, 'accueil.valider'); await i.waitForFunction(() => App.partie.etat === 'joue' && App.partie.pub); await o.voir(i, 'revenu');
    }),
    () => essai('F', 'deux onglets sur le même téléphone', async (o) => {
      const h = await o.page(), code = await o.creer(h), c = await o.contexte(), i = await o.page(c); await o.entrer(i, code, 'Papi'); await o.ecran(i, 'salon'); const j = await o.page(c, E.adresse + '#p=' + code);
      await o.ecran(j, 'salon'); await o.ecran(i, 'arret-ailleurs'); await o.voir(i, 'ailleurs'); await o.clic(i, 'accueil.revenir'); await o.ecran(i, 'salon'); await o.ecran(j, 'arret-ailleurs'); o.vrai(await h.evaluate(() => App.partie.pub.joueurs.length) === 2, 'joueur en double');
    }),
    () => essai('G', 'mauvais code, partie complète, arrivée en cours de manche', async (o) => {
      const h = await o.page(), code = await o.creer(h), i = await o.page(); await o.clic(i, 'accueil.rejoindre'); await i.fill('#nom', 'Papi'); await i.fill('#code', 'ab'); await o.clic(i, 'accueil.valider'); await o.texte(i, 'Le code a 5'); await o.voir(i, 'code-court');
      await i.fill('#code', 'ZZZZZ'); await o.clic(i, 'accueil.valider'); await o.texte(i, 'Partie introuvable'); const r = await o.robots(code, 'BCDEFGHIJKL'.split('').map((x) => 'Joueur ' + x)); o.pause(true);
      await h.waitForFunction(() => App.partie.pub.plein); await i.fill('#code', code); await o.clic(i, 'accueil.valider'); await o.texte(i, 'complète'); await o.voir(i, 'complete', true);
      await r[0].P.quitter(); await h.waitForFunction(() => !App.partie.pub.plein); await o.lancer(h, 11); await o.clic(i, 'accueil.valider'); await o.ecran(i, 'spectateur'); await o.voir(i, 'spectateur', true); await i.waitForFunction(() => App.partie.pub.joueurs.length === 12);
    }),
    () => essai('H', 'mémoire du téléphone abîmée, puis interdite', async (o) => {
      const c = await o.contexte(); await c.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('imposteur_data', '{abîmé'); localStorage.setItem('imposteur_partie', '[[['); localStorage.setItem('imposteur_theme', '<x>'); } });
      const h = await o.page(c); await o.voir(h, 'accueil-abime'); await o.creer(h); o.vrai(await h.evaluate(() => Object.keys(localStorage).some((k) => /illisible/.test(k))), 'données illisibles pas mises de côté');
      const c2 = await o.contexte(); await c2.addInitScript(() => { const non = () => { throw new DOMException('non', 'QuotaExceededError'); }; Storage.prototype.setItem = non; Storage.prototype.getItem = non; });
      const h2 = await o.page(c2); const code = await o.creer(h2); o.vrai(code.length === 5, 'pas de partie sans mémoire'); await o.voir(h2, 'sans-memoire');
    }),
    () => essai('I', 'jeu en ligne en panne à la création', async (o) => {
      E2.panne = true; const h = await o.page(null, E2.adresse, true); await o.clic(h, 'accueil.creer'); await h.fill('#nom', 'Jérémy'); await o.clic(h, 'accueil.valider'); await h.locator('.erreur').waitFor(); await o.voir(h, 'panne'); E2.panne = false; await o.clic(h, 'accueil.valider'); await o.ecran(h, 'salon');
    }),
    () => essai('J', 'imposteur démasqué : dernière chance', async (o) => {
      const h = await o.page(), code = await o.creer(h), i = await o.page(); await o.entrer(i, code, 'Papi'); await o.robots(code, ['Léa', 'Zoé']); o.pause(true); await h.waitForFunction(() => App.partie.pub.joueurs.length === 4);
      const id = await i.evaluate(() => App.partie.moi()); await h.evaluate((x) => { App.moteur.hasard = () => .9; App.moteur.melanger = (l) => (l.includes(x) ? [x].concat(l.filter((y) => y !== x)) : l.slice()); }, id); await h.evaluate(() => { App.actions['jeux.rejouer']('imposteur'); }); await o.ecran(h, 'cartes');
      o.vrai(await h.evaluate((x) => App.partie.S.imp.includes(x), id), 'essai mal préparé');
      const forcer = async (re) => { await h.evaluate(() => App.actions['manche.forcer'](App.moteur.repere(App.partie.S))); if (re) await o.ecran(h, re); }; for (let k = 0; k < 30 && await h.evaluate(() => App.partie.S.phase) !== 'vote'; k++) await forcer(); await o.ecran(h, 'vote'); await o.clic(h, 'manche.choisir', id); await o.clic(h, 'manche.voter'); await o.ecran(h, '^vote.*ok'); await forcer('devine');
      await o.ecran(i, 'devine1$'); await o.voir(i, 'devine', true); await o.voir(h, 'devine-attente', true); const mot = await h.evaluate(() => App.partie.S.mot); await o.clic(i, 'manche.choisir', mot); await o.clic(i, 'manche.deviner'); await o.ecran(i, 'resultat'); await o.voir(i, 'gagne-au-mot', true); o.vrai(await h.evaluate((x) => App.partie.S.gains[x], id) === 2, 'pas 2 points');
      await o.clic(h, 'ui.ouvrir', 'menu'); await o.clic(h, 'ui.ouvrir', 'quitter'); await o.clic(h, 'menu.quitter'); await o.ecran(h, '^accueil$'); await i.waitForFunction(() => App.partie.hote || App.partie.salon.meta.hote !== undefined); await i.waitForFunction(() => App.partie.pub.joueurs.filter((j) => j.la).length === 3, null, { timeout: 15000 }).catch(() => o.dire('organisateur parti : personne ne prend la suite'));
    }),
    () => essai('K', 'aide ouverte à la première carte d\'Imposteur, mode Questions', async (o) => {
      const h = await o.page(), code = await o.creer(h), i = await o.page(); await i.goto(E.adresse + '#p=' + code); await o.ecran(i, 'prenom'); await i.fill('#nom', 'Papi'); await o.clic(i, 'accueil.valider'); await o.ecran(i, 'salon');
      await o.robots(code, ['Léa', 'Zoé']); o.pause(true); await h.waitForFunction(() => App.partie.pub.joueurs.length === 4); await h.evaluate(() => App.actions['salon.forme']('questions')); await i.waitForFunction(() => App.partie.pub.forme === 'questions');
      await h.evaluate(() => { App.actions['jeux.rejouer']('imposteur'); }); await o.ecran(i, 'cartes'); await i.waitForFunction(() => App.fenetre === 'depart'); await o.clic(i, 'aide.page'); await o.clic(i, 'ui.close'); await i.waitForFunction(() => !App.fenetre); await o.carte(i); await o.voir(i, 'carte-accessible', true); o.vrai(await i.locator('.rappel').count() === 1, 'rappel absent');
      o.vrai(await h.locator('.rappel').count() === 0, 'rappel montré à qui n\'en veut pas'); await o.forcer(h); await o.ecran(i, 'indices'); await i.reload(); await o.ecran(i, 'indices'); o.vrai(!(await i.evaluate(() => App.fenetre)), 'l\'aide revient toute seule');
    }),
    () => essai('L', 'Téléphone dessiné : rechargement en plein dessin, réseau coupé à l\'envoi, temps écoulé, départ', async (o) => {
      const h = await o.page(), code = await o.creer(h), ci = await o.contexte(), i = await o.page(ci, null, true); await o.entrer(i, code, 'Papi'); await o.robots(code, ['Léa', 'Zoé']); await h.waitForFunction(() => App.partie.pub.joueurs.length === 4);
      const ecrire = async (p, t) => { await p.waitForSelector('#phrase'); await p.fill('#phrase', t); await o.clic(p, 'dessin.ecrire'); }, traits = (p) => p.evaluate(() => App.toile.traits.length);
      const gribouille = async (p) => { const b = await p.locator('#toile').boundingBox(); await p.mouse.move(b.x + 30, b.y + 30); await p.mouse.down(); await p.mouse.move(b.x + 150, b.y + 120, { steps: 6 }); await p.mouse.up(); };
      await h.evaluate(() => { App.actions['jeux.rejouer']('dessin'); }); await i.waitForSelector('#phrase'); await i.fill('#phrase', 'Une phrase pas finie'); await dodo(1500); o.vrai(await i.inputValue('#phrase') === 'Une phrase pas finie', 'la phrase en cours s\'efface quand les autres répondent');
      await ecrire(h, 'Un chat <img src=x onerror=alert(1)>'); await ecrire(i, 'Papi au ski'); await i.waitForSelector('#toile'); await h.waitForSelector('#toile'); await gribouille(i); await gribouille(i); o.vrai(await traits(i) === 2, 'deux traits');
      const avant = await i.evaluate(() => App.toile.le); await i.reload(); await i.waitForSelector('#toile'); await o.regler(i); o.vrai(await traits(i) === 2, 'dessin perdu au rechargement'); o.vrai(Math.abs(await i.evaluate(() => App.toile.le) - avant) < 5, 'le temps repart à zéro au rechargement'); await o.voir(i, 'dessin-retrouve');
      await ci.setOffline(true); await i.evaluate(() => { App.partie._flux.rouvrir(); App.toile.envoyer(); }); await o.texte(i, 'Ça partira au retour du réseau'); await dodo(700); o.vrai(!(await h.evaluate((x) => App.partie.pub.ont.includes(x), await i.evaluate(() => App.partie.moi()))), 'envoyé sans réseau ?'); await o.voir(i, 'dessin-hors-ligne'); await ci.setOffline(false);
      await h.waitForFunction((x) => App.partie.pub.ont.includes(x), await i.evaluate(() => App.partie.moi())); // le dessin repart seul
      await h.evaluate(() => { App.toile.le -= 95000; }); await dodo(900); o.vrai(await h.locator('#toile').count() === 1 && await h.evaluate(() => App.toile.chrono()) === '0:00', 'feuille vide : rien ne part à zéro'); await o.voir(h, 'temps-ecoule');
      const trop = await h.evaluate(() => { const t = document.querySelector('.consigne h1'), v = t.textContent, c = document.querySelector('.corps'); t.textContent = 'Une chenille de grands-parents dans la neige'; const d = c.scrollHeight - c.clientHeight, l = t.offsetHeight; t.textContent = v; return l < 40 ? 'une seule ligne' : d > 1 ? 'défile de ' + d + ' px' : ''; }); o.vrai(!trop, 'phrase longue à dessiner : ' + trop);
      await gribouille(h); await i.waitForSelector('#phrase'); // un trait après zéro : il part, puis l'étape suivante
      await ecrire(i, 'Je vois une ligne'); await h.waitForSelector('#phrase'); await h.reload(); await h.waitForSelector('#phrase'); await o.regler(h); await ecrire(h, 'Une pente'); await h.waitForSelector('#toile'); await gribouille(h); await o.clic(h, 'toile.envoyer'); await i.waitForSelector('#toile'); await gribouille(i); await o.clic(i, 'toile.envoyer');
      await i.waitForSelector('.album'); const tard = await o.page(); await o.entrer(tard, code, 'Tard'); await tard.waitForSelector('.album'); await o.voir(tard, 'album-en-retard'); await h.evaluate(() => { App.partie.quitter(); });
      await i.waitForFunction(() => App.partie.hote); o.vrai(await i.locator('.album').count() === 1, 'album perdu quand l\'organisateur part'); await o.voir(i, 'album-sans-organisateur'); o.vrai(!(await i.evaluate(() => document.querySelector('.album img'))), 'balise d\'un joueur affichée');
    })
  ];
  file.unshift(file.pop());
  await Promise.all(Array.from({ length: +val('ensemble', 4) }, async () => { while (file.length) await file.shift()(); }));
  try {
    const l = fs.readdirSync(dossier).filter((f) => /png$/.test(f)).sort(), c = await nav.newContext({ viewport: { width: 6 * 330, height: 620 } }), q = await c.newPage();
    for (let i = 0; i < l.length; i += 6) { await q.setContent('<body style="margin:0;display:flex;gap:6px;background:#888;font:12px sans-serif">' + l.slice(i, i + 6).map((f) => '<div>' + f + '<br><img style="width:324px" src="data:image/png;base64,' + fs.readFileSync(path.join(dossier, f)).toString('base64') + '"></div>').join('')); await q.screenshot({ path: path.join(dossier, 'planche-' + (i / 6 + 1) + '.png') }); }
  } catch (e) { console.log('planches : ' + e.message); }
  clearInterval(minuteur); await nav.close(); E.fermer(); E2.fermer();
  const rates = bilan.filter((x) => x).length; console.log(moteur, ':', bilan.length, 'essais,', rates, 'avec souci,', Math.round((Date.now() - t0) / 1000), 's ->', dossier); process.exit(rates ? 1 : 0);
})();
