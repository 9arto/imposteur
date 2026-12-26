/* Imposteur — fabrique un QR code sans service extérieur (texte court, versions 1 à 10, correction M).
   App.qr.matrice('texte') → tableau de lignes de 0/1. App.qr.svg('texte') → dessin prêt à afficher. */
window.App = window.App || {};
App.qr = {
  EC: [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26],   // octets de correction par bloc
  BLOCS: [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5],
  ALIGN: [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]],
  total(v) { let n = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return Math.floor(n / 8); },
  mul(x, y) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; },
  diviseur(n) {
    const r = new Array(n).fill(0); r[n - 1] = 1; let k = 1;
    for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { r[j] = this.mul(r[j], k); if (j + 1 < n) r[j] ^= r[j + 1]; } k = this.mul(k, 2); }
    return r;
  },
  reste(data, div) {
    const r = div.map(() => 0);
    data.forEach((b) => { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= this.mul(c, f); }); });
    return r;
  },
  octets(texte) {
    const d = Array.from(new TextEncoder().encode(texte));
    let v = 1; const cap = (x) => this.total(x) - this.EC[x] * this.BLOCS[x];
    while (v <= 10 && 4 + (v < 10 ? 8 : 16) + d.length * 8 > cap(v) * 8) v++;
    if (v > 10) throw new Error('Texte trop long pour le QR code');
    const bits = [], mettre = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); };
    mettre(4, 4); mettre(d.length, v < 10 ? 8 : 16); d.forEach((b) => mettre(b, 8));
    mettre(0, Math.min(4, cap(v) * 8 - bits.length)); mettre(0, (8 - bits.length % 8) % 8);
    for (let p = 0xEC; bits.length < cap(v) * 8; p ^= 0xEC ^ 0x11) mettre(p, 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    // Découpe en blocs, ajoute la correction, entrelace.
    const nb = this.BLOCS[v], ec = this.EC[v], brut = this.total(v), courts = nb - brut % nb, lg = Math.floor(brut / nb), div = this.diviseur(ec), blocs = [];
    for (let i = 0, k = 0; i < nb; i++) { const x = data.slice(k, k + lg - ec + (i < courts ? 0 : 1)); k += x.length; blocs.push([x, this.reste(x, div)]); }
    const out = [];
    for (let i = 0; i <= lg - ec; i++) blocs.forEach((b) => { if (i < b[0].length) out.push(b[0][i]); });
    for (let i = 0; i < ec; i++) blocs.forEach((b) => out.push(b[1][i]));
    return { v, out };
  },
  matrice(texte) {
    const { v, out } = this.octets(texte), n = v * 4 + 17;
    const m = Array.from({ length: n }, () => new Array(n).fill(0)), fixe = m.map((l) => l.map(() => false));
    const set = (x, y, b) => { m[y][x] = b ? 1 : 0; fixe[y][x] = true; };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4); }
    });
    const al = this.ALIGN[v], z = al.length - 1;
    al.forEach((cx, i) => al.forEach((cy, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === z) || (i === z && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
    const format = (masque) => { // correction M = 0
      let r = masque; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = (masque << 10 | r) ^ 0x5412, bit = (i) => (b >>> i) & 1;
      for (let i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
      set(8, n - 8, 1);
    };
    format(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, (b >>> i) & 1); set(c, a, (b >>> i) & 1); } }
    let i = 0;
    for (let d = n - 1; d >= 1; d -= 2) { if (d === 6) d = 5; for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const x = d - j, y = ((d + 1) & 2) === 0 ? n - 1 - k : k; if (!fixe[y][x] && i < out.length * 8) { m[y][x] = (out[i >>> 3] >>> (7 - (i & 7))) & 1; i++; } } }
    const M = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
    const appliquer = (k) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixe[y][x] && M[k](x, y) === 0) m[y][x] ^= 1; };
    let mieux = 0, min = Infinity;
    for (let k = 0; k < 8; k++) { appliquer(k); format(k); const s = this.note(m); if (s < min) { min = s; mieux = k; } appliquer(k); }
    appliquer(mieux); format(mieux);
    return m;
  },
  /* Note de lisibilité : la plus basse est la meilleure. */
  note(m) {
    const n = m.length; let s = 0, noirs = 0;
    const lignes = m.map((l) => l.join('')).concat(m.map((_, x) => m.map((l) => l[x]).join('')));
    lignes.forEach((l) => { (l.match(/0{5,}|1{5,}/g) || []).forEach((r) => { s += r.length - 2; }); for (let i = 0; i + 11 <= n; i++) { const t = l.substr(i, 11); if (t === '10111010000' || t === '00001011101') s += 40; } });
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { noirs += m[y][x]; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) s += 3; }
    return s + Math.floor(Math.abs(noirs * 20 - n * n * 10) / (n * n)) * 10;
  },
  svg(texte) {
    const m = this.matrice(texte), n = m.length; let d = '';
    m.forEach((l, y) => l.forEach((b, x) => { if (b) d += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z'; }));
    return '<svg class="qr" viewBox="0 0 ' + (n + 8) + ' ' + (n + 8) + '" role="img" aria-label="QR code pour rejoindre la partie" shape-rendering="crispEdges"><path d="' + d + '"/></svg>';
  }
};
