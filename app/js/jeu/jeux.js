/* Ramdam — LES JEUX : leurs règles, sans écran ni réseau (voir table.js). Un nouveau jeu = un bloc ici, un écran dans ecrans/jeux.js, ses questions dans questions.js.
   e = étape : 'q' on répond, 'b' le résultat de la question, 'fin' l'écran de fin des jeux à deux (score commun, hors classement de la soirée). */
window.App = window.App || {};
App.JEUX = {
  imposteur: { min: 4, max: 12, reglable: true }, // ses règles sont dans moteur.js

  /* Qui de nous ? On désigne quelqu'un ; 1 point à qui est d'accord avec le plus grand nombre (2 voix au moins). */
  qui: {
    min: 3, max: 12, reglable: true, QUESTIONS: 8, forme: { tot: 'n', q: 't', voix: 'dico', gains: 'dico', haut: 'ids' },
    debut(S) { S.x.tot = this.QUESTIONS; this.suivant(S); },
    suivant(S) {
      if (S.x.n >= S.x.tot) return App.moteur.finir(S);
      S.x.n++; S.x.q = App.table.piocher(S, 'qui', App.table.paquet(S, 'qui')); App.table.etape(S, 'q');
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
      const p = App.table.piocher(S, noms ? 'debatNom' : 'debat', noms ? App.QUESTIONS.debatNom : App.table.paquet(S, 'debat')).split('|');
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

  /* Même longueur d'onde : une personne voit où est la cible entre deux contraires et donne UN indice à voix haute ; les autres placent le curseur. */
  onde: {
    min: 2, max: 12, forme: { tot: 'n', g: 't', d: 't', guide: 'id', coop: 'b', cible: 'n', places: 'dico', gains: 'dico', total: 'n' },
    points(ecart) { return ecart <= 5 ? 4 : ecart <= 12 ? 3 : ecart <= 20 ? 2 : 0; },
    debut(S) {
      const n = S.ordre.length;
      S.x.coop = n === 2; S.x.total = 0; S.x.tot = n * (n === 2 ? 3 : n < 5 ? 2 : 1); this.suivant(S);
    },
    suivant(S) {
      const la = App.moteur.dedans(S), x = S.x;
      do x.n++; while (x.n <= x.tot && la.indexOf(S.ordre[(x.n - 1) % S.ordre.length]) < 0);
      if (x.n > x.tot) { x.n = x.tot; if (x.coop) { x.e = 'fin'; return; } return App.moteur.finir(S); }
      const p = App.table.piocher(S, 'onde', App.table.amis(S, 'onde')).split('|');
      x.guide = S.ordre[(x.n - 1) % S.ordre.length]; x.g = p[0]; x.d = p[1]; x.cible = 4 + Math.floor(App.moteur.hasard() * 93);
      App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S).filter((id) => id !== S.x.guide) : null; },
    lire(S, a) { return Number.isInteger(a) && a >= 0 && a <= 100 ? a : undefined; },
    clore(S) {
      const x = S.x, l = App.moteur.dedans(S).filter((id) => id !== x.guide && x.rep[id] !== undefined); let somme = 0;
      x.gains = {}; x.places = {};
      l.forEach((id) => { x.places[id] = x.rep[id]; x.gains[id] = this.points(Math.abs(x.rep[id] - x.cible)); somme += x.gains[id]; });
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
      const q = App.table.piocher(S, 'connais', App.table.amis(S, 'connais')).split('|');
      x.n++; x.q = q[0]; x.o = q.slice(1); x.sujet = S.ordre[(x.n - 1) % 2]; App.table.etape(S, 'q');
    },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { return Number.isInteger(a) && a >= 0 && a < S.x.o.length ? a : undefined; },
    clore(S) { const x = S.x; x.vrai = x.rep[x.sujet]; x.dit = x.rep[S.ordre.find((id) => id !== x.sujet)]; if (x.vrai === x.dit) x.total++; x.e = 'b'; },
    vue(S) { const x = S.x, b = x.e === 'b'; return { tot: x.tot, q: x.q, o: x.o, sujet: x.sujet, total: x.total, vrai: b ? x.vrai : -1, dit: b ? x.dit : -1 }; }
  },

  /* Même mot : chacun écrit un mot en secret, on dévoile, puis on cherche le mot entre les deux, jusqu'à écrire le même. */
  meme: {
    min: 2, max: 2, aDeux: true, ESSAIS: 12, forme: { tot: 'n', mots: 'paires', trouve: 'b' },
    cle(m) { return m.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]/g, '').replace(/(.{2,})[sx]$/, '$1'); },
    debut(S) { S.x.tot = this.ESSAIS; S.x.mots = []; S.x.trouve = false; S.x.n = 1; App.table.etape(S, 'q'); },
    doit(S) { return S.x.e === 'q' ? App.moteur.dedans(S) : null; },
    lire(S, a) { if (typeof a !== 'string') return undefined; const m = a.replace(/\s+/g, ' ').trim().slice(0, 24); return this.cle(m) ? m : undefined; },
    clore(S) {
      const x = S.x, m = S.ordre.map((id) => x.rep[id]); x.mots.push(m); // dans l'ordre de S.ordre
      if (this.cle(m[0]) === this.cle(m[1])) { x.trouve = true; x.e = 'fin'; } else if (x.n >= x.tot) x.e = 'fin';
      else { x.n++; App.table.etape(S, 'q'); }
    },
    suivant() {},
    vue(S) { return { tot: S.x.tot, mots: S.x.mots, trouve: S.x.trouve }; }
  }
};
