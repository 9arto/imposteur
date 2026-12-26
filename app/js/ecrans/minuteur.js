/* Imposteur — MINUTEUR de la discussion (facultatif, réglé par l'organisateur au salon, éteint au départ).
   Chaque téléphone compte de son côté dès que la discussion s'affiche : rien de plus à envoyer.
   À zéro : un son chez l'organisateur et un message. Le vote ne se lance JAMAIS tout seul. */
window.App = window.App || {};
App.minuteur = {
  CLE: 'imposteur_debat', // gardé le temps de l'onglet : recharger la page ne relance pas le compte
  cle: '', debut: 0, enCours: false, // enCours : ce téléphone a vu le compte tourner (pas de son si on revient après la fin)

  /* Secondes restantes. Au premier appel d'une manche, le compte démarre. */
  reste(p) {
    const cle = App.partie.code + '.' + p.r, max = p.debat * 60;
    if (this.cle !== cle) {
      this.cle = cle; this.enCours = false; this.debut = 0;
      try { const m = JSON.parse(sessionStorage.getItem(this.CLE)); if (m && m.cle === cle && m.debut > 0) this.debut = m.debut; } catch (e) { /* rien de gardé */ }
      if (!this.debut) { this.debut = Date.now(); try { sessionStorage.setItem(this.CLE, JSON.stringify({ cle, debut: this.debut })); } catch (e) { /* mémoire pleine : on compte quand même */ } }
    }
    const s = Math.min(max, Math.max(0, Math.ceil(max - (Date.now() - this.debut) / 1000)));
    if (s > 0) this.enCours = true;
    return s;
  },
  html(p) {
    if (!p.debat) return '';
    const s = this.reste(p);
    return '<p class="minuteur' + (s > 10 ? '' : ' bientot') + '" data-k="min" role="timer">' + (s ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'C\'est l\'heure de voter') + '</p>';
  },
  battre() {
    const P = App.partie, p = P.etat === 'joue' && P.pub;
    if (!p || p.phase !== 'debat' || !p.debat || document.visibilityState !== 'visible') return;
    if (!this.reste(p) && this.enCours) { this.enCours = false; App.son.jouer('temps'); }
    App.render();
  }
};
if (typeof document !== 'undefined') setInterval(() => App.minuteur.battre(), 1000);
