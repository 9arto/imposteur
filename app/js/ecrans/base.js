/* Imposteur — AFFICHAGE : un seul écran à la fois, choisi d'après l'état de la partie.
   Chaque écran renvoie { id, haut, corps, pied } et, s'il le faut, son (voir son.js). Au même écran, seules les différences sont appliquées
   (App.morph) : rien ne clignote, un appui en cours ou un texte en train d'être tapé est gardé. */
window.App = window.App || {};
App.ecrans = App.ecrans || {};
App.fenetres = App.fenetres || {};

/* Bouton : B('action', 'Texte', { c: 'classe', a: argument, x: désactivé, i: 'icône', k: 'clé' }) */
App.B = (act, texte, o) => {
  o = o || {}; const e = App.ui.esc;
  return '<button type="button" class="' + (o.c || 'btn-secondary') + '" data-act="' + act + '"' + (o.a != null ? ' data-arg="' + e(o.a) + '"' : '') + (o.k ? ' data-k="' + e(o.k) + '"' : '')
    + (o.x ? ' disabled' : '') + (o.p != null ? ' aria-pressed="' + !!o.p + '"' : '') + (o.l ? ' aria-label="' + e(o.l) + '"' : '') + '>' + (o.i ? App.icon(o.i) : '') + (o.html || (texte ? '<span>' + e(texte) + '</span>' : '')) + '</button>';
};

App.morph = function (a, b) {
  if (a.nodeType === 1) {
    Array.from(a.attributes).forEach((x) => { if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); });
    Array.from(b.attributes).forEach((x) => { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
  }
  App.morphDans(a, b);
};
App.morphDans = function (a, b) {
  let o = a.firstChild;
  Array.from(b.childNodes).forEach((n) => {
    const k = n.nodeType === 1 && n.dataset.k;
    const m = k ? Array.from(a.children).find((x) => x.dataset.k === k && x.nodeName === n.nodeName) : (o && o.nodeName === n.nodeName && !(o.nodeType === 1 && o.dataset.k) ? o : null);
    if (!m) { a.insertBefore(n, o); return; }
    if (m === o) o = o.nextSibling; else a.insertBefore(m, o);
    if (m.nodeType === 1) App.morph(m, n); else if (m.data !== n.data) m.data = n.data;
  });
  while (o) { const s = o.nextSibling; o.remove(); o = s; }
};
App._modele = (html) => { const t = document.createElement('template'); t.innerHTML = html; return t.content; };

/* Quel écran montrer ? */
App.ecranCourant = function () {
  const P = App.partie, E = App.ecrans;
  if (P.etat === 'entre') return E.attente();
  if (P.etat === 'joue') {
    const p = P.pub; if (!p) return E.attente();
    if (p.phase === 'salon') return E.salon(p);
    if (p.phase === 'fin') return E.fin(p);
    if (p.phase === 'resultat') return E.resultat(p);
    if (p.ordre.indexOf(P.moi()) < 0 && !(p.jeu === 'dessin' && p.phase === 'jeu' && p.x.e !== 'q')) return E.spectateur(p); // l'album se regarde tous ensemble
    return E[p.phase](p); // « choix » et « jeu » : ecrans/jeux.js
  }
  if (P.etat === 'retire' || P.etat === 'finie' || P.etat === 'ailleurs') return E.arret(P.etat);
  return E[App.page || 'accueil']();
};

App.render = function () {
  App.aide.suivre();
  App.roue.suivre();
  App.podium.suivre();
  const e = App.ecranCourant();
  if (App.tenu && App._ecran !== e.id) return; // carte maintenue : l'écran change dès que le doigt la relâche
  const main = document.getElementById('main');
  const c = App._modele('<div class="haut">' + (e.haut || '') + '</div>' + (App.bandeau ? App.bandeau() : '') + '<div class="corps ' + (e.c || '') + '">' + e.corps + '</div><div class="pied">' + (e.pied || '') + '</div>');
  const neuf = App._ecran !== e.id;
  if (neuf) {
    App._ecran = e.id; App._neufA = Date.now();
    if (/a-toi/.test(e.c)) App.motion.haptic();
    App.son.jouer(e.son);
    main.replaceChildren(c);
    main.classList.remove('entre'); void main.offsetWidth; main.classList.add('entre');
    const h = main.querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } // les lecteurs d'écran annoncent le nouvel écran
  } else App.morphDans(main, c);
  // La fenêtre ouverte suit aussi la partie ; elle se ferme si elle n'a plus de sens.
  if (App.fenetre) {
    const f = App.fenetres[App.fenetre](App.fenetreArg);
    if (f) App.morphDans(document.querySelector('#fenetre .sheet-corps'), App._modele(f)); else App.fermer();
  }
  App.aide.proposer();
  App.update.montrer();
  App.toile.suivre(); App.suivreAlbum();
};

