/* Ramdam — TÉLÉPHONE DESSINÉ : écrans (écrire, dessiner, décrire, album) et feuille à dessiner (App.toile).
   On dessine dans un <canvas> gardé d'un affichage à l'autre (data-k) ; on regarde un dessin en SVG. Les deux suivent le format App.trait. */
window.App = window.App || {};

App.FICHES.dessin = {
  nom: 'Téléphone dessiné', court: 'Écris, dessine, devine.', debut: 'Ta phrase passe de téléphone en téléphone : dessinée, puis décrite, puis redessinée.',
  regles: ['Chacun écrit une phrase, par exemple « Mamie fait du ski ».', 'La personne suivante la dessine, sans la montrer, en 90 secondes.', 'Une autre reçoit seulement le dessin et écrit ce qu\'elle voit. Et ainsi de suite.', 'À la fin, on regarde tous ensemble ce que chaque phrase est devenue.'], plus: 'De 3 à 12 joueurs, 6 étapes au plus. Pas de points : on joue pour rire.'
};

/* ---------- Regarder un dessin ---------- */
App._svg = {};
App.svgDessin = function (k, d) {
  if (App._svg[k]) return App._svg[k];
  const T = App.trait; if (Object.keys(App._svg).length > 40) App._svg = {};
  return (App._svg[k] = (T.lire(d) || []).map((t) => '<path stroke="' + T.COULEURS[t.c] + '" stroke-width="' + T.LARGEURS[t.l] + '" d="M' + t.p[0] + ' ' + t.p[1] + (t.p.length < 4 ? 'h.1' : 'L' + t.p.slice(2).join(' ')) + '"/>').join(''));
};
App.feuille = function (k, nom, c) {
  const d = App.partie.dessin(k);
  if (!d) return '<div class="feuille vide ' + (c || '') + '" data-k="v' + k + '" role="status">' + (d === undefined ? 'Le dessin arrive…' : 'Ce dessin s\'est perdu en route.') + '</div>';
  return '<svg class="feuille ' + (c || '') + '" data-k="f' + k + '" viewBox="0 0 1000 1000" role="img" aria-label="' + App.ui.esc(nom) + '">' + App.svgDessin(k, d) + '</svg>';
};

