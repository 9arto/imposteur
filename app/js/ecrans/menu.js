/* Imposteur — MENU de la partie, règles, réglages de l'appli, bandeau de connexion. */
window.App = window.App || {};
App.boutonMenu = () => App.B('ui.ouvrir', '', { c: 'btn-icon', a: 'menu', i: 'menu', l: 'Menu' });

/* Imposteur : les réglages choisis. Ailleurs : les règles du jeu en cours, ou la liste des jeux. */
App.boutonInfo = () => App.B('ui.ouvrir', '', { c: 'btn-icon', a: ['salon', 'choix', 'jeu'].indexOf((App.partie.pub || {}).phase) >= 0 ? 'regles' : 'choisies', i: 'info', l: 'Règles' });

/* « Cette partie » : ce que l'organisateur a choisi. La même fenêtre pour tous : elle ne dit rien de la carte. */
App.fenetres.choisies = function () {
  const P = App.partie, p = P.pub; if (P.etat !== 'joue' || !p) return '';
  const salon = p.phase === 'salon', enJeu = !salon && p.phase !== 'fin', g = p.reg || { forme: p.forme, th: 0 }, nom = (l, k, ici) => l[k].nom + (k === 'surprise' && enJeu ? ', ici : ' + l[ici].nom.toLowerCase() : '');
  const l = [['Façon de jouer', nom(App.FORMES, g.forme, p.forme)], ['L\'imposteur', App.modes(p).map((k, i) => (i ? App.IMPOSTEUR[k].nom.toLowerCase() : App.IMPOSTEUR[k].nom)).join(', ')], ['Imposteurs', p.nb + (salon && p.nb === 2 ? ' (à partir de ' + App.moteur.DEUX + ' joueurs)' : '')], ['Manches', p.manches], ['Tours de table', p.tours],
    ['Discussion', p.debat ? p.debat + ' min' : 'Libre']].concat(p.reg ? [['Petits défis', g.defis ? 'Oui' : 'Non'], ['Vote appuyé', g.appui ? 'Oui' : 'Non'],
      ['Complice', g.complice ? 'Oui' + (salon ? ' (à partir de ' + App.moteur.COMPLICE[p.nb === 2 ? 1 : 0] + ' joueurs)' : enJeu && !p.compl ? ' (pas assez de joueurs)' : '') : 'Non'],
      ['Mots', { famille: 'En famille', amis: 'Entre amis', tous: 'Tous' }[g.pour] || App.s(g.th, 'thème') + ' sur ' + App.MOTS.length]] : []);
  return App.tete('Cette partie') + '<dl class="choisies">' + l.map((x) => '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>').join('') + '</dl>'
    + '<div class="reglage">' + (enJeu ? '<h3>Cette manche</h3><p>' + App.fin(App.forme(p).regle) + '</p><p>L\'imposteur : ' + App.IMPOSTEUR[p.mode].note.charAt(0).toLowerCase() + App.IMPOSTEUR[p.mode].note.slice(1) + '</p>'
      : '<p>' + (salon ? P.hote ? 'Tu peux tout changer avant de commencer.' : App.ui.esc(App.vraiNom(P.hoteId())) + ' peut tout changer avant de commencer.' : '') + '</p>') + '</div>'
    + App.B('ui.ouvrir', 'Toutes les règles du jeu', { a: 'regles', i: 'book-open' });
};

App.bandeau = function () {
  const P = App.partie; if (P.etat !== 'joue') return '';
  if (!P.lien || P.enRetard) return '<div class="bandeau" data-k="bandeau" role="status">' + App.icon('wifi-off') + '<span>Connexion perdue. Ça reviendra tout seul.</span></div>';
  if (P.hoteAbsent()) return '<div class="bandeau" data-k="bandeau" role="status"><span>' + App.ui.esc(App.vraiNom(P.hoteId())) + ' ne répond plus.</span>' + App.B('menu.reprendre', 'Continuer sans', { c: 'btn-discret' }) + '</div>';
  return '';
};
App.actions['menu.reprendre'] = async (a, el) => {
  el.disabled = true;
  try { await App.partie.reprendre(); } catch (e) { App.ui.toast(e.type === 'reseau' ? 'Pas de connexion' : 'Quelqu\'un a déjà pris la suite'); }
};

