/* Ramdam — ÉCRANS DES JEUX : choisir un jeu, puis un écran par jeu (App.JEU). Imposteur a les siens (manche.js, resultat.js).
   Nouveau jeu : son nom et ses règles dans App.FICHES, son écran dans App.JEU. */
window.App = window.App || {};
App.ecrans = App.ecrans || {}; App.fenetres = App.fenetres || {}; App.actions = App.actions || {};

App.FICHES = {
  imposteur: { nom: 'Imposteur', court: 'Un mot pour tous, sauf un.' },
  qui: { nom: 'Qui de nous ?', court: 'Désigne la bonne personne.', debut: 'Vote comme les autres : 1 point si tu es d\'accord avec le plus grand nombre.',
    regles: ['Une question s\'affiche : « Qui de nous finirait la bûche en cachette ? »', 'Chacun désigne quelqu\'un en secret. On peut se désigner soi-même.', 'La personne la plus désignée est dévoilée. 1 point pour tous ceux qui l\'ont choisie. Si personne n\'a deux voix, aucun point.'], plus: '8 questions, de 3 à 12 joueurs.' },
  debat: { nom: 'Le Débat', court: 'Choisis ton camp, puis convaincs.', debut: 'Fais changer les autres d\'avis : ton camp marque s\'il grossit.',
    regles: ['Une question s\'affiche. Chacun choisit son camp en secret.', 'On découvre les camps. Débattez à voix haute : chacun défend le sien.', 'On revote. Si un camp a gagné du monde, chacun de ses membres marque 1 point.'], plus: '6 débats, de 3 à 12 joueurs.' },
  pref: { nom: 'Tu préfères ?', court: 'Vote comme la majorité.', debut: 'Vote comme la majorité : 1 point si tu es dans le camp le plus nombreux.',
    regles: ['Deux choix s\'affichent. Vote en secret pour celui que la majorité va prendre.', 'On découvre les pourcentages. 1 point pour chaque personne du camp le plus nombreux.', 'Égalité : aucun point, et la question suivante vaut double.', 'De temps en temps : « Que voterait Max ? ». Max répond pour de vrai, les autres devinent. Max marque aussi si la moitié des autres au moins a trouvé.'], plus: '10 questions, de 3 à 12 joueurs.' },
  onde: { nom: 'Même longueur d\'onde', court: 'Un indice, un curseur.', debut: 'Plus le curseur est près de la cible, plus ça rapporte : 4, 3 ou 2 points.',
    regles: ['Une personne voit une cible cachée entre deux contraires, par exemple entre « Froid » et « Chaud ».', 'Elle donne un seul indice à voix haute. Pour une cible presque tout à droite : « un volcan ».', 'Les autres placent leur curseur. Tout près de la cible : 4 points, puis 3, puis 2.', 'La personne qui a donné l\'indice marque la moyenne des autres.'], plus: 'De 2 à 12 joueurs. À deux, vous jouez ensemble : 6 manches, 24 points à atteindre.' },
  connais: { nom: 'Tu me connais ?', court: 'Devine ce que l\'autre répond.', debut: 'L\'un répond pour de vrai, l\'autre devine. Puis on échange.',
    regles: ['Une question porte sur l\'un de vous deux.', 'Cette personne répond pour de vrai. L\'autre devine sa réponse, en secret.', 'On compare, puis on échange les rôles.'], plus: '10 questions, à deux. Un score commun : le vrai jeu, c\'est la discussion qui suit.' },
  meme: { nom: 'Même mot', court: 'Écrivez le même mot sans parler.', debut: 'But du jeu : finir par écrire le même mot, sans se parler.',
    regles: ['Chacun écrit un mot, n\'importe lequel. On dévoile les deux.', 'Chacun cherche alors, sans parler, le mot qui relie ces deux-là. Avec « plage » et « neige » : « vacances » ?', 'On recommence avec les deux nouveaux mots, jusqu\'à écrire le même. Majuscules, accents et petites fautes ne comptent pas.', 'Un mot déjà joué ne peut pas resservir.'], plus: 'À deux, en 12 essais au plus.' },
  mimes: { nom: 'Mimes', court: 'Fais deviner sans un mot.', debut: 'Pas un mot, pas un bruit : seulement des gestes. Qui trouve gagne 2 points.',
    regles: ['Une personne reçoit un mot en secret sur son téléphone.', 'Elle le mime, sans parler ni faire de bruit. Les autres devinent à voix haute.', 'Elle touche le nom de la première personne qui a trouvé : 2 points pour elle, 1 pour le mime.'], plus: 'De 3 à 12 joueurs, chacun mime à son tour.' },
  bac: { nom: 'Petit bac', court: 'Une lettre, quatre mots.', debut: 'Trouve des mots que les autres n\'auront pas : 2 points s\'ils sont uniques.',
    regles: ['Une lettre et quatre catégories s\'affichent sur tous les téléphones.', 'Chacun écrit un mot par catégorie qui commence par cette lettre. Tu as 90 secondes.', 'On vérifie ensemble. L\'organisateur peut toucher un mot pour le refuser.', 'Mot valable et unique : 2 points. Trouvé par plusieurs, même écrit un peu autrement : 1 point.'], plus: '3 lettres, de 2 à 12 joueurs.' }
};
App.nomJeu = (k) => (App.FICHES[k] || {}).nom || '';
App.pourCombien = (k) => { const J = App.JEUX[k]; return J.max === J.min ? 'à deux' : 'de ' + J.min + ' à ' + J.max; };

