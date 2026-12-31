/* Ramdam — LA TABLE : choisir un jeu, le lancer, revenir au salon. Aiguille chaque coup vers le bon jeu.
   Les joueurs et les scores de la soirée restent dans App.moteur (qui est aussi le moteur d'Imposteur).
   S.jeu = jeu en cours, S.x = son état. Deux phases en plus : « choix » (vote du jeu) et « jeu » (tous sauf Imposteur).
   Règle simple : un n° S.r = UNE réponse par personne, { r, a: réponse }. Nouvelle question = nouveau n°.
   Un jeu (App.JEUX) fournit : min, max, debut, doit (qui doit répondre, ou null), lire (réponse permise ou undefined), clore (tout le monde a répondu), suivant,
   vue (public, jamais le secret), forme (types attendus par les autres téléphones), et s'il le faut secret(S, id) (tous: true si chacun en reçoit un), lireCarte et depart. */
window.App = window.App || {};
App.table = {
  MODES: ['vote', 'moi', 'hasard', 'programme'],
  ORDRE: ['qui', 'imposteur', 'onde', 'dessin', 'mimes', 'connais', 'meme', 'pref', 'bac', 'debat'], // ordre du programme de soirée
  PROG: 5, // qui choisit le jeu
  MIN: 2,

  jeu(S) { return S.phase === 'jeu' ? App.JEUX[S.jeu] : null; },
  /* Tous les jeux montrés. Un jeu à l'essai reste caché tant que son réglage n'est pas dans config.js. */
  liste() { return Object.keys(App.JEUX).filter((k) => !App.JEUX[k].essai || !!App.CONFIG && App.CONFIG[App.JEUX[k].essai] === true); },
  /* Jeux jouables à n joueurs. S : pour vérifier qu'Imposteur a des mots. */
  possibles(n, S) { return this.liste().filter((k) => n >= App.JEUX[k].min && n <= App.JEUX[k].max && (k !== 'imposteur' || !S || App.moteur.aDesMots(S))); },
  ici(S) { return this.possibles(App.moteur.presents(S).length, S); },
  /* Entre deux jeux : on peut en choisir un autre. */
  libre(S) { return S.phase === 'salon' || S.phase === 'fin' || (S.phase === 'jeu' && S.x.e === 'fin'); },

  /* ---------- Choisir ---------- */
  salon(S) {
    if (S.phase !== 'salon') { S.phase = 'fin'; App.moteur.rejouer(S); }
    S.jeu = ''; S.x = null; return true;
  },
  voter(S) {
    const l = this.ici(S); if (!this.libre(S) || !l.length) return false;
    this.salon(S);
    S.phase = 'choix'; S.r++; S.ordre = App.moteur.presents(S).map((j) => j.id); S.x = { e: 'v', l, rep: {} };
    return true;
  },
  hasard(S) {
    const l = this.ici(S), autres = l.filter((k) => k !== S.dernier);
    if (!this.libre(S) || !l.length) return false;
    const k = App.moteur.tirer(autres.length ? autres : l);
    if (!this.prendre(S, k)) return false;
    S.roue = { n: (S.roue ? S.roue.n : 0) + 1, l, k }; // chaque téléphone fait tourner sa roue jusqu'à k
    return true;
  },
  /* Programme : une suite de jeux décidée d'avance ; fini, on en recommence une. */
  programme(S) {
    const ici = this.ici(S); if (!this.libre(S) || !ici.length) return false;
    let pr = S.prog, i = pr ? pr.i : 0;
    while (pr && i < pr.l.length && ici.indexOf(pr.l[i]) < 0) i++;
    if (!pr || i >= pr.l.length) { pr = { l: this.ORDRE.filter((k) => ici.indexOf(k) >= 0).slice(0, this.PROG), i: 0 }; i = 0; }
    if (!this.prendre(S, pr.l[i])) return false;
    S.prog = { l: pr.l, i: i + 1 };
    return true;
  },
  /* Un jeu vient d'être choisi. S'il a des réglages (reglable), on reste au salon avec ce jeu : l'organisateur règle puis commence. */
  prendre(S, k) {
    if ((!this.libre(S) && S.phase !== 'choix') || this.ici(S).indexOf(k) < 0) return false;
    if (!App.JEUX[k].reglable) return this.lancer(S, k);
    this.salon(S); S.jeu = S.dernier = k; return true;
  },
  lancer(S, k) {
    if ((!this.libre(S) && S.phase !== 'choix') || this.ici(S).indexOf(k) < 0) return false;
    this.salon(S);
    S.jeu = S.dernier = k;
    if (k === 'imposteur') return App.moteur.manche(S);
    S.phase = 'jeu'; S.ordre = App.moteur.melanger(App.moteur.presents(S).map((j) => j.id)); S.x = { e: '', n: 0, rep: {}, niv: this.niveau(S.reglages.niveau) };
    App.JEUX[k].debut(S);
    return true;
  },
  niveau(n) { return n === 1 || n === 3 ? n : 2; }, // 1 facile, 2 normal, 3 difficile
  /* Le jeu le plus demandé ; égalité (ou aucun vote) : tirage au sort. */
  elire(S) {
    const n = {}, la = App.moteur.dedans(S), l = this.ici(S);
    la.forEach((id) => { const k = S.x.rep[id]; if (l.indexOf(k) >= 0) n[k] = (n[k] || 0) + 1; });
    const haut = Math.max(0, ...l.map((k) => n[k] || 0));
    if (!l.length) this.salon(S); else this.prendre(S, App.moteur.tirer(l.filter((k) => (n[k] || 0) === haut)));
  },

  /* Podium de la soirée : un compteur, chaque téléphone l'ouvre quand il change. */
  podium(S) { if (!S.soiree) return false; S.podium = (S.podium || 0) + 1; return true; },

  /* ---------- Pendant un jeu ---------- */
  /* Nouvelle question : nouveau n°, plus aucune réponse. */
  etape(S, e) { S.r++; S.x.e = e; S.x.rep = {}; },
  gagner(S, id, n) { const j = App.moteur.joueur(S, id); j.pts += n; j.st = j.st || {}; },
  mancheFinie(S) { App.moteur.dedans(S).forEach((id) => { const j = App.moteur.joueur(S, id); j.st = j.st || {}; j.st.n = (j.st.n || 0) + 1; }); },
  /* Trace courte d'une question : la mémoire reste juste même quand les listes changent. */
  trace(t) { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); },
  /* Pioche sans répéter ce qui est déjà sorti, d'une soirée à l'autre. Tout est sorti : on recommence cette liste. */
  piocher(S, cle, liste) {
    S.faites = S.faites || {};
    let vues = (S.faites[cle] || []).filter((v) => typeof v === 'string'), l = liste.filter((t) => vues.indexOf(this.trace(t)) < 0);
    if (!l.length) { const ici = new Set(liste.map((t) => this.trace(t))); vues = vues.filter((v) => !ici.has(v)); l = liste; }
    const t = App.moteur.tirer(l); S.faites[cle] = vues.concat(this.trace(t));
    this.alleger(S.faites);
    return t;
  },
  /* Cette mémoire part avec l'état de la partie, que le serveur refuse au-delà de 60 000 caractères : au-delà de MEMOIRE, on oublie les plus anciennes de la liste la plus longue. */
  MEMOIRE: 25000,
  alleger(f) {
    let trop = JSON.stringify(f).length - this.MEMOIRE;
    while (trop > 0) { const k = Object.keys(f).filter((x) => Array.isArray(f[x]) && f[x].length > 1).sort((a, b) => f[b].length - f[a].length)[0]; if (!k) return; trop -= String(f[k][0]).length + 3; f[k] = f[k].slice(1); }
  },
  /* Trois sources sortent d'abord : les questions personnelles du mode (couple, amis, famille), celles de l'occasion (réveillon, été…), les questions maison.
     On tire la source au hasard, à chances égales, pour qu'aucune ne cache les autres ; ensuite viennent les habituelles. */
  /* Trois ambiances seulement : les anciens thèmes sont rangés dedans, et ceux d'une saison sortent d'eux-mêmes à leur date (jamais en Couple seul). */
  CONTENU: { famille: ['famille', 'souvenirs', 'anniversaire'], amis: ['amis', 'boulot', 'souvenirs', 'anniversaire'], couple: ['couple'] },
  SAISONS: { fetes: [1201, 106], reveillon: [1228, 101], ete: [601, 915], halloween: [1015, 1102] }, // du mois-jour au mois-jour compris
  jour() { return new Date(); },
  saison() { const d = this.jour(), n = (d.getMonth() + 1) * 100 + d.getDate(); return Object.keys(this.SAISONS).filter((k) => { const [a, b] = this.SAISONS[k]; return a <= b ? n >= a && n <= b : n >= a || n <= b; }); },
  themes(S) { return S.reglages.themesQ || ['famille']; },
  saisonDe(S) { return this.themes(S).some((t) => t !== 'couple') ? this.saison() : []; },
  toujours(S) { return [...new Set([].concat(...this.themes(S).map((t) => this.CONTENU[t] || [])))]; },
  contenu(S) { return this.toujours(S).concat(this.saisonDe(S)); },
  piocherSoir(S, cle, liste) {
    const Q = App.QUESTIONS, th = this.themes(S), perso = Q['perso' + cle[0].toUpperCase() + cle.slice(1)] || {}, vues = new Set((S.faites || {})[cle] || []);
    const de = (t) => Q[cle + t[0].toUpperCase() + t.slice(1)] || [], saison = this.saisonDe(S);
    const sources = [
      [].concat(...th.map((t) => perso[t] || [])),
      [].concat(...th.map(de), ...saison.map((t) => de(t).concat(((Q.paquets || {})[t] || {})[cle] || []))),
      (S.maison || []).filter((m) => m.j === cle).map((m) => (cle === 'debat' ? m.q + '|Pour|Contre' : m.q))
    ].map((l) => l.filter((t) => !vues.has(this.trace(t)))).filter((l) => l.length);
    return this.piocher(S, cle, sources.length ? App.moteur.tirer(sources) : [...new Set(liste.concat(...this.toujours(S).map(de)))]);
  },
  /* Les questions des thèmes choisis, plus celles écrites par la famille. */
  paquet(S, jeu) {
    const P = App.QUESTIONS.paquets, maison = (S.maison || []).filter((m) => m.j === jeu).map((m) => (jeu === 'debat' ? m.q + '|Pour|Contre' : m.q));
    return [].concat(...this.contenu(S).map((th) => P[th][jeu]), maison);
  },
  amis(S, cle) { const th = S.reglages.themesQ || []; return th.indexOf('amis') >= 0 || th.indexOf('couple') >= 0 ? App.QUESTIONS[cle].concat(App.QUESTIONS[cle + 'Amis']) : App.QUESTIONS[cle]; },
  doit(S) { return S.phase === 'choix' ? App.moteur.dedans(S) : this.jeu(S) ? this.jeu(S).doit(S) : null; },
  suite(S) {
    const d = this.doit(S); if (!d || !d.every((id) => S.x.rep[id] !== undefined)) return;
    if (S.phase === 'choix') this.elire(S); else this.jeu(S).clore(S);
  },
  coup(S, id, c) {
    if (S.phase !== 'choix' && S.phase !== 'jeu') return App.moteur.coup(S, id, c);
    const d = this.doit(S);
    if (!c || typeof c !== 'object' || c.r !== S.r || c.a === undefined || !d || d.indexOf(id) < 0 || S.x.rep[id] !== undefined) return false;
    const a = S.phase === 'choix' ? (S.x.l.indexOf(c.a) >= 0 ? c.a : undefined) : this.jeu(S).lire(S, c.a, id);
    if (a === undefined) return false;
    S.x.rep[id] = a; this.suite(S);
    return true;
  },
  repere(S) { return S.phase === 'choix' || S.phase === 'jeu' ? [S.r, S.phase, S.x.e].join('.') : App.moteur.repere(S); },
  /* L'organisateur avance : « Suivant » après un résultat, ou sans attendre les retardataires. */
  forcer(S, attendu) {
    if (S.phase !== 'choix' && S.phase !== 'jeu') return App.moteur.forcer(S, attendu);
    if (attendu !== this.repere(S)) return false;
    if (S.phase === 'choix') { this.elire(S); return true; }
    const J = this.jeu(S);
    if (S.x.e === 'fin') return false;
    if (J.doit(S)) { if (J.aDeux) return false; J.clore(S); } else J.suivant(S);
    return true;
  },
  /* Arrêt avant la fin : les points déjà gagnés comptent. */
  finir(S) {
    if (S.phase === 'choix') return this.salon(S);
    if (S.phase === 'jeu') return S.joueurs.some((j) => j.st && j.st.n) ? App.moteur.finir(S) : this.salon(S);
    return App.moteur.finir(S);
  },

  synchro(S, liste) {
    const M = App.moteur, r = S.r;
    if (!M.synchro(S, liste)) return false;
    if (S.phase === 'choix' && S.r === r) {
      M.presents(S).forEach((j) => { if (S.ordre.indexOf(j.id) < 0) S.ordre.push(j.id); }); // un retardataire vote aussi
      S.x.l = this.ici(S);
      Object.keys(S.x.rep).forEach((id) => { if (S.x.l.indexOf(S.x.rep[id]) < 0) delete S.x.rep[id]; });
      if (!S.x.l.length) this.salon(S); else this.suite(S);
    } else if (S.phase === 'jeu' && S.x.e !== 'fin') {
      const J = this.jeu(S);
      if (M.dedans(S).length < (J.tient || J.min)) this.finir(S); // tient : nombre qui suffit pour continuer une partie commencée
      else { if (J.depart) J.depart(S); this.suite(S); }
    }
    return true;
  },

  /* ---------- Ce qui part vers les téléphones ---------- */
  carte(S, id) {
    if (S.phase !== 'choix' && S.phase !== 'jeu') return App.moteur.carte(S, id);
    const J = this.jeu(S), c = { r: S.r }, x = J && J.secret ? J.secret(S, id) : null;
    if (x != null) c.x = x;
    return c;
  },
  vue(S) {
    const p = App.moteur.vue(S), J = this.jeu(S);
    p.jeu = S.jeu || (S.phase === 'salon' || S.phase === 'choix' ? '' : 'imposteur'); if (S.roue) p.roue = S.roue; if (S.podium) p.podium = S.podium; if (S.prog) p.prog = S.prog; p.choisit = this.MODES.indexOf(S.reglages.choisit) >= 0 ? S.reglages.choisit : 'vote';
    if (S.phase === 'fin' && p.jeu !== 'imposteur') p.titres = {};
    if (S.phase !== 'choix' && !J) return p;
    p.x = J ? Object.assign({ e: S.x.e, n: S.x.n, niv: this.niveau(S.x.niv) }, J.vue(S)) : { e: 'v', l: S.x.l };
    p.manche = S.x.n || 0; p.manches = S.x.tot || 0;
    p.doit = this.doit(S) || []; p.ont = Object.keys(S.x.rep);
    return p;
  },
  /* Relit la partie publique d'un jeu : chaque champ a exactement le type attendu, sinon une valeur vide. */
  FORME_CHOIX: { l: 'textes' },
  lireX(p, bonId) {
    const forme = p.phase === 'choix' ? this.FORME_CHOIX : App.JEUX[p.jeu].forme, x = p.x && typeof p.x === 'object' ? p.x : {};
    const n = (v) => (typeof v === 'number' && isFinite(v) ? Math.round(v) : 0), t = (v) => (typeof v === 'string' ? v.slice(0, 160) : ''), l = (v) => (Array.isArray(v) ? v.slice(0, 40) : []);
    const dico = (v) => { const r = {}; Object.keys(v && typeof v === 'object' ? v : {}).slice(0, 40).forEach((k) => { if (bonId(k)) r[k] = n(v[k]); }); return r; };
    const lecteurs = { n, t, b: (v) => v === true, id: (v) => (bonId(v) ? v : ''), ids: (v) => l(v).filter(bonId), textes: (v) => l(v).map(t), dico, paires: (v) => l(v).map((y) => [t(l(y)[0]), t(l(y)[1])]) };
    lecteurs.listes = (v) => { const r = {}; Object.keys(v && typeof v === 'object' ? v : {}).slice(0, 40).forEach((k) => { if (bonId(k)) r[k] = l(v[k]).map(t); }); return r; };
    const q = { e: t(x.e), n: n(x.n), niv: this.niveau(x.niv) };
    Object.keys(forme).forEach((k) => { q[k] = lecteurs[forme[k]](x[k]); });
    if (p.phase === 'choix') q.l = q.l.filter((k) => Object.prototype.hasOwnProperty.call(App.JEUX, k));
    return q;
  }
};
