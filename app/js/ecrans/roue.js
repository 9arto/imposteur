/* Ramdam — LA ROUE : quand le jeu est tiré au sort, elle tourne sur tous les téléphones et s'arrête sur le même. */
window.App = window.App || {};
App.roue = {
  code: '', n: 0, active: false,
  /* À chaque affichage. Une roue déjà passée (arrivée en cours, page rechargée) ne se rejoue pas. */
  suivre() {
    const P = App.partie, p = P.etat === 'joue' && P.pub; if (!p) return;
    const r = p.roue, n = r ? r.n : 0;
    if (this.code !== P.code) { this.code = P.code; this.n = n; return; }
    if (n === this.n) return;
    this.n = n; if (r && r.l.length > 1) this.tourner(r);
  },
  dessin(l) {
    const N = l.length, pt = (a, d) => (Math.sin(a) * d).toFixed(2) + ' ' + (-Math.cos(a) * d).toFixed(2);
    return '<svg class="disque" viewBox="-104 -104 208 208">' + l.map((k, i) => {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, m = (a + b) / 2, c = pt(m, 62).split(' ');
      return '<path class="part j-' + k + '" d="M0 0L' + pt(a, 100) + 'A100 100 0 0 1 ' + pt(b, 100) + 'Z"/>'
        + '<g class="picto" transform="translate(' + c[0] + ' ' + c[1] + ') rotate(' + (m * 180 / Math.PI).toFixed(1) + ') scale(1.25) translate(-12 -12)">' + App.ICONS[App.ICONE_JEU[k]] + '</g>';
    }).join('') + '<circle class="axe" r="15"/></svg>';
  },
  tourner(r) {
    const vieux = document.getElementById('roue'); if (vieux) vieux.remove();
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches, el = document.createElement('div'), i = r.l.indexOf(r.k);
    el.id = 'roue'; el.className = 'roue'; el.setAttribute('role', 'status');
    el.innerHTML = '<p class="roue-titre">Au hasard…</p><div class="roue-cadre"><i class="repere" aria-hidden="true"></i>' + this.dessin(r.l) + '</div><div class="roue-nom">' + App.badge(r.k) + '<b>' + App.ui.esc(App.nomJeu(r.k)) + '</b></div>';
    document.body.appendChild(el); this.active = true;
    const fin = 360 * (calme ? 0 : 5) - (i + .5) * 360 / r.l.length, minuteries = [];
    const tour = el.querySelector('.disque').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + fin + 'deg)' }], { duration: calme ? 1 : 3000, easing: 'cubic-bezier(.12,.7,.18,1)', fill: 'forwards' });
    const partir = () => { minuteries.forEach(clearTimeout); el.remove(); if (document.getElementById('roue')) return; this.active = false; App.render(); };
    const arret = () => { if (el.classList.contains('arretee')) return; tour.finish(); el.classList.add('arretee'); App.son.jouer('revele'); App.motion.haptic(); minuteries.push(setTimeout(partir, 1600)); };
    minuteries.push(setTimeout(arret, calme ? 50 : 3050));
    el.addEventListener('click', () => (el.classList.contains('arretee') ? partir() : arret()));
  }
};