/* ---------- Dessiner ---------- */
App.toile = {
  CLE: 'imposteur_brouillon', DUREE: 90,
  k: '', el: null, traits: [], c: 0, l: 1, ici: null, efface: null, le: 0,
  /* Nouveau dessin, ou brouillon retrouvé après un rechargement. */
  ouvrir(k) {
    if (this.k === k) return;
    this.k = k; this.el = null; this.traits = []; this.c = 0; this.l = 1; this.ici = null; this.efface = null; this.le = Date.now();
    try { const b = JSON.parse(localStorage.getItem(this.CLE) || 'null'); if (b && b.k === k) { this.traits = App.trait.lire(b.d) || []; if (b.le > 0 && b.le < this.le) this.le = b.le; } } catch (e) {}
    this.noter();
  },
  noter() { try { localStorage.setItem(this.CLE, JSON.stringify({ k: this.k, d: App.trait.ecrire(this.traits), le: this.le })); } catch (e) {} },
  reste() { return Math.max(0, Math.ceil(this.DUREE - (Date.now() - this.le) / 1000)); },
  chrono() { const s = this.reste(); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); },
  /* Appelé après chaque affichage : branche la feuille si elle vient d'apparaître. */
  suivre() {
    const el = document.getElementById('toile');
    if (!el) { this.el = null; this.ici = null; clearInterval(this._t); this._t = 0; return; }
    if (!this._t) this._t = setInterval(() => this.battre(), 500);
    if (el === this.el) return;
    this.el = el; this.ici = null; this.redessiner();
    const pt = (e) => { const b = el.getBoundingClientRect(); return [App.trait.borne((e.clientX - b.left) / b.width * 1000), App.trait.borne((e.clientY - b.top) / b.height * 1000)]; };
    el.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false }); // ni loupe ni défilement sur iPhone
    el.addEventListener('pointerdown', (e) => {
      if (this.ici || e.button > 0) return; // un seul doigt
      e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {}
      this.ici = { id: e.pointerId, c: this.c, l: this.l, p: pt(e) }; this.tracer(this.ici, 0);
    });
    el.addEventListener('pointermove', (e) => {
      const t = this.ici; if (!t || t.id !== e.pointerId) return;
      const l = e.getCoalescedEvents ? e.getCoalescedEvents() : [], n = t.p.length;
      (l.length ? l : [e]).forEach((x) => { const q = pt(x), i = t.p.length; if (q[0] !== t.p[i - 2] || q[1] !== t.p[i - 1]) t.p.push(q[0], q[1]); });
      if (t.p.length > n) this.tracer(t, n - 2);
    });
    const fin = (e) => { if (this.ici && this.ici.id === e.pointerId) this.lever(); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => el.addEventListener(n, fin));
  },
  /* Doigt levé : le trait est allégé puis gardé. */
  lever() {
    const t = this.ici; if (!t) return; this.ici = null;
    const T = App.trait, avant = this.traits; let bon = null;
    for (const e of [2, 4, 8]) { // presque pleine : on allège un peu plus tout le dessin
      const l = avant.map((x) => (e === 2 ? x : { c: x.c, l: x.l, p: T.alleger(x.p, e) })).concat({ c: t.c, l: t.l, p: T.alleger(t.p, e) });
      if (T.ecrire(l).length <= T.MAX) { bon = l; break; }
    }
    if (bon) { this.traits = bon; this.efface = null; this.noter(); } else App.ui.toast('La feuille est pleine : envoie ton dessin');
    this.redessiner(); App.render();
  },
  tracer(t, i) {
    const g = this.el && this.el.getContext('2d'); if (!g) return; const p = t.p;
    g.strokeStyle = App.trait.COULEURS[t.c]; g.lineWidth = App.trait.LARGEURS[t.l]; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(p[i], p[i + 1]); if (p.length - i < 4) g.lineTo(p[i] + 0.1, p[i + 1]);
    for (let j = i + 2; j < p.length; j += 2) g.lineTo(p[j], p[j + 1]);
    g.stroke();
  },
  redessiner() { const g = this.el && this.el.getContext('2d'); if (!g) return; g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1000, 1000); this.traits.forEach((t) => this.tracer(t, 0)); },
  battre() {
    const c = document.getElementById('chrono'), s = this.reste(); if (c && c.textContent !== this.chrono()) c.textContent = this.chrono();
    if (s > 0) return;
    if (this.ici) this.lever();
    if (this.traits.length) this.envoyer(); else if (this._zero !== this.k) { this._zero = this.k; App.render(); }
  },
  envoyer() {
    if (this.ici) this.lever();
    const P = App.partie, x = P.carte && P.carte.x;
    if (!x || x.k !== this.k || P.mien.a !== undefined || !this.traits.length) return;
    P.jouer({ a: 1, trace: { k: this.k, d: App.trait.ecrire(this.traits) } });
  }
};
App.actions['toile.couleur'] = (c) => { App.toile.c = +c; App.render(); };
App.actions['toile.largeur'] = (l) => { App.toile.l = +l; App.render(); };
App.actions['toile.annuler'] = () => { const T = App.toile; if (T.efface) { T.traits = T.efface; T.efface = null; } else T.traits = T.traits.slice(0, -1); T.noter(); T.redessiner(); App.render(); };
App.actions['toile.effacer'] = () => { const T = App.toile; if (!T.traits.length) return; T.efface = T.traits; T.traits = []; T.noter(); T.redessiner(); App.render(); };
App.actions['toile.envoyer'] = (r) => { if (+r === App.partie.pub.r) App.toile.envoyer(); };
App.actions['dessin.idee'] = () => { const c = document.getElementById('phrase'); if (c) c.value = App.moteur.tirer(App.QUESTIONS.dessin.filter((q) => q !== c.value)); };
App.actions['dessin.ecrire'] = (r) => {
  const c = document.getElementById('phrase'); if (!c || +r !== App.partie.pub.r) return;
  const t = App.JEUX.dessin.propre(c.value); if (!t) return App.ui.toast('Écris quelques mots');
  c.blur(); App.partie.jouer({ a: t });
};

App.outils = function () {
  const T = App.toile, noms = ['Noir', 'Rouge', 'Jaune', 'Vert', 'Bleu', 'Violet', 'Marron'], gomme = noms.length, vide = !T.traits.length;
  const rond = (r, c) => '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="' + r + '" fill="' + c + '"/></svg>', outil = (act, l, o) => App.B(act, '', Object.assign({ c: 'outil', l }, o));
  return '<div class="outils" data-k="outils"><div role="group" aria-label="Couleur">' + noms.map((n, i) => outil('toile.couleur', n, { a: i, k: 'c' + i, p: T.c === i, html: rond(14, App.trait.COULEURS[i]) })).join('') + '</div><div role="group" aria-label="Outils">'
    + ['Trait fin', 'Trait moyen', 'Trait épais'].map((n, i) => outil('toile.largeur', n, { a: i, k: 'l' + i, p: T.l === i, html: rond([3, 6, 11][i], '#1B1B1B') })).join('')
    + outil('toile.couleur', 'Gomme', { a: gomme, k: 'gomme', p: T.c === gomme, i: 'eraser' })
    + outil('toile.annuler', T.efface ? 'Récupérer le dessin effacé' : 'Annuler le dernier trait', { k: 'annuler', x: vide && !T.efface, i: 'undo-2' })
    + outil('toile.effacer', 'Tout effacer', { k: 'effacer', x: vide, i: 'trash-2' }) + '</div></div>';
};