/* ---------- Choisir un jeu ---------- */
/* Bouton de l'organisateur, au salon et entre deux jeux. */
App.boutonJeu = function (p, suite) {
  const la = p.joueurs.filter((j) => j.la).length;
  if (la < App.table.MIN) return App.B('jeux.voter', 'Encore 1 joueur', { c: 'btn-primary', x: true, k: 'jeu' });
  if (p.choisit === 'moi') return App.B('ui.ouvrir', suite ? 'Choisir le jeu suivant' : 'Choisir un jeu', { c: 'btn-primary', a: 'jeux', k: 'jeu' });
  if (p.choisit === 'hasard') return App.B('jeux.hasard', suite ? 'Jeu suivant, au hasard' : 'Jeu au hasard', { c: 'btn-primary', k: 'jeu' });
  if (p.choisit === 'programme') {
    const pr = p.prog, k = pr && pr.i < pr.l.length ? pr.l[pr.i] : '';
    return App.B('jeux.programme', k ? (pr.i ? 'Suite' : 'Programme') + ' : ' + App.nomJeu(k) + ' (' + (pr.i + 1) + '/' + pr.l.length + ')' : pr ? 'Nouveau programme' : 'Lancer le programme', { c: 'btn-primary', k: 'jeu' });
  }
  return App.B('jeux.voter', suite ? 'Voter pour le jeu suivant' : 'Voter pour un jeu', { c: 'btn-primary', k: 'jeu' });
};
/* Bas d'écran quand un jeu est fini. */
App.piedFin = function (p) {
  const P = App.partie;
  if (!P.hote) return '<p class="doux centre">' + App.ui.esc(App.vraiNom(P.hoteId())) + ' lance la suite.</p>';
  return App.boutonJeu(p, true) + '<div class="deux" data-k="fin2">' + App.B('jeux.rejouer', 'Rejouer', { a: p.jeu, k: 're' }) + App.B('jeux.salon', 'Salon', { k: 'sal', l: 'Retour au salon' }) + '</div>';
};
App.ICONE_JEU = { imposteur: 'venetian-mask', qui: 'users', debat: 'flag', pref: 'scale', onde: 'waves', connais: 'heart', meme: 'equal', dessin: 'pencil', mimes: 'hand', bac: 'type' };
App.badge = (k, c) => (App.ICONE_JEU[k] ? '<i class="badge j-' + k + (c ? ' ' + c : '') + '" aria-hidden="true">' + App.icon(App.ICONE_JEU[k]) + '</i>' : '');
App.ligneJeu = (k) => App.badge(k) + '<span><b>' + App.nomJeu(k) + '</b><small>' + App.FICHES[k].court + '</small></span>';
App.fenetres.jeux = function () {
  const P = App.partie; if (P.etat !== 'joue' || !P.hote || !P.S || !App.table.libre(P.S)) return '';
  const ici = App.table.ici(P.S), non = App.table.liste().filter((k) => ici.indexOf(k) < 0);
  return App.tete('À quoi on joue ?') + '<div class="groupe jeux">' + ici.map((k) => App.B('jeux.lancer', '', { c: 'ligne', a: k, k, html: App.ligneJeu(k) + App.icon('chevron-right') })).join('') + '</div>'
    + (non.length ? '<p class="doux petit">Pas possible maintenant : ' + non.map((k) => App.nomJeu(k) + ' (' + (App.table.possibles(P.S.joueurs.filter((j) => j.la).length).indexOf(k) >= 0 ? 'aucun thème choisi' : App.pourCombien(k)) + ')').join(', ') + '.</p>' : '');
};
App.actions['jeux.voter'] = () => App.partie.commander((m, S) => App.table.voter(S));
App.actions['jeux.programme'] = () => App.partie.commander((m, S) => App.table.programme(S));
App.actions['jeux.hasard'] = () => App.partie.commander((m, S) => App.table.hasard(S));
App.actions['jeux.lancer'] = (k) => { App.fermer(); App.partie.commander((m, S) => App.table.prendre(S, k)); }; // choisi dans la liste
App.actions['jeux.rejouer'] = (k) => { App.fermer(); App.partie.commander((m, S) => App.table.lancer(S, k)); }; // part tout de suite
App.actions['jeux.salon'] = () => App.partie.commander((m, S) => App.table.libre(S) && App.table.salon(S));
App.actions['jeux.regles'] = (k) => App.ouvrir('regles', k);
App.actions['jeux.repondre'] = (r) => { const a = App.sel.l[0]; if (a !== undefined && +r === App.partie.pub.r) App.partie.jouer({ a: ['connais', 'debat', 'pref'].indexOf(App.partie.pub.jeu) >= 0 ? +a : a }); };