/* ---------- Fenêtres du bas ---------- */
App.ouvrir = function (nom, arg) {
  const f = App.fenetres[nom](arg); if (!f) return;
  const bd = document.getElementById('sheetBackdrop'), pan = document.getElementById('fenetre'), deja = !!App.fenetre;
  if (!deja) App._avantFenetre = document.activeElement;
  App.fenetre = nom; App.fenetreArg = arg;
  pan.innerHTML = '<div class="sheet-grip" aria-hidden="true"></div><div class="sheet-corps">' + f + '</div>';
  pan.style.transform = ''; pan.scrollTop = 0;
  bd.classList.add('open'); document.getElementById('main').inert = true;
  const h = pan.querySelector('h2'); if (h) { h.id = 'titreFenetre'; h.tabIndex = -1; h.focus({ preventScroll: true }); }
};
App.fermer = function () {
  if (!App.fenetre) return;
  App.fenetre = null;
  document.getElementById('sheetBackdrop').classList.remove('open'); document.getElementById('main').inert = false;
  const a = App._avantFenetre; if (a && a.isConnected) a.focus({ preventScroll: true });
};
App.tete = (titre, retour) => '<div class="sheet-head">' + (retour ? App.B('ui.ouvrir', '', { c: 'btn-icon', a: retour, i: 'chevron-left', l: 'Retour' }) : '') + '<h2>' + App.ui.esc(titre) + '</h2>' + App.B('ui.close', '', { c: 'btn-icon', i: 'x', l: 'Fermer' }) + '</div>';
App.actions['ui.close'] = () => App.fermer();
App.actions['ui.ouvrir'] = (nom) => App.ouvrir(nom);

/* ---------- Petits morceaux communs ---------- */
App.nomDe = (id) => { const P = App.partie; if (id === P.moi()) return 'Toi'; const j = P.joueur(id); return j ? j.nom : 'Joueur'; };
App.vraiNom = (id) => { const j = App.partie.joueur(id); return j ? j.nom : 'Joueur'; };
App.liste = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]);
/* « En attente de Papi et Mamie » (3 noms au plus). */
App.attendus = function (ids) {
  const n = ids.map((id) => App.vraiNom(id) + (App.partie.absent(id) ? ' (absent)' : ''));
  return n.length > 3 ? 'En attente de ' + n.slice(0, 2).join(', ') + ' et ' + (n.length - 2) + ' autres' : 'En attente de ' + App.liste(n);
};
/* Qui a déjà répondu, qui manque : sur les écrans d'attente (le texte « En attente de … » reste en dessous). */
App.quiARepondu = (tous, reste) => (tous && tous.length > 2 ? '<ul class="pastilles attente" data-k="qui" aria-hidden="true">' + App.la(tous).map((id) => { const fait = reste.indexOf(id) < 0; return '<li data-k="' + App.ui.esc(id) + '"' + (fait ? ' class="fait"' : '') + '>' + (fait ? App.icon('check') : '') + App.ui.esc(App.nomDe(id)) + '</li>'; }).join('') + '</ul>' : '');
App.la = (ids) => ids.filter((id) => { const j = App.partie.joueur(id); return j && j.la; });
App.s = (n, un, plusieurs) => n + ' ' + (n > 1 ? plusieurs || un + 's' : un);
