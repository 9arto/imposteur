/* Ramdam — TÉLÉPHONE DESSINÉ : règles du jeu, et format des dessins (App.trait).
   Chacun écrit une phrase. Le suivant la dessine sans la montrer, le suivant décrit le dessin, et ainsi de suite. À la fin, on regarde tout ensemble.
   Un dessin est trop gros pour la carte ou les coups : il est rangé à part (parties/CODE/dessins/clé). La clé, tirée au hasard, est le droit de le lire :
   seules la personne qui dessine puis celle qui décrit la reçoivent, dans leur carte. Elle devient publique dans l'album.
   Jeu montré seulement si App.CONFIG.dessin est vrai : il lui faut « toiles » et « dessins » dans docs/firebase-regles.json. */
window.App = window.App || {};

/* Un dessin = des traits séparés par « . » ; un trait = couleur (0-7), épaisseur (0-2), puis 4 signes par point (x et y, de 0 à 999, en base 36). */
App.trait = {
  MAX: 15900, // la base refuse au-delà de 16000
  COULEURS: ['#1B1B1B', '#D62F27', '#F2B705', '#2E8B3D', '#1F5FD0', '#7B3FA8', '#8A5427', '#FFFFFF'], // la dernière est la gomme
  LARGEURS: [9, 22, 56],
  borne: (v) => Math.max(0, Math.min(999, Math.round(v) || 0)),
  /* Retire les points qui ne changent pas la forme (à e près). p = [x, y, x, y…] */
  alleger(p, e) {
    const n = p.length / 2; if (n < 3) return p.slice();
    const garde = new Uint8Array(n), pile = [[0, n - 1]]; garde[0] = garde[n - 1] = 1;
    while (pile.length) {
      const [a, b] = pile.pop(), ax = p[2 * a], ay = p[2 * a + 1], dx = p[2 * b] - ax, dy = p[2 * b + 1] - ay, l2 = dx * dx + dy * dy; let pire = e * e, k = -1;
      for (let i = a + 1; i < b; i++) {
        const u = p[2 * i] - ax, v = p[2 * i + 1] - ay, s = l2 ? Math.max(0, Math.min(1, (u * dx + v * dy) / l2)) : 0, d = (u - s * dx) ** 2 + (v - s * dy) ** 2;
        if (d > pire) { pire = d; k = i; }
      }
      if (k > 0) { garde[k] = 1; pile.push([a, k], [k, b]); }
    }
    return p.filter((_, i) => garde[i >> 1]);
  },
  ecrire(traits) { return traits.map((t) => '' + t.c + t.l + t.p.map((v) => this.borne(v).toString(36).padStart(2, '0')).join('')).join('.'); },
  /* Dessin venu d'un autre téléphone : lu strictement, null s'il est abîmé. */
  lire(d) {
    if (typeof d !== 'string' || !d || d.length > 16000) return null;
    const l = d.split('.'), r = [];
    for (const s of l) {
      if (!/^[0-7][0-2][0-9a-z]{4,}$/.test(s) || (s.length - 2) % 4) return null;
      const p = []; for (let i = 2; i < s.length; i += 2) p.push(this.borne(parseInt(s.substr(i, 2), 36)));
      r.push({ c: +s[0], l: +s[1], p });
    }
    return r;
  }
};