App.fenetres.menu = function () {
  const P = App.partie, p = P.pub; if (P.etat !== 'joue' || !p) return '';
  const l = (nom, texte, icone, c) => App.B('ui.ouvrir', '', { c: 'ligne' + (c || ''), a: nom, html: App.icon(icone) + '<span>' + texte + '</span>' });
  return App.tete('Partie ' + P.code) + '<div class="groupe">'
    + (p.phase === 'salon' || p.phase === 'choix' || (p.phase === 'jeu' && (App.JEUX[p.jeu].aDeux || p.x.coop)) ? '' : l('scores', 'Scores', 'trophy')) + (p.phase === 'salon' && !p.jeu ? '' : l('qr', 'Faire entrer quelqu\'un', 'users')) + (App.aUnClassement() ? App.B('classement.voir', '', { c: 'ligne', a: '', html: App.icon('trophy') + '<span>Classement</span>' }) : '') + l('regles', 'Règles', 'book-open') + l('appli', 'Réglages', 'sliders-horizontal')
    + (P.hote && p.phase === 'salon' && !p.jeu ? l('niveau', 'Difficulté : ' + App.NIVEAUX[P.S.reglages.niveau || 2], 'flag') : '')
    + (P.hote && p.joueurs.some((j) => j.la && j.id !== P.moi()) ? l('retirer', 'Retirer un joueur', 'x') : '')
    + (P.hote && ['cartes', 'indices', 'debat'].indexOf(p.phase) >= 0 ? l('changerMot', 'Changer de mot', 'pencil') : '')
    + (P.hote && p.phase !== 'salon' && p.phase !== 'fin' && !(p.phase === 'jeu' && p.x.e === 'fin') ? l('terminer', 'Terminer maintenant', 'flag') : '') + l('quitter', 'Quitter la partie', 'log-out', ' danger') + '</div>';
};
App.fenetres.scores = () => (App.partie.pub ? App.tete('Scores') + App.scoresHTML(App.partie.pub) + (App.partie.pub.soiree ? App.B('classement.voir', 'Scores de la soirée', { a: 'soir', i: 'trophy' }) : '') : '');
App.fenetres.quitter = function () {
  const P = App.partie; if (P.etat !== 'joue') return '';
  const seul = P.hote && P.pub && P.pub.joueurs.filter((j) => j.la).length < 2;
  return App.tete('Quitter la partie ?') + '<p class="doux">' + (seul ? 'Elle sera fermée.' : P.hote ? 'Elle continue sans toi : une autre personne prend la suite.' : 'Tu pourras revenir avec le QR code.') + '</p>' + App.B('menu.quitter', 'Quitter', { c: 'btn-primary' }) + App.B('ui.close', 'Rester');
};
App.fenetres.terminer = () => (App.partie.hote ? App.tete('Terminer ce jeu ?') + '<p class="doux">Les points déjà gagnés comptent. La manche en cours, non.</p>' + App.B('menu.terminer', 'Terminer', { c: 'btn-primary' }) + App.B('ui.close', 'Continuer à jouer') : '');
App.fenetres.retirer = function (id) {
  const P = App.partie; if (!P.hote || !P.pub) return '';
  const e = App.ui.esc, l = P.pub.joueurs.filter((j) => j.la && j.id !== P.moi()), j = id && l.find((x) => x.id === id);
  if (id && !j) return '';
  if (j) return App.tete('Retirer ' + j.nom + ' ?') + '<p class="doux">Cette personne pourra revenir avec le QR code.</p>' + App.B('menu.retirer', 'Retirer', { c: 'btn-primary', a: j.id }) + App.B('ui.close', 'Annuler');
  return App.tete('Retirer un joueur', 'menu') + '<div class="groupe">' + l.map((x) => App.B('menu.choisirRetirer', '', { c: 'ligne', a: x.id, k: x.id, html: '<span>' + e(x.nom) + (P.absent(x.id) ? ' (absent)' : '') + '</span>' + App.icon('chevron-right') })).join('') + '</div>';
};
App.actions['menu.choisirRetirer'] = (id) => App.ouvrir('retirer', id);
App.actions['menu.retirer'] = (id) => { App.fermer(); App.partie.retirer(id); };
App.actions['menu.terminer'] = () => { App.fermer(); App.partie.commander((m, S) => App.table.finir(S)); };
App.actions['menu.quitter'] = () => { App.fermer(); App.aller('accueil', { code: '' }); App.partie.quitter(); };

