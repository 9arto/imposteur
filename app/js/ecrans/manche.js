/* Imposteur — UNE MANCHE : carte secrète, indices, débat, vote, dernière chance.
   Rien à l'écran ne trahit l'imposteur : les textes sont les mêmes pour tous, seule la carte tenue diffère. */
window.App = window.App || {};
App.tenu = false;      // carte maintenue
App.regardee = 0;      // n° de la dernière carte vue
App.sel = { k: '', l: [] }; // choix en cours (vote ou mot)

App.hautManche = (p, plus) => '<span class="nomjeu">' + App.badge('imposteur', 'mini') + 'Manche ' + p.manche + ' sur ' + p.manches + (plus ? ' · ' + plus : '') + '</span>' + App.boutonInfo() + App.boutonMenu();
/* Bouton « sans attendre » de l'organisateur : le repère évite qu'un double appui saute deux étapes. */
App.forcer = (texte, c) => (App.partie.hote ? App.B('manche.forcer', texte, { c: c || 'btn-discret', a: App.table.repere(App.partie.S), k: 'forcer' }) : '');
App.fenetres.changerMot = () => (App.partie.hote ? App.tete('Changer de mot ?') + '<p class="doux">La manche recommence avec un autre mot. Tout le monde regarde à nouveau sa carte.</p>'
  + App.B('manche.changerMot', 'Changer de mot', { c: 'btn-primary', a: App.table.repere(App.partie.S) }) + App.B('ui.close', 'Annuler') : '');
App.actions['manche.changerMot'] = (r) => { App.fermer(); App.partie.commander((m, S) => m.changerMot(S, r)); };
App.attente = (ids) => '<p class="doux centre petit" data-k="att" role="status">' + App.ui.esc(App.attendus(ids)) + '</p>';

App.carteHTML = function (mini) {
  const c = App.partie.carte, e = App.ui.esc, t = App.tenu && c, avec = c && c.avec && c.avec.length ? App.liste(c.avec.map(App.vraiNom)) : '', complice = avec ? e(App.avecNom('complice de {n}', avec)) : '';
  const face = !t ? '' : (c.imp ? '<strong>Tu es l\'imposteur</strong><small>Thème : ' + e(c.theme) + '</small>' : '<small>' + (mini && avec ? complice.charAt(0).toUpperCase() + complice.slice(1) : 'Ton mot secret') + '</small><strong>' + e(c.mot) + '</strong>' + (mini || !c.theme ? '' : '<small>Thème : ' + e(c.theme) + '</small>' + (avec ? '<small class="complice">Tu es ' + complice + '. Aide en cachette.</small>' : '')));
  return '<button type="button" class="carte' + (mini ? ' mini' : '') + (t ? ' tenue' : '') + '" data-carte data-k="carte" aria-label="' + (t ? 'Ta carte. Relâche pour la cacher.' : 'Ta carte. Maintiens pour la voir.') + '"' + (c ? '' : ' disabled') + '>'
    + '<span class="dos">' + App.icon('eye') + '<small>' + (c ? (mini ? 'Maintiens pour revoir ta carte' : 'Maintiens pour voir') : 'Ta carte arrive…') + '</small></span><span class="face" aria-live="polite">' + face + (t && !mini ? '<small>Relâche pour cacher</small>' : '') + '</span></button>';
};

