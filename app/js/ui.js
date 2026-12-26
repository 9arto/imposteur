/* Imposteur — outils d'affichage. */
window.App = window.App || {};
/* Actions des boutons. La CSP interdit onclick="…" : un bouton porte data-act="nom" (et data-arg="valeur"),
   et chaque écran enregistre ses actions : App.actions['today.add'] = (arg, el, event) => { … }. */
App.actions = App.actions || {};
App.ui = {
  /* Tout texte venant de l'utilisateur passe par esc() avant d'aller dans le HTML. */
  esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  /* Lit un nombre tapé à la française (« 1,25 ») ; null si vide ou invalide. */
  num(v) { const n = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : null; },
  /* Affiche un nombre : 2 décimales max, virgule (1,25 reste 1,25). */
  fmtNum(n, dec) { if (n == null || !isFinite(n)) return '–'; const f = Math.pow(10, dec == null ? 2 : dec); return String(Math.round(n * f) / f).replace('.', ','); },
  today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },

  toast(msg) {
    const vieux = document.getElementById('toast'); if (vieux) vieux.remove();
    const t = document.createElement('div'); t.id = 'toast';
    t.className = 'update-bar show'; t.setAttribute('role', 'status');
    t.innerHTML = '<div class="update-txt">' + this.esc(msg) + '</div>';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  }
};

/* Un seul écouteur pour toute l'appli : un toucher sur [data-act] lance l'action enregistrée. */
if (typeof document !== 'undefined') document.addEventListener('click', (e) => {
  const bd = document.getElementById('sheetBackdrop');
  if (e.target === bd) { App.fermer(); return; } // toucher à côté de la fenêtre = fermer
  const el = e.target.closest && e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  if (Date.now() - (App._neufA || 0) < 350 && el.closest('#main')) return; // l'écran vient de changer : ce double appui visait l'ancien
  const fn = App.actions[el.dataset.act];
  if (fn) fn(el.dataset.arg, el, e);
  else console.error('Action inconnue : ' + el.dataset.act); // repéré par les tests (erreur de console)
});

/* Entrée = bouton principal ; Échap = fermer la fenêtre. */
if (typeof document !== 'undefined') document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && App.fenetre) App.fermer();
  if (e.key === 'Enter' && e.target.matches && e.target.matches('input')) {
    const b = (e.target.closest('.sheet-corps') || document.getElementById('main')).querySelector('[data-entree]') || document.querySelector('#main .btn-primary');
    e.preventDefault(); e.target.blur(); if (b && !b.disabled) b.click();
  }
});

/* Glisser la fenêtre du bas vers le bas pour la fermer (quand son contenu est tout en haut).
   Ajouter la classe no-swipe à une zone qui doit garder le geste (curseur, carte…). */
if (typeof document !== 'undefined') (() => {
  let y0 = null, dy = 0, panel = null;
  document.addEventListener('touchstart', (e) => {
    panel = e.target.closest && e.target.closest('.sheet-panel');
    if (!panel || e.target.closest('.no-swipe, input, textarea, select, canvas') || panel.scrollTop > 0) { y0 = null; return; }
    y0 = e.touches[0].clientY; dy = 0;
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (y0 == null) return;
    const d = e.touches[0].clientY - y0;
    // Le doigt monte : on laisse le contenu défiler normalement.
    if (d < 0 && !dy) { y0 = null; return; }
    // Le doigt descend : seule la fenêtre bouge. preventDefault bloque le rebond d'iOS, qui sinon tirait
    // le contenu vers le bas DANS la fenêtre et laissait un grand vide au-dessus (06/12/2026).
    e.preventDefault();
    dy = Math.max(0, d);
    panel.style.transition = 'none';
    panel.style.transform = 'translateY(' + dy + 'px)';
  }, { passive: false });
  document.addEventListener('touchend', () => {
    if (y0 == null) return;
    panel.style.transition = ''; panel.style.transform = '';
    if (dy > 90) App.fermer();
    y0 = null;
  });
})();