App.reglesImposteur = function () {
  const p = App.partie.etat === 'joue' && App.partie.pub, f = App.forme(p), toutes = !p || p.forme === 'surprise', modes = p ? App.modes(p) : App.moteur.MODES, g = p && p.reg;
  return App.tete('Imposteur')
  + '<ol class="etapes"><li>Chacun découvre sa carte. Tout le monde a le même mot, sauf l\'imposteur.</li><li>' + f.regle + '</li><li>Discutez, puis votez en secret pour démasquer l\'imposteur. Au résultat, on voit qui a voté pour qui.</li><li>S\'il est démasqué, il a une dernière chance : retrouver le mot secret.</li></ol>'
  + '<div class="reglage"><h3>Les points</h3><p>Imposteur jamais démasqué : 3 points. Démasqué, mais il retrouve le mot : 2 points.</p><p>Les autres : 1 point pour avoir désigné un imposteur, et 1 de plus si l\'imposteur perd.</p></div>'
  + '<div class="reglage"><h3>L\'imposteur</h3>' + modes.map((k) => '<p><b>' + App.IMPOSTEUR[k].nom + '.</b> ' + App.IMPOSTEUR[k].note + '</p>').join('') + (modes.length > 1 ? '<p>L\'organisateur choisit un ou plusieurs modes. S\'il y en a plusieurs, ça change à chaque manche, et c\'est annoncé avec les cartes.</p>' : '') + '</div>'
  + (!g || g.appui ? '<div class="reglage"><h3>Le vote appuyé</h3><p>Sûr de toi ? Appuie ton vote : 1 point de plus si c\'est juste, 1 de moins sinon.' + (g ? '' : ' En option.') + '</p></div>' : '')
  + (!g || g.complice ? '<div class="reglage"><h3>Le complice</h3><p>Il a le mot, sait qui est l\'imposteur et l\'aide sans se faire voir. Il marque 2 points si un imposteur n\'est pas démasqué, 1 s\'il est démasqué mais retrouve le mot.' + (g ? '' : ' En option, à partir de ' + App.moteur.COMPLICE[0] + ' joueurs.') + '</p></div>' : '')
  + '<div class="reglage"><h3>Les petits défis</h3><p>Un gage pour rire à qui perd la manche. On peut toujours refuser. L\'organisateur peut les couper dans les réglages de la partie.</p></div>'
  + (toutes ? '<div class="reglage"><h3>Les autres façons de jouer</h3>' + App.moteur.FORMES.slice(1).map((k) => '<p><b>' + App.FORMES[k].nom + '.</b> ' + App.FORMES[k].regle + '</p>').join('') + '<p><b>Surprise.</b> Une façon différente à chaque manche.</p></div>' : '')
  + '<p class="doux petit">De 4 à 12 joueurs, dans la même pièce. C\'est encore mieux à partir de 5.</p>'
  + App.B('aide.revoir', 'Revoir l\'aide de départ', { c: 'btn-secondary' }) + App.B('jeux.regles', 'Tous les jeux', { c: 'btn-discret', a: 'tous' });
};

App.fenetres.appli = () => App.tete('Réglages')
  + '<div class="reglage"><h3>Apparence</h3>' + App.segments('menu.theme', ['auto', 'light', 'dark'].map((k) => [k, App.theme.LABELS[k]]), App.theme.get()) + '</div>'
  + '<div class="reglage"><h3>Sons</h3>' + App.segments('menu.sons', [['oui', 'Oui'], ['non', 'Non']], App.db.data.sons ? 'oui' : 'non') + '<p>Ceux de toute la table sortent du téléphone de l\'organisateur : monte son volume et enlève le mode silencieux.</p></div>'
  + (App.partie.etat === 'joue' ? '' : '<div class="groupe">' + App.B('ui.ouvrir', '', { c: 'ligne', a: 'famille', html: '<span>Mots de la famille : ' + App.db.data.famille.length + '</span>' + App.icon('chevron-right') }) + '</div>')
  + (App.partie.etat === 'joue' ? '' : '<div class="reglage"><h3>Mots et palmarès</h3><div class="deux">' + App.B('donnees.sauver', 'Sauvegarder', { i: 'download' }) + App.B('donnees.choisir', 'Restaurer', {}) + '</div><p>Un fichier à garder, au cas où le téléphone les efface. Restaurer ajoute, sans rien retirer.</p><input type="file" id="fichier" data-k="fichier" accept=".json,application/json" hidden></div>')
  + App.B('minuit.essai', 'Essayer le décompte de minuit', {})
  + '<p class="doux petit centre">Version ' + App.VERSION + '</p>';
App.actions['menu.sons'] = (v) => { App.db.data.sons = v === 'oui'; App.db.save(); App.son.reveiller(); App.son.jouer('atoi'); App.render(); };
App.actions['menu.theme'] = (m) => { App.theme.set(m); App.render(); };

App.actions['donnees.sauver'] = async () => {
  const nom = 'ramdam-' + App.ui.today() + '.json', f = new File([App.db.sauvegarde()], nom, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
App.actions['donnees.choisir'] = () => { const c = document.getElementById('fichier'); if (c) c.click(); };
App.restaurerFichier = async (f) => {
  if (!f) return;
  const res = f.size < 3000000 ? App.db.restaurer(await f.text()) : null;
  if (!res) return App.ui.toast('Ce fichier n\'est pas une sauvegarde de Ramdam. Rien n\'a changé.');
  App.render();
  App.ui.toast(res.laisses ? res.laisses + ' mots laissés de côté : 60 au plus' : !res.parties && !res.mots ? 'Tout y était déjà' : 'Ajouté : ' + App.s(res.parties, 'partie') + ' et ' + App.s(res.mots, 'mot'));
};
if (typeof document !== 'undefined') document.addEventListener('change', (e) => { if (e.target.id === 'fichier') { App.restaurerFichier(e.target.files[0]); e.target.value = ''; } });