App.JEU.dessin = function (p, x, id) {
  const P = App.partie, e = App.ui.esc;
  if (x.e !== 'q') { // album : le même écran pour toute une histoire, chaque élément s'ajoute dessous
    const suite = x.reste ? 'Dévoiler la suite' : x.fil < x.fils ? 'Histoire suivante' : 'Terminer';
    return {
      id: 'album' + x.fil, son: 'cartes', c: 'en-haut', haut: '<span>Histoire ' + x.fil + ' sur ' + x.fils + '</span>' + App.boutonInfo() + App.boutonMenu(),
      corps: '<h1 class="centre">' + e(App.avecNom('L\'histoire de {n}', x.de || '?')) + '</h1><ol class="album">' + x.album.map((y, i) => {
        const qui = x.noms[i] || '', k = y.slice(2);
        return y.slice(0, 2) === 'd:' && App.JEUX.dessin.bonneCle(k) ? '<li data-k="a' + i + '"><small>' + e(qui) + ' dessine</small>' + App.feuille(k, App.avecNom('Dessin de {n}', qui)) + '</li>'
          : '<li data-k="a' + i + '"><small>' + (!qui ? 'Phrase toute prête' : e(qui) + (i ? ' y voit' : ' écrit')) + '</small><p class="bulle">' + e(k) + '</p></li>';
      }).join('') + '</ol>',
      pied: x.e === 'fin' ? App.piedFin(p) : P.hote ? App.forcer(suite, 'btn-primary') : '<p class="doux centre">' + e(App.vraiNom(P.hoteId())) + ' dévoile la suite.</p>'
    };
  }
  const c = x.n > 1 && P.carte && P.carte.x, forcer = App.forcer('Continuer sans attendre');
  if (App.repondu(p)) return { id: id + 'a', corps: '<div class="titre"><h1>' + (!P.lien ? 'Ça partira au retour du réseau' : c && c.k ? 'Dessin envoyé' : 'C\'est envoyé') + '</h1></div>' + (c && c.k && P.mien.trace ? App.feuille(c.k, 'Ton dessin', 'petite') : '') + App.quiARepondu(p.doit, App.resteA(p)) + App.attente(App.resteA(p)), pied: forcer };
  if (x.n > 1 && !c) return { id: id + 'c', corps: '<p class="doux centre" role="status">Ça arrive…</p>', pied: forcer };
  if (c && c.k) {
    App.toile.DUREE = { 1: 120, 2: 90, 3: 60 }[x.niv] || 90;
    App.toile.ouvrir(c.k);
    return {
      id: id + 'd', son: 'cartes', c: 'en-haut dessiner', corps: '<div class="consigne"><h1>' + e(c.t) + '</h1><span id="chrono" data-k="chrono" role="timer" aria-label="Temps restant">' + App.toile.chrono() + '</span></div>'
        + '<canvas id="toile" class="feuille" data-k="toile' + c.k + '" width="1000" height="1000" role="img" aria-label="Feuille à dessiner"></canvas>' + App.outils() + App.dejaOnt(p),
      pied: App.B('toile.envoyer', 'Envoyer mon dessin', { c: 'btn-primary', a: p.r, x: !App.toile.traits.length, k: 'ok' }) + (App.toile.reste() ? '' : forcer)
    };
  }
  const envoyer = App.B('dessin.ecrire', 'Envoyer', { c: 'btn-primary', a: p.r, k: 'ok' });
  return { // en haut : visible au-dessus du clavier
    id: id + 'e', son: c ? 'revele' : 'cartes', c: 'en-haut', corps: (c ? '' : '<h1 class="centre">Écris une phrase à dessiner</h1>') + '<div><label for="phrase">' + (c ? 'Que vois-tu sur ce dessin ?' : 'Une scène drôle, avec quelqu\'un d\'ici par exemple') + '</label>'
      + '<input type="text" id="phrase" data-k="p' + p.r + '" maxlength="' + App.JEUX.dessin.LONG + '" autocomplete="off" autocapitalize="sentences" placeholder="' + (c ? 'Ta description' : 'Ta phrase') + '"></div>'
      + envoyer + (c ? App.feuille(c.v, 'Dessin à décrire') : App.B('dessin.idee', 'Donne-moi une idée', { k: 'idee', i: 'lightbulb' })) + App.dejaOnt(p) + App.rappelJeu(p),
    pied: p.ont.length ? forcer : ''
  };
};
/* Album : le nouvel élément est amené à l'écran, avec un petit son. */
App.suivreAlbum = function () {
  const l = document.querySelector('.album'), n = l ? l.children.length : 0;
  if (l && App._album && App._album.id === App._ecran && n > App._album.n) {
    App.son.jouer('revele'); const c = l.closest('.corps'); c.scrollTo({ top: c.scrollHeight, behavior: App.motion.reduced() ? 'auto' : 'smooth' });
  }
  App._album = l ? { id: App._ecran, n } : null;
};
