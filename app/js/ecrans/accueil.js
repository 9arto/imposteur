/* Imposteur — ACCUEIL, PRÉNOM, connexion et fins de partie. */
window.App = window.App || {};
App.page = 'accueil';   // 'accueil' ou 'prenom' (hors partie)
App.saisie = { creer: true, code: '', erreur: '', occupe: false };

App.ERREURS = {
  code: 'Le code a 5 lettres ou chiffres.', absente: 'Partie introuvable. Vérifie le code.', complete: 'La partie est complète (12 joueurs).',
  refus: 'Le jeu en ligne a refusé la connexion. Réessaie dans un instant.', reseau: 'Pas de connexion. Vérifie le wifi ou la 4G.'
};
App.erreur = (e) => { if (!App.ERREURS[e && e.type]) console.error(e); return App.ERREURS[e && e.type] || 'Connexion impossible. Réessaie.'; };

App.ecrans.accueil = function () {
  const m = App.partie._lire(), x = App.saisie.erreur;
  return {
    id: 'accueil', c: 'accueil',
    corps: '<div class="eventail" aria-hidden="true"><i>?</i><i>?</i><i>!</i></div><div class="titre"><h1>Ramdam</h1><p class="doux">Les jeux de la soirée,<br>chacun sur son téléphone.</p></div>'
      + (x ? '<p class="erreur centre" role="alert">' + App.ui.esc(x) + '</p>' : ''),
    pied: (m ? App.B('accueil.revenir', 'Revenir dans la partie ' + m.code, { c: 'btn-primary', k: 'rev' }) : '')
      + App.B('accueil.creer', 'Créer une partie', { c: m ? 'btn-secondary' : 'btn-primary', k: 'creer' }) + App.B('accueil.rejoindre', 'Rejoindre une partie', { k: 'rej' })
      + (App.db.data.historique.length ? App.B('classement.voir', 'Classement', { a: 'toujours', i: 'trophy', k: 'palm' }) : '')
      + '<div class="deux" data-k="bas">' + App.B('ui.ouvrir', 'Règles', { c: 'btn-discret', a: 'regles', i: 'book-open' }) + App.B('ui.ouvrir', 'Réglages', { c: 'btn-discret', a: 'appli', i: 'sliders-horizontal' }) + '</div>'
  };
};
App.ecrans.prenom = function () {
  const s = App.saisie, e = App.ui.esc;
  return {
    id: 'prenom', c: 'en-haut',
    haut: App.B('accueil.retour', '', { c: 'btn-icon', i: 'chevron-left', l: 'Retour', x: s.occupe }),
    corps: '<h1>' + (s.creer ? 'Nouvelle partie' : 'Rejoindre') + '</h1>'
      + (s.creer ? '' : '<div><label for="code">Code de la partie</label><input type="text" id="code" class="code" maxlength="7" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="5 lettres ou chiffres" value="' + e(s.code) + '"></div>')
      + '<div><label for="nom">Ton prénom</label><input type="text" id="nom" maxlength="16" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" placeholder="Prénom ou surnom" value="' + e(App.db.data.nom) + '"></div>'
      + (s.erreur ? '<p class="erreur" role="alert">' + e(s.erreur) + '</p>' : '')
      + App.B('accueil.valider', s.occupe ? 'Connexion…' : (s.creer ? 'Créer la partie' : 'Rejoindre'), { c: 'btn-primary', x: s.occupe, k: 'ok' }) // en haut : visible au-dessus du clavier
  };
};
App.ecrans.attente = () => ({
  id: 'attente', corps: '<div class="titre"><h1>Connexion…</h1><p class="doux">Retour dans la partie.</p></div>',
  pied: App.partie.etat === 'joue' ? App.B('ui.ouvrir', 'Quitter la partie', { c: 'btn-discret', a: 'quitter' }) : ''
});
App.ecrans.arret = function (etat) {
  const t = { retire: ['Tu n\'es plus dans la partie', 'Tu peux revenir en scannant le QR code.'], finie: ['Partie terminée', 'La partie a été fermée.'], ailleurs: ['Partie ouverte ailleurs', 'Elle continue dans un autre onglet de ce téléphone.'] }[etat];
  return {
    id: 'arret-' + etat, corps: '<div class="titre"><h1>' + t[0] + '</h1><p class="doux">' + t[1] + '</p></div>',
    pied: etat === 'ailleurs' ? App.B('accueil.revenir', 'Continuer ici', { c: 'btn-primary' }) : App.B('accueil.debut', 'Retour à l\'accueil', { c: 'btn-primary' })
  };
};

App.aller = function (page, plus) { App.page = page; Object.assign(App.saisie, { erreur: '' }, plus); App.render(); };
App.actions['accueil.creer'] = () => App.aller('prenom', { creer: true });
App.actions['accueil.rejoindre'] = () => App.aller('prenom', { creer: false });
App.actions['accueil.retour'] = () => App.aller('accueil');
App.actions['accueil.debut'] = () => { App.partie.etat = ''; App.aller('accueil', { code: '' }); };
App.actions['accueil.revenir'] = () => App.revenir();

App.actions['accueil.valider'] = async () => {
  const s = App.saisie, P = App.partie, champ = (id) => (document.getElementById(id) || { value: '' }).value;
  if (s.occupe) return;
  const nom = P.bonNom(champ('nom'));
  if (!s.creer) s.code = P.bonCode(champ('code'));
  const manque = !s.creer && s.code.length !== 5 ? 'code' : (!nom ? 'nom' : '');
  if (manque) { s.erreur = manque === 'code' ? App.ERREURS.code : 'Écris ton prénom.'; App.render(); document.getElementById(manque).focus(); return; }
  App.db.data.nom = nom; App.db.save();
  s.erreur = ''; s.occupe = true; App.render();
  try {
    if (s.creer) await P.creer(nom, App.db.data.reglages, App.db.data.famille, App.db.data.joues, App.db.data.soiree, App.db.data.posees, App.db.data.maison);
    else await P.rejoindre(s.code, nom);
    App.page = 'accueil'; s.code = '';
  } catch (e) { s.erreur = App.erreur(e); }
  s.occupe = false; App.render();
};

/* Retour dans une partie déjà commencée sur ce téléphone. Renvoie true si on y est. */
App.revenir = async function (code) {
  App.saisie.erreur = '';
  let la = false;
  try { la = await App.partie.revenir(code); if (!la && !code) App.aller('accueil', { erreur: App.partie._lire() ? App.ERREURS.refus : 'Cette partie est terminée.' }); }
  catch (e) { App.page = 'accueil'; App.saisie.erreur = App.erreur(e); la = true; }
  App.render();
  return la;
};
