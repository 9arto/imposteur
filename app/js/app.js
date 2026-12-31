/* Imposteur — démarrage. */
window.App = window.App || {};
App.VERSION = '0.18.3'; // à augmenter en même temps que VERSION dans sw.js

/* À chaque nouvelle de la partie : adresse de la page, écran allumé, mots joués et scores de la soirée retenus, affichage. */
App.partie.onChange = function () {
  const P = App.partie, h = P.etat === 'joue' ? '#p=' + P.code : '';
  if (P.etat !== 'entre' && location.hash !== h) history.replaceState(null, '', location.pathname + h);
  if (P.hote && P.S.faites && JSON.stringify(App.db.data.posees) !== JSON.stringify(P.S.faites)) { App.db.data.posees = JSON.parse(JSON.stringify(P.S.faites)); App.db.save(); }
  if (P.hote && P.S.joues.length && App.db.data.joues.join('|') !== P.S.joues.join('|')) { App.db.data.joues = P.S.joues.slice(); App.db.save(); }
  if (P.hote && P.S.soiree && JSON.stringify(App.db.data.soiree) !== JSON.stringify(P.S.soiree)) { App.db.data.soiree = JSON.parse(JSON.stringify(P.S.soiree)); App.db.save(); }
  const faites = P.etat === 'joue' && P.pub && P.pub.soiree && P.pub.soiree.h;
  if (faites && faites.length && App.db.noter(faites)) App.db.save();
  App.veille();
  App.render();
};
/* L'écran ne s'éteint pas pendant une partie (redemandé à chaque retour dans l'appli). */
App.veille = async function () {
  const veut = App.partie.etat === 'joue' && document.visibilityState === 'visible';
  if (!navigator.wakeLock || App._verrouEnCours) return;
  if (veut && !App._verrou) {
    App._verrouEnCours = true;
    try { const v = App._verrou = await navigator.wakeLock.request('screen'); v.addEventListener('release', () => { if (App._verrou === v) App._verrou = null; }); } catch (e) { /* refusé (batterie faible) */ }
    App._verrouEnCours = false;
  } else if (!veut && App._verrou) { App._verrou.release().catch(() => {}); App._verrou = null; }
};
document.addEventListener('visibilitychange', () => App.veille());

App.codeAdresse = () => { const m = /[#&]p=([^&]+)/.exec(location.hash); return m ? App.partie.bonCode(m[1]) : ''; };
/* Lien d'une partie : on y revient si on y était déjà, sinon on demande le prénom. */
App.entrer = async function () {
  const code = App.codeAdresse();
  if (code) { if (!(await App.revenir(code))) App.aller('prenom', { creer: false, code }); }
  else if (App.partie._lire()) await App.revenir();
  else { App.render(); App.partie.menage(); }
};
window.addEventListener('hashchange', () => { if (App.partie.etat === 'joue') App.partie.onChange(); else App.entrer(); });

App.db.load();
App.entrer();
App.update.init();
