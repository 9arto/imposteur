// Sauvegarder et restaurer les mots de la famille et le palmarès : rien ne se perd. Lancer : node tests/sauvegarde_test.js
const path = require('path');
const App = require(path.join(__dirname, 'load.js'))(['js/storage.js', 'js/jeu/mots.js', 'js/jeu/moteur.js']);
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('ÉCHEC :', m); } };
// Même filtre que l'appli (partie.lireParties), sans le réseau.
App.partie = { lireParties: (h) => h.filter((x) => x && typeof x.le === 'number' && x.le > 0 && Array.isArray(x.j) && x.j.length) };
const db = App.db, partie = (le, nom) => ({ le, g: 'qui', j: [[nom, 2]] });
const neuf = (o) => { db.data = db.normalize(o); };

neuf({ nom: 'Papi', famille: ['Médor', 'Raclette'], historique: [partie(10, 'Papi'), partie(20, 'Léa')], reglages: { nb: 2 } });
const fichier = db.sauvegarde(), avant = JSON.stringify(db.data);
let r = db.restaurer(fichier);
ok(r && r.parties === 0 && r.mots === 0 && JSON.stringify(db.data) === avant, 'même téléphone : rien ne change');
neuf({});
r = db.restaurer(fichier);
ok(r && r.parties === 2 && r.mots === 2 && db.data.nom === 'Papi' && db.data.famille.join() === 'Médor,Raclette' && db.data.historique.length === 2, 'téléphone vide : tout revient');
neuf({ nom: 'Mamie', famille: ['Camping'], historique: [partie(15, 'Mamie')] });
r = db.restaurer(fichier);
ok(r.parties === 2 && db.data.nom === 'Mamie' && db.data.famille.join() === 'Camping,Médor,Raclette' && db.data.historique.map((x) => x.le).join() === '10,15,20', 'deux téléphones : on ajoute, sans écraser');
for (const t of ['', 'bonjour', '{}', '[1]', 'null', '{"ramdam":2,"famille":[],"historique":[]}', '{"ramdam":1,"famille":"x","historique":[]}', fichier.slice(0, 40)]) {
  const a = JSON.stringify(db.data); ok(db.restaurer(t) === null && JSON.stringify(db.data) === a, 'fichier refusé, rien de modifié : ' + t.slice(0, 20));
}
neuf({});
r = db.restaurer('{"ramdam":1,"famille":[3,null,"  A  "],"historique":[null,{"le":"x"},{"le":5,"j":[["Zoé",1]]},{"le":5,"j":[["Zoé",1]]}]}');
ok(r.parties === 1 && db.data.famille.join() === 'A', 'fichier à moitié abîmé : seul le bon entre, sans doublon');
neuf({ famille: Array.from({ length: 58 }, (_, i) => 'mot' + i) });
r = db.restaurer(JSON.stringify({ ramdam: 1, famille: ['a', 'b', 'c', 'd'], historique: [] }));
ok(db.data.famille.length === 60 && db.data.famille[0] === 'mot0' && r.mots === 2 && r.laisses === 2, '60 mots au plus : les miens restent, le reste est annoncé');
neuf({ famille: ['Médor'] });
const ecrire = App.localStorage.setItem; App.localStorage.setItem = () => { throw new Error('plein'); };
ok(db.restaurer(fichier) === null && db.data.famille.join() === 'Médor' && !db.data.historique.length, 'mémoire pleine : rien de changé, pas de fausse réussite');
App.localStorage.setItem = ecrire;

console.log(fails ? fails + ' échec(s)' : 'sauvegarde : tout est bon');
process.exitCode = fails ? 1 : 0;