App.ecrans.cartes = function (p) {
  const P = App.partie, vu = p.vus.indexOf(P.moi()) >= 0 || P.mien.vu, reste = App.la(p.ordre).filter((id) => p.vus.indexOf(id) < 0 && !(id === P.moi() && vu));
  return {
    id: 'cartes' + p.r, son: 'cartes', haut: App.hautManche(p),
    corps: '<div class="titre"><p class="annonce">' + App.ui.esc(App.forme(p).annonce) + '</p><h1>Ta carte secrète</h1><p class="doux">' + (p.mode !== 'sait' ? (p.nb === 2 ? 'Deux personnes ont ' : 'Une personne a ') + (p.mode === 'hasard' ? 'un mot qui n\'a rien à voir.' : 'un mot un peu différent.') : (p.nb === 2 ? 'Deux personnes n\'ont pas le mot.' : 'Une personne n\'a pas le mot.')) + (p.compl ? ' Une autre ' + (p.nb === 2 ? 'les ' : 'l\'') + 'aide en cachette.' : '') + '</p></div>' + App.carteHTML() + App.aide.rappel(p, 'cartes'),
    pied: vu ? (reste.length ? App.attente(reste) : '') + App.forcer('Commencer sans attendre') : App.B('manche.vu', 'J\'ai vu', { c: 'btn-primary', x: App.regardee !== p.r, k: 'vu' })
  };
};
App.ecrans.indices = function (p) {
  const P = App.partie, qui = P.parleur(), moi = qui === P.moi(), e = App.ui.esc, n = p.ordre.length, tour = Math.floor(p.t / n), i = p.t % n, envoye = P.mien.t === p.t, f = App.forme(p), charge = f.idee && n > 8; // charge : écran déjà plein, le rappel laisse la place à l'idée
  return {
    id: 'indices' + p.r + '.' + p.t, c: moi ? 'a-toi' : '', son: moi ? 'atoi' : '', haut: App.hautManche(p, p.tours > 1 ? 'tour ' + (tour + 1) + ' sur ' + p.tours : ''),
    corps: '<div class="titre">' + (moi ? '<h1 class="tour">À toi</h1>' + '<p>' + e(!p.t && f.debut || f.toi) + '</p>' + (f.idee ? '<p class="doux">' + App.fin(f.idee(p)) + '</p>' : '') : '<p class="doux">C\'est à</p><h1 class="tour">' + e(App.vraiNom(qui)) + '</h1><p class="doux">' + (P.absent(qui) ? 'Son téléphone ne répond plus.' : e(f.ecoute)) + '</p>') + '</div>'
      + '<ul class="pastilles" aria-label="Ordre de passage">' + p.ordre.filter((id) => App.la([id]).length).map((id) => { const k = p.ordre.indexOf(id); return '<li data-k="' + e(id) + '" class="' + (k === i ? 'parle' : k < i ? 'fait' : '') + '">' + (k < i ? App.icon('check') : '') + e(App.vraiNom(id)) + '</li>'; }).join('') + '</ul>' + (moi ? (charge ? '' : App.aide.rappel(p, 'parler')) : p.t < 2 ? App.aide.rappel(p, 'ecouter') : '') + App.carteHTML(true),
    pied: moi ? App.B('manche.dit', envoye ? 'Envoi…' : f.fini, { c: 'btn-primary', a: p.t, x: envoye, k: 'dit' }) : App.forcer('Passer son tour')
  };
};
App.ecrans.debat = function (p) {
  const P = App.partie;
  return {
    id: 'debat' + p.r, haut: App.hautManche(p),
    corps: '<div class="titre"><h1 class="tour">Qui ment ?</h1><p class="doux">Discutez des ' + App.forme(p).debat + '. Quand tout le monde a son idée, passez au vote.</p></div>' + App.minuteur.html(p) + App.aide.rappel(p, 'debat') + App.carteHTML(true),
    pied: App.forcer('Passer au vote', 'btn-primary') || '<p class="doux centre">' + App.ui.esc(App.vraiNom(P.hoteId())) + ' lancera le vote.</p>'
  };
};
/* Choix en cours, remis à zéro à chaque nouveau vote. */
App.selection = function (k, permis) { if (App.sel.k !== k) App.sel = { k, l: [] }; App.sel.l = App.sel.l.filter((x) => permis.indexOf(x) >= 0); return App.sel.l; };
App.listeChoix = (l, choisis, nom) => '<div class="choix' + (l.length > 6 ? ' larges' : '') + '">' + l.map((x) => App.B('manche.choisir', nom(x), { c: 'choisir', a: x, p: choisis.indexOf(x) >= 0, k: x }).replace('</button>', App.icon('check') + '</button>')).join('') + '</div>';

