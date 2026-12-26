/* Imposteur — données sur le téléphone (localStorage).
   RÈGLE N° 1 : ne jamais perdre ni modifier les données des personnes.
   Changer la forme des données = augmenter SCHEMA et convertir dans normalize() SANS rien supprimer,
   puis tester la conversion sur d'anciennes données (tests/base_test.js). */
window.App = window.App || {};
App.db = {
  KEY: 'imposteur_data',
  SCHEMA: 1,
  data: null,
  /* Nettoie / convertit des données lues (anciennes versions, import). Garde tout ce qu'elle ne connaît pas. */
  normalize(raw) {
    const d = raw && typeof raw === 'object' ? Object.assign({}, raw) : {};
    const mots = (l) => (Array.isArray(l) ? l.filter((m) => typeof m === 'string') : []);
    d.nom = typeof d.nom === 'string' ? d.nom : '';                 // prénom proposé d'office
    d.reglages = d.reglages && typeof d.reglages === 'object' ? d.reglages : {}; // réglages de partie préférés
    d.famille = mots(d.famille);                                      // mots de la famille : restent sur ce téléphone
    d.joues = mots(d.joues).slice(-200);                              // mots déjà joués, pour ne pas les revoir
    d.aide = d.aide && typeof d.aide === 'object' && !Array.isArray(d.aide) ? Object.assign({}, d.aide) : {}; // aide de départ et rappels déjà vus (voir ecrans/aide.js)
    d.aide.vu = d.aide.vu === true; d.aide.manche = typeof d.aide.manche === 'string' ? d.aide.manche : ''; d.aide.formes = mots(d.aide.formes);
    d.sons = d.sons !== false;                                         // sons du jeu : oui, sauf si la personne les a coupés
    d.soiree = d.soiree && typeof d.soiree === 'object' && !Array.isArray(d.soiree) ? d.soiree : null; // scores de la soirée (organisateur), vérifiés par partie.js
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
  /* true = vraiment enregistré. L'écran ne confirme (« Enregistré ») que si c'est true. */
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); return true; } catch (e) {
      if (App.ui && typeof document !== 'undefined') App.ui.toast('Mémoire pleine : rien n\'a été enregistré.');
      return false;
    }
  },
  /* Export JSON (sauvegarde). Retirer ici toute clé API ou donnée intime. */
  exportJSON() { const d = Object.assign({}, this.data); delete d.apiKey; return JSON.stringify(d, null, 2); }
};
