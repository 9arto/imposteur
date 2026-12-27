// Règles de la base : qui peut lire et écrire quoi. Lancer : node tests/regles_test.js
const R = require('../tools/regles.js')(process.argv[2]);
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('ÉCHEC :', m); } };
const T = { '.sv': 'timestamp' }, P = 'parties/ABCDE/', u = (id) => (id ? { uid: id } : null);
let base = null, now = 1e12;
const ecr = (id, majs, garder = true) => { const l = {}; Object.keys(majs).forEach((k) => { l[P + k] = majs[k]; }); const r = R.ecrire(base, l, u(id), now); if (r && garder) base = r.base; return !!r; };
const lit = (id, c) => R.lire(base, c, u(id), now);

ok(!ecr(null, { 'salon/meta': { hote: 'papi', vu: T } }), 'sans identité : refus');
ok(!ecr('papi', { 'salon/joueurs/papi': { nom: 'Papi' } }), 'rejoindre une partie qui n\'existe pas : refus');
ok(!ecr('papi', { 'salon/meta': { hote: 'mamie', vu: T } }), 'créer au nom d\'un autre : refus');
ok(!ecr('papi', { 'salon/meta': { hote: 'papi', vu: 5 } }), 'fausse heure : refus');
ok(ecr('papi', { 'salon/meta': { hote: 'papi', vu: T }, 'salon/pub': '{}', 'salon/joueurs/papi': { nom: 'Papi' }, secret: 'S' }), 'créer une partie');
ok(R.ecrire(base, { 'parties/abc/salon/meta': { hote: 'x', vu: T } }, u('x'), now) === null, 'code mal formé : refus');
ok(ecr('mamie', { 'salon/joueurs/mamie': { nom: 'Mamie' } }) && ecr('tom', { 'salon/joueurs/tom': { nom: 'Tom' } }), 'rejoindre');
ok(!ecr('tom', { 'salon/joueurs/mamie': { nom: 'Pirate' } }) && !ecr('tom', { 'salon/joueurs/mamie': null }), 'renommer ou exclure un autre joueur : refus');
ok(!ecr('tom', { 'salon/joueurs/tom': { nom: '' } }) && !ecr('tom', { 'salon/joueurs/tom': { nom: 'x'.repeat(17) } }) && !ecr('tom', { 'salon/joueurs/tom': { nom: { a: 1 } } }) && !ecr('tom', { 'salon/joueurs/tom': { nom: 'Tom', chef: true } }), 'prénoms abîmés : refus');

ok(ecr('papi', { cartes: { papi: 'c1', mamie: 'c2', tom: 'c3' }, 'salon/pub': '{"r":1}', secret: 'S2' }), 'l\'organisateur distribue');
ok(lit('mamie', P + 'cartes/mamie') && !lit('mamie', P + 'cartes/tom') && !lit('papi', P + 'cartes/tom') && !lit('mamie', P + 'cartes'), 'chacun ne lit que SA carte');
ok(!lit('mamie', P + 'secret') && lit('papi', P + 'secret'), 'secret : organisateur seulement');
ok(!lit('mamie', '') && !lit('mamie', 'parties') && !lit('mamie', P) && lit('mamie', P + 'salon') && !lit(null, P + 'salon'), 'parties non listables, salon lisible avec le code');
ok(!ecr('tom', { 'salon/pub': 'x' }) && !ecr('tom', { secret: 'x' }) && !ecr('tom', { cartes: { tom: 'x' } }) && !ecr('tom', { 'cartes/tom': 'x' }), 'un joueur ne touche ni à la partie ni aux cartes');

ok(ecr('tom', { 'coups/tom': '{"r":1}' }) && !ecr('tom', { 'coups/mamie': 'x' }) && !ecr('inconnu', { 'coups/inconnu': 'x' }) && !ecr('tom', { 'coups/tom': 'x'.repeat(600) }) && !ecr('tom', { 'coups/tom': { a: 1 } }), 'coups : chacun le sien');
ok(lit('papi', P + 'coups') && !lit('mamie', P + 'coups') && !lit('mamie', P + 'coups/tom') && lit('tom', P + 'coups/tom'), 'le vote d\'un autre reste secret');
ok(ecr('tom', { 'salon/presence/tom': T }) && !ecr('tom', { 'salon/presence/mamie': T }) && !ecr('inconnu', { 'salon/presence/inconnu': T }), 'présence');
ok(!ecr('tom', { 'salon/chat': 'x' }) && !ecr('papi', { autre: 'x' }) && !ecr('papi', { 'salon/pub': 'x'.repeat(20000) }), 'rien d\'autre que prévu');

now += 44000; ok(!ecr('mamie', { 'salon/meta': { hote: 'mamie', vu: T } }), 'reprise trop tôt : refus');
ok(ecr('papi', { 'salon/meta/vu': T }), 'battement de l\'organisateur');
now += 46000; ok(!ecr('inconnu', { 'salon/meta': { hote: 'inconnu', vu: T } }) && !ecr('tom', { 'salon/meta': { hote: 'mamie', vu: T } }), 'reprise par un inconnu ou pour un autre : refus');
ok(ecr('mamie', { 'salon/meta': { hote: 'mamie', vu: T } }) && lit('mamie', P + 'secret') && !lit('papi', P + 'secret'), 'reprise par une joueuse');
ok(!ecr('papi', { 'salon/meta/vu': T }) && !ecr('papi', { 'salon/pub': 'vieux', secret: 'vieux' }), 'l\'ancien organisateur ne peut plus écrire');
ok(ecr('mamie', { 'salon/meta': { hote: 'tom', vu: T }, 'salon/joueurs/mamie': null }), 'passer la main en partant');
ok(!ecr('mamie', { 'coups/mamie': 'x' }), 'partie : ne joue plus');
ok(ecr('tom', { 'salon/joueurs/papi': null, 'salon/presence/papi': null }) === false, 'presence d\'un autre : refus');
ok(ecr('tom', { 'salon/joueurs/papi': null }), 'l\'organisateur retire un joueur');
ok(R.ecrire(base, { 'parties/ABCDE': null }, u('papi'), now) === null && R.ecrire(base, { 'parties/ABCDE': null }, u('tom'), now), 'seul l\'organisateur efface');
ok(R.ecrire(base, { 'parties/ABCDE': null }, u('x'), now + 9e7), 'partie abandonnée depuis 24 h : effaçable');
console.log(fails ? fails + ' échec(s)' : 'règles de la base : tout est bon');
process.exitCode = fails ? 1 : 0;