/* Ma réponse à cette question est-elle partie ? */
App.repondu = (p) => p.ont.indexOf(App.partie.moi()) >= 0 || App.partie.mien.a !== undefined;
App.resteA = (p) => p.doit.filter((id) => p.ont.indexOf(id) < 0 && !(id === App.partie.moi() && App.repondu(p)));
App.ecrans.choix = function (p) {
  const haut = '<span>Prochain jeu</span>' + App.boutonInfo() + App.boutonMenu(), id = 'choix' + p.r;
  if (App.repondu(p)) return {
    id: id + 'a', haut, corps: '<div class="titre"><h1>C\'est noté</h1><p class="doux">En cas d\'égalité, le hasard décide.</p></div>' + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: App.forcer('Compter sans attendre')
  };
  App.nbChoix = 1; const s = App.selection(id, p.x.l);
  return {
    id, haut, corps: '<h1 class="centre">À quoi on joue ?</h1>' + App.dejaOnt(p) + '<div class="choix jeux">' + p.x.l.map((k) => App.B('manche.choisir', '', { c: 'choisir', a: k, k, p: s.indexOf(k) >= 0, html: App.ligneJeu(k) + App.icon('check') })).join('') + '</div>',
    pied: App.B('jeux.repondre', 'Voter', { c: 'btn-primary', a: p.r, x: !s.length, k: 'ok' }) + App.forcer('Compter sans attendre')
  };
};

/* ---------- Pendant un jeu ---------- */
App.hautJeu = (p) => '<span class="nomjeu">' + App.badge(p.jeu, 'mini') + App.nomJeu(p.jeu) + (p.x.tot && p.x.e !== 'fin' ? ' · ' + p.x.n + '/' + p.x.tot : '') + '</span>' + App.boutonInfo() + App.boutonMenu();
App.rappelJeu = (p) => (p.x.n === 1 ? '<p class="rappel" data-k="rappel">' + App.icon('lightbulb') + '<span>' + App.fin(App.FICHES[p.jeu].debut) + '</span></p>' : '');
App.suivantJeu = (p, dernier) => (App.partie.hote ? App.forcer(p.x.n >= p.x.tot ? dernier : 'Suivant', 'btn-primary') : '<p class="doux centre">' + App.ui.esc(App.vraiNom(App.partie.hoteId())) + ' passe à la suite.</p>');
App.ecrans.jeu = (p) => Object.assign({ haut: App.hautJeu(p) }, App.JEU[p.jeu](p, p.x, 'jeu' + p.r + p.x.e));
App.gainsJeu = (p, g, ini) => { const l = p.ordre.filter((id) => g[id] != null).sort((a, b) => g[b] - g[a]); return '<ul class="gains' + (l.length > 8 ? ' nombreux' : '') + '" aria-label="Points">' + l.map((id) => '<li data-k="' + App.ui.esc(id) + '"' + (g[id] ? '' : ' class="zero"') + '><span>' + (ini && ini[id] ? '<i class="ini">' + App.ui.esc(ini[id]) + '</i>' : '') + App.ui.esc(App.nomDe(id)) + '</span><b>' + App.points(g[id], true) + '</b></li>').join('') + '</ul>'; };
/* « de Emma » → « d'Emma », « que Emma » → « qu'Emma ». Le nom n'est pas encore protégé : passer le résultat dans esc(). */
App.avecNom = (q, nom) => { const v = /^[aeiouy]/i.test(nom.normalize('NFD')); return q.replace(/\b([dD]|[qQ]u)e \{n\}/g, (_, d) => (v ? d + '\'' : d + 'e ') + nom).split('{n}').join(nom); };

/* Tu me connais ? : la personne concernée lit « tu », l'autre lit son prénom ; « l'autre » et {m} = le deuxième prénom.
   Une question maison, sans version « tu », garde le prénom. */
