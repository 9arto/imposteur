/* Imposteur — RÉSULTAT de la manche et CLASSEMENT. */
window.App = window.App || {};
App.ecrans.resultat = function (p) {
  const P = App.partie, e = App.ui.esc, noms = (l) => e(App.liste(l.map(App.vraiNom))), hote = e(App.vraiNom(P.hoteId()));
  const la = p.joueurs.filter((j) => j.la).length, manque = App.moteur.MIN - la;
  const suite = P.hote ? App.B('resultat.suite', manque > 0 ? 'Encore ' + App.s(manque, 'joueur') : (p.annule ? 'Rejouer la manche' : 'Manche suivante'), { c: 'btn-primary', x: manque > 0, k: 'suite' }) : '<p class="doux centre" data-k="suite">' + hote + ' lancera la suite.</p>';
  if (p.annule) return {
    id: 'resultat' + p.r + 'x', haut: App.hautManche(p),
    corps: '<div class="titre"><h1>Manche annulée</h1><p class="doux">' + (p.annule === 'imposteur' ? 'L\'imposteur a quitté la partie.' : 'Il ne reste plus assez de joueurs.') + ' Les points ne changent pas.</p></div>', pied: suite
  };
  const n = p.imp.length, tous = p.pris.length === n, juste = p.pris.filter((id) => p.devine[id] === p.mot), innocents = p.elus.filter((id) => p.imp.indexOf(id) < 0);
  const votes = n === 1 && tous ? (p.voix2 && p.voix2[p.imp[0]]) || p.voix[p.imp[0]] || 0 : 0;
  const bilan = juste.length ? (n > 1 ? noms(juste) + ' a retrouvé le mot secret.' : 'Démasqué, mais le mot est retrouvé.')
    : tous ? (n > 1 ? 'Tous les deux démasqués.' : 'Démasqué avec ' + App.s(votes, 'vote') + '.')
    : p.pris.length ? 'Seulement ' + noms(p.pris) + ' s\'est fait prendre.' : (innocents.length ? 'Vous avez accusé ' + noms(innocents) + (innocents.join() === p.complice ? ', qui était complice.' : '.') : 'Le vote n\'a désigné personne.');
  const complice = !p.complice ? '' : !juste.length && !p.pris.length && innocents.join() === p.complice ? '' : ' Complice : ' + e(App.vraiNom(p.complice)) + '.';
  const d = p.defi && App.DEFIS[p.defi.n], defi = d ? '<p class="rappel defi apres" data-k="defi">' + App.icon('flag') + '<span><b>Petit défi pour ' + (p.defi.id === P.moi() ? 'toi' : e(App.vraiNom(p.defi.id))) + '</b>' + App.fin(d) + '</span></p>' : '';
  const gains = p.ordre.filter((id) => p.gains[id] != null).sort((a, b) => p.gains[b] - p.gains[a]);
  return {
    id: 'resultat' + p.r, son: tous ? 'resultat' : 'revele', c: (tous ? '' : 'suspense') + (d && gains.length > 8 ? ' serre' : ''), haut: App.hautManche(p), // tous démasqués : les noms sont déjà connus, pas de suspense
    corps: '<div class="titre"><p class="doux">' + (n > 1 ? 'Les imposteurs étaient' : 'L\'imposteur était') + '</p><h1 class="coupable">' + noms(p.imp) + '</h1><p class="apres">' + bilan + complice + '</p></div>'
      + '<div class="mot apres"><small>Le mot secret</small><strong>' + e(p.mot) + '</strong>' + (p.autre ? '<small>' + (n > 1 ? 'Les imposteurs avaient' : 'L\'imposteur avait') + ' : ' + e(p.autre) + '</small>' : '') + '</div>' + defi
      + '<ul class="gains apres' + (gains.length > 8 ? ' nombreux' : '') + '" aria-label="Points de la manche">' + gains.map((id) => '<li data-k="' + e(id) + '"' + (p.gains[id] ? '' : ' class="zero"') + '><span>' + e(App.vraiNom(id)) + '</span><b>' + App.points(p.gains[id], true) + '</b></li>').join('') + '</ul>' + App.aide.rappel(p, 'resultat'),
    pied: '<div class="deux" data-k="deux">' + App.B('ui.ouvrir', 'Votes', { a: 'votes', i: 'eye', k: 'vo' }) + App.B('ui.ouvrir', 'Scores', { a: 'scores', i: 'trophy', k: 'sc' }) + '</div>' + (p.derniere ? (P.hote ? App.B('resultat.fin', 'Voir le classement', { c: 'btn-primary', k: 'suite' }) : '<p class="doux centre" data-k="suite">' + hote + ' ouvrira le classement.</p>') : suite)
  };
};
/* Un vrai signe moins ; `plus` ajoute le + des points gagnés. */
App.points = (n, plus) => (n < 0 ? '−' + -n : (plus && n > 0 ? '+' : '') + n);
/* Qui a voté pour qui : seulement au résultat. Les imposteurs sont en rouge. Se ferme seule à la manche suivante. */
App.fenetres.votes = function () {
  const p = App.partie.etat === 'joue' && App.partie.pub; if (!p || p.phase !== 'resultat' || p.annule) return '';
  const nom = (id) => App.ui.esc(App.vraiNom(id)), la = p.ordre.filter((id) => p.joueurs.some((j) => j.id === id && j.la));
  const choix = (l) => (l && l.length ? App.liste(l.map((id) => (p.imp.indexOf(id) >= 0 ? '<b>' + nom(id) + '</b>' : nom(id)))) : 'pas de vote');
  return App.tete('Qui a voté pour qui') + '<p class="doux petit">' + (p.imp.length > 1 ? 'Les imposteurs sont' : 'L\'imposteur est') + ' en rouge.' + (p.qui2 ? ' Il y a eu égalité : après « puis », le second vote.' : '') + '</p>'
    + '<dl class="choisies bulletins">' + la.map((id) => '<div><dt>' + nom(id) + '</dt><dd>' + choix(p.qui[id]) + (p.surs.indexOf(id) >= 0 ? ', appuyé' : '') + (p.qui2 ? ', puis ' + choix(p.qui2[id]) : '') + '</dd></div>').join('') + '</dl>';
};
/* Classement : mêmes points = même place. */
App.classement = function (p) {
  const l = p.joueurs.filter((j) => j.la || j.pts).slice().sort((a, b) => b.pts - a.pts);
  return { l: l.map((j) => ({ j, rang: 1 + l.filter((x) => x.pts > j.pts).length })), tete: l.length && l[0].pts > 0 ? l.filter((j) => j.pts === l[0].pts) : [] };
};
/* Titres de fin : pour rire (attribués par le moteur). Courts, et les mêmes pour elle ou lui. */
App.TITRES = { insoupconnable: 'Insoupçonnable', limier: 'Fin limier', rattrapage: 'As du rattrapage', coupable: 'Tête de coupable', ouvert: 'Livre ouvert', flair: 'Flair en panne', discret: 'Profil bas', moral: 'Moral d\'acier' };
App.scoresHTML = (p) => '<ol class="score">' + App.classement(p).l.map((x) => '<li data-k="' + App.ui.esc(x.j.id) + '"' + (x.rang === 1 && x.j.pts > 0 ? ' class="premier"' : '') + '><i>' + x.rang + '</i><span>' + App.ui.esc(x.j.nom) + (x.j.la ? '' : ' (parti)') + '</span>' + (p.titres[x.j.id] ? '<em>' + App.TITRES[p.titres[x.j.id]] + '</em>' : '') + '<b>' + App.points(x.j.pts) + '</b></li>').join('') + '</ol>';
/* Classement : « Ce soir » (partagé par toute la table) ou « Depuis toujours » (ce que CE téléphone a vu se jouer), tous jeux ou jeu par jeu. */
App.HISTORIQUE_MONTRE = 30;
App.vueClassement = { qui: '', jeu: '' };
App.soireeDeLaTable = () => { const P = App.partie, p = P && P.etat === 'joue' && P.pub; return (p && p.soiree) || null; };
App.aUnClassement = () => !!(App.soireeDeLaTable() || App.db.data.historique.length);
App.ligneScore = (k, rang, premier, nom, detail, pts) => '<li data-k="' + App.ui.esc(k) + '"' + (premier ? ' class="premier"' : '') + '><i>' + rang + '</i><span>' + App.ui.esc(nom) + '</span>' + (detail ? '<em>' + detail + '</em>' : '') + '<b>' + App.points(pts) + '</b></li>';
App.fenetres.classement = function () {
  const V = App.vueClassement, s = App.soireeDeLaTable(), h = App.db.data.historique, soir = V.qui === 'soir' ? !!s : V.qui !== 'toujours' && !!s;
  const parties = soir ? s.h || [] : h, jeux = Object.keys(App.FICHES).filter((k) => parties.some((p) => p.g === k)), jeu = jeux.indexOf(V.jeu) >= 0 ? V.jeu : '';
  const vues = jeu ? parties.filter((p) => p.g === jeu) : parties;
  let note, liste;
  if (soir && !jeu) {
    const l = s.j.slice().sort((a, b) => b.pts - a.pts || b.v - a.v), P = App.partie;
    note = App.s(s.n, 'partie') + (s.n > 1 ? ' terminées.' : ' terminée.') + (P.pub.phase === 'salon' || P.pub.phase === 'fin' ? '' : ' Celle en cours s\'ajoutera à la fin.');
    liste = l.map((x) => { const rang = 1 + l.filter((y) => y.pts > x.pts).length; return App.ligneScore(x.id, rang, rang === 1 && x.pts > 0, x.nom, x.v ? App.s(x.v, 'victoire') : '', x.pts); });
  } else {
    const l = App.db.palmares(vues), avant = soir ? (a, b) => a.pts > b.pts : (a, b) => a.v > b.v || (a.v === b.v && a.pts > b.pts);
    if (soir) l.sort((a, b) => b.pts - a.pts || b.v - a.v);
    note = soir ? App.s(vues.length, 'partie') + ' ce soir' + (s.n > parties.length ? ', parmi les ' + parties.length + ' dernières.' : '.') : App.s(vues.length, 'partie') + ' notées sur ce téléphone, par victoires. Même prénom = même personne.';
    if (!soir && vues.length < 2) note = note.replace('parties notées', 'partie notée');
    liste = l.map((x, i) => { const rang = 1 + l.filter((y) => avant(y, x)).length; return App.ligneScore('p' + i, rang, rang === 1 && (soir ? x.pts > 0 : x.v > 0), x.nom, App.s(x.v, 'victoire') + ' sur ' + x.n, x.pts); });
  }
  const jour = (le) => new Date(le).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  let dernier = '';
  return App.tete('Classement')
    + (s ? App.segments('classement.qui', [['soir', 'Ce soir'], ['toujours', 'Depuis toujours']], soir ? 'soir' : 'toujours') : '')
    + (jeux.length > 1 ? '<div class="puces">' + [''].concat(jeux).map((k) => App.B('classement.jeu', '', { c: 'puce', a: k, p: k === jeu, html: (k ? App.badge(k, 'mini') : '') + '<span>' + (k ? App.nomJeu(k) : 'Tous') + '</span>' })).join('') + '</div>' : '')
    + (liste.length ? '<p class="doux petit">' + note + '</p><ol class="score">' + liste.join('') + '</ol>'
      : '<p class="doux">Aucune partie classée pour le moment. Les jeux où l\'on gagne ou perd ensemble, à deux, n\'y entrent pas.</p>')
    + (!soir && vues.length ? '<div class="reglage"><h3>Dernières parties</h3><dl class="parties">' + vues.slice(-App.HISTORIQUE_MONTRE).reverse().map((p) => {
      const d = jour(p.le), titre = d === dernier ? '' : '<p class="doux petit">' + d + '</p>'; dernier = d;
      return titre + '<div><dt>' + (App.nomJeu(p.g) || 'Partie') + '</dt><dd>' + p.j.slice().sort((a, b) => b[1] - a[1]).map((y) => App.ui.esc(y[0]) + ' ' + y[1]).join(' · ') + '</dd></div>';
    }).join('') + '</dl></div>' : '')
    + (soir ? App.boutonPodium() : '')
    + (soir && App.partie.hote ? App.B('ui.ouvrir', 'Remettre la soirée à zéro', { a: 'soireeZero' }) : '')
    + (!soir && h.length ? App.B('ui.ouvrir', 'Effacer le palmarès', { c: 'btn-discret', a: 'palmaresZero' }) : '');
};
App.actions['classement.voir'] = (qui) => { App.vueClassement = { qui, jeu: '' }; App.ouvrir('classement'); };
App.actions['classement.qui'] = (qui) => { App.vueClassement.qui = qui; App.ouvrir('classement'); };
App.actions['classement.jeu'] = (jeu) => { App.vueClassement.jeu = jeu || ''; App.ouvrir('classement'); };
App.fenetres.soireeZero = () => (App.partie.hote && App.partie.pub && App.partie.pub.soiree ? App.tete('Remettre à zéro ?', 'classement') + '<p class="doux">Les scores de la soirée seront effacés pour tout le monde. La partie en cours et le palmarès ne sont pas touchés.</p>' + App.B('resultat.soireeZero', 'Effacer les scores', { c: 'btn-primary' }) + App.B('classement.voir', 'Annuler', { a: 'soir' }) : '');
App.actions['resultat.soireeZero'] = () => { App.fermer(); App.db.data.soiree = null; App.db.save(); App.partie.commander((m, S) => m.oublierSoiree(S)); };
App.fenetres.palmaresZero = () => App.tete('Effacer le palmarès ?', 'classement') + '<p class="doux">Toutes les parties notées sur ce téléphone seront perdues. C\'est définitif.</p>' + App.B('resultat.palmaresZero', 'Effacer', { c: 'btn-primary' }) + App.B('classement.voir', 'Annuler', { a: 'toujours' });
/* effaceLe : les parties d'avant ne reviennent pas, même si la soirée en cours les connaît encore. */
App.actions['resultat.palmaresZero'] = () => { App.fermer(); App.db.data.effaceLe = Date.now(); App.db.data.historique = []; App.db.save(); App.render(); };

