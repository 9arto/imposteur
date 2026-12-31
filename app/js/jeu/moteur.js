/* Imposteur — LE MOTEUR : les règles du jeu, sans écran ni réseau.
   Il tourne seulement sur le téléphone de l'organisateur. « S » est l'état complet de la partie.
   - App.moteur.coup(S, id, c) reçoit ce qu'un joueur a fait. Recevoir deux fois la même chose ne change rien.
   - App.moteur.vue(S) prépare ce que TOUT LE MONDE peut lire : jamais le mot ni l'imposteur avant la révélation.
   - App.moteur.carte(S, id) prépare la carte d'UN joueur.
   Déroulé : salon → cartes → indices → debat → vote → (second vote) → devine → resultat → … → fin. */
window.App = window.App || {};
App.moteur = {
  MIN: 4, MAX: 12, DEUX: 7, FAMILLE_MIN: 6,
  FORMES: ['mots', 'questions', 'mime', 'histoire'], // façons de jouer : même déroulé, seule la consigne change (textes : ecrans/formes.js)
  MODES: ['sait', 'proche', 'hasard'], // ce que reçoit l'imposteur : rien, un mot proche, un mot au hasard (textes : App.IMPOSTEUR)
  CHOIX: 12, // mots proposés à l'imposteur démasqué
  COMPLICE: [6, 9], // joueurs minimum pour un complice : avec 1 imposteur, avec 2
  JOUES: 500, // mots d'Imposteur retenus d'une soirée à l'autre, pour ne pas les revoir
  DEFIS: 24, // nombre de petits défis (textes : App.DEFIS)
  REGLAGES: { modes: ['sait'], nb: 1, manches: 5, tours: 2, debat: 0, themes: null, famille: true, forme: 'surprise', defis: true, appui: false, complice: false, choisit: 'vote', themesQ: ['famille'], prenoms: true, niveau: 2, ambiances: null }, // debat = minutes de discussion (0 = sans minuteur) ; surprise = une façon de jouer différente à chaque manche

  /* Hasard : remplacé par une suite connue dans les tests. */
  hasard() {
    try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; } catch (e) { return Math.random(); }
  },
  tirer(liste) { return liste[Math.floor(this.hasard() * liste.length)]; },
  melanger(liste) {
    const l = liste.slice();
    for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(this.hasard() * (i + 1)); const x = l[i]; l[i] = l[j]; l[j] = x; }
    return l;
  },

  nouvelle(reglages, famille, joues, soiree) {
    return { v: 1, rev: 1, phase: 'salon', manche: 0, r: 0, reglages: this.reglages(reglages), famille: this.famille(famille), joueurs: [],
      ordre: [], imp: [], mot: '', autre: '', theme: '', forme: '', sac: [], mode: '', sacMode: [], defi: null, sacDefis: [], choix: [], vus: [], t: 0, vote: 0, sieges: 0, candidats: [], votes: [{}, {}], surs: {}, complice: '', elus: [], devine: {}, gains: {}, annule: '', joues: (joues || []).slice(-this.JOUES), soiree: soiree || null };
  },
  /* Modes d'imposteur choisis (un ou plusieurs), dans l'ordre de MODES. Avant la 0.6.1 : un seul « mode », ou « surprise » pour tous. */
  /* Thèmes d'un groupe : famille (de 7 à 90 ans), amis (les trentenaires), tous. */
  themesDe(g) { return App.MOTS.filter((t) => g === 'tous' || (g === 'amis' ? !!t.pour : t.pour !== 'amis')).map((t) => t.id); },
  /* Groupe correspondant à la sélection ('' si elle est faite à la main). */
  groupe(themes) { return themes ? ['amis', 'tous'].find((g) => this.themesDe(g).join() === themes.join()) || '' : 'famille'; },
  /* Thèmes joués ce soir : ceux du mode, sans ceux d'une saison hors de sa date (App.table.SAISONS). Choisis un par un : tels quels. */
  SAISON: { noel: 'fetes', reveillon: 'reveillon', ete: 'ete', halloween: 'halloween' },
  themesDuSoir(r) {
    const l = r.themes || this.themesDe('famille'); if (!App.table || !this.groupe(r.themes)) return l;
    const s = App.table.saison(); return l.filter((id) => !this.SAISON[id] || s.indexOf(this.SAISON[id]) >= 0);
  },
  aUnComplice(S, n) { return !!S.reglages.complice && n >= this.COMPLICE[this.nbImposteurs(S, n) - 1]; },
  lireModes(r, sinon) {
    const l = Array.isArray(r.modes) ? this.MODES.filter((m) => r.modes.indexOf(m) >= 0) : r.mode === 'surprise' ? this.MODES.slice() : this.MODES.filter((m) => m === r.mode);
    return l.length ? l : [sinon || 'sait'];
  },
  /* Réglages venus de la mémoire du téléphone : on ne garde que des valeurs permises. */
  reglages(r) {
    r = this.unSeul(this.ancienne(r && typeof r === 'object' ? r : {}));
    const d = this.REGLAGES, un = (v, permis, sinon) => (permis.indexOf(v) >= 0 ? v : sinon);
    const connus = App.MOTS.map((t) => t.id);
    const th = Array.isArray(r.themes) ? connus.filter((id) => r.themes.indexOf(id) >= 0) : null;
    return { modes: this.lireModes(r, d.modes[0]), nb: un(r.nb, [1, 2], d.nb), manches: un(r.manches, [3, 5, 7], d.manches), tours: un(r.tours, [1, 2, 3], d.tours), debat: un(r.debat, [0, 1, 2, 3], d.debat),
      themes: th && th.join() !== this.themesDe('famille').join() ? th : null, famille: r.famille !== false, forme: un(r.forme, this.FORMES.concat('surprise'), d.forme), defis: r.defis !== false, appui: r.appui === true, choisit: un(r.choisit, ['vote', 'moi', 'hasard', 'programme'], d.choisit), complice: r.complice === true,
      themesQ: this.themesQ(r.themesQ), prenoms: r.prenoms !== false, niveau: un(r.niveau, [1, 2, 3], 2),
      ambiances: Array.isArray(r.ambiances) ? this.AMBIANCES.filter((a) => r.ambiances.indexOf(a) >= 0) : null };
  },
  /* Ambiance de soirée : règle d'un coup les mots d'Imposteur et les thèmes des autres jeux. Rien de plus n'est gardé. */
  AMBIANCES: ['famille', 'amis', 'couple'],
  ambiance(a) {
    if (a === 'amis') return { themes: this.themesDe('amis'), themesQ: ['amis'] };
    if (a === 'couple') return { themes: this.themesDe('tous'), themesQ: ['couple'] };
    return { themes: null, themesQ: ['famille'] };
  },
  /* Avant la 0.19 : sept ambiances. Un réglage gardé avec Réveillon, Été… passe aux trois d'aujourd'hui ; des mots choisis à la main ne bougent pas. */
  ancienne(r) {
    const mots = { reveillon: ['noel', 'reveillon'], ete: ['ete'], halloween: ['halloween'], anniversaire: ['anniversaire'] }, l = Array.isArray(r.ambiances) ? r.ambiances : [];
    if (!l.some((a) => mots[a]) || !Array.isArray(r.themes)) return r;
    const avant = [].concat(...l.map((a) => mots[a] || (this.AMBIANCES.indexOf(a) >= 0 ? this.ambiance(a).themes || this.themesDe('famille') : [])));
    return App.MOTS.every((t) => (avant.indexOf(t.id) >= 0) === (r.themes.indexOf(t.id) >= 0)) ? Object.assign({}, r, this.ambiances(l)) : r;
  },
  /* Un seul mode à la fois : un réglage gardé avec plusieurs passe à Amis s'il y était, sinon à Famille. Des mots choisis à la main ne bougent pas. */
  unSeul(r) {
    const q = this.themesQ(r.themesQ); if (q.length < 2) return r;
    const m = [q.indexOf('amis') >= 0 ? 'amis' : 'famille'], l = Array.isArray(r.ambiances) ? r.ambiances : [], ids = (t) => (Array.isArray(t) ? t : this.themesDe('famille')).slice().sort().join();
    return ids(r.themes) === ids(this.ambiances(l).themes) ? Object.assign({}, r, this.ambiances(m)) : Object.assign({}, r, { themesQ: m, ambiances: null });
  },
  modeDe(r) { return this.themesQ(r.themesQ)[0]; },
  /* Plusieurs ambiances à la fois : leurs mots et leurs thèmes s'additionnent. Aucune : « En famille ». */
  ambiances(l) {
    const a = this.AMBIANCES.filter((x) => l.indexOf(x) >= 0).map((x) => this.ambiance(x));
    if (!a.length) return { ambiances: [], themes: null, themesQ: ['famille'] };
    const mots = [].concat(...a.map((x) => x.themes || this.themesDe('famille'))), q = [].concat(...a.map((x) => x.themesQ));
    return { ambiances: this.AMBIANCES.filter((x) => l.indexOf(x) >= 0), themes: App.MOTS.map((t) => t.id).filter((id) => mots.indexOf(id) >= 0), themesQ: this.THEMES_Q.filter((t) => q.indexOf(t) >= 0) };
  },
  /* Les ambiances cochées, ou null si on a réglé à la main. */
  ambiancesDe(r) {
    const cle = (x) => { const n = this.reglages(Object.assign({}, r, x)); return JSON.stringify([n.themes, n.themesQ]); }, ici = cle({});
    const l = Array.isArray(r.ambiances) && cle(this.ambiances(r.ambiances)) === ici ? r.ambiances : null;
    if (l) return l;
    const une = this.AMBIANCES.find((a) => cle(this.ambiance(a)) === ici);
    return une ? [une] : null;
  },
  THEMES_Q: ['famille', 'amis', 'couple'], // thèmes des questions et des débats ; ce que chacun contient : table.CONTENU
  themesQ(l) { const r = this.THEMES_Q.filter((t) => Array.isArray(l) && l.indexOf(t) >= 0); return r.length ? r : ['famille']; },
  /* Questions écrites par la famille : { j: 'qui' ou 'debat', q }. 60 au plus, 140 signes, sans doublon. */
  maison(l) {
    const vus = {}, out = [];
    (Array.isArray(l) ? l : []).forEach((m) => {
      if (!m || (m.j !== 'qui' && m.j !== 'debat') || typeof m.q !== 'string') return;
      const q = m.q.replace(/[|\s]+/g, ' ').trim().slice(0, 140), k = m.j + q.toLowerCase();
      if (q && !vus[k] && out.length < 60) { vus[k] = 1; out.push({ j: m.j, q }); }
    });
    return out;
  },
  /* Mots de la famille : 60 au plus, 24 lettres au plus, sans doublon. */
  famille(l) {
    const vus = {}, out = [];
    (Array.isArray(l) ? l : []).forEach((m) => {
      if (typeof m !== 'string') return;
      const s = m.replace(/\s+/g, ' ').trim().slice(0, 24), k = s.toLowerCase();
      if (s && !vus[k] && out.length < 60) { vus[k] = 1; out.push(s); }
    });
    return out;
  },

  joueur(S, id) { return S.joueurs.find((j) => j.id === id) || null; },
  presents(S) { return S.joueurs.filter((j) => j.la); },
  /* Joueurs de la manche encore là. */
  dedans(S) { return S.ordre.filter((id) => { const j = this.joueur(S, id); return j && j.la; }); },
  enCours(S) { return ['cartes', 'indices', 'debat', 'vote', 'devine'].indexOf(S.phase) >= 0; },
  nbImposteurs(S, n) { return S.reglages.nb === 2 && n >= this.DEUX ? 2 : 1; },
  famillePrete(S) { return S.reglages.famille && S.famille.length >= this.FAMILLE_MIN; },
  aDesMots(S) { return !S.reglages.themes || S.reglages.themes.length > 0 || this.famillePrete(S); },

  /* ---------- Arrivées et départs ---------- */
  /* liste = { id: nom } telle qu'elle est sur le serveur. Renvoie true si quelque chose a changé. */
  synchro(S, liste) {
    let change = false;
    Object.keys(liste).forEach((id) => {
      const nom = String(liste[id] == null ? '' : liste[id]).replace(/\s+/g, ' ').trim().slice(0, 16) || 'Joueur';
      let j = this.joueur(S, id);
      if (!j) {
        if (this.presents(S).length >= this.MAX) return; // partie complète
        // Trop de noms gardés d'anciens joueurs : on oublie le plus ancien parti (jamais quelqu'un de la manche).
        if (S.joueurs.length >= 30) { const i = S.joueurs.findIndex((x) => !x.la && S.ordre.indexOf(x.id) < 0); if (i < 0) return; S.joueurs.splice(i, 1); }
        j = { id, nom: '', dit: nom, pts: 0, la: true }; S.joueurs.push(j); j.nom = this.nomLibre(S, id, nom); change = true;
      } else {
        if (!j.la) { if (this.presents(S).length >= this.MAX) return; j.la = true; j.nom = this.nomLibre(S, id, nom); j.dit = nom; change = true; }
        if (j.dit !== nom) { j.dit = nom; j.nom = this.nomLibre(S, id, nom); change = true; }
      }
    });
    S.joueurs.forEach((j) => { if (j.la && !Object.prototype.hasOwnProperty.call(liste, j.id)) { this.partir(S, j); change = true; } });
    return change;
  },
  /* Deux « Papi » : le second devient « Papi 2 ». */
  nomLibre(S, id, nom) {
    const pris = {}; S.joueurs.forEach((j) => { if (j.id !== id && j.la) pris[j.nom.toLowerCase()] = 1; });
    let n = nom, i = 2;
    while (pris[n.toLowerCase()]) n = nom.slice(0, 13) + ' ' + i++;
    return n;
  },
  partir(S, j) {
    j.la = false;
    if (!this.enCours(S) || S.ordre.indexOf(j.id) < 0) { if (S.phase === 'salon') S.joueurs = S.joueurs.filter((x) => x !== j); return; }
    if (S.imp.indexOf(j.id) >= 0) return this.annuler(S, 'imposteur');
    if (this.dedans(S).length < 3) return this.annuler(S, 'nombre');
    this.suite(S);
  },
  annuler(S, raison) { S.annule = raison; S.gains = {}; S.phase = 'resultat'; },

  /* ---------- Une manche ---------- */
  peutCommencer(S) { return this.presents(S).length >= this.MIN && this.aDesMots(S); },
  /* Nouvelle manche (ou la même, si elle a été annulée). */
  manche(S) {
    if (S.phase !== 'salon' && S.phase !== 'resultat') return false;
    if (!this.peutCommencer(S)) return false;
    if (S.phase === 'resultat' && !S.annule && S.manche >= S.reglages.manches) return false;
    const refaite = S.phase === 'resultat' && !!S.annule;
    if (!refaite) S.manche++;
    if (!refaite || !S.forme) S.forme = this.tirerForme(S);
    if (!refaite || !S.mode) S.mode = this.tirerMode(S);
    S.r++;
    const ids = this.presents(S).map((j) => j.id), n = ids.length, d = S.r % n;
    S.ordre = ids.slice(d).concat(ids.slice(0, d)); // chacun commence à son tour
    const nb = this.nbImposteurs(S, n);
    S.imp = this.melanger(ids).slice(0, nb);
    // Donner le premier indice sans connaître le mot est très dur : cela arrive, mais trois fois moins souvent.
    if (S.imp.indexOf(S.ordre[0]) >= 0 && this.hasard() < 2 / 3) S.imp = this.melanger(ids.filter((id) => id !== S.ordre[0])).slice(0, nb);
    this.piocher(S);
    S.surs = {};
    S.complice = this.aUnComplice(S, n) ? this.tirer(ids.filter((id) => S.imp.indexOf(id) < 0)) : '';
    S.vus = []; S.t = 0; S.vote = 0; S.sieges = nb; S.candidats = []; S.votes = [{}, {}]; S.elus = []; S.devine = {}; S.gains = {}; S.defi = null; S.annule = '';
    S.phase = 'cartes';
    return true;
  },
  /* Quelqu'un ne connaît pas le mot : même manche redistribuée (autre mot, autre imposteur), sans points. Le repère évite le double appui. */
  changerMot(S, attendu) {
    if (['cartes', 'indices', 'debat'].indexOf(S.phase) < 0 || attendu !== this.repere(S) || !this.peutCommencer(S)) return false;
    this.annuler(S, 'mot');
    return this.manche(S);
  },
  /* Mode Surprise : d'abord le plus simple, puis toutes les façons de jouer dans le désordre, jamais deux fois de suite la même. */
  tirerForme(S) {
    if (S.reglages.forme !== 'surprise') return S.reglages.forme || 'mots';
    if (!S.forme) { S.sac = this.melanger(this.FORMES.slice(1)); return 'mots'; }
    let l = (S.sac || []).filter((f) => f !== S.forme);
    if (!l.length) l = this.melanger(this.FORMES.filter((f) => f !== S.forme));
    S.sac = l.slice(1);
    return l[0];
  },
  /* Plusieurs modes d'imposteur choisis : même principe, en commençant par le premier (« il le sait » s'il est choisi). */
  tirerMode(S) {
    const tous = this.lireModes(S.reglages);
    if (tous.length < 2) return tous[0];
    if (tous.indexOf(S.mode) < 0) { S.sacMode = this.melanger(tous.slice(1)); return tous[0]; }
    let l = (S.sacMode || []).filter((m) => m !== S.mode && tous.indexOf(m) >= 0);
    if (!l.length) l = this.melanger(tous.filter((m) => m !== S.mode));
    S.sacMode = l.slice(1);
    return l[0];
  },
  /* Ce que reçoit l'imposteur dans cette manche. */
  mode(S) { const l = this.lireModes(S.reglages); return l.indexOf(S.mode) >= 0 ? S.mode : l[0]; },
  /* Choisit un thème, puis un mot pas encore joué. */
  piocher(S) {
    const soir = this.themesDuSoir(S.reglages), choisi = (t) => soir.indexOf(t.id) >= 0;
    const themes = App.MOTS.filter(choisi).map((t) => ({ nom: t.nom, pour: t.pour, paires: t.paires.map((p) => p.split('|')) }));
    if (this.famillePrete(S)) themes.push({ nom: 'La famille', famille: true, paires: S.famille.map((m) => [m]) });
    const neuves = (t) => t.paires.filter((p) => !p.some((m) => S.joues.indexOf(m) >= 0));
    let restants = themes.filter((t) => neuves(t).length);
    if (!restants.length) { const ici = new Set([].concat(...themes.map((t) => [].concat(...t.paires)))); S.joues = S.joues.filter((m) => !ici.has(m)); restants = themes; } // tout a été joué : on recommence ces thèmes-là, sans oublier ceux des autres modes
    const t = this.tirer(restants), paire = this.tirer(neuves(t)), i = Math.floor(this.hasard() * paire.length);
    S.theme = t.nom; S.mot = paire[i];
    S.autre = t.famille ? this.tirer(S.famille.filter((m) => m !== S.mot)) : paire[1 - i];
    S.themeAutre = S.theme; const voisin = S.autre;
    if (this.mode(S) === 'hasard') { // un mot sans rapport : un autre thème choisi, sinon un thème du même public
      const autres = App.MOTS.filter((x) => x.nom !== t.nom), permis = autres.filter(choisi);
      const loin = this.tirer(permis.length ? permis : autres.filter((x) => (t.pour === 'amis' ? !!x.pour : x.pour !== 'amis'))); S.themeAutre = loin.nom;
      const mots = loin.paires.join('|').split('|'), frais = mots.filter((m) => S.joues.indexOf(m) < 0); S.autre = this.tirer(frais.length ? frais : mots);
    }
    S.joues = S.joues.concat([S.mot], S.themeAutre !== S.theme ? [S.autre] : []).slice(-this.JOUES); // le mot sans rapport a été vu aussi
    // Dernière chance : le mot voisin d'abord (le meilleur piège), puis des mots pas encore joués (un mot déjà vu serait vite éliminé).
    // En « mot proche », l'imposteur a eu ce voisin sur sa carte : il l'écarterait tout de suite, donc on ne le propose pas.
    const pieges = this.mode(S) === 'proche' ? [] : [voisin], leurres = this.melanger([].concat(...t.paires).filter((m) => m !== S.mot && m !== voisin && m !== S.autre)), vu = (m) => S.joues.indexOf(m) >= 0;
    S.choix = this.melanger([S.mot].concat(pieges, leurres.filter((m) => !vu(m)), leurres.filter(vu)).slice(0, this.CHOIX));
  },
  /* Carte d'un joueur. En modes « mot proche » (le mot seul, sans thème) et « mot au hasard » (thème de SON mot), rien ne dit à l'imposteur qui il est. */
  carte(S, id) {
    if (S.ordre.indexOf(id) < 0) return null;
    const imp = S.imp.indexOf(id) >= 0;
    if (imp && this.mode(S) === 'sait') return { r: S.r, imp: true, theme: S.theme };
    const c = { r: S.r, mot: imp ? S.autre : S.mot, theme: this.mode(S) === 'proche' ? '' : imp ? S.themeAutre || S.theme : S.theme };
    if (S.complice && S.complice === id) c.avec = S.imp.slice(); // lui seul sait qui aider
    return c;
  },
  /* À qui de donner un indice (les absents sont sautés). */
  parleur(S) { return S.phase === 'indices' ? S.ordre[S.t % S.ordre.length] : null; },

  /* Fait avancer la partie dès que tout le monde a répondu. */
  suite(S) {
    const la = this.dedans(S);
    if (S.phase === 'cartes' && la.every((id) => S.vus.indexOf(id) >= 0)) S.phase = 'indices';
    if (S.phase === 'indices') {
      const fin = S.ordre.length * S.reglages.tours;
      while (S.t < fin && la.indexOf(S.ordre[S.t % S.ordre.length]) < 0) S.t++;
      if (S.t >= fin) S.phase = 'debat';
    }
    if (S.phase === 'vote') {
      const v = S.votes[S.vote];
      if (this.votables(S).length <= S.sieges && S.vote === 1) return this.depouiller(S); // un ex æquo est parti
      if (la.every((id) => v[id])) this.depouiller(S);
    }
    if (S.phase === 'devine' && this.demasques(S).every((id) => S.devine[id])) this.compter(S);
  },
  votables(S) { return this.dedans(S).filter((id) => S.vote === 0 || S.candidats.indexOf(id) >= 0); },
  demasques(S) { return S.elus.filter((id) => S.imp.indexOf(id) >= 0); },
  /* Nombre de personnes que ce joueur doit désigner. */
  aDesigner(S, id) { return Math.min(S.sieges, this.votables(S).filter((x) => x !== id).length); },

  /* Ce qu'un joueur a fait : { r: n° interne de manche, vu, t: indice donné, v: [vote, second vote], d: mot deviné }. */
  coup(S, id, c) {
    if (!c || typeof c !== 'object' || c.r !== S.r || this.dedans(S).indexOf(id) < 0) return false;
    const avant = JSON.stringify(S);
    if (S.phase === 'cartes' && c.vu === true && S.vus.indexOf(id) < 0) S.vus.push(id);
    else if (S.phase === 'indices' && this.parleur(S) === id && c.t === S.t) S.t++;
    else if (S.phase === 'vote' && Array.isArray(c.v) && Array.isArray(c.v[S.vote]) && !S.votes[S.vote][id]) {
      const ok = this.votables(S), l = c.v[S.vote].filter((x, i, a) => typeof x === 'string' && x !== id && ok.indexOf(x) >= 0 && a.indexOf(x) === i);
      if (l.length && l.length <= S.sieges) {
        S.votes[S.vote][id] = l;
        if (S.reglages.appui && S.vote === 0 && c.sur === true) (S.surs = S.surs || {})[id] = true;
      }
    } else if (S.phase === 'devine' && this.demasques(S).indexOf(id) >= 0 && !S.devine[id] && S.choix.indexOf(c.d) >= 0) S.devine[id] = c.d;
    this.suite(S);
    return JSON.stringify(S) !== avant;
  },

  /* L'organisateur fait avancer sans attendre. attendu = « n°.phase.tour » affiché quand il a appuyé (évite un double appui). */
  repere(S) { return [S.r, S.phase, S.t, S.vote].join('.'); },
  forcer(S, attendu) {
    if (attendu !== this.repere(S)) return false;
    if (S.phase === 'cartes') { S.phase = 'indices'; this.suite(S); }
    else if (S.phase === 'indices') { S.t++; this.suite(S); }
    else if (S.phase === 'debat') { S.phase = 'vote'; S.vote = 0; }
    else if (S.phase === 'vote') this.depouiller(S);
    else if (S.phase === 'devine') this.compter(S);
    else return false;
    return true;
  },

  /* Dépouillement : autant d'élus que d'imposteurs. Égalité sur la dernière place = un second vote entre ex æquo,
     puis personne si l'égalité dure. Personne n'est désigné avec 0 voix. */
  voix(S, tour) {
    const n = {}, la = this.dedans(S);
    Object.keys(S.votes[tour]).forEach((id) => { if (la.indexOf(id) >= 0) S.votes[tour][id].forEach((x) => { n[x] = (n[x] || 0) + 1; }); });
    return n;
  },
  bulletins(S, tour) { const la = this.dedans(S), r = {}; Object.keys(S.votes[tour]).forEach((id) => { if (la.indexOf(id) >= 0) r[id] = S.votes[tour][id]; }); return r; },
  depouiller(S) {
    const n = this.voix(S, S.vote), l = this.votables(S).filter((id) => n[id]).sort((a, b) => n[b] - n[a]);
    let egaux = [];
    if (l.length <= S.sieges) { S.elus = S.elus.concat(l); }
    else {
      const seuil = n[l[S.sieges - 1]];
      if (n[l[S.sieges]] !== seuil) S.elus = S.elus.concat(l.slice(0, S.sieges));
      else { const surs = l.filter((id) => n[id] > seuil); S.elus = S.elus.concat(surs); S.sieges -= surs.length; egaux = l.filter((id) => n[id] === seuil); }
    }
    if (egaux.length && S.vote === 0) { S.vote = 1; S.candidats = egaux; return; }
    S.phase = 'devine';
    this.suite(S); // aucun imposteur démasqué : on passe tout de suite au résultat
  },
  compter(S) {
    const g = {}, pris = this.demasques(S), devine = pris.filter((id) => S.devine[id] === S.mot), tous = pris.length === S.imp.length && !devine.length;
    this.dedans(S).forEach((id) => {
      if (S.imp.indexOf(id) >= 0) g[id] = pris.indexOf(id) < 0 ? 3 : (devine.indexOf(id) >= 0 ? 2 : 0);
      else if (id === S.complice) g[id] = pris.length < S.imp.length ? 2 : devine.length ? 1 : 0; // il gagne avec l'imposteur
      else {
        // Vote appuyé : +1 si tout le premier vote est juste, −1 sinon.
        const v0 = S.votes[0][id] || [], appui = S.surs && S.surs[id] ? (v0.length >= S.imp.length && v0.every((x) => S.imp.indexOf(x) >= 0) ? 1 : -1) : 0;
        const vises = (S.votes[0][id] || []).concat(S.votes[1][id] || []);
        g[id] = S.imp.filter((x) => vises.indexOf(x) >= 0).length + (tous ? 1 : 0) + appui;
      }
      this.joueur(S, id).pts += g[id];
    });
    this.retenir(S, pris, devine);
    S.gains = g; S.phase = 'resultat';
    this.defier(S);
  },
  /* Petit défi pour rire : à l'imposteur battu, sinon à une personne qui n'a rien marqué. D'abord à qui en a eu le moins.
     Jamais après la dernière manche : le classement prend la suite. */
  defier(S) {
    S.defi = null;
    if (!S.reglages.defis || this.derniere(S)) return;
    const zero = this.dedans(S).filter((id) => !(S.gains[id] > 0)), battus = zero.filter((id) => S.imp.indexOf(id) >= 0), l = (battus.length ? battus : zero).map((id) => this.joueur(S, id));
    if (!l.length) return;
    const moins = Math.min(...l.map((j) => j.defis || 0)), j = this.tirer(l.filter((x) => (x.defis || 0) === moins));
    if (!S.sacDefis || !S.sacDefis.length) S.sacDefis = this.melanger(Array.from({ length: this.DEFIS }, (_, i) => i)); // chaque défi une fois avant de recommencer
    j.defis = (j.defis || 0) + 1; S.defi = { id: j.id, n: S.sacDefis.pop() };
  },

  /* ---------- Titres de fin : pour rire, sans effet sur les points ---------- */
  /* À la fin de chaque manche, on retient dans j.st : n manches, b imposteur jamais démasqué, p démasqué, m mot retrouvé,
     f imposteurs bien désignés, x votes tombés à côté, a voix reçues à tort, v voix reçues. */
  retenir(S, pris, devine) {
    const voix = this.voix(S, 0);
    this.dedans(S).forEach((id) => {
      const j = this.joueur(S, id), s = j.st = j.st || {}, plus = (k, n) => { s[k] = (s[k] || 0) + n; }, vises = S.votes[0][id] || [];
      plus('n', 1); plus('v', voix[id] || 0);
      if (S.imp.indexOf(id) >= 0) plus(pris.indexOf(id) < 0 ? 'b' : devine.indexOf(id) >= 0 ? 'm' : 'p', 1);
      else if (id !== S.complice) { const f = vises.filter((x) => S.imp.indexOf(x) >= 0).length; plus('f', f); plus('a', voix[id] || 0); if (vises.length && !f) plus('x', 1); }
    });
  },
  /* Titre : [ce qu'il compte, minimum pour l'avoir]. Du plus flatteur au plus moqueur (textes : ecrans/resultat.js). */
  TITRES: { insoupconnable: ['b', 1], limier: ['f', 2], rattrapage: ['m', 1], coupable: ['a', 2], ouvert: ['p', 1], flair: ['x', 2], discret: ['', 0], moral: ['', 0] },
  /* { id: titre } : un seul titre par personne. À égalité, il va à la personne qui a le moins de points. */
  titres(S) {
    const r = {}, l = this.presents(S).filter((j) => j.st && j.st.n), libres = () => l.filter((j) => !r[j.id]);
    Object.keys(this.TITRES).forEach((t) => {
      const k = this.TITRES[t][0]; if (!k) return;
      const c = libres().filter((j) => (j.st[k] || 0) >= this.TITRES[t][1]).sort((a, b) => b.st[k] - a.st[k] || a.pts - b.pts)[0];
      if (c) r[c.id] = t;
    });
    const calme = libres().filter((j) => j.st.n >= 3 && !j.st.v).sort((a, b) => a.pts - b.pts)[0]; if (calme) r[calme.id] = 'discret';
    // La dernière place ne repart jamais les mains vides.
    const bas = Math.min(...l.map((j) => j.pts)), haut = Math.max(...l.map((j) => j.pts)), d = libres().find((j) => j.pts === bas); if (d && bas < haut) r[d.id] = 'moral';
    return r;
  },

  derniere(S) { return S.phase === 'resultat' && !S.annule && S.manche >= S.reglages.manches; },
  finir(S) { if (S.phase === 'salon' || S.phase === 'fin') return false; S.phase = 'fin'; this.cumuler(S); return true; },
  /* Scores de la soirée : { n parties, le (heure de la dernière), j: [{ id, nom, pts, v victoires }] }. Rangés à part des joueurs :
     les personnes parties y restent. Une partie arrêtée avant la fin de sa première manche ne compte pas. */
  SOIREE: 40, // noms gardés au plus
  cumuler(S) {
    const l = S.joueurs.filter((j) => j.st && j.st.n); if (!l.length) return;
    const s = S.soiree = S.soiree || { n: 0, j: [] }, haut = Math.max(...l.map((j) => j.pts));
    s.n++; s.le = Date.now();
    l.forEach((j) => {
      let x = s.j.find((y) => y.id === j.id);
      if (!x) {
        if (s.j.length >= this.SOIREE) { const bas = s.j.filter((y) => !this.joueur(S, y.id)).sort((a, b) => a.pts - b.pts)[0]; if (!bas) return; s.j.splice(s.j.indexOf(bas), 1); }
        x = { id: j.id, nom: '', pts: 0, v: 0 }; s.j.push(x);
      }
      x.nom = j.nom; x.pts += j.pts; if (haut > 0 && j.pts === haut) x.v++;
    });
    // Les dernières parties, une par une : chaque téléphone les recopie dans son palmarès (le = clé unique).
    s.h = (s.h || []).concat({ le: s.le, g: S.jeu || 'imposteur', j: l.map((j) => [j.nom, j.pts]) }).slice(-this.RECENTES);
  },
  RECENTES: 12, // la partie publique est limitée à 20 000 signes par la base
  oublierSoiree(S) { if (!S.soiree) return false; S.soiree = null; return true; },
  /* Retour au salon : mêmes joueurs, points à zéro ; mots déjà joués et scores de la soirée gardés. */
  rejouer(S) {
    if (S.phase !== 'fin') return false;
    S.joueurs = S.joueurs.filter((j) => j.la); S.joueurs.forEach((j) => { j.pts = 0; delete j.st; delete j.defis; });
    S.surs = {}; S.complice = '';
    S.phase = 'salon'; S.manche = 0; S.ordre = []; S.imp = []; S.mot = S.autre = S.theme = S.themeAutre = ''; S.choix = []; S.elus = []; S.gains = {}; S.defi = null; S.annule = ''; S.votes = [{}, {}]; S.vus = []; S.devine = {}; S.candidats = [];
    return true;
  },

  /* ---------- Ce que tout le monde peut lire ---------- */
  vue(S) {
    const p = { v: 1, rev: S.rev, phase: S.phase, r: S.r, manche: S.manche, manches: S.reglages.manches, tours: S.reglages.tours, debat: S.reglages.debat || 0, mode: S.phase === 'salon' || S.phase === 'fin' ? this.lireModes(S.reglages)[0] : this.mode(S), forme: (S.phase === 'salon' || S.phase === 'fin' ? '' : S.forme) || S.reglages.forme || 'mots', nb: S.phase === 'salon' ? S.reglages.nb : S.imp.length,
      joueurs: S.joueurs.map((j) => ({ id: j.id, nom: j.nom, pts: j.pts, la: j.la })), plein: this.presents(S).length >= this.MAX };
    // Ce que l'organisateur a choisi, pour la fenêtre « Cette partie » de chaque téléphone (rien de secret ; th = nombre de thèmes, 0 = tous).
    p.reg = { modes: this.lireModes(S.reglages), forme: S.reglages.forme || 'mots', defis: !!S.reglages.defis, th: S.reglages.themes ? S.reglages.themes.length : 0,
      pour: this.groupe(S.reglages.themes), appui: !!S.reglages.appui, complice: !!S.reglages.complice };
    if (S.soiree) p.soiree = { n: S.soiree.n, j: S.soiree.j, h: S.soiree.h || [] };
    if (S.phase === 'fin') p.titres = this.titres(S);
    if (S.phase === 'salon' || S.phase === 'fin') return p;
    p.ordre = S.ordre; p.compl = !!S.complice; // il y en a un : tout le monde le sait, personne ne sait qui
    if (S.phase === 'cartes') p.vus = S.vus;
    if (S.phase === 'indices') { p.t = S.t; }
    if (S.phase === 'vote') { p.vote = S.vote; p.sieges = S.sieges; p.votables = this.votables(S); p.ont = Object.keys(S.votes[S.vote]); }
    if (S.phase === 'devine') { p.elus = S.elus; p.pris = this.demasques(S); p.choix = S.choix; p.ont = Object.keys(S.devine); }
    if (S.phase === 'resultat') {
      p.annule = S.annule; p.derniere = this.derniere(S); p.imp = S.imp; p.mot = S.mot;
      if (this.mode(S) !== 'sait') p.autre = S.autre;
      if (S.defi && !S.annule && this.joueur(S, S.defi.id) && this.joueur(S, S.defi.id).la) p.defi = S.defi;
      p.complice = S.complice || ''; p.surs = this.dedans(S).filter((id) => S.surs && S.surs[id]);
      p.elus = S.elus; p.pris = this.demasques(S); p.devine = S.devine; p.gains = S.gains; p.voix = this.voix(S, 0);
      p.voix2 = S.vote === 1 ? this.voix(S, 1) : null;
      // Qui a voté pour qui : seulement au résultat, et sans les personnes parties (comme les voix).
      p.qui = this.bulletins(S, 0); p.qui2 = S.vote === 1 ? this.bulletins(S, 1) : null;
    }
    return p;
  }
};
