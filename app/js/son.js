/* Imposteur — PETITS SONS, fabriqués par le téléphone (aucun fichier à télécharger).
   - « à toi » et le bulletin déposé : sur le téléphone de la personne.
   - Les sons de toute la table (cartes, vote, révélation, fin) : seulement sur le téléphone de l'organisateur,
     sinon douze téléphones sonneraient en même temps, avec un petit décalage.
   - RIEN ne doit trahir l'imposteur : aucun son ne dépend de la carte reçue, ni du fait de la regarder. */
window.App = window.App || {};

App.son = {
  TABLE: ['joueur', 'cartes', 'vote', 'revele', 'resultat', 'fin', 'temps'],
  SUSPENSE: 1.2, // secondes de roulement avant le nom : comme --suspense dans css/style.css
  _ctx: null,

  actif() { return !!(App.db.data && App.db.data.sons); },

  /* Les téléphones n'autorisent le son qu'après un appui ; l'iPhone le recoupe après une mise en veille. */
  reveiller() {
    if (!App.son.actif()) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      if (!App.son._ctx) {
        if (navigator.audioSession) navigator.audioSession.type = 'ambient'; // n'arrête pas la musique de la soirée
        App.son._ctx = new C();
      }
      if (App.son._ctx.state !== 'running') { const p = App.son._ctx.resume(); if (p) p.catch(() => {}); }
    } catch (e) { /* pas de son : le jeu continue */ }
  },

  jouer(nom) {
    const c = App.son._ctx;
    if (!nom || !c || !App.son.actif() || c.state !== 'running' || document.visibilityState !== 'visible') return false;
    if (App.son.TABLE.indexOf(nom) >= 0 && !App.partie.hote) return false;
    try { App.son.composer(c, nom, c.currentTime + .02); return true; } catch (e) { return false; }
  },

  /* Une note : hauteur (Hz), début (s), durée (s), force, timbre, hauteur d'arrivée. */
  _note(c, sortie, f, t, d, v, type, vers) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t); if (vers) o.frequency.exponentialRampToValueAtTime(vers, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(sortie); o.start(t); o.stop(t + d + .02);
  },
  /* Un souffle : carte qui glisse, coup de baguette. */
  _souffle(c, sortie, t, d, v, f) {
    const n = Math.ceil(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .8; g.gain.value = v;
    s.connect(q); q.connect(g); g.connect(sortie); s.start(t);
  },

  composer(c, nom, t) {
    const S = App.son, sortie = c.createDynamicsCompressor(); sortie.connect(c.destination); // évite toute saturation
    const n = (f, dt, d, v, type, vers) => S._note(c, sortie, f, t + dt, d, v, type, vers), s = (dt, d, v, f) => S._souffle(c, sortie, t + dt, d, v, f);
    if (nom === 'atoi') { n(587, 0, .16, .3); n(880, .13, .34, .32); }
    else if (nom === 'poser') { s(0, .1, .5, 1500); n(330, .05, .14, .22); }
    else if (nom === 'joueur') { n(523, 0, .12, .2, 'sine', 784); }
    else if (nom === 'cartes') { for (let i = 0; i < 4; i++) s(i * .1, .09, .7, 2200 + i * 250); n(392, .42, .3, .22); }
    else if (nom === 'vote') { n(220, 0, .22, .4, 'triangle', 165); n(220, .26, .34, .4, 'triangle', 165); }
    else if (nom === 'revele') {
      for (let i = 0; i < 22; i++) s(i * S.SUSPENSE / 22, .07, .16 + i * .022, 420);
      [196, 294, 392, 587].forEach((f) => n(f, S.SUSPENSE, .9, .2)); s(S.SUSPENSE, .3, .6, 3000);
    }
    else if (nom === 'temps') { [0, .22, .44].forEach((dt) => n(784, dt, .16, .28)); n(1047, .66, .5, .28); }
    else if (nom === 'resultat') { n(392, 0, .16, .24); n(494, .12, .16, .24); n(587, .24, .4, .26); }
    else if (nom === 'fin') { [523, 659, 784].forEach((f, i) => n(f, i * .13, .2, .26)); [523, 659, 784, 1047].forEach((f) => n(f, .42, 1, .17)); }
  }
};

if (typeof document !== 'undefined') ['pointerup', 'touchend', 'click', 'keydown'].forEach((n) => document.addEventListener(n, () => App.son.reveiller(), true));