App.lireConnais = (x, aMoi, nom, autre) => {
  const t = aMoi && App.TU[x.q] ? App.TU[x.q].split('|') : [], nommer = (s) => App.avecNom(App.avecNom(s, nom).replace(/\{m\}|l'autre(?! côté)/gi, '{n}'), autre);
  return { q: nommer(t[0] || x.q), o: (t.length > 1 ? t.slice(1) : x.o).map((o) => (!aMoi && o === 'Moi' ? nom : nommer(o))) };
};

/* Deux lettres par personne, jamais deux fois les mêmes à la même table : « Marie-Christine » → MC, « Papi » → Pa. */
App.initiales = function (joueurs) {
  const vues = {}, r = {};
  joueurs.forEach((j) => {
    const m = j.nom.split(/[\s\-']+/).filter(Boolean), l = Array.from(j.nom.trim());
    let t = m.length > 1 ? Array.from(m[0])[0].toUpperCase() + Array.from(m[1])[0].toUpperCase() : (l[0] || '?').toUpperCase() + (l[1] || '').toLowerCase();
    for (let n = 2; vues[t]; n++) t = (l[0] || '?').toUpperCase() + n;
    vues[t] = 1; r[j.id] = t;
  });
  return r;
};
/* La barre entre deux contraires. cible < 0 : cachée. Les curseurs sont empilés quand ils se touchent. */
App.barre = function (x, cible, places, moi) {
  const X = (v) => 10 + 3 * v, e = App.ui.esc, ini = places ? App.initiales(App.partie.pub.joueurs) : {}, rangs = [];
  const jetons = Object.keys(places || {}).sort((a, b) => places[a] - places[b]).map((id) => {
    const px = X(places[id]), cx = Math.max(13, Math.min(307, px)); let r = 0; while (r < rangs.length && cx - rangs[r] < 27) r++;
    rangs[r] = cx; return { id, px, cx, r };
  });
  const haut = jetons.length ? 8 + 27 * rangs.length : 16, cy = (j) => haut - 17 - 27 * j.r;
  const Z = App.JEUX.onde.ZONES[x.niv || 2];
  const zone = (d, c) => { const a = Math.max(0, cible - d), b = Math.min(100, cible + d); return '<rect class="' + c + '" x="' + X(a) + '" y="' + haut + '" width="' + 3 * (b - a) + '" height="36"/>'; };
  const qui = (j) => (j.id === moi ? 'moi' : 'autre');
  return '<div class="onde"><svg viewBox="0 0 320 ' + (haut + 44) + '" role="img" aria-label="' + (cible < 0 ? 'Cible cachée' : 'Cible à ' + cible + ' sur 100') + '"><rect class="fond" x="10" y="' + haut + '" width="300" height="36" rx="8"/>'
    + (cible < 0 ? '' : zone(Z[2], 'z2') + zone(Z[1], 'z3') + zone(Z[0], 'z4'))
    + jetons.map((j) => '<path class="' + qui(j) + '" d="M' + j.cx + ' ' + cy(j) + 'L' + j.px + ' ' + haut + 'V' + (haut + 42) + '"/>').join('')
    + jetons.map((j) => '<g class="jeton ' + qui(j) + '"><circle cx="' + j.cx + '" cy="' + cy(j) + '" r="12.5"/><text x="' + j.cx + '" y="' + (cy(j) + 4.5) + '">' + e(ini[j.id] || '?') + '</text></g>').join('')
    + '</svg><div class="bouts"><span>' + e(x.g) + '</span><span>' + e(x.d) + '</span></div></div>';
};
App.voirCible = 0; // n° de la question dont la cible est affichée
App.actions['jeux.cible'] = (r) => { App.voirCible = App.voirCible === +r ? 0 : +r; App.render(); };
App.actions['jeux.placer'] = (r) => { const c = document.getElementById('curseur'); if (c && +r === App.partie.pub.r) App.partie.jouer({ a: Math.max(0, Math.min(100, Math.round(+c.value))) }); };
App.actions['jeux.ecrire'] = (r) => {
  const c = document.getElementById('motJeu'), p = App.partie.pub; if (!c || +r !== p.r) return;
  const M = App.JEUX.meme, m = c.value.replace(/\s+/g, ' ').trim(), k = M.cle(m);
  if (!k) return App.ui.toast('Écris un mot');
  if (p.x.mots.some((l) => l.some((y) => App.pareil(y, m)))) return App.ui.toast('Ce mot a déjà servi');
  c.blur(); App.partie.jouer({ a: m });
};

App.actions['jeux.deuxmots'] = () => App.partie.commander((m, S) => App.table.libre(S) ? false : S.jeu === 'meme' && App.JEUX.meme.tirer(S));
App.actions['jeux.mime'] = (r) => { const a = App.sel.l[0]; if (a !== undefined && +r === App.partie.pub.r) App.partie.jouer({ a }); };
App.actions['jeux.refuser'] = (c) => App.partie.commander((m, S) => App.table.libre(S) ? false : S.jeu === 'bac' && App.JEUX.bac.refuser(S, c));
/* Petit bac : le temps court sur chaque téléphone ; à zéro, ce qui est écrit part tout seul. */
App.bac = { cle: '', fin: 0 };
App.actions['jeux.bac'] = (r) => {
  const p = App.partie.pub, l = Array.from(document.querySelectorAll('.bac input')); if (!p || p.jeu !== 'bac' || +r !== p.r || !l.length) return;
  document.activeElement.blur(); App.partie.jouer({ a: l.map((c) => c.value.replace(/\s+/g, ' ').trim().slice(0, 20)) });
};
App.bacReste = () => Math.max(0, Math.ceil((App.bac.fin - Date.now()) / 1000));
if (typeof document !== 'undefined') setInterval(() => {
  const el = document.getElementById('bacTemps'); if (!el) return;
  const s = App.bacReste(); el.textContent = s + ' s';
  if (!s) App.actions['jeux.bac'](el.dataset.r);
}, 500);

/* Avant de répondre : on voit déjà qui a fini. */
App.dejaOnt = (p) => {
  const l = p.ont.filter((i) => i !== App.partie.moi()).map(App.vraiNom); if (!l.length) return '';
  return '<p class="dejaont" data-k="deja" role="status">' + App.icon('check') + '<span>' + App.ui.esc(l.length > 3 ? l.length + ' personnes ont déjà répondu' : App.liste(l) + (l.length > 1 ? ' ont' : ' a') + ' déjà répondu') + '</span></p>';
};

App.JEU = {
  mimes(p, x, id) {
    const P = App.partie, moi = P.moi(), e = App.ui.esc, nom = App.vraiNom(x.guide);
    if (x.e === 'b') return {
      id, son: 'revele', corps: '<div class="titre"><p class="doux">Il fallait mimer</p><h1>' + App.fin(x.mot) + '</h1><p>' + (x.trouve ? e(App.vraiNom(x.trouve)) + ' a trouvé !' : 'Personne n\'a trouvé.') + '</p></div>' + App.gainsJeu(p, x.gains), pied: App.suivantJeu(p, 'Voir le classement')
    };
    if (x.guide !== moi) return { id, corps: '<div class="titre"><h1>' + e(nom) + ' mime</h1><p class="doux">Regardez bien et devinez à voix haute !</p></div>' + App.rappelJeu(p), pied: App.forcer('Passer ce mime') };
    if (App.repondu(p)) return { id: id + 'a', corps: '<div class="titre"><h1>C\'est noté</h1></div>' };
    const mot = P.carte && P.carte.x != null ? P.carte.x : '', vu = App.voirCible === p.r && mot;
    const la = p.ordre.filter((i) => i !== moi && p.joueurs.some((j) => j.id === i && j.la)).concat('-');
    App.nbChoix = 1; const s = App.selection(id, la);
    return {
      id, c: 'a-toi' + (la.length > 6 ? ' serre' : ''), corps: '<div class="titre"><h1>À toi de mimer</h1><p class="doux">' + (vu ? 'Sans parler ! Ensuite, touche qui a trouvé.' : 'Regarde ton mot en cachette.') + '</p></div>'
        + (vu ? '<div class="mot"><strong>' + e(mot) + '</strong></div>' : '') + App.B('jeux.cible', vu ? 'Cacher le mot' : 'Voir le mot', { c: vu ? 'btn-discret' : 'btn-primary', a: p.r, i: 'eye', x: !mot, k: 'cible' })
        + App.listeChoix(la, s, (i) => (i === '-' ? 'Personne' : App.nomDe(i))),
      pied: App.B('jeux.mime', 'Valider', { c: 'btn-primary', a: p.r, x: !s.length, k: 'ok' })
    };
  },

  bac(p, x, id) {
    const P = App.partie, moi = P.moi(), e = App.ui.esc, J = App.JEUX.bac;
    if (x.e === 'q') {
      const lettre = '<div class="titre"><p class="doux">La lettre</p><h1 class="grand-score">' + e(x.l) + '</h1></div>';
      if (App.repondu(p)) return { id: id + 'a', corps: lettre + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: App.forcer('Vérifier sans attendre') };
      const cle = P.code + p.r; if (App.bac.cle !== cle) { App.bac.cle = cle; App.bac.fin = Date.now() + 1000 * J.DUREE[x.niv]; }
      return {
        id, son: 'cartes', c: 'en-haut bac', corps: '<p class="centre">Lettre <b class="lettre">' + e(x.l) + '</b> · <span id="bacTemps" data-r="' + p.r + '" data-k="t">' + App.bacReste() + ' s</span></p>'
          + '<div class="champs' + (x.cats.length > 4 ? ' deux' : '') + '">' + x.cats.map((c, i) => '<div data-k="c' + p.r + '-' + i + '"><label for="bac' + i + '">' + e(c) + '</label><input type="text" id="bac' + i + '" maxlength="20" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="next"></div>').join('') + '</div>'
          + App.dejaOnt(p) + App.B('jeux.bac', 'J\'ai fini', { c: 'btn-primary', a: p.r, k: 'ok' }) + App.rappelJeu(p)
      };
    }
    if (x.e === 'v') {
      const k = x.k, l = p.ordre.filter((i) => x.mots[i]), points = J.points(x, k, l);
      return {
        id, son: 'revele', corps: '<div class="titre"><p class="doux">' + e(x.l) + ' · ' + (k + 1) + '/' + x.cats.length + '</p><h1>' + e(x.cats[k]) + '</h1>' + (P.hote ? '<p class="doux petit">Touche un mot pour le refuser.</p>' : '') + '</div>'
          + '<div class="bacmots' + (l.length > 6 ? ' nombreux' : '') + '">' + l.map((i) => { const pts = points[i], html = '<small>' + e(App.nomDe(i)) + '</small><span>' + e(x.mots[i][k] || '—') + '</span><b>' + pts + '</b>';
            return P.hote && J.bon(x.l, x.mots[i][k]) ? App.B('jeux.refuser', '', { c: 'bacmot' + (pts ? '' : ' non'), a: i + ':' + k, k: i, html }) : '<div class="bacmot' + (pts ? '' : ' non') + '" data-k="' + e(i) + '">' + html + '</div>'; }).join('') + '</div>',
        pied: P.hote ? App.forcer(k + 1 < x.cats.length ? 'Catégorie suivante' : 'Compter les points', 'btn-primary') : '<p class="doux centre">' + e(App.vraiNom(P.hoteId())) + ' passe à la suite.</p>'
      };
    }
    return { id, son: 'resultat', corps: '<div class="titre"><p class="doux">Lettre ' + e(x.l) + '</p><h1>' + (x.gains[moi] != null ? App.points(x.gains[moi], true) + (x.gains[moi] > 1 ? ' points' : ' point') : 'Les points') + '</h1></div>' + App.gainsJeu(p, x.gains), pied: App.suivantJeu(p, 'Voir le classement') };
  },

  qui(p, x, id) {
    const e = App.ui.esc, q = '<div class="titre"><p class="doux">Qui de nous…</p><h1>' + App.fin(x.q) + '</h1></div>', la = p.ordre.filter((i) => p.joueurs.some((j) => j.id === i && j.la));
    if (x.e === 'b') return {
      id, son: 'revele', corps: q + '<h2 class="coupable centre">' + (x.haut.length ? e(App.liste(x.haut.map(App.vraiNom))) : 'Chacun son avis') + '</h2>'
        + '<ul class="pastilles">' + Object.keys(x.voix).sort((a, b) => x.voix[b] - x.voix[a]).map((i) => '<li>' + e(App.vraiNom(i)) + ' : ' + x.voix[i] + ' voix' + '</li>').join('') + '</ul>'
        + '<p class="centre doux">' + (x.gains[App.partie.moi()] ? 'Bien vu : 1 point pour toi.' : x.haut.length ? 'Pas de point pour toi cette fois.' : 'Personne n\'a deux voix : aucun point.') + '</p>', pied: App.suivantJeu(p, 'Voir le classement')
    };
    if (App.repondu(p)) return { id: id + 'a', corps: q + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: App.forcer('Compter sans attendre') };
    App.nbChoix = 1; const s = App.selection(id, la);
    return { id, son: 'cartes', c: la.length > 6 ? 'serre' : '', corps: q + App.dejaOnt(p) + App.rappelJeu(p) + App.listeChoix(la, s, App.nomDe), pied: App.B('jeux.repondre', 'Valider', { c: 'btn-primary', a: p.r, x: !s.length, k: 'ok' }) + (p.ont.length ? App.forcer('Compter sans attendre') : '') };
  },

  debat(p, x, id) {
    const e = App.ui.esc, q = '<h1 class="centre">' + App.fin(x.q) + '</h1>';
    const camps = (c) => '<div class="paire">' + [0, 1].map((k) => { const l = p.ordre.filter((i) => c[i] === k); return '<div class="mot"><small>' + e(x.o[k] || '') + ' · ' + l.length + '</small><p>' + (l.length ? e(App.liste(l.map(App.vraiNom))) : 'Personne') + '</p></div>'; }).join('') + '</div>';
    if (x.e === 'd') return { id, son: 'revele', corps: q + camps(x.camps) + '<p class="centre doux">À vous de débattre ! Ensuite, on revote.</p>', pied: App.partie.hote ? App.forcer('Revoter', 'btn-primary') : '<p class="doux centre">' + e(App.vraiNom(App.partie.hoteId())) + ' lance le second vote.</p>' };
    if (x.e === 'b') {
      const n = p.ordre.filter((i) => x.camps[i] !== undefined && x.avant[i] !== undefined && x.camps[i] !== x.avant[i]).length;
      return { id, son: 'resultat', corps: q + camps(x.camps) + '<p class="centre">' + (n ? App.s(n, 'personne') + (n > 1 ? ' ont changé' : ' a changé') + ' de camp.' : 'Personne n\'a bougé. Têtus !') + '</p>' + (x.gains[App.partie.moi()] ? '<p class="centre doux">1 point pour toi.</p>' : ''), pied: App.suivantJeu(p, 'Voir le classement') };
    }
    if (App.repondu(p)) return { id: id + 'a', corps: q + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: App.forcer('Compter sans attendre') };
    App.nbChoix = 1; const l = ['0', '1'], s = App.selection(id, l);
    return { id, son: 'cartes', corps: '<div class="titre"><p class="doux">' + (x.e === 'r' ? 'Après le débat, ton camp ?' : 'Choisis ton camp') + '</p>' + q + '</div>' + App.dejaOnt(p) + App.rappelJeu(p) + App.listeChoix(l, s, (i) => x.o[+i]), pied: App.B('jeux.repondre', 'Valider', { c: 'btn-primary', a: p.r, x: !s.length, k: 'ok' }) + (p.ont.length ? App.forcer('Compter sans attendre') : '') };
  },

  pref(p, x, id) {
    const moi = App.partie.moi(), e = App.ui.esc, nom = x.sujet ? App.vraiNom(x.sujet) : '', aMoi = x.sujet === moi, o = (k) => App.fin(x.o[k] || '');
    const double = x.mise > 1 ? '<p class="centre"><b class="double">Compte double</b></p>' : '';
    if (x.e === 'b') {
      const l = [0, 1].map((k) => p.ordre.filter((i) => i !== x.sujet && x.camps[i] === k)), n = l[0].length + l[1].length, a = n ? Math.round(100 * l[0].length / n) : 0, pc = [a, n ? 100 - a : 0], g = x.gains[moi];
      const titre = x.sujet ? (x.haut < 0 ? e(nom) + ' n\'a pas répondu' : (aMoi ? 'Tu as choisi' : e(nom) + ' a choisi') + ' : ' + o(x.haut)) : x.haut < 0 ? (n ? 'Égalité !' : 'Personne n\'a voté') : pc[x.haut] === 100 ? 'Tous d\'accord !' : 'La majorité a parlé';
      const bilan = g ? '+' + g + (g > 1 ? ' points' : ' point') + ' pour toi.' : x.haut < 0 ? 'Aucun point.' + (x.sujet || x.n >= x.tot ? '' : ' La prochaine compte double.') : g === 0 ? 'Pas de point pour toi cette fois.' : '';
      return {
        id, son: 'revele', corps: '<div class="titre"><p class="doux">' + (x.q ? App.fin(x.q) : x.sujet ? 'Ce que la table a deviné' : 'Tu préfères…') + '</p><h1>' + titre + '</h1></div>'
          + (n ? '<svg class="partage" viewBox="0 0 100 10" preserveAspectRatio="none" role="img" aria-label="' + pc[0] + ' % contre ' + pc[1] + ' %"><rect class="cote1" width="100" height="10"/><rect class="cote0" width="' + pc[0] + '" height="10"/></svg>' : '')
          + '<div class="paire pref">' + [0, 1].map((k) => '<div class="mot cote' + k + (x.haut === k ? ' gagne' : '') + '"><strong>' + pc[k] + ' %</strong><b>' + o(k) + '</b><p>' + (l[k].length ? e(App.liste(l[k].map(App.vraiNom))) : 'Personne') + '</p></div>').join('') + '</div>'
          + '<p class="centre doux">' + bilan + '</p>', pied: App.suivantJeu(p, 'Voir le classement')
      };
    }
    const q = '<div class="titre"><p class="doux">' + (!x.sujet ? 'Vote comme la majorité' : aMoi ? 'Réponds pour de vrai, les autres devinent' : 'Vote comme ' + e(nom)) + '</p><h1>' + (x.q ? App.fin(x.q) : !x.sujet ? 'Tu préfères…' : aMoi ? 'Et toi, tu préfères…' : 'Que voterait ' + e(nom) + ' ?') + '</h1>' + double + '</div>';
    if (App.repondu(p)) return { id: id + 'a', corps: q + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: App.forcer('Compter sans attendre') };
    App.nbChoix = 1; const l = ['0', '1'], s = App.selection(id, l);
    return { id, son: 'cartes', c: aMoi ? 'a-toi' : '', corps: q + App.dejaOnt(p) + App.rappelJeu(p) + App.listeChoix(l, s, (i) => x.o[+i]), pied: App.B('jeux.repondre', 'Valider', { c: 'btn-primary', a: p.r, x: !s.length, k: 'ok' }) + (p.ont.length ? App.forcer('Compter sans attendre') : '') };
  },

  onde(p, x, id) {
    const P = App.partie, moi = P.moi(), e = App.ui.esc;
    if (x.e === 'fin') return { id, son: 'fin', corps: '<div class="titre"><p class="doux">Votre score</p><h1 class="grand-score">' + x.total + ' sur ' + 4 * x.tot + '</h1><p>' + (x.total >= 3 * x.tot ? 'Vous pensez pareil. C\'en est inquiétant.' : x.total >= 1.8 * x.tot ? 'Belle entente, avec un peu de friture.' : 'Deux planètes différentes, mais ça a du charme.') + '</p></div>', pied: App.piedFin(p) };
    if (x.e === 'b') return {
      id, son: 'revele', corps: '<div class="titre"><p class="doux">' + (x.guide === moi ? 'Ton indice' : e(App.avecNom('L\'indice de {n}', App.vraiNom(x.guide)))) + '</p><h1>' + (x.coop ? App.points(Object.keys(x.gains).reduce((n, i) => n + x.gains[i], 0), true) + (Object.keys(x.gains).some((i) => x.gains[i]) ? ' points' : ' point') : 'La cible était là') + '</h1></div>'
        + App.barre(x, x.cible, x.places, moi) + (x.coop ? '<p class="centre doux">Total : ' + x.total + ' sur ' + 4 * x.tot + '</p>' : App.gainsJeu(p, x.gains, App.initiales(p.joueurs))), pied: App.suivantJeu(p, x.coop ? 'Voir le score' : 'Voir le classement')
    };
    if (x.guide === moi) {
      const c = P.carte && P.carte.x != null ? P.carte.x : -1, vu = App.voirCible === p.r && c >= 0;
      return {
        id, c: 'a-toi', corps: '<div class="titre"><h1>À toi de faire deviner</h1><p class="doux">Regarde la cible en cachette. Puis dis un seul indice, à voix haute, qui se place juste là.</p></div>' + App.barre(x, vu ? c : -1) + App.rappelJeu(p) + (p.ont.length ? App.attente(App.resteA(p)) : ''),
        pied: App.B('jeux.cible', vu ? 'Cacher la cible' : 'Voir la cible', { c: vu ? 'btn-secondary' : 'btn-primary', a: p.r, i: 'eye', x: c < 0, k: 'cible' }) + (p.ont.length ? App.forcer('Compter sans attendre') : '')
      };
    }
    if (App.repondu(p)) return { id: id + 'a', corps: '<div class="titre"><h1>Curseur placé</h1></div>' + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: App.forcer('Compter sans attendre') };
    return {
      id, corps: '<div class="titre"><h1>' + App.ui.esc(App.avecNom('Écoute l\'indice de {n}', App.vraiNom(x.guide))) + '</h1><p class="doux">Puis place le curseur là où il va, entre les deux.</p></div>'
        + '<div class="onde" data-k="o' + p.r + '"><input type="range" id="curseur" min="0" max="100" step="1" value="50" aria-label="' + App.ui.esc('De ' + x.g + ' à ' + x.d) + '"><div class="bouts"><span>' + App.ui.esc(x.g) + '</span><span>' + App.ui.esc(x.d) + '</span></div></div>' + App.dejaOnt(p) + App.rappelJeu(p),
      pied: App.B('jeux.placer', 'Valider', { c: 'btn-primary', a: p.r, k: 'ok' }) + (p.ont.length ? App.forcer('Compter sans attendre') : '')
    };
  },

  connais(p, x, id) {
    const moi = App.partie.moi(), e = App.ui.esc, nom = App.vraiNom(x.sujet), lu = App.lireConnais(x, moi === x.sujet, nom, App.vraiNom(p.ordre.find((i) => i !== x.sujet))), q = '<h1 class="centre">' + App.fin(lu.q) + '</h1>', juste = x.vrai === x.dit;
    if (x.e === 'fin') return { id, son: 'fin', corps: '<div class="titre"><p class="doux">Votre score</p><h1 class="grand-score">' + x.total + ' sur ' + x.tot + '</h1><p>' + (x.total >= 8 ? 'Plus aucun secret entre vous.' : x.total >= 5 ? 'Vous vous connaissez bien, avec encore des surprises.' : 'Il vous reste plein de choses à vous raconter.') + '</p></div>', pied: App.piedFin(p) };
    if (x.e === 'b') return {
      id, son: juste ? 'resultat' : 'revele', corps: q + '<div class="mot"><small>' + (x.sujet === moi ? 'Ta réponse' : e(App.avecNom('La réponse de {n}', nom))) + '</small><strong>' + e(lu.o[x.vrai] || '') + '</strong></div><p class="centre">' + (juste ? 'Bien deviné !' : (x.sujet === moi ? e(App.vraiNom(p.ordre.find((i) => i !== moi))) + ' avait dit : ' : 'Raté, tu avais dit : ') + e(lu.o[x.dit] || '')) + '</p><p class="doux centre petit">' + x.total + ' sur ' + x.n + ' pour l\'instant</p>', pied: App.suivantJeu(p, 'Voir le score')
    };
    const sur = '<p class="doux centre">' + (x.sujet === moi ? 'Réponds pour de vrai' : 'Que va répondre ' + e(nom) + ' ?') + '</p>';
    if (App.repondu(p)) return { id: id + 'a', corps: q + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)) };
    App.nbChoix = 1; const l = x.o.map((_, i) => String(i)), s = App.selection(id, l);
    return { id, son: 'cartes', corps: '<div class="titre">' + sur + q + '</div>' + App.dejaOnt(p) + App.rappelJeu(p) + App.listeChoix(l, s, (i) => lu.o[+i]), pied: App.B('jeux.repondre', 'Valider', { c: 'btn-primary', a: p.r, x: !s.length, k: 'ok' }) };
  },

  meme(p, x, id) {
    const e = App.ui.esc, d = x.mots[x.mots.length - 1], hasard = x.tire && x.mots.length === 1, paire = d ? '<div class="paire">' + d.map((m, i) => '<div class="mot"><small>' + e(hasard ? 'Au hasard' : App.nomDe(p.ordre[i])) + '</small><strong>' + e(m) + '</strong></div>').join('') + '</div>' : '';
    const avant = x.mots.slice(0, -1), suite = avant.length ? '<p class="doux petit centre">Avant : ' + avant.slice(-4).map((l) => e(l.join(' + '))).join(', ') + '</p>' : '';
    if (x.e === 'fin') return {
      id, son: x.trouve ? 'resultat' : 'fin', corps: '<div class="titre"><p class="doux">' + (x.trouve ? 'Même mot !' : 'Plus d\'essais') + '</p><h1' + (x.trouve ? ' class="grand-score"' : '') + '>' + (x.trouve ? e(d[0]) : 'Vous y étiez presque') + '</h1><p>' + (x.trouve ? (x.mots.length - x.tire === 1 ? 'Du premier coup. Là, c\'est de la magie.' : 'En ' + (x.mots.length - x.tire) + ' essais.') : '') + '</p></div>' + (x.trouve ? '' : paire)
        + (avant.length ? '<ol class="chemin">' + avant.map((l) => '<li>' + e(l.join(' + ')) + '</li>').join('') + '</ol>' : ''), pied: App.piedFin(p)
    };
    if (App.repondu(p)) return { id: id + 'a', corps: '<div class="titre"><h1>Mot envoyé</h1></div>' + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)) };
    return {
      id, son: d ? 'revele' : 'cartes', c: 'en-haut', corps: (d ? paire + '<div><label for="motJeu">Le mot qui relie ces deux-là</label>' : '<h1 class="centre">Écris un mot</h1><div><label for="motJeu">N\'importe lequel, sans le dire</label>')
        + '<input type="text" id="motJeu" data-k="m' + p.r + '" maxlength="24" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Ton mot"></div>' + App.B('jeux.ecrire', 'Envoyer', { c: 'btn-primary', a: p.r, k: 'ok' }) + App.dejaOnt(p) + (!d && App.partie.hote && !p.ont.length ? App.B('jeux.deuxmots', 'Partir de deux mots au hasard', { i: 'dices', k: 'hasard' }) : '') + suite + App.rappelJeu(p) // en haut : visible au-dessus du clavier
    };
  }
};

