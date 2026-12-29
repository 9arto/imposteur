/* Imposteur — SALON : inviter, voir qui est là, régler, commencer. */
window.App = window.App || {};
/* Le QR code ne change pas pendant la partie : calculé une fois. */
App.qrPartie = function () { const l = App.partie.lienPartie(); if (!App._qr || App._qr.l !== l) App._qr = { l, svg: App.qr.svg(l) }; return App._qr.svg; };

App.salonVu = 0; // joueurs déjà comptés : un petit son à chaque arrivée
App.ecrans.salon = function (p) {
  const P = App.partie, la = p.joueurs.filter((j) => j.la), e = App.ui.esc;
  if (App._ecran === 'salon' && la.length > App.salonVu) App.son.jouer('joueur');
  App.salonVu = la.length;
  if (p.jeu) return App.preparation(p);
  return {
    id: 'salon', haut: '<span>Partie ' + e(P.code) + '</span>' + App.boutonInfo() + App.boutonMenu(),
    corps: '<button type="button" class="invite" data-act="ui.ouvrir" data-arg="qr" data-k="qr">' + App.qrPartie() + '<span>Scanne pour jouer ou tape le code<b>' + e(P.code) + '</b></span></button>'
      + '<h1 class="centre compte" data-k="n' + la.length + '">' + App.s(la.length, 'joueur') + '</h1>'
      + '<ul class="pastilles">' + la.map((j) => '<li data-k="' + e(j.id) + '"' + (P.absent(j.id) ? ' class="absent"' : '') + '>' + e(j.nom) + (j.id === P.moi() && la.length > 1 ? ' (toi)' : '') + '</li>').join('') + '</ul>'
      + (P.hote ? '<div class="groupe" data-k="ambiance">' + App.B('ui.ouvrir', '', { c: 'ligne', a: 'ambiance', html: '<span>' + App.titreAmbiance(P.S.reglages) + '</span>' + App.icon('chevron-right') }) + '</div>' : '')
      + (P.hote ? '<div class="reglage choisit" data-k="qui"><h3>Qui choisit le jeu ?</h3>' + App.segments('salon.choisit', [['vote', 'On vote'], ['moi', 'Moi'], ['hasard', 'Hasard'], ['programme', 'Programme']], p.choisit) + '</div>'
        : '<p class="doux petit centre">' + { vote: 'Vous choisirez le jeu ensemble, par vote.', moi: e(App.vraiNom(P.hoteId())) + ' choisira le jeu.', hasard: 'Le jeu sera tiré au hasard.', programme: 'Les jeux suivent le programme de la soirée.' }[p.choisit] + '</p>'),
    pied: (App.aUnClassement() ? '<div class="deux" data-k="deux">' + App.B('salon.partager', 'Inviter', { i: 'share-2', k: 'part' }) + App.B('classement.voir', 'Classement', { a: '', i: 'trophy', k: 'cl' }) + '</div>' : App.B('salon.partager', 'Envoyer le lien', { i: 'share-2', k: 'part' }))
      + (P.hote ? App.boutonJeu(p)
        : '<p class="doux centre" data-k="go">' + e(App.vraiNom(P.hoteId())) + ' lance le premier jeu.</p>')
  };
};
/* Un jeu est choisi et il a des réglages : l'organisateur les voit ici, puis commence. */
App.preparation = function (p) {
  const P = App.partie, k = p.jeu, f = App.FICHES[k], n = p.joueurs.filter((j) => j.la).length, J = App.JEUX[k];
  return {
    id: 'prepare-' + k, haut: '<span class="nomjeu">' + App.badge(k, 'mini') + (P.hote ? 'Réglages · ' : '') + f.nom + '</span>' + App.boutonInfo() + App.boutonMenu(),
    corps: P.hote ? '<h1 class="cache">Réglages</h1>' + App.REGLAGES[k]()
      : '<div class="titre">' + App.badge(k, 'grand') + '<h1>' + f.nom + '</h1><p class="doux">' + App.ui.esc(App.vraiNom(P.hoteId())) + ' règle la partie, puis elle commence.</p></div>',
    pied: P.hote ? (n < J.min ? App.B('jeux.rejouer', 'Encore ' + App.s(J.min - n, 'joueur'), { a: k, c: 'btn-primary', x: true, k: 'go' })
        : App.B('jeux.rejouer', 'Commencer', { a: k, c: 'btn-primary', k: 'go' }))
      + App.B('jeux.salon', 'Changer de jeu', { k: 'autre' }) : ''
  };
};
App.actions['salon.choisit'] = (v) => App.regler({ choisit: v });
App.actions['salon.partager'] = async () => {
  const url = App.partie.lienPartie();
  if (navigator.share) { try { await navigator.share({ title: 'Ramdam', text: 'Rejoins-nous sur Ramdam', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); App.ui.toast('Lien copié'); } catch (e) { App.ui.toast('Donne le code ' + App.partie.code); }
};

App.fenetres.qr = () => (App.partie.etat === 'joue' ? App.tete('Rejoindre la partie') + '<div class="grand-qr">' + App.qrPartie() + '</div><p class="grand-code">' + App.ui.esc(App.partie.code) + '</p>' + App.B('salon.partager', 'Envoyer le lien', { i: 'share-2' }) : '');

/* ---------- Réglages de la partie (organisateur, au salon) ---------- */
App.segments = (act, valeurs, choisi) => '<div class="segmented">' + valeurs.map((v) => App.B(act, v[1], { c: '', a: v[0], p: String(v[0]) === String(choisi) })).join('') + '</div>';
/* Quels mots : la note sous le choix ('' = thèmes cochés à la main). */
App.GROUPES = { famille: 'Connus de 7 à 90 ans.', amis: 'Marques, séries, réseaux, soirées… Pour la trentaine.', tous: 'Les deux mélangés.', '': 'Tes thèmes, choisis un par un.' };
App.REGLAGES = {}; // un jeu reglable (App.JEUX) fournit ici ses blocs de réglages
App.REGLAGES.imposteur = function () {
  const P = App.partie, r = P.S.reglages, modes = App.moteur.lireModes(r), forme = r.forme || 'mots', puces = (act, l, noms, choisi) => '<div class="puces">' + l.map((x) => App.B(act, noms[x].nom, { c: 'puce', a: x, p: x === choisi, i: x === choisi ? 'check' : '' })).join('') + '</div>', bloc = (t, corps, note) => '<div class="reglage"><h3>' + t + '</h3>' + corps + (note ? '<p>' + note + '</p>' : '') + '</div>';
  const essentiel = bloc('Façon de jouer', puces('salon.forme', ['surprise'].concat(App.moteur.FORMES), App.FORMES, forme), App.FORMES[forme].note)
    + bloc('Les mots', App.segments('salon.groupe', [['famille', 'En famille'], ['amis', 'Entre amis'], ['tous', 'Tous']], App.moteur.groupe(r.themes)), App.GROUPES[App.moteur.groupe(r.themes)])
    + bloc('Manches', App.segments('salon.manches', [[3, '3'], [5, '5'], [7, '7']], r.manches));
  /* Ce qui est replié se lit sans ouvrir : une phrase dit ce qui est choisi. */
  const resume = [r.nb === 2 ? '2 imposteurs' : '1 imposteur', r.tours > 1 ? r.tours + ' tours de table' : '1 tour de table', r.debat ? r.debat + ' min de discussion' : 'discussion libre']
    .concat(r.defis ? 'défis' : [], r.appui ? 'vote appuyé' : [], r.complice ? 'complice' : []).join(', ');
  const bouton = App.B('salon.plus', '', { c: 'plus-options', k: 'plus', html: '<span><b>' + (App.plusOptions ? 'Moins d\'options' : 'Plus d\'options') + '</b><small>' + resume + '</small></span>' + App.icon('chevron-right') }).replace('<button', '<button aria-expanded="' + !!App.plusOptions + '"');
  if (!App.plusOptions) return essentiel + bouton;
  return essentiel + bouton
    + bloc('L\'imposteur', '<div class="puces">' + App.moteur.MODES.map((x) => { const oui = modes.indexOf(x) >= 0; return App.B('salon.mode', App.IMPOSTEUR[x].nom, { c: 'puce', a: x, p: oui, i: oui ? 'check' : 'plus' }); }).join('') + '</div>',
      modes.length > 1 ? 'Ça change à chaque manche. Le mode est annoncé avec les cartes.' : App.IMPOSTEUR[modes[0]].note + ' Tu peux choisir plusieurs modes.')
    + bloc('Nombre d\'imposteurs', App.segments('salon.nb', [[1, '1'], [2, '2']], r.nb), r.nb === 2 ? 'À partir de ' + App.moteur.DEUX + ' joueurs. Un seul en dessous.' : '')
    + bloc('Tours de table', App.segments('salon.tours', [[1, '1'], [2, '2'], [3, '3']], r.tours))
    + bloc('Temps de discussion', App.segments('salon.debat', [[0, 'Libre'], [1, '1 min'], [2, '2 min'], [3, '3 min']], r.debat || 0), r.debat ? 'À la fin, ton téléphone sonne. Tu lances le vote quand tu veux.' : '')
    + bloc('Petits défis', App.segments('salon.defis', [['oui', 'Oui'], ['non', 'Non']], r.defis ? 'oui' : 'non'), r.defis ? 'Un gage pour rire à qui perd la manche. On peut toujours refuser.' : '')
    + bloc('Vote appuyé', App.segments('salon.appui', [['oui', 'Oui'], ['non', 'Non']], r.appui ? 'oui' : 'non'), r.appui ? 'Sûr de toi ? Appuie ton vote : 1 point de plus si c\'est juste, 1 de moins sinon.' : '')
    + bloc('Complice', App.segments('salon.complice', [['oui', 'Oui'], ['non', 'Non']], r.complice ? 'oui' : 'non'), r.complice ? 'Il a le mot, sait qui est l\'imposteur et l\'aide en cachette. À partir de ' + App.moteur.COMPLICE[r.nb - 1] + ' joueurs.' : '')
    + '<div class="groupe">' + App.B('ui.ouvrir', '', { c: 'ligne', a: 'themes', html: '<span>Thèmes : ' + (r.themes || App.moteur.themesDe('famille')).length + ' sur ' + App.MOTS.length + '</span>' + App.icon('chevron-right') })
    + App.B('ui.ouvrir', '', { c: 'ligne', a: 'famille', html: '<span>Mots de la famille : ' + App.db.data.famille.length + '</span>' + App.icon('chevron-right') }) + '</div>';
};
App.plusOptions = false;
App.THEMES_Q = { reveillon: 'Réveillon', famille: 'Famille', amis: 'Amis', couple: 'Couple', boulot: 'Boulot', souvenirs: 'Souvenirs', fetes: 'Fêtes', ete: 'Été', halloween: 'Halloween', anniversaire: 'Anniversaire' };
App.reglagesQuestions = function (suite) {
  const r = App.partie.S.reglages, l = App.moteur.themesQ(r.themesQ);
  return '<div class="reglage"><h3>Autour de la table</h3><div class="puces">' + App.moteur.THEMES_Q.map((t) => { const oui = l.indexOf(t) >= 0; return App.B('salon.themeQ', App.THEMES_Q[t], { c: 'puce', a: t, p: oui, i: oui ? 'check' : 'plus' }); }).join('') + '</div><p>Coche ce qui vous ressemble, les questions se mélangent.</p></div>' + App.B('salon.tousQ', l.length === App.moteur.THEMES_Q.length ? 'Tout décocher (reste Famille)' : 'Tout cocher', { k: 'tousq' })
    + (suite || '') + '<div class="groupe">' + App.B('ui.ouvrir', '', { c: 'ligne', a: 'maison', html: '<span>Vos questions : ' + App.db.data.maison.length + '</span>' + App.icon('chevron-right') }) + '</div>';
};
App.REGLAGES.qui = () => App.reglagesQuestions();
App.REGLAGES.debat = () => { const r = App.partie.S.reglages; return App.reglagesQuestions('<div class="reglage"><h3>Débats sur vous</h3>' + App.segments('salon.prenoms', [['oui', 'Oui'], ['non', 'Non']], r.prenoms !== false ? 'oui' : 'non') + '<p>Certains débats portent sur quelqu\'un de la table.</p></div>'); };
App.NIVEAUX = { 1: 'Facile', 2: 'Normal', 3: 'Difficile' };
App.titreAmbiance = (r) => {
  const l = App.moteur.ambiancesDe(r), nom = !l ? 'à ma façon' : !l.length ? 'aucune' : l.length === 1 ? App.THEMES_Q[l[0]] : l.length + ' choisies';
  return 'Ambiance : ' + nom + (r.niveau === 1 || r.niveau === 3 ? ' · ' + App.NIVEAUX[r.niveau] : '');
};
App.fenetres.ambiance = function () {
  if (!App.partie.hote || !App.partie.S) return '';
  const r = App.partie.S.reglages, l = App.moteur.ambiancesDe(r) || [];
  return App.tete('Ambiance de la soirée') + '<div class="puces">' + App.moteur.AMBIANCES.map((a) => { const oui = l.indexOf(a) >= 0; return App.B('salon.ambiance', App.THEMES_Q[a], { c: 'puce', a, p: oui, i: oui ? 'check' : 'plus' }); }).join('') + '</div>'
    + '<p class="doux petit">Coches-en une ou plusieurs : les mots et les questions se mélangent. Aucune : « En famille ».</p>' + App.B('salon.sansAmbiance', 'Tout décocher', { x: !l.length })
    + '<div class="reglage"><h3>Difficulté</h3>' + App.segments('salon.niveau', [['1', 'Facile'], ['2', 'Normal'], ['3', 'Difficile']], String(r.niveau || 2)) + '<p>Change la cible, le temps, le nombre d\'essais et les mots à mimer.</p></div>';
};
App.actions['salon.ambiance'] = (a) => {
  const l = App.moteur.ambiancesDe(App.partie.S.reglages) || [];
  App.regler(App.moteur.ambiances(l.indexOf(a) >= 0 ? l.filter((x) => x !== a) : l.concat(a)));
};
App.actions['salon.sansAmbiance'] = () => App.regler(App.moteur.ambiances([]));
App.actions['salon.niveau'] = (v) => App.regler({ niveau: +v });
App.actions['salon.tousQ'] = () => { const tout = App.moteur.themesQ(App.partie.S.reglages.themesQ).length === App.moteur.THEMES_Q.length; App.regler({ themesQ: tout ? ['famille'] : App.moteur.THEMES_Q.slice() }); };
App.actions['salon.themeQ'] = (t) => {
  const l = App.moteur.themesQ(App.partie.S.reglages.themesQ), reste = l.filter((x) => x !== t);
  if (!reste.length) return App.ui.toast('Garde au moins un thème');
  App.regler({ themesQ: reste.length < l.length ? reste : l.concat(t) });
};
App.actions['salon.prenoms'] = (v) => App.regler({ prenoms: v === 'oui' });

/* ---------- Vos questions (gardées sur ce téléphone) ---------- */
App.pourQui = 'qui';
App.fenetres.maison = function () {
  const l = App.db.data.maison, e = App.ui.esc, debat = App.pourQui === 'debat';
  return App.tete('Vos questions')
    + '<div class="reglage">' + App.segments('maison.pour', [['qui', 'Qui de nous'], ['debat', 'Débat']], App.pourQui) + '</div>'
    + '<div><label for="question">' + (debat ? 'Une affirmation (pour ou contre)' : 'La suite de « Qui de nous… »') + '</label><div class="ajout"><input type="text" id="question" maxlength="140" autocomplete="off" placeholder="' + (debat ? 'Mamie triche à la belote.' : 'finirait la raclette de Papi ?') + '">' + App.B('maison.ajouter', 'Ajouter', { c: 'btn-secondary' }) + '</div></div>'
    + (l.length ? '<div class="puces">' + l.map((m, i) => App.B('maison.retirer', (m.j === 'debat' ? 'Débat : ' : '… ') + m.q, { c: 'puce', a: String(i), i: 'x', k: m.j + m.q, l: 'Retirer ' + m.q })).join('') + '</div>' : '')
    + '<p class="doux petit">Elles restent sur ce téléphone et se mélangent aux autres quand tu organises.</p>';
};
App.changerMaison = function (l) {
  const avant = App.db.data.maison;
  App.db.data.maison = App.moteur.maison(l);
  if (!App.db.save()) { App.db.data.maison = avant; return false; }
  if (App.partie.hote) App.partie.commander((m, S) => { if (S.phase !== 'salon') return false; S.maison = m.maison(App.db.data.maison); return true; });
  App.render(); return true;
};
App.actions['maison.pour'] = (v) => { App.pourQui = v; App.render(); };
App.actions['maison.ajouter'] = () => {
  const c = document.getElementById('question'), q = c.value.trim();
  if (!q) return App.ui.toast('Écris une question');
  if (App.db.data.maison.length >= 60) return App.ui.toast('60 questions au plus');
  c.value = ''; // avant le réaffichage, qui garde ce que contient le champ
  if (!App.changerMaison(App.db.data.maison.concat({ j: App.pourQui, q }))) c.value = q;
};
App.actions['maison.retirer'] = (i) => App.changerMaison(App.db.data.maison.filter((_, n) => n !== +i));
App.actions['salon.plus'] = () => { App.plusOptions = !App.plusOptions; App.render(); };
App.fenetres.partie = function () {
  const P = App.partie; if (!P.hote || !P.pub || P.pub.phase !== 'salon') return '';
  return App.tete('Réglages d\'Imposteur') + App.REGLAGES.imposteur();
};
App.fenetres.themes = function () {
  const P = App.partie; if (!P.hote || !P.pub || P.pub.phase !== 'salon') return '';
  const S = P.S, r = S.reglages, choisis = r.themes || App.moteur.themesDe('famille'), liste = (amis) => App.MOTS.filter((t) => (t.pour === 'amis') === amis).map((t) => puce('salon.theme', t.id, t.nom, choisis.indexOf(t.id) >= 0)).join('');
  const puce = (act, id, nom, oui) => App.B(act, nom, { c: 'puce', a: id, p: oui, i: oui ? 'check' : 'plus' });
  return App.tete('Thèmes', 'partie') + '<div class="reglage"><h3>Pour tout le monde</h3><div class="puces">' + liste(false)
    + (S.famille.length >= App.moteur.FAMILLE_MIN ? puce('salon.themeFamille', '', 'La famille', r.famille) : '') + '</div></div>'
    + '<div class="reglage"><h3>Entre amis</h3><div class="puces">' + liste(true) + '</div></div>'
    + (App.moteur.aDesMots(S) ? '' : '<p class="erreur" role="alert">Garde au moins un thème.</p>') + '<div class="deux">' + App.B('salon.tous', 'Tout choisir', { x: choisis.length === App.MOTS.length }) + App.B('salon.aucun', 'Tout décocher', { x: !choisis.length }) + '</div>';
};
/* Change un réglage de la partie et le retient pour la prochaine fois. */
App.regler = function (change) {
  const P = App.partie; if (!P.hote) return;
  P.commander((m, S) => { if (S.phase !== 'salon') return false; S.reglages = m.reglages(Object.assign({}, S.reglages, change)); return true; });
  App.db.data.reglages = Object.assign({}, App.db.data.reglages, P.S.reglages); App.db.save();
};
App.actions['salon.mode'] = (v) => { // plusieurs à la fois, jamais aucun
  const l = App.moteur.lireModes(App.partie.S.reglages), reste = l.filter((x) => x !== v);
  if (!reste.length) return App.ui.toast('Garde au moins un mode');
  App.regler({ modes: reste.length < l.length ? reste : l.concat(v) });
};
App.actions['salon.forme'] = (v) => App.regler({ forme: v });
App.actions['salon.nb'] = (v) => App.regler({ nb: +v });
App.actions['salon.manches'] = (v) => App.regler({ manches: +v });
App.actions['salon.tours'] = (v) => App.regler({ tours: +v });
App.actions['salon.debat'] = (v) => App.regler({ debat: +v });
App.actions['salon.defis'] = (v) => App.regler({ defis: v === 'oui' });
App.actions['salon.appui'] = (v) => App.regler({ appui: v === 'oui' });
App.actions['salon.complice'] = (v) => App.regler({ complice: v === 'oui' });
App.actions['salon.groupe'] = (g) => App.regler({ themes: App.moteur.themesDe(g) });
App.actions['salon.tous'] = () => App.regler({ themes: App.moteur.themesDe('tous') });
App.actions['salon.aucun'] = () => App.regler({ themes: [] });
App.actions['salon.themeFamille'] = () => App.regler({ famille: !App.partie.S.reglages.famille });
App.actions['salon.theme'] = (id) => {
  const l = App.partie.S.reglages.themes || App.moteur.themesDe('famille');
  App.regler({ themes: l.indexOf(id) >= 0 ? l.filter((x) => x !== id) : l.concat(id) });
};

/* ---------- Mots de la famille ---------- */
App.fenetres.famille = function () {
  const l = App.db.data.famille, n = App.moteur.FAMILLE_MIN - l.length, P = App.partie, salon = P.etat === 'joue';
  if (salon && !(P.hote && P.pub && P.pub.phase === 'salon')) return '';
  return App.tete('Mots de la famille', salon ? 'partie' : 'appli')
    + '<p class="doux petit">Le chien, une recette, un lieu de vacances… Des mots que tout le monde connaît chez toi.</p>'
    + '<div><label for="mot">Nouveau mot</label><div class="ajout"><input type="text" id="mot" maxlength="24" autocomplete="off" placeholder="Raclette de Papi">' + App.B('famille.ajouter', 'Ajouter', { c: 'btn-secondary' }).replace('<button', '<button data-entree') + '</div></div>'
    + (l.length ? '<div class="puces">' + l.map((m) => App.B('famille.retirer', m, { c: 'puce', a: m, i: 'x', k: m, l: 'Retirer ' + m })).join('') + '</div>' : '')
    + '<p class="petit" role="status">' + (n > 0 ? 'Encore ' + App.s(n, 'mot') + ' pour pouvoir les jouer.' : App.s(l.length, 'mot') + ' sur 60. Prêts à jouer.') + '</p>'
    + '<p class="doux petit">Gardés sur ce téléphone. Ils sont envoyés seulement pendant tes parties.</p>';
};
App.changerFamille = function (l) {
  const avant = App.db.data.famille;
  App.db.data.famille = App.moteur.famille(l);
  if (!App.db.save()) { App.db.data.famille = avant; return false; }
  if (App.partie.hote) App.partie.commander((m, S) => { if (S.phase !== 'salon') return false; S.famille = m.famille(App.db.data.famille); return true; });
  App.render(); return true;
};
App.actions['famille.ajouter'] = () => {
  const c = document.getElementById('mot'), mot = c.value.replace(/\s+/g, ' ').trim(), n = App.db.data.famille.length;
  if (!mot) { c.focus(); return; }
  if (n >= 60) { App.ui.toast('60 mots au plus'); return; }
  if (App.changerFamille(App.db.data.famille.concat(mot))) { if (App.db.data.famille.length === n) App.ui.toast('Déjà dans la liste'); c.value = ''; c.focus(); }
};
App.actions['famille.retirer'] = (m) => App.changerFamille(App.db.data.famille.filter((x) => x !== m));
