/* Ramdam — LES JEUX : leurs règles, sans écran ni réseau (voir table.js). Un nouveau jeu = un bloc ici, un écran dans ecrans/jeux.js, ses questions dans questions.js.
   e = étape : 'q' on répond, 'b' le résultat de la question, 'fin' l'écran de fin des jeux à deux (score commun, hors classement de la soirée). */
window.App = window.App || {};

/* Deux mots tapés au clavier sont-ils le même ? On pardonne la casse, les accents, les accords, le petit mot devant et la faute légère.
   Mais un mot ne doit jamais passer pour un autre : dans le doute, ils sont différents. */
App.sans_petit_mot = (mot) => String(mot || '').replace(/œ/gi, 'oe').normalize('NFD').replace(/c\u0327/gi, 's').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
  .replace(/^((le|la|les|un|une|des|du|de|au|aux|a|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|votre|leur|ce|cet|cette|ces) +|(l|d) *['’] *)+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
/* Des mots voisins qui n'ont rien à voir : jamais confondus. */
App.FAUX_AMIS = 'mer mere maire|pere paire pair|vin vingt|mal male malle|sel selle|bal balle|col colle|cou coup cout|foi foie fois|pois poids|port porc porte|cane canne|tante tente|ver verre vert vers|seau saut sot|date datte|compte conte comte|champ chant|pain pin|poisson poison|desert dessert|mont monte|car quart|cour cours court|sol sole|bar barre|reine renne|voie voix|pause pose'.split('|').map((g) => g.split(' '));
App.son_du_mot = (mot) => App.sans_petit_mot(mot).split(' ').map((w) => {
  if (w.length > 3) w = w.replace(/[sx]$/, ''); // pluriel
  if (w.length > 5) w = w.replace(/n[td]$/, 'n').replace(/(er|ez)$/, 'e');
  w = w.replace(/euse$/, 'eur').replace(/trice$/, 'teur').replace(/ive$/, 'if').replace(/(en|on)ne$/, '$1'); // féminin
  return w.length > 3 ? w.replace(/([aeiourldtn])e$/, '$1') : w;
}).join('').replace(/ph/g, 'f').replace(/sch|sh|ch/g, 'C').replace(/h/g, '')
  .replace(/eau|au/g, 'o').replace(/ai|ei/g, 'e').replace(/y/g, 'i')
  .replace(/qu|q|ck|k/g, 'K').replace(/c(?=[ei])/g, 's').replace(/c/g, 'K').replace(/gu(?=[ei])/g, 'G').replace(/g(?=[ei])/g, 'j').replace(/g/g, 'G')
  .replace(/([aeiou])s(?=[aeiou])/g, '$1z')
  .replace(/(a|e)[nm](?![aeiounm])/g, 'A')
  .replace(/([a-zA-Z])\1+/g, '$1');
App.pareil = (a, b) => {
  const u = App.sans_petit_mot(a).replace(/ /g, ''), v = App.sans_petit_mot(b).replace(/ /g, '');
  if (!u || !v) return false;
  if (u === v) return true;
  const rang = (g, m) => (g.indexOf(m) >= 0 ? g.indexOf(m) : g.indexOf(m.replace(/s$/, '')));
  if (App.FAUX_AMIS.some((g) => rang(g, u) >= 0 && rang(g, v) >= 0 && rang(g, u) !== rang(g, v))) return false;
  const x = App.son_du_mot(a), y = App.son_du_mot(b);
  if (x === y) return true;
  if (/[0-9]/.test(u + v) || u[0] !== v[0]) return false;
  const court = u.length < v.length ? u : v, long = court === u ? v : u;
  let i = 0; while (i < court.length && court[i] === long[i]) i++;
  if (u.length === v.length) return u.length >= 6 && u[i] === v[i + 1] && u[i + 1] === v[i] && u.slice(i + 2) === v.slice(i + 2); // deux lettres inversées
  return court.length >= 8 && long.length === court.length + 1 && court.slice(i) === long.slice(i + 1); // une lettre oubliée, sur un mot long seulement
};

App.JEUX = {
  imposteur: { min: 4, max: 12, reglable: true }, // ses règles sont dans moteur.js

  /* Qui de nous ? On désigne quelqu'un ; 1 point à qui est d'accord avec le plus grand nombre (2 voix au moins). */
  qui: {
    min: 3, max: 12, reglable: true, QUESTIONS: 8, forme: { tot: 'n', q: 't', voix: 'dico', gains: 'dico', haut: 'ids' },
    debut(S) { S.x.tot = this.QUESTIONS; this.suivant(S); },
    suivant(S) {
      if (S.x.n >= S.x.tot) return App.moteur.finir(S);
      S.x.n++; S.x.q = App.table.piocherSoir(S, 'qui', App.table.paquet(S, 'qui')); App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { return App.moteur.dedans(S).indexOf(a) >= 0 ? a : undefined; },
    clore(S) {
      const la = App.moteur.dedans(S), voix = {}, x = S.x;
      la.forEach((id) => { const v = x.rep[id]; if (la.indexOf(v) >= 0) voix[v] = (voix[v] || 0) + 1; });
      const max = Math.max(0, ...Object.keys(voix).map((k) => voix[k]));
      x.voix = voix; x.haut = max > 1 ? Object.keys(voix).filter((k) => voix[k] === max) : []; x.gains = {};
      la.forEach((id) => { x.gains[id] = x.haut.indexOf(x.rep[id]) >= 0 ? 1 : 0; App.table.gagner(S, id, x.gains[id]); });
      App.table.mancheFinie(S); x.e = 'b';
    },
    vue(S) { const x = S.x, b = x.e === 'b'; return { tot: x.tot, q: x.q, voix: b ? x.voix : {}, gains: b ? x.gains : {}, haut: b ? x.haut : [] }; }
  },

  /* Le Débat : chacun choisit son camp en secret, on découvre les camps, on en discute, puis on revote.
     Le camp qui a gagné du monde marque : 1 point pour chacun de ses membres. e = 'q' vote, 'd' débat, 'r' second vote, 'b' bilan. */
  debat: {
    min: 3, max: 12, reglable: true, QUESTIONS: 6, forme: { tot: 'n', q: 't', o: 'textes', camps: 'dico', avant: 'dico', gains: 'dico' },
    debut(S) { S.x.tot = this.QUESTIONS; this.suivant(S); },
    suivant(S) {
      const x = S.x;
      if (x.e === 'd') return App.table.etape(S, 'r');
      if (x.n >= x.tot) return App.moteur.finir(S);
      const la = App.moteur.dedans(S), noms = S.reglages.prenoms !== false && la.length && App.moteur.hasard() < 0.3;
      const p = (noms ? App.table.piocher(S, 'debatNom', App.QUESTIONS.debatNom) : App.table.piocherSoir(S, 'debat', App.table.paquet(S, 'debat'))).split('|');
      x.n++; x.q = noms ? p[0].split('{n}').join(App.moteur.joueur(S, App.moteur.tirer(la)).nom) : p[0]; x.o = p.slice(1); x.camps = {}; x.avant = {}; App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' || S.x.e === 'r' ? App.moteur.dedans(S) : null; },
    lire(S, a) { return a === 0 || a === 1 ? a : undefined; },
    clore(S) {
      const x = S.x, la = App.moteur.dedans(S), camps = {};
      la.forEach((id) => { const v = x.rep[id] !== undefined ? x.rep[id] : x.avant[id]; if (v === 0 || v === 1) camps[id] = v; }); // sans second vote : on garde son camp
      x.camps = camps;
      if (x.e === 'q') { x.avant = camps; x.e = 'd'; return; }
      const nb = (c, k) => la.filter((id) => c[id] === k).length, gagne = [0, 1].find((k) => nb(camps, k) > nb(x.avant, k));
      x.gains = {}; la.forEach((id) => { x.gains[id] = gagne !== undefined && camps[id] === gagne ? 1 : 0; App.table.gagner(S, id, x.gains[id]); });
      App.table.mancheFinie(S); x.e = 'b';
    },
    vue(S) { const x = S.x, vu = x.e !== 'q'; return { tot: x.tot, q: x.q, o: x.o, camps: vu && x.e !== 'r' ? x.camps : {}, avant: x.e === 'b' ? x.avant : {}, gains: x.e === 'b' ? x.gains : {} }; }
  },

  /* Tu préfères ? : deux choix, vote secret, 1 point à qui est dans le camp le plus nombreux. Égalité : aucun point, la question suivante vaut double.
     Toutes les 3 questions, une variante : on vote comme une personne précise (sujet), qui répond pour de vrai. Elle marque si la moitié des autres au moins a trouvé. */
  pref: {
    min: 3, max: 12, QUESTIONS: 10, CHACUN: 3, forme: { tot: 'n', q: 't', o: 'textes', sujet: 'id', camps: 'dico', gains: 'dico', haut: 'n', mise: 'n' },
    debut(S) { S.x.tot = this.QUESTIONS; S.x.mise = 1; S.x.sujet = ''; S.x.passes = []; S.x.haut = -1; this.suivant(S); },
    suivant(S) {
      const x = S.x, la = App.moteur.dedans(S);
      if (x.n >= x.tot) return App.moteur.finir(S);
      if (x.e === 'b') x.mise = x.haut < 0 && !x.sujet ? 2 : 1;
      x.n++; x.o = App.table.piocherSoir(S, 'pref', App.QUESTIONS.pref).split('|'); x.q = x.o.length > 2 ? x.o.shift() : ''; x.camps = {}; x.gains = {}; x.haut = -1; x.sujet = '';
      if (x.n % this.CHACUN === 0) { const neufs = la.filter((id) => x.passes.indexOf(id) < 0); x.sujet = App.moteur.tirer(neufs.length ? neufs : la); x.passes.push(x.sujet); }
      App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { return a === 0 || a === 1 ? a : undefined; },
    clore(S) {
      const x = S.x, la = App.moteur.dedans(S), nb = (k) => la.filter((id) => x.camps[id] === k).length;
      x.camps = {}; x.gains = {}; la.forEach((id) => { if (x.rep[id] !== undefined) x.camps[id] = x.rep[id]; });
      if (x.sujet) x.haut = x.camps[x.sujet] !== undefined ? x.camps[x.sujet] : -1; // sans sa réponse : aucun point
      else x.haut = nb(0) === nb(1) ? -1 : nb(0) > nb(1) ? 0 : 1;
      la.forEach((id) => { x.gains[id] = x.haut >= 0 && x.camps[id] === x.haut ? x.mise : 0; });
      if (x.sujet) { const l = la.filter((id) => id !== x.sujet && x.camps[id] !== undefined); x.gains[x.sujet] = x.haut >= 0 && l.length && 2 * l.filter((id) => x.camps[id] === x.haut).length >= l.length ? x.mise : 0; }
      la.forEach((id) => App.table.gagner(S, id, x.gains[id])); App.table.mancheFinie(S); x.e = 'b';
    },
    depart(S) { if (S.x.e === 'q' && S.x.sujet && App.moteur.dedans(S).indexOf(S.x.sujet) < 0) { S.x.sujet = ''; App.table.etape(S, 'q'); } }, // la personne est partie : on revote, comme la table
    vue(S) { const x = S.x, b = x.e === 'b'; return { tot: x.tot, q: x.q, o: x.o, sujet: x.sujet, mise: x.mise, camps: b ? x.camps : {}, gains: b ? x.gains : {}, haut: b ? x.haut : -1 }; }
  },

  /* Même longueur d'onde : une personne voit où est la cible entre deux contraires et donne UN indice à voix haute ; les autres placent le curseur. */
  onde: {
    min: 2, max: 12, forme: { tot: 'n', g: 't', d: 't', guide: 'id', coop: 'b', cible: 'n', places: 'dico', gains: 'dico', total: 'n' },
    ZONES: { 1: [8, 18, 28], 2: [5, 12, 20], 3: [3, 8, 14] }, // demi-largeur des zones à 4, 3 et 2 points
    points(ecart, niv) { const z = this.ZONES[niv || 2]; return ecart <= z[0] ? 4 : ecart <= z[1] ? 3 : ecart <= z[2] ? 2 : 0; },
    debut(S) {
      const n = S.ordre.length;
      S.x.coop = n === 2; S.x.total = 0; S.x.tot = n * (n === 2 ? 3 : n < 5 ? 2 : 1); this.suivant(S);
    },
    suivant(S) {
      const la = App.moteur.dedans(S), x = S.x;
      do x.n++; while (x.n <= x.tot && la.indexOf(S.ordre[(x.n - 1) % S.ordre.length]) < 0);
      if (x.n > x.tot) { x.n = x.tot; if (x.coop) { x.e = 'fin'; return; } return App.moteur.finir(S); }
      const p = App.table.piocherSoir(S, 'onde', App.table.amis(S, 'onde')).split('|');
      x.guide = S.ordre[(x.n - 1) % S.ordre.length]; x.g = p[0]; x.d = p[1]; x.cible = 4 + Math.floor(App.moteur.hasard() * 93);
      App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S).filter((id) => id !== S.x.guide) : null; },
    lire(S, a) { return Number.isInteger(a) && a >= 0 && a <= 100 ? a : undefined; },
    clore(S) {
      const x = S.x, l = App.moteur.dedans(S).filter((id) => id !== x.guide && x.rep[id] !== undefined); let somme = 0;
      x.gains = {}; x.places = {};
      l.forEach((id) => { x.places[id] = x.rep[id]; x.gains[id] = this.points(Math.abs(x.rep[id] - x.cible), x.niv); somme += x.gains[id]; });
      if (x.coop) x.total += somme;
      else {
        x.gains[x.guide] = l.length ? Math.round(somme / l.length) : 0; // un bon indice rapporte autant que la moyenne des autres
        Object.keys(x.gains).forEach((id) => App.table.gagner(S, id, x.gains[id])); App.table.mancheFinie(S);
      }
      x.e = 'b';
    },
    depart(S) { if (S.x.e === 'q' && App.moteur.dedans(S).indexOf(S.x.guide) < 0) this.suivant(S); }, // le guide est parti : on passe au suivant
    secret(S, id) { return id === S.x.guide ? S.x.cible : null; },
    vue(S) { const x = S.x, b = x.e === 'b'; return { tot: x.tot, g: x.g, d: x.d, guide: x.guide, coop: x.coop, total: x.total, cible: b ? x.cible : -1, places: b ? x.places : {}, gains: b ? x.gains : {} }; }
  },

  /* Tu me connais ? À deux : chacun son tour on répond pour soi, l'autre devine. */
  connais: {
    min: 2, max: 2, aDeux: true, QUESTIONS: 10, forme: { tot: 'n', q: 't', o: 'textes', sujet: 'id', vrai: 'n', dit: 'n', total: 'n' },
    debut(S) { S.x.tot = this.QUESTIONS; S.x.total = 0; this.suivant(S); },
    suivant(S) {
      const x = S.x; if (x.n >= x.tot) { x.e = 'fin'; return; }
      const q = App.table.piocherSoir(S, 'connais', App.table.amis(S, 'connais')).split('|');
      x.n++; x.q = q[0]; x.o = q.slice(1); x.sujet = S.ordre[(x.n - 1) % 2]; App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { return Number.isInteger(a) && a >= 0 && a < S.x.o.length ? a : undefined; },
    clore(S) { const x = S.x; x.vrai = x.rep[x.sujet]; x.dit = x.rep[S.ordre.find((id) => id !== x.sujet)]; if (x.vrai === x.dit) x.total++; x.e = 'b'; },
    vue(S) { const x = S.x, b = x.e === 'b'; return { tot: x.tot, q: x.q, o: x.o, sujet: x.sujet, total: x.total, vrai: b ? x.vrai : -1, dit: b ? x.dit : -1 }; }
  },

  /* Même mot : chacun écrit un mot en secret, on dévoile, puis on cherche le mot entre les deux, jusqu'à écrire le même. */
  meme: {
    min: 2, max: 2, aDeux: true, ESSAIS: { 1: 15, 2: 12, 3: 6 }, forme: { tot: 'n', mots: 'paires', trouve: 'b', tire: 'n' },
    cle(m) { return m.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]/g, '').replace(/(.{2,})[sx]$/, '$1'); },
    debut(S) { S.x.tot = this.ESSAIS[S.x.niv || 2]; S.x.tire = 0; S.x.mots = []; S.x.trouve = false; S.x.n = 1; App.table.etape(S, 'q'); },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { if (typeof a !== 'string') return undefined; const m = a.replace(/\s+/g, ' ').trim().slice(0, 24); return this.cle(m) ? m : undefined; },
    clore(S) {
      const x = S.x, m = S.ordre.map((id) => x.rep[id]); x.mots.push(m); // dans l'ordre de S.ordre
      if (App.pareil(m[0], m[1])) { x.trouve = true; x.e = 'fin'; } else if (x.n >= x.tot) x.e = 'fin';
      else { x.n++; App.table.etape(S, 'q'); }
    },
    suivant() {},
    /* Deux mots tirés au hasard comme point de départ, tant que personne n'a rien écrit. */
    tirer(S) {
      const x = S.x; if (x.e !== 'q' || x.mots.length || Object.keys(x.rep).length) return false;
      const choisis = App.moteur.themesDuSoir(S.reglages), tous = [];
      App.MOTS.forEach((t) => { if (choisis.indexOf(t.id) >= 0) t.paires.forEach((p) => p.split('|').forEach((m) => { if (m.length <= 24 && tous.indexOf(m) < 0) tous.push(m); })); });
      if (tous.length < 2) App.MOTS[0].paires.forEach((p) => tous.push(...p.split('|')));
      const a = App.table.piocher(S, 'meme', tous); x.mots.push([a, App.table.piocher(S, 'meme', tous.filter((m) => m !== a))]); x.tire = 1;
      App.table.etape(S, 'q'); return true;
    },
    vue(S) { return { tot: S.x.tot, mots: S.x.mots, trouve: S.x.trouve, tire: S.x.tire || 0 }; }
  },

  /* Mimes : une personne reçoit un mot en secret et le mime ; qui trouve marque 2 points, qui mime 1. */
  mimes: {
    min: 3, max: 12, forme: { tot: 'n', guide: 'id', trouve: 'id', mot: 't', gains: 'dico' },
    debut(S) { const n = S.ordre.length; S.x.tot = n * (n < 5 ? 2 : 1); this.suivant(S); },
    suivant(S) {
      const la = App.moteur.dedans(S), x = S.x;
      do x.n++; while (x.n <= x.tot && la.indexOf(S.ordre[(x.n - 1) % S.ordre.length]) < 0);
      if (x.n > x.tot) { x.n = x.tot; return App.moteur.finir(S); }
      x.guide = S.ordre[(x.n - 1) % S.ordre.length]; x.mot = (x.niv === 2 || !x.niv ? App.table.piocherSoir(S, 'mimes', App.QUESTIONS.mimes) : App.table.piocher(S, 'mimes', App.QUESTIONS[x.niv === 1 ? 'mimesFacile' : 'mimesDifficile'])); x.trouve = '';
      App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S).filter((id) => id === S.x.guide) : null; },
    lire(S, a) { return a === '-' || (a !== S.x.guide && App.moteur.dedans(S).indexOf(a) >= 0) ? a : undefined; },
    clore(S) {
      const x = S.x, a = x.rep[x.guide]; x.gains = {}; x.trouve = a && a !== '-' && App.moteur.dedans(S).indexOf(a) >= 0 ? a : '';
      if (x.trouve) { x.gains[x.trouve] = 2; x.gains[x.guide] = 1; App.table.gagner(S, x.trouve, 2); App.table.gagner(S, x.guide, 1); }
      App.table.mancheFinie(S); x.e = 'b';
    },
    depart(S) { if (S.x.e === 'q' && App.moteur.dedans(S).indexOf(S.x.guide) < 0) this.suivant(S); },
    secret(S, id) { return S.x.e === 'q' && id === S.x.guide ? S.x.mot : null; },
    lireCarte(c) { return typeof c === 'string' && c ? c.slice(0, 80) : null; },
    vue(S) { const x = S.x, b = x.e === 'b'; return { tot: x.tot, guide: x.guide, trouve: b ? x.trouve : '', mot: b ? x.mot : '', gains: b ? x.gains : {} }; }
  },

  /* Petit bac : une lettre, quatre catégories. e = 'q' on écrit, 'v' on vérifie une catégorie à la fois, 'b' les points.
     Mot valable et seul de son espèce : 2 points ; trouvé à plusieurs : 1 point. */
  bac: {
    min: 2, max: 12, QUESTIONS: 3, CATS: { 1: 3, 2: 4, 3: 6 }, LETTRES: 'ABCDEFGHIJLMNOPRSTUV', DUREE: { 1: 120, 2: 90, 3: 60 },
    forme: { tot: 'n', l: 't', cats: 'textes', k: 'n', mots: 'listes', non: 'textes', gains: 'dico' },
    cle(m) { return App.sans_petit_mot(m).replace(/ /g, '').replace(/(.{3,})[sx]$/, '$1'); },
    bon(lettre, mot) { const c = lettre.toLowerCase(); return !!this.cle(mot) && (this.cle(mot).charAt(0) === c || String(mot).trim().charAt(0).toLowerCase() === c); },
    debut(S) { S.x.tot = this.QUESTIONS; S.x.deja = ''; this.suivant(S); },
    suivant(S) {
      const x = S.x;
      if (x.e === 'v') { if (x.k + 1 < x.cats.length) { x.k++; App.table.etape(S, 'v'); return; } return this.compter(S); }
      if (x.n >= x.tot) return App.moteur.finir(S);
      x.n++; x.l = App.table.piocher(S, 'lettre', this.LETTRES.split('').filter((c) => x.deja.indexOf(c) < 0)); x.deja += x.l;
      x.cats = []; for (let i = 0; i < this.CATS[x.niv || 2]; i++) x.cats.push(App.table.piocherSoir(S, 'bac', App.QUESTIONS.bac.filter((c) => x.cats.indexOf(c) < 0)));
      x.k = 0; x.mots = {}; x.non = []; x.gains = {}; App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { return Array.isArray(a) && a.length === S.x.cats.length && a.every((m) => typeof m === 'string') ? a.map((m) => m.replace(/\s+/g, ' ').trim().slice(0, 20)) : undefined; },
    clore(S) { const x = S.x; x.mots = {}; App.moteur.dedans(S).forEach((id) => { if (x.rep[id]) x.mots[id] = x.rep[id]; }); x.k = 0; App.table.etape(S, 'v'); },
    /* L'organisateur refuse (ou reprend) un mot. */
    refuser(S, cle) {
      const x = S.x, p = String(cle).split(':'); if (x.e !== 'v' || +p[1] !== x.k || !x.mots[p[0]]) return false;
      const i = x.non.indexOf(cle); if (i < 0) x.non.push(cle); else x.non.splice(i, 1);
      return true;
    },
    /* Points d'une catégorie : { id: 0, 1 ou 2 }. */
    points(x, k, ids) {
      const ok = ids.filter((id) => x.mots[id] && this.bon(x.l, x.mots[id][k]) && x.non.indexOf(id + ':' + k) < 0), r = {};
      ids.forEach((id) => { r[id] = 0; });
      ok.forEach((id) => { r[id] = ok.some((b) => b !== id && App.pareil(x.mots[id][k], x.mots[b][k])) ? 1 : 2; });
      return r;
    },
    compter(S) {
      const x = S.x, la = App.moteur.dedans(S); x.gains = {}; la.forEach((id) => { x.gains[id] = 0; });
      x.cats.forEach((c, k) => { const p = this.points(x, k, la); la.forEach((id) => { x.gains[id] += p[id]; }); });
      la.forEach((id) => App.table.gagner(S, id, x.gains[id])); App.table.mancheFinie(S); x.e = 'b';
    },
    vue(S) { const x = S.x, q = x.e === 'q'; return { tot: x.tot, l: x.l, cats: x.cats, k: x.k, mots: q ? {} : x.mots, non: q ? [] : x.non, gains: x.e === 'b' ? x.gains : {} }; }
  }
};
