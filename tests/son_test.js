// Sons : qui les entend, et rien qui trahisse l'imposteur. Lancer : node tests/son_test.js
const fs = require('fs'), path = require('path');
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('ÉCHEC :', m); } };
const lire = (f) => fs.readFileSync(path.join(__dirname, '..', 'app', f), 'utf8');
const joues = [];
const window = {}, document = { visibilityState: 'visible', addEventListener() {} };
const App = window.App = { db: { data: { sons: true } }, partie: { hote: false } };
new Function('window', 'document', 'App', 'navigator', lire('js/son.js'))(window, document, App, {});
const S = App.son, vrai = S.composer; S.composer = (c, nom) => joues.push(nom);

ok(S.jouer('atoi') === false, 'aucun son avant le premier appui');
S._ctx = { state: 'running', currentTime: 0 };
ok(S.jouer('atoi') && S.jouer('poser'), 'sons personnels sur tous les téléphones');
ok(S.TABLE.every((n) => !S.jouer(n)), 'sons de la table : pas chez les invités');
App.partie.hote = true; ok(S.TABLE.every((n) => S.jouer(n)), 'sons de la table : chez l\'organisateur');
App.db.data.sons = false; ok(!S.jouer('atoi') && !S.jouer('fin'), 'sons coupés'); App.db.data.sons = true;
document.visibilityState = 'hidden'; ok(!S.jouer('atoi'), 'pas de son quand l\'appli est cachée'); document.visibilityState = 'visible';
S._ctx.state = 'interrupted'; ok(!S.jouer('atoi'), 'son interrompu par le téléphone : pas de rattrapage');
S.composer = () => { throw new Error('panne'); }; S._ctx.state = 'running'; ok(S.jouer('atoi') === false, 'panne du son : le jeu continue');
ok(!S.jouer('') && !S.jouer(undefined), 'écran sans son');

// Chaque son demandé par un écran existe, et aucun ne dépend de la carte reçue.
const ecrans = fs.readdirSync(path.join(__dirname, '..', 'app', 'js', 'ecrans')).map((f) => lire('js/ecrans/' + f)).join('\n');
const demandes = (ecrans.match(/\bson: [^,]+,/g) || []);
ok(demandes.length >= 8, 'sons trouvés dans les écrans : ' + demandes.length);
demandes.forEach((d) => { ok(!/carte|\bimp\b|\.mot/.test(d.replace(/'cartes'/, '')), 'son lié à la carte : ' + d); (d.match(/'(\w+)'/g) || []).forEach((n) => ok(String(vrai).includes('nom === ' + n), 'son inconnu ' + n)); });
const carte = lire('js/ecrans/manche.js').split('Carte maintenue')[1];
ok(carte && !/App\.son|haptic/.test(carte), 'regarder sa carte ne fait ni son ni vibration');
ok(String(vrai).includes("nom === 'temps'") && S.TABLE.includes('temps'), 'fin du minuteur : son de table');
// Le roulement et l'arrivée du nom à l'écran vont ensemble.
const css = /--suspense: ([\d.]+)s/.exec(lire('css/style.css')); ok(css && +css[1] === S.SUSPENSE, 'même durée de suspense dans le son et dans l\'animation');
console.log(fails ? fails + ' échec(s)' : 'sons : tout est bon'); process.exit(fails ? 1 : 0);