/* ---------- Règles ---------- */
App.reglesJeu = (k) => { const F = App.FICHES[k]; return App.tete(F.nom) + '<ol class="etapes">' + F.regles.map((t) => '<li>' + App.fin(t) + '</li>').join('') + '</ol><p class="doux petit">' + F.plus + '</p>' + App.B('jeux.regles', 'Tous les jeux', { a: 'tous', i: 'book-open' }); };
App.fenetres.regles = function (k) {
  const p = App.partie.etat === 'joue' && App.partie.pub, ici = k || (p && p.phase !== 'salon' && p.phase !== 'choix' ? p.jeu : 'tous');
  if (ici === 'imposteur') return App.reglesImposteur();
  if (App.FICHES[ici]) return App.reglesJeu(ici);
  return App.tete('Les jeux') + '<p class="doux petit">On rejoint une fois, puis on enchaîne les jeux. Les points de tous les jeux s\'ajoutent dans les scores de la soirée, sauf ceux où l\'on joue à deux ensemble.</p>'
    + '<div class="groupe jeux">' + App.table.liste().map((j) => App.B('jeux.regles', '', { c: 'ligne', a: j, html: App.badge(j) + '<span><b>' + App.nomJeu(j) + '</b><small>' + App.FICHES[j].court + ' ' + (App.JEUX[j].max === 2 ? 'À deux.' : 'De ' + App.JEUX[j].min + ' à ' + App.JEUX[j].max + ' joueurs.') + '</small></span>' + App.icon('chevron-right') })).join('') + '</div>';
};
