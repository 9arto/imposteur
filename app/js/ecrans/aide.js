/* Imposteur — AIDE : trois petites pages à la première partie, puis un rappel par étape pendant la première manche.
   Chaque téléphone ne les voit qu'une fois. Les rappels sont les mêmes pour tous : ils ne trahissent pas l'imposteur. */
window.App = window.App || {};
App.fenetres = App.fenetres || {};
App.aide = {
  /* data.aide = { vu: aide de départ déjà montrée, manche: '' (pas encore jouée), 'CODE.n' (celle des rappels) ou 'non' (n'en veut pas), formes: façons de jouer déjà découvertes } */
  noter(plus) { Object.assign(App.db.data.aide, plus); App.db.save(); },

  /* Avant chaque affichage : retient la première manche jouée sur ce téléphone. */
  suivre() {
    const P = App.partie, p = P.pub, a = App.db.data.aide;
    if (P.etat !== 'joue' || !p || a.manche === 'non') return;
    const cle = P.code + '.' + p.r, connue = a.formes.indexOf(p.forme) >= 0;
    // Une façon de jouer nouvelle : ses rappels s'affichent une fois.
    if (p.phase === 'cartes' && !connue && p.ordre.indexOf(P.moi()) >= 0) this.noter({ manche: cle, formes: a.formes.concat(p.forme) });
    else if (p.phase === 'resultat' && p.annule && a.manche === cle) this.noter({ manche: '', formes: a.formes.filter((f) => f !== p.forme) }); // manche annulée : les rappels reviendront
  },
  /* Après l'affichage : l'aide d'Imposteur s'ouvre toute seule, une fois, à la première carte (la manche attend que chacun ait vu la sienne). */
  proposer() {
    if (App.fenetre || App.roue.active) return; // la roue d'abord
    const P = App.partie, q = P.etat === 'joue' && P.pub;
    // Première partie d'un jeu sur ce téléphone : ses règles, une fois (Imposteur a sa propre aide, plus bas).
    if (q && q.phase === 'jeu' && App.db.data.aide.jeux.indexOf(q.jeu) < 0) { this.noter({ jeux: App.db.data.aide.jeux.concat(q.jeu) }); App.ouvrir('tuto', q.jeu); return; }
    if (App.db.data.aide.vu || !this.attend()) return;
    this.noter({ vu: true }); App.ouvrir('depart', 'auto.0');
  },
  attend() { const P = App.partie, p = P.pub; return P.etat === 'joue' && !!p && (p.phase === 'cartes' || (['indices', 'debat', 'vote', 'devine'].indexOf(p.phase) >= 0 && p.ordre.indexOf(P.moi()) < 0)); },

  rappel(p, etape) {
    const a = App.db.data.aide, sait = p.mode === 'sait', f = App.forme(p);
    if (a.manche !== App.partie.code + '.' + p.r) return '';
    if (a.formes.length > 1 && ['cartes', 'vote', 'resultat'].indexOf(etape) >= 0) return ''; // déjà expliqué à la première manche
    const t = {
      cartes: sait ? 'Cache ton écran. Imposteur ou pas, garde le même visage.' : 'Cache ton écran. Personne ne sait qui a l\'autre mot.',
      parler: sait ? f.parler : f.parlerProche,
      ecouter: f.ecouter,
      debat: f.discuter,
      vote: 'Vote secret, dévoilé au résultat. Bien voter rapporte 1 point.',
      resultat: 'Bon vote : 1 point. Imposteur battu : 1 de plus.'
    }[etape];
    return '<p class="rappel" data-k="rappel">' + App.icon('lightbulb') + '<span>' + App.fin(t) + '</span></p>';
  }
};