App.ecrans.fin = function (p) {
  const P = App.partie, t = App.classement(p).tete, e = App.ui.esc;
  return {
    id: 'fin', son: 'fin', c: p.joueurs.length > 9 && p.soiree && p.soiree.n > 1 ? 'serre' : '', haut: '<span>' + (App.nomJeu(p.jeu) || 'Fin de la partie') + '</span><div class="confettis" aria-hidden="true">' + '<i></i>'.repeat(18) + '</div>' + App.boutonMenu(),
    corps: (p.joueurs.length > 9 ? '' : '<div class="trophee" aria-hidden="true">' + App.icon('trophy') + '<i></i><i></i><i></i><i></i><i></i><i></i></div>')
      + '<h1 class="centre">' + (!t.length ? 'Aucun point marqué' : t.length > 3 ? 'Égalité en tête' : t.length > 1 ? 'Égalité : ' + e(App.liste(t.map((j) => j.nom))) : e(App.avecNom('Victoire de {n}', t[0].nom))) + '</h1>' + App.scoresHTML(p),
    pied: (p.soiree && p.soiree.n > 1 ? '<div class="deux" data-k="soi">' + App.boutonPodium() + App.B('classement.voir', 'Scores', { a: 'soir', k: 'sco', l: 'Scores de la soirée' }) + '</div>' : '') + App.piedFin(p)
  };
};
App.actions['resultat.suite'] = () => App.partie.commander((m, S) => m.manche(S));
App.actions['resultat.fin'] = () => App.partie.commander((m, S) => m.finir(S));