App.ecrans.vote = function (p) {
  const P = App.partie, moi = P.moi(), la = App.la(p.ordre), fait = p.ont.indexOf(moi) >= 0 || !!P.mien.v[p.vote], ont = la.filter((id) => p.ont.indexOf(id) >= 0 || (id === moi && fait));
  const autres = p.votables.filter((id) => id !== moi), n = Math.min(p.sieges, autres.length);
  App.nbChoix = n;
  const s = App.selection('v' + p.r + '.' + p.vote, autres), reste = la.filter((id) => ont.indexOf(id) < 0), haut = App.hautManche(p, App.s(ont.length, 'vote') + ' sur ' + la.length);
  if (fait) return {
    id: 'vote' + p.r + '.' + p.vote + 'ok', son: 'poser', haut,
    corps: '<div class="urne" aria-hidden="true"><i>' + App.icon('check') + '</i></div><div class="titre"><h1>A voté</h1><p class="doux">' + (P.mien.v[p.vote] && P.mien.v[p.vote].length ? 'Ton choix : ' + App.ui.esc(App.liste(P.mien.v[p.vote].map(App.vraiNom))) + (P.mien.sur && !p.vote ? ', appuyé' : '') : 'Ton vote est enregistré.') + '</p></div>' + App.quiARepondu(la, reste),
    pied: (reste.length ? App.attente(reste) : '') + App.forcer('Compter sans attendre')
  };
  return {
    id: 'vote' + p.r + '.' + p.vote, son: 'vote', haut, c: 'en-haut',
    corps: '<div class="titre"><h1>' + (p.vote ? 'Égalité, on revote' : (n > 1 ? 'Qui sont les imposteurs ?' : 'Qui est l\'imposteur ?')) + '</h1>' + (n > 1 ? '<p class="doux">Choisis ' + n + ' personnes.</p>' : (p.vote ? '<p class="doux">Il faut les départager.</p>' : '')) + '</div>' + (p.vote ? '' : App.aide.rappel(p, 'vote')) + App.listeChoix(autres, s, App.vraiNom),
    pied: (p.reg && p.reg.appui && !p.vote ? App.B('manche.appuyer', 'J\'appuie mon vote : +1 ou −1', { c: 'puce', p: !!App.sel.sur, i: App.sel.sur ? 'check' : 'plus', k: 'sur' }) : '') + App.B('manche.voter', 'Voter', { c: 'btn-primary', x: s.length !== n, a: p.vote })
  };
};
App.ecrans.devine = function (p) {
  const P = App.partie, moi = P.moi(), pris = p.pris, reste = App.la(pris).filter((id) => p.ont.indexOf(id) < 0), haut = App.hautManche(p);
  App.nbChoix = 1;
  if (pris.indexOf(moi) >= 0 && p.ont.indexOf(moi) < 0 && !P.mien.d) {
    const s = App.selection('d' + p.r, p.choix);
    return {
      id: 'devine' + p.r, son: 'revele', haut, c: 'en-haut', corps: '<div class="titre"><h1>Dernière chance</h1><p class="doux">Ça s\'est vu ! Retrouve le mot secret : 2 points.</p></div>' + App.listeChoix(p.choix, s, (x) => x),
      pied: App.B('manche.deviner', 'Valider', { c: 'btn-primary', x: !s.length })
    };
  }
  return {
    id: 'devine' + p.r + 'att', son: pris.indexOf(moi) < 0 ? 'revele' : '', c: pris.indexOf(moi) < 0 ? 'suspense' : '', haut, corps: '<div class="titre"><p class="doux">' + (pris.length > 1 ? 'Imposteurs démasqués' : 'Imposteur démasqué') + '</p><h1 class="coupable">' + App.ui.esc(App.liste(pris.map(App.vraiNom))) + '</h1><p class="doux apres">Dernière chance : retrouver le mot secret.</p></div>',
    pied: (reste.length ? App.attente(reste) : '') + App.forcer('Continuer sans attendre')
  };
};
App.ecrans.spectateur = (p) => ({
  id: 'spectateur', haut: p.phase === 'jeu' ? App.hautJeu(p) : App.hautManche(p),
  corps: '<div class="titre"><h1>Tu joueras ' + (p.phase === 'jeu' ? 'au prochain jeu' : 'à la prochaine manche') + '</h1><p class="doux">' + (p.phase === 'jeu' ? 'Celui-ci' : 'Celle-ci') + ' a déjà commencé.</p></div>',
  pied: p.phase === 'jeu' ? (p.x.e === 'fin' ? App.piedFin(p) : p.x.e === 'b' ? App.suivantJeu(p, 'Terminer') : App.JEUX[p.jeu].aDeux ? '' : App.forcer('Compter sans attendre')) : App.forcer(p.phase === 'debat' ? 'Passer au vote' : 'Avancer sans attendre')
});

App.actions['manche.vu'] = () => App.partie.jouer({ vu: true });
App.actions['manche.dit'] = (t) => App.partie.jouer({ t: +t });
App.actions['manche.forcer'] = (r) => App.partie.commander((m, S) => App.table.forcer(S, r));
App.actions['manche.appuyer'] = () => { App.sel.sur = !App.sel.sur; App.render(); };
App.actions['manche.voter'] = (tour) => App.partie.jouer({ v: App.sel.l.slice(), tour: +tour, sur: !!App.sel.sur && !+tour });
App.actions['manche.deviner'] = () => App.partie.jouer({ d: App.sel.l[0] });
App.actions['manche.choisir'] = (x) => {
  const l = App.sel.l, i = l.indexOf(x);
  if (i >= 0) l.splice(i, 1); else { l.push(x); if (l.length > App.nbChoix) l.shift(); } // un choix de trop remplace le plus ancien
  App.render();
};

/* ---------- Carte maintenue : doigt, souris ou clavier ---------- */
if (typeof document !== 'undefined') (() => {
  const tenir = (oui) => {
    if (App.tenu === oui) return;
    App.tenu = oui;
    if (oui && App.partie.carte) App.regardee = App.partie.carte.r;
    App.render();
  };
  const carte = (e) => { const c = e.target.closest && e.target.closest('[data-carte]'); return c && !c.disabled ? c : null; };
  document.addEventListener('pointerdown', (e) => { const c = carte(e); if (!c || e.button > 0) return; try { c.setPointerCapture(e.pointerId); } catch (x) { /* rien */ } tenir(true); });
  ['pointerup', 'pointercancel', 'touchend', 'touchcancel'].forEach((n) => document.addEventListener(n, () => tenir(false)));
  document.addEventListener('touchstart', (e) => { if (carte(e)) e.preventDefault(); }, { passive: false }); // ni loupe ni sélection sur iPhone
  document.addEventListener('contextmenu', (e) => { if (carte(e)) e.preventDefault(); });
  document.addEventListener('keydown', (e) => { if (carte(e) && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); tenir(true); } });
  document.addEventListener('keyup', () => tenir(false));
  window.addEventListener('blur', () => tenir(false));
  window.addEventListener('pagehide', () => tenir(false));
  document.addEventListener('visibilitychange', () => tenir(false));
})();
