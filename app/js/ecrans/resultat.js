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
/* Scores de la soirée : toutes les parties terminées, personnes parties comprises. */
App.fenetres.soiree = function () {
  const P = App.partie, p = P.etat === 'joue' && P.pub; if (!p || !p.soiree) return '';
  const e = App.ui.esc, l = p.soiree.j.slice().sort((a, b) => b.pts - a.pts || b.v - a.v);
  return App.tete('Scores de la soirée') + '<p class="doux petit">' + App.s(p.soiree.n, 'partie') + (p.soiree.n > 1 ? ' terminées.' : ' terminée.') + (p.phase === 'salon' || p.phase === 'fin' ? '' : ' Celle en cours s\'ajoutera à la fin.') + '</p>'
    + '<ol class="score">' + l.map((x) => { const rang = 1 + l.filter((y) => y.pts > x.pts).length; return '<li data-k="' + e(x.id) + '"' + (rang === 1 && x.pts > 0 ? ' class="premier"' : '') + '><i>' + rang + '</i><span>' + e(x.nom) + '</span>' + (x.v ? '<em>' + App.s(x.v, 'victoire') + '</em>' : '') + '<b>' + App.points(x.pts) + '</b></li>'; }).join('') + '</ol>'
    + (App.db.data.historique.length ? App.B('ui.ouvrir', 'Palmarès et historique', { a: 'palmares', i: 'book-open' }) : '')
    + (P.hote ? App.B('ui.ouvrir', 'Remettre à zéro', { a: 'soireeZero' }) : '');
};
App.fenetres.soireeZero = () => (App.partie.hote && App.partie.pub && App.partie.pub.soiree ? App.tete('Remettre à zéro ?', 'soiree') + '<p class="doux">Les scores de la soirée seront effacés pour tout le monde. La partie en cours et le palmarès ne sont pas touchés.</p>' + App.B('resultat.soireeZero', 'Effacer les scores', { c: 'btn-primary' }) + App.B('ui.close', 'Annuler') : '');
App.actions['resultat.soireeZero'] = () => { App.fermer(); App.db.data.soiree = null; App.db.save(); App.partie.commander((m, S) => m.oublierSoiree(S)); };
/* Palmarès : tout ce que CE téléphone a vu se jouer, d'une soirée à l'autre. */
App.HISTORIQUE_MONTRE = 30;
App.fenetres.palmares = function () {
  const e = App.ui.esc, h = App.db.data.historique;
  if (!h.length) return App.tete('Palmarès') + '<p class="doux">Aucune partie terminée pour le moment.</p>';
  const l = App.db.palmares(), jour = (le) => new Date(le).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  let avant = '';
  return App.tete('Palmarès') + '<p class="doux petit">' + App.s(h.length, 'partie') + ' sur ce téléphone, classement par victoires. Même prénom = même personne.</p>'
    + '<ol class="score">' + l.map((x, i) => { const rang = 1 + l.filter((y) => y.v > x.v || (y.v === x.v && y.pts > x.pts)).length; return '<li data-k="p' + i + '"' + (rang === 1 && x.v > 0 ? ' class="premier"' : '') + '><i>' + rang + '</i><span>' + e(x.nom) + '</span><em>' + App.s(x.v, 'victoire') + ' sur ' + x.n + '</em><b>' + App.points(x.pts) + '</b></li>'; }).join('') + '</ol>'
    + '<div class="reglage"><h3>Dernières parties</h3><dl class="parties">' + h.slice(-App.HISTORIQUE_MONTRE).reverse().map((p) => {
      const d = jour(p.le), titre = d === avant ? '' : '<p class="doux petit">' + d + '</p>'; avant = d;
      return titre + '<div><dt>' + (App.nomJeu(p.g) || 'Partie') + '</dt><dd>' + p.j.slice().sort((a, b) => b[1] - a[1]).map((y) => e(y[0]) + ' ' + y[1]).join(' · ') + '</dd></div>';
    }).join('') + '</dl></div>'
    + App.B('ui.ouvrir', 'Effacer le palmarès', { c: 'btn-discret', a: 'palmaresZero' });
};
App.fenetres.palmaresZero = () => App.tete('Effacer le palmarès ?', 'palmares') + '<p class="doux">Toutes les parties notées sur ce téléphone seront perdues. C\'est définitif.</p>' + App.B('resultat.palmaresZero', 'Effacer', { c: 'btn-primary' }) + App.B('ui.ouvrir', 'Annuler', { a: 'palmares' });
/* effaceLe : les parties d'avant ne reviennent pas, même si la soirée en cours les connaît encore. */
App.actions['resultat.palmaresZero'] = () => { App.fermer(); App.db.data.effaceLe = Date.now(); App.db.data.historique = []; App.db.save(); App.render(); };

App.ecrans.fin = function (p) {
  const P = App.partie, t = App.classement(p).tete, e = App.ui.esc;
  return {
    id: 'fin', son: 'fin', c: p.joueurs.length > 9 && p.soiree && p.soiree.n > 1 ? 'serre' : '', haut: '<span>' + (App.nomJeu(p.jeu) || 'Fin de la partie') + '</span><div class="confettis" aria-hidden="true">' + '<i></i>'.repeat(18) + '</div>' + App.boutonMenu(),
    corps: (p.joueurs.length > 9 ? '' : '<div class="trophee" aria-hidden="true">' + App.icon('trophy') + '<i></i><i></i><i></i><i></i><i></i><i></i></div>')
      + '<h1 class="centre">' + (!t.length ? 'Aucun point marqué' : t.length > 3 ? 'Égalité en tête' : t.length > 1 ? 'Égalité : ' + e(App.liste(t.map((j) => j.nom))) : 'Victoire de ' + e(t[0].nom)) + '</h1>' + App.scoresHTML(p),
    pied: (p.soiree && p.soiree.n > 1 ? App.B('ui.ouvrir', 'Scores de la soirée', { a: 'soiree', i: 'trophy', k: 'soi' }) : '') + App.piedFin(p)
  };
};
App.actions['resultat.suite'] = () => App.partie.commander((m, S) => m.manche(S));
App.actions['resultat.fin'] = () => App.partie.commander((m, S) => m.finir(S));