App.JEUX.dessin = {
  min: 3, max: 12, tient: 2, tous: true, essai: 'dessin', ETAPES: 6, LONG: 80,
  forme: { tot: 'n', fil: 'n', fils: 'n', reste: 'b', album: 'textes', noms: 'textes', de: 't' },
  /* Phrase d'un joueur : sans signes invisibles ni moitié d'emoji, 80 signes au plus. */
  propre(t) {
    let r = '';
    for (const c of String(t).replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim()) {
      if (/^[\ud800-\udfff]$/.test(c)) continue;
      if (r.length + c.length > this.LONG) break;
      r += c;
    }
    return r.trim();
  },
  bonneCle: (c) => typeof c === 'string' && /^[a-z0-9]{20}$/.test(c),
  _cle() { return Array.from({ length: 20 }, () => App.moteur.tirer('abcdefghijklmnopqrstuvwxyz0123456789'.split(''))).join(''); },

  /* x.fils[c] = ce qui a été fait sur l'histoire c : { id, t: phrase } ou { id, d: clé du dessin }. x.cles = clé où chacun dessine à cette étape. */
  debut(S) { const x = S.x; x.tot = Math.min(this.ETAPES, S.ordre.length); x.fils = S.ordre.map(() => []); x.cles = {}; x.noms = {}; S.ordre.forEach((id) => { x.noms[id] = App.moteur.joueur(S, id).nom; }); x.n = 1; App.table.etape(S, 'q'); },
  _fil(S, id) { const N = S.ordre.length, i = S.ordre.indexOf(id); return i < 0 ? -1 : (i - (S.x.n - 1) % N + N) % N; },
  /* Le dernier élément de l'histoire que cette personne reçoit : on dessine une phrase, on décrit un dessin. */
  _recu(S, id) { const f = S.x.fils[this._fil(S, id)]; return f && f.length ? f[f.length - 1] : null; },
  doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
  lire(S, a, id) {
    const x = S.x, r = this._recu(S, id);
    if (x.n > 1 && r && r.t) return a === 1 ? 1 : undefined;
    if (typeof a !== 'string') return undefined;
    return this.propre(a) || undefined;
  },
  /* Une réponse manquante est sautée : la personne suivante reprend le même élément. */
  clore(S) {
    const x = S.x;
    S.ordre.forEach((id) => {
      const f = x.fils[this._fil(S, id)], a = x.rep[id];
      if (a === 1) f.push({ id, d: x.cles[id] }); else if (a !== undefined) f.push({ id, t: a });
      else if (x.n === 1) f.push({ id: '', t: App.table.piocherSoir(S, 'dessin', App.QUESTIONS.dessin) });
    });
    x.cles = {};
    if (x.n < x.tot) {
      x.n++; App.table.etape(S, 'q');
      S.ordre.forEach((id) => { const r = this._recu(S, id); if (r && r.t) x.cles[id] = this._cle(); });
    } else { x.fil = 0; x.vu = 1; App.table.etape(S, 'b'); }
  },
  /* Album : l'organisateur dévoile un élément à la fois, histoire après histoire. */
  suivant(S) {
    const x = S.x;
    if (x.vu < x.fils[x.fil].length) x.vu++; else if (x.fil + 1 < x.fils.length) { x.fil++; x.vu = 1; } else { x.e = 'fin'; return; }
    App.table.etape(S, 'b');
  },
  secret(S, id) {
    if (S.x.e !== 'q' || S.x.n < 2) return null;
    const r = this._recu(S, id); return !r ? null : r.t ? { t: r.t, k: S.x.cles[id] } : { v: r.d };
  },
  lireCarte(c) {
    if (!c || typeof c !== 'object') return null;
    if (this.bonneCle(c.v)) return { v: c.v };
    const t = typeof c.t === 'string' ? this.propre(c.t) : ''; return t && this.bonneCle(c.k) ? { t, k: c.k } : null;
  },
  /* Qui a le droit d'écrire quel dessin, en ce moment. */
  toiles(S) { const r = {}; Object.keys(S.x.cles).forEach((id) => { r[S.x.cles[id]] = id; }); return r; },
  vue(S) {
    const x = S.x, a = x.e !== 'q', f = a ? x.fils[x.fil] : [];
    return { tot: x.tot, fil: a ? x.fil + 1 : 0, fils: x.fils.length, reste: a && x.vu < f.length, album: f.slice(0, x.vu).map((y) => (y.d ? 'd:' + y.d : 't:' + y.t)), noms: f.slice(0, x.vu).map((y) => x.noms[y.id] || ''), de: a ? x.noms[S.ordre[x.fil]] : '' }; // noms gardés du début : une personne partie garde le sien
  }
};
