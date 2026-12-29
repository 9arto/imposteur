/* Ramdam — LA FÊTE : le décompte de minuit et le podium de fin de soirée. */
window.App = window.App || {};
App.fenetres = App.fenetres || {}; App.actions = App.actions || {};

/* ---------- Minuit ---------- */
/* Le 31 décembre, de 23 h 59 min 30 à 00 h 01, chaque téléphone affiche le décompte avec sa propre horloge : rien ne passe par le réseau. */
App.minuit = {
  essai: 0, ferme: 0, // essai : heure d'un « minuit » d'essai ; ferme : minuit refermé à la main
  cible(t) {
    if (this.essai) return this.essai;
    const d = new Date(t);
    if (d.getMonth() === 11 && d.getDate() === 31) return new Date(d.getFullYear() + 1, 0, 1).getTime();
    if (d.getMonth() === 0 && d.getDate() === 1) return new Date(d.getFullYear(), 0, 1).getTime();
    return 0;
  },
  /* Ce qu'il faut montrer à l'instant t : null, { reste: secondes } ou { annee }. */
  etat(t) {
    const c = this.cible(t); if (!c || c === this.ferme) return null;
    const r = c - t; if (r > 30000 || r < -60000) { if (this.essai && r < -60000) this.essai = 0; return null; }
    return r > 0 ? { reste: Math.ceil(r / 1000) } : { annee: this.essai ? new Date(c).getFullYear() + 1 : new Date(c + 3600000).getFullYear() };
  },
  tic() {
    const e = this.etat(Date.now()); let el = document.getElementById('minuit');
    if (!e) { if (el) el.remove(); return; }
    const texte = e.reste ? String(e.reste) : 'Bonne année ' + e.annee + ' !';
    if (!el) {
      el = document.createElement('div'); el.id = 'minuit'; el.className = 'minuit'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-label', 'Décompte de minuit');
      el.innerHTML = '<div class="confettis" aria-hidden="true">' + '<i></i>'.repeat(18) + '</div><p></p><h2></h2>' + App.B('minuit.fermer', 'Revenir au jeu', {});
      document.body.appendChild(el);
    }
    const h = el.querySelector('h2'); if (h.textContent === texte) return;
    h.textContent = texte; h.className = e.reste ? 'chiffre' : 'voeux';
    el.querySelector('p').textContent = e.reste ? 'Minuit dans' : '';
    if (!e.reste) { el.classList.add('entre'); App.son.jouer('fin'); App.motion.haptic(); }
  }
};
App.actions['minuit.fermer'] = () => { App.minuit.ferme = App.minuit.cible(Date.now()); App.minuit.essai = 0; App.minuit.tic(); };
App.actions['minuit.essai'] = () => { App.fermer(); App.minuit.ferme = 0; App.minuit.essai = Date.now() + 8000; App.minuit.tic(); };
if (typeof document !== 'undefined') setInterval(() => App.minuit.tic(), 250);

/* ---------- Podium ---------- */
/* Les trois premiers de la soirée et des titres pour rire, tirés des scores partagés par la table. */
App.titresSoiree = function (s) {
  const r = [], jeux = {};
  (s.h || []).forEach((p) => {
    const haut = Math.max(0, ...p.j.map((y) => y[1])); if (!haut) return;
    const G = jeux[p.g] = jeux[p.g] || {}; p.j.forEach((y) => { if (y[1] === haut) G[y[0]] = (G[y[0]] || 0) + 1; });
  });
  Object.keys(jeux).forEach((g) => {
    const l = Object.keys(jeux[g]).sort((a, b) => jeux[g][b] - jeux[g][a]);
    if (App.nomJeu(g) && (l.length === 1 || jeux[g][l[0]] > jeux[g][l[1]])) r.push(['Meilleur score · ' + App.nomJeu(g), l[0]]);
  });
  const v = s.j.slice().sort((a, b) => b.v - a.v || b.pts - a.pts);
  if (v[0] && v[0].v > 1) r.unshift(['Collection de victoires', v[0].nom]);
  const bas = s.j.slice().sort((a, b) => a.pts - b.pts || a.v - b.v);
  if (s.j.length > 3) r.push(['Prix du plus beau sourire', bas[0].nom]);
  return r;
};
App.podiumHTML = function (s) {
  const e = App.ui.esc, l = s.j.slice().sort((a, b) => b.pts - a.pts || b.v - a.v), rang = (x) => 1 + l.filter((y) => y.pts > x.pts).length;
  const marche = (x, c) => (x ? '<li class="' + c + '"><b>' + e(x.nom) + '</b><span>' + App.points(x.pts) + (Math.abs(x.pts) > 1 ? ' points' : ' point') + '</span><i>' + rang(x) + '</i></li>' : '<li class="vide" aria-hidden="true"></li>');
  return '<ol class="podium">' + marche(l[1], 'deuxieme') + marche(l[0], 'premier') + marche(l[2], 'troisieme') + '</ol>'
    + '<dl class="choisies titres">' + App.titresSoiree(s).slice(0, 6).map((t) => '<div><dt>' + e(t[0]) + '</dt><dd>' + e(t[1]) + '</dd></div>').join('') + '</dl>';
};
App.fenetres.podium = function () {
  const s = App.soireeDeLaTable(); if (!s) return '';
  return App.tete('Le podium de la soirée') + App.podiumHTML(s) + App.B('classement.voir', 'Tous les scores', { a: 'soir', i: 'trophy' });
};
/* Bouton : l'organisateur le montre à toute la table, les autres le regardent chez eux. */
App.boutonPodium = () => (!App.soireeDeLaTable() ? '' : App.partie.hote ? App.B('podium.montrer', 'Podium', { i: 'trophy', k: 'pod', l: 'Montrer le podium à tous' }) : App.B('ui.ouvrir', 'Podium', { a: 'podium', i: 'trophy', k: 'pod' }));
App.actions['podium.montrer'] = () => { App.fermer(); App.partie.commander((m, S) => App.table.podium(S)); };
App.podium = {
  code: '', n: 0,
  /* Comme la roue : une annonce déjà passée ne revient pas après un rechargement. */
  suivre() {
    const P = App.partie, p = P.etat === 'joue' && P.pub; if (!p) return;
    const n = p.podium || 0;
    if (this.code !== P.code) { this.code = P.code; this.n = n; return; }
    if (n === this.n) return;
    this.n = n; if (n && p.soiree) { App.son.jouer('fin'); App.ouvrir('podium'); }
  }
};