/* arg = 'auto.n' (ouverte toute seule : se ferme si la manche commence) ou 'revoir.n' (demandée depuis les règles). */
App.fenetres.depart = function (arg) {
  const m = String(arg || 'revoir.0').split('.'), n = +m[1], P = App.partie, p = P.etat === 'joue' && P.pub;
  if (m[0] === 'auto' && !App.aide.attend()) return '';
  const hasard = p && p.mode === 'hasard', proche = hasard || (p && p.mode === 'proche'), deux = p && p.nb === 2, f = App.forme(p), x = f.aide;
  const ligne = (mot, avis, c) => '<li class="' + c + '"><b>' + App.fin(mot) + '</b><span>' + avis + '</span></li>';
  const page = [
    ['Un mot secret', '<div class="aide-cartes" aria-hidden="true"><i>Sapin</i><i>Sapin</i><i class="autre">' + (hasard ? 'Girafe' : proche ? 'Guirlande' : '?') + '</i><i>Sapin</i></div>'
      + '<p>Tout le monde reçoit le même mot, sauf ' + (deux ? 'deux imposteurs' : 'l\'imposteur') + '. ' + (proche ? (hasard ? 'Le mot n\'a alors rien à voir, et personne n\'est prévenu.' : 'Le mot est alors un peu différent, sans que personne ne le sache.') : (deux ? 'Ils doivent' : 'Il doit') + ' faire semblant de le connaître.') + '</p>' + (p && p.phase === 'salon' && App.modes(p).length > 1 ? '<p class="doux petit">Ensuite, ça change : ' + (proche ? 'parfois, le mot n\'a rien à voir.' : 'un mot différent, parfois, sans prévenir la personne.') + '</p>' : '')],
    [x[0], '<p>' + App.fin(x[1] + ' Pour « Sapin » :') + '</p><ul class="aide-indices">' + ligne(x[2], 'trop clair', '') + ligne(x[3], 'bien', 'bien') + ligne(x[4], 'trop vague', '') + '</ul>' + (p && p.forme === 'surprise' ? '<p class="doux petit">Ensuite, ça change à chaque manche : questions, mime, histoire.</p>' : '')],
    ['Démasquez l\'imposteur', '<ol class="etapes"><li>Discutez : qui a donné ' + f.bizarre + ' ?</li><li>Votez en secret, sur vos téléphones.</li><li>Démasqué, l\'imposteur peut encore marquer des points s\'il retrouve le mot.</li></ol>']
  ][n];
  if (!page) return '';
  return App.tete(page[0]) + '<div class="aide-page">' + page[1] + '</div>'
    + '<div class="points" role="img" aria-label="Page ' + (n + 1) + ' sur 3">' + [0, 1, 2].map((i) => '<i' + (i === n ? ' class="ici"' : '') + '></i>').join('') + '</div>'
    + (n < 2 ? App.B('aide.page', 'Suivant', { c: 'btn-primary', a: m[0] + '.' + (n + 1) }) + App.B('aide.passer', 'Je connais déjà', { c: 'btn-discret', a: m[0] })
      : App.B('ui.close', 'C\'est parti', { c: 'btn-primary' }) + App.B('ui.ouvrir', 'Toutes les règles', { c: 'btn-discret', a: 'regles' }));
};
/* Mini tuto d'un jeu : se ferme tout seul si la table passe à autre chose. */
App.fenetres.tuto = function (k) {
  const P = App.partie, p = P.etat === 'joue' && P.pub, F = App.FICHES[k];
  if (!F || !p || p.phase !== 'jeu' || p.jeu !== k) return '';
  return App.tete(F.nom) + '<div class="tuto">' + App.badge(k, 'grand') + '<ol class="etapes">' + F.regles.map((t) => '<li>' + App.fin(t) + '</li>').join('') + '</ol></div>' + App.B('ui.close', 'C\'est parti', { c: 'btn-primary' });
};
App.actions['aide.page'] = (arg) => App.ouvrir('depart', arg);
/* Même manche redistribuée : ses rappels restent. */
App.aide.redonnee = (code, avant, r) => { if (App.db.data.aide.manche === code + '.' + avant) App.aide.noter({ manche: code + '.' + r }); };
App.actions['aide.passer'] = (a) => { if (a === 'auto' || !App.db.data.aide.manche) App.aide.noter({ manche: 'non' }); App.fermer(); };
App.actions['aide.revoir'] = () => { App.aide.noter({ vu: true, manche: '', formes: [] }); App.ouvrir('depart', 'revoir.0'); };
