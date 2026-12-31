/* Imposteur — données sur le téléphone (localStorage).
   RÈGLE N° 1 : ne jamais perdre ni modifier les données des personnes.
   Changer la forme des données = augmenter SCHEMA et convertir dans normalize() SANS rien supprimer,
   puis tester la conversion sur d'anciennes données (tests/base_test.js). */
window.App = window.App || {};
App.db = {
  KEY: 'imposteur_data',
  SCHEMA: 3,
  PARTIES: 1000, // parties gardées au palmarès (des années de soirées)
  data: null,
  /* Nettoie / convertit des données lues (anciennes versions, import). Garde tout ce qu'elle ne connaît pas. */
  normalize(raw) {
    const d = raw && typeof raw === 'object' ? Object.assign({}, raw) : {};
    const mots = (l) => (Array.isArray(l) ? l.filter((m) => typeof m === 'string') : []);
    d.nom = typeof d.nom === 'string' ? d.nom : '';                 // prénom proposé d'office
    d.reglages = d.reglages && typeof d.reglages === 'object' ? d.reglages : {}; // réglages de partie préférés
    d.famille = mots(d.famille);                                      // mots de la famille : restent sur ce téléphone
    d.joues = mots(d.joues).slice(-500);                              // mots déjà joués, pour ne pas les revoir
    d.maison = (Array.isArray(d.maison) ? d.maison : []).filter((m) => m && typeof m.q === 'string' && (m.j === 'qui' || m.j === 'debat')); // questions écrites ici
    d.posees = d.posees && typeof d.posees === 'object' && !Array.isArray(d.posees) ? d.posees : {}; // questions déjà posées (traces), pour ne pas les revoir
    d.aide = d.aide && typeof d.aide === 'object' && !Array.isArray(d.aide) ? Object.assign({}, d.aide) : {}; // aide de départ et rappels déjà vus (voir ecrans/aide.js)
    d.aide.vu = d.aide.vu === true; d.aide.manche = typeof d.aide.manche === 'string' ? d.aide.manche : ''; d.aide.formes = mots(d.aide.formes); d.aide.jeux = mots(d.aide.jeux);
    d.sons = d.sons !== false;                                         // sons du jeu : oui, sauf si la personne les a coupés
    d.soiree = d.soiree && typeof d.soiree === 'object' && !Array.isArray(d.soiree) ? d.soiree : null; // scores de la soirée (organisateur), vérifiés par partie.js
    d.historique = (Array.isArray(d.historique) ? d.historique : []).filter((x) => x && typeof x.le === 'number' && Array.isArray(x.j)); // palmarès : parties terminées
    d.schemaVersion = App.db.SCHEMA;
    return d;
  },
  load() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) {
      // Données illisibles : on les garde de côté au lieu de les écraser.
      try { localStorage.setItem(this.KEY + '_illisible_' + Date.now(), localStorage.getItem(this.KEY)); } catch (e2) {}
    }
    this.data = this.normalize(raw);
    // Demande au navigateur de ne pas effacer les données (Safari peut le faire sinon).
    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    return this.data;
  },
  /* Ajoute au palmarès les parties pas encore notées (déjà vérifiées par partie.lireParties). true si ça a changé. */
  noter(parties) {
    const vues = new Set(this.data.historique.map((x) => x.le)), neuves = parties.filter((x) => !vues.has(x.le) && !(x.le <= this.data.effaceLe));
    if (!neuves.length) return false;
    this.data.historique = this.data.historique.concat(JSON.parse(JSON.stringify(neuves))).sort((a, b) => a.le - b.le).slice(-this.PARTIES);
    return true;
  },
  /* Une ligne par prénom (majuscules et accents ignorés) : { nom (le plus récent), pts, v victoires, n parties }. */
  palmares(parties) {
    const t = new Map();
    (parties || this.data.historique).forEach((p) => {
      const haut = Math.max(...p.j.map((y) => y[1]));
      p.j.forEach(([nom, pts]) => {
        const k = nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), x = t.get(k) || { nom, pts: 0, v: 0, n: 0 };
        x.nom = nom; x.pts += pts; x.n++; if (haut > 0 && pts === haut) x.v++;
        t.set(k, x);
      });
    });
    return Array.from(t.values()).sort((a, b) => b.v - a.v || b.pts - a.pts);
  },
  /* true = vraiment enregistré. L'écran ne confirme (« Enregistré ») que si c'est true. */
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); return true; } catch (e) {
      if (App.ui && typeof document !== 'undefined') App.ui.toast('Mémoire pleine : rien n\'a été enregistré.');
      return false;
    }
  },
  /* Export JSON (sauvegarde). Retirer ici toute clé API ou donnée intime. */
  /* Ce qui ne se refait pas : mots de la famille et palmarès. */
  sauvegarde() { const d = this.data; return JSON.stringify({ ramdam: 1, nom: d.nom, famille: d.famille, maison: d.maison, historique: d.historique }, null, 1); },
  /* Restaurer AJOUTE seulement : rien de ce qui est sur le téléphone n'est retiré. null = fichier refusé. */
  restaurer(texte) {
    let f; try { f = JSON.parse(texte); } catch (e) { return null; }
    if (!f || f.ramdam !== 1 || !Array.isArray(f.famille) || !Array.isArray(f.historique)) return null;
    const d = this.data, avant = { nom: d.nom, famille: d.famille, maison: d.maison, historique: d.historique };
    const vues = new Set(d.historique.map((x) => x.le)), neuves = App.partie.lireParties(f.historique).filter((x) => !vues.has(x.le) && vues.add(x.le));
    const famille = App.moteur.famille(d.famille.concat(f.famille)), voulus = new Set(d.famille.concat(f.famille).filter((m) => typeof m === 'string').map((m) => m.replace(/\s+/g, ' ').trim().slice(0, 24).toLowerCase()).filter(Boolean));
    const res = { parties: neuves.length, mots: famille.length - d.famille.length, laisses: voulus.size - famille.length };
    if (Array.isArray(f.maison)) d.maison = App.moteur.maison(d.maison.concat(f.maison));
    d.famille = famille; d.historique = d.historique.concat(neuves).sort((a, b) => a.le - b.le).slice(-this.PARTIES);
    if (!d.nom && typeof f.nom === 'string') d.nom = f.nom.slice(0, 20);
    if (!this.save()) { Object.assign(d, avant); return null; }
    return res;
  },
  exportJSON() { const d = Object.assign({}, this.data); delete d.apiKey; return JSON.stringify(d, null, 2); }
};
