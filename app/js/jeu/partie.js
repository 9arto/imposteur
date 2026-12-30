/* Imposteur — LA PARTIE EN LIGNE, vue de ce téléphone.
   L'organisateur fait tourner le moteur et publie ; les autres envoient leurs « coups » et lisent.
   Un seul envoi à la fois, toujours avec le dernier état ; tout ce qui échoue est renvoyé.
   App.partie.etat : '' (aucune) · 'entre' (connexion) · 'joue' · 'retire' · 'finie' · 'ailleurs' (autre onglet). */
window.App = window.App || {};
App.partie = {
  KEY: 'imposteur_partie',
  LETTRES: 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
  DELAIS: { battement: 15000, presence: 25000, absent: 70000, hoteAbsent: 50000, reprises: [1000, 2000, 4000, 8000] },
  etat: '', code: '', nom: '', salon: null, pub: null, carte: null, mien: null, hote: false, S: null, lien: true, enRetard: false, dessins: {},
  onChange() {},

  moi() { return App.reseau.uid(); },
  bonId(id) { return typeof id === 'string' && /^[\w-]{1,128}$/.test(id) && id !== '__proto__'; },
  bonNom(n) { return String(n == null ? '' : n).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim(); },
  bonCode(c) { return String(c == null ? '' : c).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); },
  chemin(p) { return 'parties/' + this.code + (p ? '/' + p : ''); },
  lienPartie() { return location.origin + location.pathname + '#p=' + this.code; },

  /* ---------- Mémoire de ce téléphone (pour revenir après un rechargement) ---------- */
  _lire() { try { const m = JSON.parse(localStorage.getItem(this.KEY) || 'null'); return m && /^[A-Z0-9]{5}$/.test(m.code) && Date.now() - m.le < 43200000 ? m : null; } catch (e) { return null; } },
  _noter() { try { localStorage.setItem(this.KEY, JSON.stringify({ code: this.code, nom: this.nom, mien: this.mien, le: Date.now() })); } catch (e) { /* sans mémoire : le jeu marche, sans reprise après rechargement */ } },
  _oublier() { try { localStorage.removeItem(this.KEY); } catch (e) { /* rien */ } },
  /* Une partie oubliée depuis plus d'un jour est effacée de la base (prénoms compris). */
  async menage() {
    let m = null; try { m = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { /* illisible */ }
    if (!m || !/^[A-Z0-9]{5}$/.test(m.code) || Date.now() - m.le < 86400000) return;
    try { await App.reseau.effacer('parties/' + m.code); } catch (e) { if (e.type === 'reseau') return; }
    this._oublier();
  },
  /* Un seul onglet joue : le dernier ouvert prend la main. */
  _onglet() {
    this._cle = String(Math.random()).slice(2);
    try { localStorage.setItem('imposteur_onglet', this._cle); } catch (e) { /* rien */ }
  },

  /* ---------- Créer, rejoindre, revenir ---------- */
  async creer(nom, reglages, famille, joues, soiree, posees, maison) {
    await App.reseau.jeton();
    await this._quitterAncienne();
    const S = App.moteur.nouvelle(reglages, famille, joues, this.soireeEnCours(soiree)), moi = this.moi(), H = App.reseau.HEURE;
    S.faites = JSON.parse(JSON.stringify(posees || {})); S.maison = App.moteur.maison(maison);
    App.table.synchro(S, { [moi]: nom });
    for (let i = 0; ; i++) {
      this.code = Array.from({ length: 5 }, () => App.moteur.tirer(this.LETTRES.split(''))).join('');
      try {
        await App.reseau.patch(this.chemin(), { 'salon/meta': { hote: moi, vu: H }, 'salon/pub': JSON.stringify(App.table.vue(S)), ['salon/joueurs/' + moi]: { nom }, ['salon/presence/' + moi]: H, secret: JSON.stringify(S) });
        break;
      } catch (e) { if (e.type !== 'refus' || i >= 4) { this.code = ''; throw e; } } // code déjà pris : on en tire un autre
    }
    this.nom = nom; this.mien = null; this._demarrer(S);
  },
  async rejoindre(code, nom) {
    code = this.bonCode(code);
    if (code.length !== 5) throw App.reseau.erreur('code');
    await App.reseau.jeton();
    const salon = await App.reseau.lire('parties/' + code + '/salon'), moi = this.moi();
    if (!salon || !salon.meta) throw App.reseau.erreur('absente');
    const pub = this.lirePub(salon.pub), dedans = !!(salon.joueurs && salon.joueurs[moi]);
    if (!dedans && pub && pub.plein) throw App.reseau.erreur('complete');
    const avant = this._lire();
    if (avant && avant.code !== code) await this._quitterAncienne();
    this.code = code;
    await App.reseau.patch(this.chemin('salon'), { ['joueurs/' + moi]: { nom }, ['presence/' + moi]: App.reseau.HEURE });
    this.nom = nom; this.mien = avant && avant.code === code ? avant.mien : null;
    this._demarrer(null);
  },
  /* Au lancement : si ce téléphone est déjà dans la partie, on y revient sans rien demander. */
  async revenir(code) {
    const m = this._lire();
    if (!m || (code && code !== m.code)) return false;
    this.etat = 'entre'; this.onChange();
    try {
      await App.reseau.jeton();
      const salon = await App.reseau.lire('parties/' + m.code + '/salon');
      if (!salon || !salon.joueurs || !salon.joueurs[this.moi()]) { this._oublier(); this.etat = ''; return false; }
      this.code = m.code; this.nom = this.bonNom(salon.joueurs[this.moi()].nom); this.mien = m.mien || null; this._demarrer(null);
      return true;
    } catch (e) { this.etat = ''; if (e.type === 'refus') return false; throw e; }
  },
  async _quitterAncienne() {
    const m = this._lire(); if (!m) return;
    const moi = this.moi(), base = 'parties/' + m.code;
    try {
      const salon = await App.reseau.lire(base + '/salon');
      if (salon && salon.meta) {
        const autres = Object.keys(salon.joueurs || {}).filter((id) => id !== moi && this.bonId(id));
        if (salon.meta.hote === moi && !autres.length) await App.reseau.effacer(base);
        else await App.reseau.patch(base, Object.assign({ ['salon/joueurs/' + moi]: null, ['salon/presence/' + moi]: null }, salon.meta.hote === moi ? { 'salon/meta': { hote: autres[0], vu: App.reseau.HEURE } } : {}));
      }
    } catch (e) { if (e.type === 'reseau') throw e; }
    this._oublier();
  },

  _demarrer(S) {
    this._arreter(); this._onglet();
    this.etat = 'joue'; this.salon = null; this.pub = null; this.carte = null; this.lien = true; this.enRetard = false; this._vus = {}; this._rCarte = 0; this.dessins = {}; this._poser = {};
    this._noter();
    if (S) this._devenirHote(S);
    this._flux = App.reseau.flux(this.chemin('salon'), { donnees: (d) => this._salonRecu(d), lien: (ok) => { this.lien = ok; if (ok) this._grace(); this.onChange(); } });
    this._t1 = setInterval(() => { if (this.hote && Date.now() - this._publie > this.DELAIS.battement - 1000) this._publier(); }, this.DELAIS.battement / 3);
    this._t2 = setInterval(() => this._present(), this.DELAIS.presence);
    this._t3 = setInterval(() => { const a = this._photo(); if (a !== this._avant) { this._avant = a; this.onChange(); } }, 2000);
    this._present();
    this.onChange();
  },
  _arreter() {
    if (this._flux) this._flux.fermer(); this._flux = null;
    clearInterval(this._t1); clearInterval(this._t2); clearInterval(this._t3); clearTimeout(this._tCarte); clearTimeout(this._tCoup);
    this._plusHote();
  },
  _fin(etat) { this._arreter(); this._oublier(); this.etat = etat; this.pub = this.salon = this.carte = this.mien = null; this.onChange(); },

  /* ---------- Ce qui arrive de la base ---------- */
  _salonRecu(d) {
    if (this.etat !== 'joue') return;
    if (!d || !d.meta) return this._fin('finie');
    const moi = this.moi(), J = d.joueurs && typeof d.joueurs === 'object' ? d.joueurs : {};
    this.salon = d;
    if (!J[moi]) return this._fin('retire');
    // Qui donne encore signe de vie ? On note l'heure de ce téléphone à chaque changement.
    const suivre = (k, v) => { if (!this._vus[k] || this._vus[k].v !== v) this._vus[k] = { v, le: Date.now() }; };
    Object.keys(J).forEach((id) => suivre('j:' + id, (d.presence || {})[id]));
    suivre('hote', d.meta.hote + d.meta.vu);
    if (d.meta.hote === moi) { if (!this.hote) this._devenirHote(null); else this._synchro(); }
    else {
      if (this.hote) { this._plusHote(); this.pub = null; }
      if (App.update) App.update.suivre(d.pub);
      const p = this.lirePub(d.pub);
      if (p) this._pubRecue(p);
    }
    this.onChange();
  },
  /* Scores de la soirée, venus d'un autre téléphone ou de la mémoire de celui-ci : null s'il n'y en a pas de valables. */
  lireSoiree(s) {
    if (!s || typeof s !== 'object' || !Array.isArray(s.j)) return null;
    const n = (v) => (typeof v === 'number' && isFinite(v) ? Math.round(v) : 0), vus = {};
    const j = s.j.filter((x) => x && this.bonId(x.id) && !vus['j' + x.id] && (vus['j' + x.id] = 1)).slice(0, App.moteur.SOIREE)
      .map((x) => ({ id: x.id, nom: this.bonNom(x.nom) || 'Joueur', pts: n(x.pts), v: Math.max(0, n(x.v)) }));
    return n(s.n) > 0 && j.length ? { n: n(s.n), le: n(s.le), j, h: this.lireParties(s.h) } : null;
  },
  /* Parties terminées, une par une : { le, g, j: [[nom, points]] }. */
  lireParties(h) {
    return (Array.isArray(h) ? h : []).slice(-1000).filter((x) => x && typeof x.le === 'number' && x.le > 0 && isFinite(x.le) && Array.isArray(x.j)).map((x) => ({
      le: Math.round(x.le), g: typeof x.g === 'string' && /^[a-z]{1,20}$/.test(x.g) ? x.g : 'imposteur',
      j: x.j.slice(0, 40).filter(Array.isArray).map((y) => [this.bonNom(y[0]) || 'Joueur', typeof y[1] === 'number' && isFinite(y[1]) ? Math.round(y[1]) : 0])
    })).filter((x) => x.j.length);
  },
  /* Nouveau code, même soirée : on continue si la dernière partie date de moins de 8 heures. */
  soireeEnCours(s) { s = this.lireSoiree(s); const age = s ? Date.now() - s.le : -1; return age >= 0 && age < 28800000 ? s : null; },
  /* Vérifie ce que l'organisateur publie avant de l'afficher (données venues d'un autre téléphone). */
  lirePub(t) {
    let p; try { p = JSON.parse(t); } catch (e) { return null; }
    if (!p || typeof p !== 'object' || ['salon', 'cartes', 'indices', 'debat', 'vote', 'devine', 'resultat', 'fin', 'choix', 'jeu'].indexOf(p.phase) < 0 || !Array.isArray(p.joueurs)) return null;
    const connu = Object.prototype.hasOwnProperty.call(App.JEUX, String(p.jeu)); if (p.phase === 'jeu' && (!connu || p.jeu === 'imposteur')) return null; // jeu d'une version plus récente
    const n = (v) => (typeof v === 'number' && isFinite(v) ? Math.round(v) : 0), ids = (l) => (Array.isArray(l) ? l.filter((x) => this.bonId(x)).slice(0, 40) : []);
    const nombres = (o) => { const r = {}; Object.keys(o && typeof o === 'object' ? o : {}).forEach((k) => { if (this.bonId(k)) r[k] = n(o[k]); }); return r; };
    const s = (v) => String(typeof v === 'string' ? v : '').slice(0, 40);
    const q = { phase: p.phase, mode: App.moteur.MODES.indexOf(p.mode) >= 0 ? p.mode : 'sait', forme: App.moteur.FORMES.concat('surprise').indexOf(p.forme) >= 0 ? p.forme : 'mots', plein: p.plein === true, derniere: p.derniere === true, debat: [1, 2, 3].indexOf(p.debat) >= 0 ? p.debat : 0, titres: {}, annule: s(p.annule), mot: s(p.mot), autre: s(p.autre), devine: {}, qui: {}, qui2: p.qui2 && typeof p.qui2 === 'object' ? {} : null };
    ['rev', 'r', 'manche', 'manches', 'tours', 'nb', 't', 'vote', 'sieges'].forEach((k) => { q[k] = n(p[k]); });
    ['ordre', 'vus', 'votables', 'ont', 'elus', 'pris', 'imp', 'surs'].forEach((k) => { q[k] = ids(p[k]); });
    q.compl = p.compl === true; q.complice = this.bonId(p.complice) ? p.complice : '';
    const f = p.defi; q.defi = f && this.bonId(f.id) && Number.isInteger(f.n) && f.n >= 0 && f.n < App.moteur.DEFIS ? { id: f.id, n: f.n } : null;
    const g = p.reg, M = App.moteur; // absent si l'organisateur a une ancienne version
    q.reg = g && typeof g === 'object' ? { modes: M.lireModes(g, q.mode), forme: M.FORMES.indexOf(g.forme) >= 0 || g.forme === 'surprise' ? g.forme : q.forme, defis: g.defis === true, th: Math.max(0, Math.min(99, n(g.th))),
      pour: ['famille', 'amis', 'tous'].indexOf(g.pour) >= 0 ? g.pour : '', appui: g.appui === true, complice: g.complice === true } : null;
    q.gains = nombres(p.gains); q.voix = nombres(p.voix); q.voix2 = p.voix2 ? nombres(p.voix2) : null;
    q.choix = (Array.isArray(p.choix) ? p.choix : []).slice(0, App.moteur.CHOIX).map(s);
    Object.keys(p.devine || {}).forEach((k) => { if (this.bonId(k)) q.devine[k] = s(p.devine[k]); });
    Object.keys(p.titres || {}).forEach((k) => { if (this.bonId(k) && Object.keys(App.moteur.TITRES).indexOf(p.titres[k]) >= 0) q.titres[k] = p.titres[k]; });
    ['qui', 'qui2'].forEach((c) => { if (q[c]) Object.keys(p[c] || {}).forEach((k) => { if (this.bonId(k)) q[c][k] = ids(p[c][k]); }); });
    q.joueurs = p.joueurs.slice(0, 40).filter((j) => j && this.bonId(j.id)).map((j) => ({ id: j.id, nom: this.bonNom(j.nom) || 'Joueur', pts: n(j.pts), la: j.la !== false }));
    q.soiree = this.lireSoiree(p.soiree);
    q.jeu = connu ? p.jeu : ['salon', 'choix'].indexOf(p.phase) < 0 ? 'imposteur' : ''; q.choisit = App.table.MODES.indexOf(p.choisit) >= 0 ? p.choisit : 'vote'; q.doit = ids(p.doit);
    const ro = p.roue, jeux = ro && Array.isArray(ro.l) ? ro.l.filter((k) => Object.prototype.hasOwnProperty.call(App.JEUX, String(k))).slice(0, 12) : [];
    q.roue = ro && n(ro.n) > 0 && jeux.indexOf(ro.k) >= 0 ? { n: n(ro.n), l: jeux, k: ro.k } : null;
    q.podium = n(p.podium);
    const g2 = p.prog, pl = g2 && Array.isArray(g2.l) ? g2.l.filter((k) => Object.prototype.hasOwnProperty.call(App.JEUX, String(k))).slice(0, 12) : [];
    q.prog = pl.length ? { l: pl, i: Math.max(0, Math.min(pl.length, n(g2.i))) } : null;
    q.x = p.phase === 'choix' || p.phase === 'jeu' ? App.table.lireX(p, (id) => this.bonId(id)) : null;
    return q;
  },
  _pubRecue(p) {
    this.pub = p;
    if (!this.mien || this.mien.r !== p.r) { if (p.phase === 'cartes' && this.mien && this.mien.manche === p.manche && App.ui) { App.ui.toast('Nouveau mot : regarde ta carte'); if (App.aide) App.aide.redonnee(this.code, this.mien.r, p.r); } this.mien = { r: p.r, manche: p.manche, v: [] }; this._noter(); }
    if (this.carte && this.carte.r !== p.r) this.carte = null;
    if (this.hote) this.carte = this.S.ordre.length ? App.table.carte(this.S, this.moi()) : null;
    else if (!this.carte && this.aUneCarte(p) && p.ordre.indexOf(this.moi()) >= 0) this._chercherCarte(p.r);
    if (!this.hote) this._verifierCoup();
  },
  /* Imposteur, ou un jeu où cette personne reçoit un secret (le guide de « Même longueur d'onde »). */
  aUneCarte(p) { return p.phase !== 'choix' && (p.phase !== 'jeu' || (!!App.JEUX[p.jeu].secret && (App.JEUX[p.jeu].tous ? p.x.e === 'q' && p.x.n > 1 : p.x.guide === this.moi()))); },
  async _chercherCarte(r) {
    if (this._rCarte === r) return; this._rCarte = r;
    clearTimeout(this._tCarte);
    let c = null;
    try { c = JSON.parse(await App.reseau.lire(this.chemin('cartes/' + this.moi()))); } catch (e) { /* on réessaie */ }
    if (this._rCarte === r) this._rCarte = 0;
    if (this.etat !== 'joue' || !this.pub || this.pub.r !== r || this.carte) return;
    if (c && c.r === r) { this.carte = { r, x: this.pub.phase === 'jeu' && App.JEUX[this.pub.jeu].lireCarte ? App.JEUX[this.pub.jeu].lireCarte(c.x) : Number.isInteger(c.x) ? c.x : null, imp: c.imp === true, mot: String(c.mot || '').slice(0, 40), theme: String(c.theme || '').slice(0, 40),
      avec: (Array.isArray(c.avec) ? c.avec : []).filter((x) => this.bonId(x)).slice(0, 2) }; this.onChange(); }
    else this._tCarte = setTimeout(() => this._chercherCarte(r), 1000);
  },

  /* ---------- Mes coups ---------- */
  /* c = { vu:true } | { t:n } | { v:[…], tour:n } | { d:'mot' } | { a: réponse } (autres jeux) | { a: 1, trace: { k: clé, d: dessin } } */
  jouer(c) {
    const p = this.pub; if (!p || !this.mien || this.mien.r !== p.r) return;
    if (c.v) { this.mien.v[c.tour] = c.v; if (c.sur) this.mien.sur = true; for (let i = 0; i < c.tour; i++) if (!this.mien.v[i]) this.mien.v[i] = []; }
    else Object.assign(this.mien, c);
    this._noter();
    if (App.motion) App.motion.haptic();
    if (c.trace) this.dessins[c.trace.k] = c.trace.d;
    if (this.hote) this._appliquer(); else this._envoyerCoup(0);
    this.onChange();
  },
  /* Ce qui part vers l'organisateur : mon coup, sans le dessin (il est rangé à part). */
  _coup() { return JSON.stringify(Object.assign({}, this.mien, { trace: undefined })); },
  async _envoyerCoup(n) {
    clearTimeout(this._tCoup);
    const envoi = this._envoi = this._coup(), t = this.mien.trace;
    try {
      if (t) await App.reseau.patch(this.chemin(), { ['coups/' + this.moi()]: envoi, ['dessins/' + t.k]: t.d }); // ensemble ou pas du tout
      else await App.reseau.ecrire(this.chemin('coups/' + this.moi()), envoi);
      if (this._envoi === envoi) this._confirme = envoi;
    }
    catch (e) { if (this.etat === 'joue' && this._envoi === envoi && !this.hote && this.mien && this._coup() === envoi) this._tCoup = setTimeout(() => this._envoyerCoup(n + 1), this.DELAIS.reprises[Math.min(n, 3)]); }
  },
  /* Après une coupure ou un rechargement : si mon coup n'est pas encore pris en compte, il repart. */
  _verifierCoup() {
    const m = this.mien, p = this.pub, moi = this.moi(); if (!m || !p || m.r !== p.r) return;
    const attend = (p.phase === 'cartes' && m.vu && p.vus.indexOf(moi) < 0) || (p.phase === 'indices' && m.t === p.t && this.parleur() === moi)
      || (p.phase === 'vote' && m.v[p.vote] && p.ont.indexOf(moi) < 0) || (p.phase === 'devine' && m.d && p.ont.indexOf(moi) < 0)
      || (m.a !== undefined && p.doit.indexOf(moi) >= 0 && p.ont.indexOf(moi) < 0);
    if (attend && this._confirme !== this._coup() && this._envoi !== this._coup()) this._envoyerCoup(0);
  },

  /* ---------- Organisateur ---------- */
  async _devenirHote(S) {
    if (this.hote || this._prise) return; this._prise = true;
    try {
      if (!S) {
        for (let n = 0; !S; n++) {
          try {
            const t = await App.reseau.lire(this.chemin('secret'));
            try { S = JSON.parse(t); } catch (e) { S = null; }
            if (!S || !Array.isArray(S.joueurs)) S = App.moteur.nouvelle(null, []); // jamais vu : on repart au salon
          } catch (e) {
            if (e.type === 'refus' || this.etat !== 'joue') return;
            await new Promise((ok) => setTimeout(ok, this.DELAIS.reprises[Math.min(n, 3)]));
          }
        }
        if (this.etat !== 'joue' || !this.salon || this.salon.meta.hote !== this.moi()) return;
      }
      this.S = S; this.hote = true; this._publie = 0; this._rPublie = S.r; this._coups = {};
      this._fluxCoups = App.reseau.flux(this.chemin('coups'), { donnees: (d) => { this._coups = d && typeof d === 'object' ? d : {}; this._appliquer(); } });
    } finally { this._prise = false; }
    this._montrer(); this._synchro(); this._appliquer(); this._publier(); this.onChange();
  },
  _plusHote() {
    if (this._fluxCoups) this._fluxCoups.fermer(); this._fluxCoups = null;
    clearTimeout(this._tPub); this.hote = false; this.S = null; this._sale = false; this.enRetard = false;
  },
  /* Ce téléphone lit directement son propre moteur. */
  _montrer() { this._pubRecue(this.lirePub(JSON.stringify(App.table.vue(this.S)))); },
  _change() { this.S.rev++; this._montrer(); this._publier(); this.onChange(); },
  _synchro() {
    if (!this.salon) return;
    const l = {}, J = this.salon.joueurs || {};
    Object.keys(J).filter((id) => this.bonId(id)).slice(0, 60).forEach((id) => { l[id] = this.bonNom(J[id] && J[id].nom); });
    if (App.table.synchro(this.S, l)) this._change();
  },
  _appliquer() {
    if (!this.hote) return;
    let change = false, encore = true;
    for (let n = 0; encore && n < 20; n++) {
      encore = false;
      Object.keys(this._coups).filter((id) => this.bonId(id) && id !== this.moi()).forEach((id) => {
        let c; try { c = JSON.parse(this._coups[id]); } catch (e) { return; }
        if (App.table.coup(this.S, id, c)) encore = true;
      });
      const m = this.mien; if (m && App.table.coup(this.S, this.moi(), m)) { encore = true; if (m.trace) this._poser[m.trace.k] = m.trace.d; } // mon dessin part avec le prochain envoi
      if (encore) change = true;
    }
    if (change) this._change();
  },
  /* Commande de l'organisateur : faire(moteur, S) renvoie true si la partie a changé. */
  commander(faire) {
    if (!this.hote) return false;
    if (!faire(App.moteur, this.S)) return false;
    this._change(); this._appliquer(); return true;
  },
  retirer(id) {
    if (!this.hote || id === this.moi()) return;
    if (this.salon && this.salon.joueurs) { delete this.salon.joueurs[id]; this._synchro(); }
    const partir = (n) => App.reseau.effacer(this.chemin('salon/joueurs/' + id)).catch((e) => { if (e.type === 'reseau' && this.hote) setTimeout(() => partir(n + 1), this.DELAIS.reprises[Math.min(n, 3)]); });
    partir(0);
  },
  /* Envoi : un seul à la fois ; si l'état change entre-temps, un autre suit avec le plus récent. */
  _publier() { this._sale = true; if (!this._envoiEnCours) this._envoyer(0); },
  async _envoyer(n) {
    clearTimeout(this._tPub);
    if (!this.hote || !this._sale) return;
    const S = this.S, code = this.code, corps = { 'salon/meta/vu': App.reseau.HEURE };
    if (this._revPublie !== S.rev + code) { corps['salon/pub'] = JSON.stringify(Object.assign(App.table.vue(S), { v: App.VERSION })); corps.secret = JSON.stringify(S); }
    if (this._rPublie !== S.r) { corps.cartes = {}; S.ordre.forEach((id) => { corps.cartes[id] = JSON.stringify(App.table.carte(S, id)); }); }
    if (S.phase === 'jeu' && App.JEUX[S.jeu].toiles && this._rPublie !== S.r) {
      const l = App.JEUX[S.jeu].toiles(S); corps.toiles = Object.keys(l).length ? l : null;
      if (S.x.n === 1 && S.x.e === 'q') { corps.dessins = null; this._poser = {}; } // nouvelle partie : les anciens dessins sont effacés
    }
    const rev = S.rev, r = S.r, poses = Object.keys(this._poser); poses.forEach((k) => { corps['dessins/' + k] = this._poser[k]; });
    this._sale = false; this._envoiEnCours = true;
    let suite = 0;
    try {
      await App.reseau.patch(this.chemin(), corps);
      if (this.code === code) poses.forEach((k) => { delete this._poser[k]; });
      if (this.S === S) { this._revPublie = rev + code; this._rPublie = r; this._publie = Date.now(); if (this.enRetard) { this.enRetard = false; this.onChange(); } }
    } catch (e) {
      if (this.S === S) { this._sale = true; suite = this.DELAIS.reprises[Math.min(n, 3)]; if (!this.enRetard && n > 0) { this.enRetard = true; this.onChange(); } if (e.type === 'refus' && this._flux) this._flux.rouvrir(); }
    }
    this._envoiEnCours = false;
    if (suite) this._tPub = setTimeout(() => { if (!this._envoiEnCours) this._envoyer(n + 1); }, suite); else if (this._sale) this._envoyer(0);
  },
  /* Un dessin, d'après sa clé : le texte ; undefined = il arrive ; '' = introuvable. */
  dessin(k) {
    if (this.dessins[k] === undefined) { this.dessins[k] = null; this._chercherDessin(k, 0); }
    return this.dessins[k] === null ? undefined : this.dessins[k];
  },
  async _chercherDessin(k, n) {
    const ici = this.dessins; let d = null, reseau = false;
    try { d = await App.reseau.lire(this.chemin('dessins/' + k)); } catch (e) { reseau = e.type === 'reseau'; }
    if (this.dessins !== ici || this.etat !== 'joue') return;
    if (typeof d !== 'string' && (reseau || n < 3)) { setTimeout(() => { if (this.dessins === ici && this.etat === 'joue') this._chercherDessin(k, reseau ? n : n + 1); }, this.DELAIS.reprises[Math.min(n, 3)]); return; }
    ici[k] = App.trait.lire(d) ? d : ''; this.onChange();
  },
  /* L'organisateur ne répond plus : un joueur prend la suite, la partie continue où elle en était. */
  async reprendre() {
    await App.reseau.ecrire(this.chemin('salon/meta'), { hote: this.moi(), vu: App.reseau.HEURE });
  },

  /* ---------- Présence ---------- */
  _present() {
    if (this.etat !== 'joue' || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) return;
    App.reseau.ecrire(this.chemin('salon/presence/' + this.moi()), App.reseau.HEURE).catch(() => {});
  },
  _grace() { const t = Date.now(); Object.keys(this._vus || {}).forEach((k) => { this._vus[k].le = t; }); },
  absent(id) { const v = this._vus && this._vus['j:' + id]; return id !== this.moi() && this.lien && !!v && Date.now() - v.le > this.DELAIS.absent; },
  hoteAbsent() { const v = this._vus && this._vus.hote; return this.etat === 'joue' && !this.hote && this.lien && !!v && Date.now() - v.le > this.DELAIS.hoteAbsent; },
  hoteId() { return this.salon && this.salon.meta ? this.salon.meta.hote : ''; },
  _photo() { return this.pub ? this.pub.joueurs.filter((j) => this.absent(j.id)).map((j) => j.id).join() + this.hoteAbsent() : ''; },
  /* Retour dans l'appli après une veille : tout est rouvert et renvoyé tout de suite. */
  reveil() {
    if (this.etat !== 'joue') return;
    this._grace(); if (this._flux) this._flux.rouvrir(); if (this._fluxCoups) this._fluxCoups.rouvrir();
    this._present(); if (this.hote) this._publier(); else this._verifierCoup();
  },

  /* ---------- Partir ---------- */
  joueur(id) { return this.pub ? this.pub.joueurs.find((j) => j.id === id) || null : null; },
  parleur() { const p = this.pub; return p && p.phase === 'indices' && p.ordre.length ? p.ordre[p.t % p.ordre.length] : null; },
  /* L'organisateur confie la partie à quelqu'un de présent ; le dernier qui part l'efface. */
  async quitter() {
    const moi = this.moi(), base = this.chemin(), presents = (this.pub ? this.pub.joueurs : []).filter((j) => j.la && j.id !== moi);
    const suivant = this.hote && (presents.find((j) => !this.absent(j.id)) || presents[0]);
    const seul = this.hote && !presents.length;
    if (this.hote && !seul) for (let i = 0; i < 30 && (this._envoiEnCours || this._sale); i++) await new Promise((ok) => setTimeout(ok, 100)); // dernier état bien envoyé
    this._fin('');
    try {
      if (seul) await App.reseau.effacer(base);
      else await App.reseau.patch(base + '/salon', Object.assign({ ['joueurs/' + moi]: null, ['presence/' + moi]: null }, suivant ? { meta: { hote: suivant.id, vu: App.reseau.HEURE } } : {}));
    } catch (e) { /* sans réseau : les autres nous verront absent */ }
  }
};

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') App.partie.reveil(); });
  window.addEventListener('online', () => App.partie.reveil());
  window.addEventListener('storage', (e) => {
    const P = App.partie;
    if (e.key === 'imposteur_onglet' && e.newValue && e.newValue !== P._cle && P.etat === 'joue') { P._arreter(); P.etat = 'ailleurs'; P.onChange(); }
  });
}
