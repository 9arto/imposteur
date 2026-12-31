// Téléphone simulé sans écran, et robot qui y joue. Sert aux essais de parties et aux captures d'écran.
const load = require('./load.js');
const ref = { E: null }; // serveur d'essai en cours ; ref.reel = vraie base (tools/essai_reel.js)
// Vraie base : la clé Google n'accepte que nos adresses. Node n'en envoie aucune, on l'ajoute pour les appels à Google.
const vraiFetch = global.fetch; global.fetch = (u, o) => vraiFetch(u, ref.reel && /^https:\/\/\w+\.googleapis\.com\//.test(u) ? Object.assign({}, o, { headers: Object.assign({}, o && o.headers, { Referer: 'http://localhost:8765/' }) }) : o);
/* EventSource minimal pour Node. tel.coupe = téléphone sans réseau. */
const lienDe = (tel) => class { constructor(url) { this.l = {}; this.stop = new AbortController(); this.lire(url); tel.es.add(this); }
  addEventListener(t, f) { (this.l[t] = this.l[t] || []).push(f); } close() { this.fin = true; this.stop.abort(); tel.es.delete(this); }
  async lire(url) {
    try {
      if (tel.coupe) throw new Error('coupé');
      const r = await fetch(url, { headers: { accept: 'text/event-stream' }, signal: this.stop.signal }); if (r.status !== 200) throw new Error(r.status);
      const d = new TextDecoder(); let b = '';
      for await (const c of r.body) { b += d.decode(c, { stream: true }); let i; while ((i = b.indexOf('\n\n')) >= 0) { const m = b.slice(0, i).match(/event: (.*)\ndata: (.*)/); b = b.slice(i + 2); if (m && !this.fin) (this.l[m[1]] || []).forEach((f) => f({ data: m[2] })); } }
      throw new Error('fini');
    } catch (e) { if (!this.fin && this.onerror) this.onerror(); }
  } };
function telephone(memoire) {
  const tel = { coupe: false, es: new Set() };
  const f = (u, o) => (tel.coupe ? Promise.reject(new Error('coupé')) : fetch(u, o));
  const A = load(['js/config.js', 'js/jeu/mots.js', 'js/jeu/moteur.js', 'js/jeu/questions.js', 'js/jeu/questions_plus.js', 'js/jeu/questions_perso.js', 'js/jeu/questions_encore.js', 'js/jeu/questions_lot1.js', 'js/jeu/questions_pref.js', 'js/jeu/jeux.js', 'js/jeu/dessin.js', 'js/jeu/table.js', 'js/jeu/reseau.js', 'js/jeu/partie.js'], { fetch: f, EventSource: lienDe(tel), AbortController, setInterval, clearInterval, clearTimeout, URLSearchParams, crypto, location: { origin: 'http://x', pathname: '/' } });
  if (!ref.reel) { const h = 'http://127.0.0.1:' + ref.E.port; A.CONFIG = { cle: 'e', base: h + '/db', compte: h + '/auth', jeton: h + '/auth', dessin: !process.env.SANS_DESSIN }; }
  if (memoire) A.localStorage._d = memoire;
  if (!ref.reel) Object.assign(A.partie.DELAIS, { battement: 300, presence: 400, absent: 1500, hoteAbsent: 1200, reprises: [50, 100, 200, 200] });
  A.tel = tel; A.P = A.partie; tel.couper = (x) => { tel.coupe = x; if (x) tel.es.forEach((e) => { const g = e.onerror; e.close(); if (g) g(); }); };
  return A;
}
/* Un dessin d'essai, différent selon n. */
const gribouillis = (A, n) => A.trait.ecrire([0, 1, 2, 3].map((i) => ({ c: (n + i) % 7, l: i % 3, p: A.trait.alleger(Array.from({ length: 160 }, (_, j) => 500 + (380 - 80 * i) * (j % 2 ? Math.sin(j / 25 * (1 + (n + i) % 3)) : Math.cos(j / 25))), 2) })));
/* Fait jouer un téléphone comme une personne : uniquement ce que son écran permet. */
function robot(A) {
  const P = A.P, p = P.pub, moi = P.moi(); if (P.etat !== 'joue' || !p || !P.mien || p.ordre.indexOf(moi) < 0) return;
  if (p.phase === 'cartes' && P.carte && !P.mien.vu) P.jouer({ vu: true });
  if (p.phase === 'indices' && P.parleur() === moi && P.mien.t !== p.t) P.jouer({ t: p.t });
  if (p.phase === 'vote' && p.ont.indexOf(moi) < 0 && !P.mien.v[p.vote]) { const l = p.votables.filter((x) => x !== moi).sort(() => Math.random() - 0.5).slice(0, p.sieges); if (l.length) P.jouer({ v: l, tour: p.vote }); }
  if (p.phase === 'devine' && p.pris.indexOf(moi) >= 0 && !P.mien.d) P.jouer({ d: p.choix[0] });
  if (p.phase === 'jeu' && (p.jeu === 'bac' || p.jeu === 'mimes')) {
    if (p.x.e !== 'q' || p.ont.indexOf(moi) >= 0 || P.mien.a !== undefined || p.doit.indexOf(moi) < 0) return;
    P.jouer({ a: p.jeu === 'bac' ? p.x.cats.map((c, i) => p.x.l + ['ar', 'or', 'ir', 'ul'][(i + p.joueurs.findIndex((j) => j.id === moi) % 2) % 4]) : p.ordre.filter((i) => i !== moi)[0] });
    return;
  }
  if (p.phase === 'jeu' && p.jeu === 'dessin') { // écrit, dessine un gribouillis ou décrit, selon la carte reçue
    if (p.x.e !== 'q' || p.ont.indexOf(moi) >= 0 || P.mien.a !== undefined) return;
    const c = P.carte && P.carte.x, n = p.joueurs.findIndex((j) => j.id === moi);
    if (p.x.n === 1) P.jouer({ a: A.QUESTIONS.dessin[(p.r * 7 + n) % A.QUESTIONS.dessin.length] });
    else if (c && c.k) P.jouer({ a: 1, trace: { k: c.k, d: gribouillis(A, n) } });
    else if (c && P.dessin(c.v)) P.jouer({ a: 'On dirait un ' + ['chat', 'nuage', 'bateau', 'gâteau'][n % 4] + ' bizarre' });
    return;
  }
  if ((p.phase === 'choix' || p.phase === 'jeu') && p.doit.indexOf(moi) >= 0 && p.ont.indexOf(moi) < 0 && P.mien.a === undefined) {
    const x = p.x, au = (l) => l[Math.floor(Math.random() * l.length)];
    P.jouer({ a: p.phase === 'choix' ? au(x.l) : p.jeu === 'qui' ? au(p.ordre) : p.jeu === 'debat' || p.jeu === 'pref' ? au([0, 1]) : p.jeu === 'onde' ? Math.floor(Math.random() * 101) : p.jeu === 'connais' ? Math.floor(Math.random() * x.o.length) : x.n >= 4 ? 'Noël' : 'mot ' + moi.slice(0, 4) + x.n });
  }
  if (P.hote && p.phase === 'debat') P.commander((m, S) => m.forcer(S, m.repere(S)));
}
module.exports = { gribouillis, telephone, robot, ref };
