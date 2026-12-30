/* Imposteur — mise à jour de l'appli.
   Quand une nouvelle version est publiée, le téléphone la télécharge en arrière-plan,
   puis un bandeau « Nouvelle version · Installer » propose de l'installer d'un geste.
   Pas de mise à jour forcée : on ne recharge jamais la page pendant que la personne fait quelque chose. */
window.App = window.App || {};
App.update = {
  reg: null,
  prete: false,
  /* Jamais de bandeau pendant une partie : il attend le retour à l'accueil. */
  busy() { return App.partie.etat === 'joue' || App.partie.etat === 'entre'; },
  init() {
    if (!('serviceWorker' in navigator)) return;
    const sw = navigator.serviceWorker;
    const hadController = !!sw.controller;
    let reloaded = false;
    // La nouvelle version a pris la main (après « Installer ») : on recharge une fois.
    sw.addEventListener('controllerchange', () => {
      if (!hadController || reloaded) return;
      reloaded = true;
      location.reload();
    });
    sw.register('sw.js').then((reg) => {
      this.reg = reg;
      if (reg.waiting && sw.controller) this.show();
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => { if (w.state === 'installed' && sw.controller) this.show(); });
      });
      // Vérifie s'il y a du nouveau au retour dans l'appli et toutes les 30 min.
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {});
  },
  show() { this.prete = true; this.montrer(); },
  /* L'organisateur a une version plus récente : sans elle, ce téléphone afficherait mal la partie
     (questions à trous non remplis). On recharge une seule fois par version ; la partie reprend toute seule. */
  suivre(texte) {
    let v; try { v = JSON.parse(texte).v; } catch (e) { return; }
    if (typeof v !== 'string' || !/^\d{1,3}(\.\d{1,3}){2}$/.test(v) || !this.plusRecente(v, App.VERSION)) return;
    try { if (sessionStorage.getItem('ramdam_maj') === v) return; sessionStorage.setItem('ramdam_maj', v); } catch (e) { return; }
    this.apply();
  },
  plusRecente(a, b) {
    const x = a.split('.').map(Number), y = b.split('.').map(Number), i = x.findIndex((n, k) => n !== y[k]);
    return i >= 0 && x[i] > y[i];
  },
  montrer() {
    const la = document.getElementById('updateBar');
    if (la && this.busy()) { la.remove(); return; }
    if (la || !this.prete || this.busy()) return;
    const bar = document.createElement('div');
    bar.id = 'updateBar';
    bar.className = 'update-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = App.icon('download')
      + '<div class="update-txt"><b>Nouvelle version</b></div>'
      + '<button type="button" class="btn-primary update-btn" data-act="update.apply">Installer</button>'
      + '<button type="button" class="btn-icon" aria-label="Plus tard" data-act="update.later">' + App.icon('x') + '</button>';
    document.body.appendChild(bar);
    requestAnimationFrame(() => bar.classList.add('show'));
  },
  apply() {
    const btn = document.querySelector('#updateBar .update-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Installation…'; }
    const w = this.reg && this.reg.waiting;
    if (w) w.postMessage('SKIP_WAITING');
    else location.reload();
    setTimeout(() => location.reload(), 4000); // filet de sécurité
  },
  later() {
    const bar = document.getElementById('updateBar');
    if (bar) bar.remove();
    this.prete = false; // reviendra au prochain lancement
  }
};
App.actions['update.apply'] = () => App.update.apply();
App.actions['update.later'] = () => App.update.later();
