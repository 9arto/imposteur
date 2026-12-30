// Contrôle d'un écran affiché (débordement, zones à toucher, textes trop petits, contraste) et lancement du navigateur d'essai.
const path = require('path'), fs = require('fs');
/* Le Chromium déjà installé, même s'il n'est pas de la version attendue par Playwright. */
const chromium = () => { const d = path.join(require('os').homedir(), 'Library/Caches/ms-playwright'), x = fs.readdirSync(d).filter((f) => /^chromium_headless/.test(f)).sort().pop(); return path.join(d, x, 'chrome-mac/headless_shell'); };
const controle = () => {
  const r = [], vis = (e) => { const b = e.getBoundingClientRect(), s = getComputedStyle(e); return b.width && b.height && s.visibility !== 'hidden' && !e.closest('[hidden]') && +s.opacity > .05; };
  const fen = document.querySelector('.sheet-backdrop.open'), zone = fen || document.getElementById('main');
  const c = document.querySelector('.corps'); if (!fen && c && c.scrollHeight > c.clientHeight + 1) r.push('défile de ' + (c.scrollHeight - c.clientHeight) + ' px');
  if (document.documentElement.scrollWidth > innerWidth) r.push('déborde en largeur');
  zone.querySelectorAll('*').forEach((e) => {
    if (!vis(e)) return; const b = e.getBoundingClientRect(), t = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()), q = (e.className && e.className.baseVal === undefined ? e.className : e.nodeName) + ' « ' + e.textContent.trim().slice(0, 24) + ' »';
    if (b.right > innerWidth + 1 || b.left < -1) if (!e.closest('.eventail') && !e.closest('.trophee')) r.push('hors écran : ' + q);
    if (e.matches('button,input')) { const h = Math.max(b.height, e.closest('.segmented') ? b.height + 8 : 0); if (h < 43.5 || b.width < 43.5) r.push('zone de ' + Math.round(b.width) + '×' + Math.round(h) + ' : ' + q); if (!e.textContent.trim() && !e.getAttribute('aria-label') && !(e.labels && e.labels.length)) r.push('sans nom : ' + q); }
    if (t) {
      const s = getComputedStyle(e); if (parseFloat(s.fontSize) < 11) r.push('texte petit : ' + q);
      if (e.scrollWidth > e.clientWidth + 1 && s.overflowX === 'hidden' && !e.classList.contains('cache')) r.push('texte coupé : ' + q);
      const rgb = (x) => (x.match(/[\d.]+/g) || []).map(Number), L = (c) => { const f = c.slice(0, 3).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
      let f = e, g; do { g = rgb(getComputedStyle(f).backgroundColor); f = f.parentElement; } while (f && (g.length > 3 && g[3] === 0)); 
      const l1 = L(rgb(s.color)), l2 = L(g), k = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); if (k < 4.5 && !e.closest(':disabled')) r.push('contraste ' + k.toFixed(1) + ' : ' + q);
    }
  });
  if (!fen && c && (!c.textContent.trim() || +getComputedStyle(c).opacity < .99 || +getComputedStyle(document.getElementById('main')).opacity < .99)) r.push('écran vide ou à moitié affiché');
  // Jamais de code à l'écran : trou non rempli, apostrophe protégée deux fois, valeur absente.
  // Les prénoms tapés par les joueurs sont montrés tels quels : on les retire avant de chercher.
  const prenoms = ((window.App && App.partie && App.partie.pub && App.partie.pub.joueurs) || []).map((j) => String(j.nom || '')).filter(Boolean);
  const brut = prenoms.reduce((t, n) => t.split(n).join(''), zone.innerText || '').match(/\{[a-z]\}|&#?\w+;|\bundefined\b|\bNaN\b|\[object|\bnull\b/);
  if (brut) r.push('texte brut à l\'écran : ' + brut[0]);
  return [...new Set(r)];
};
const pw = require(process.env.PLAYWRIGHT || ['../../', '../../../../../'].map((x) => path.join(__dirname, x, 'Kinetiks/tools/audit/node_modules/playwright')).find((x) => fs.existsSync(x)));
const lancer = (moteur) => pw[moteur].launch(moteur === 'chromium' && !fs.existsSync(pw.chromium.executablePath()) ? { executablePath: chromium() } : {});
// Alertes attendues : pas de sw.js pendant les essais ; feuille de style que Playwright glisse pour photographier dans WebKit.
const normale = (m) => /fetching the script|sw\.js/.test(m.text() + m.location().url) || /apply a stylesheet because its hash/.test(m.text());
module.exports = { controle, lancer, normale };
