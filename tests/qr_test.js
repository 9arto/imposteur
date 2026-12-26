// QR code d'invitation. Ces 5 dessins ont été relus sans erreur le 26/12/2026 par le lecteur de QR d'Apple ; le test vérifie qu'ils ne changent plus.
// Si App.qr est modifié : relire les nouveaux dessins avec un vrai lecteur avant de changer les empreintes. Lancer : node tests/qr_test.js
const path = require('path'), crypto = require('crypto');
const App = require(path.join(__dirname, 'load.js'))(['js/jeu/qr.js']);
let fails = 0;
[['https://9arto.github.io/imposteur/#p=ABCDE', 'efd62d8bd40f6b581d24e4e67e3c439f1caac403'],
  ['https://9arto.github.io/imposteur/#p=Z9K2M', '148745fd1298c3d05529d702d73c44d6103c48a9'],
  ['http://192.168.1.25:8123/#p=H7QWX', '91b849f71816de78fa19b6e885ff2f4f02acbd93'],
  ['Papi', 'b57b983a1f3789f41a5fdf0fa9fcb35bd1ffb775'],
  ['x'.repeat(150), '317e2540eb3f5f3f0fe6c6a101bc0df15388558d']
].forEach(([t, h]) => { const m = App.qr.matrice(t).map((l) => l.join('')).join(''); if (crypto.createHash('sha1').update(m).digest('hex') !== h) { fails++; console.log('ÉCHEC : QR de', t.slice(0, 50)); } });
console.log(fails ? fails + ' échec(s)' : 'QR codes : tout est bon'); process.exit(fails ? 1 : 0);
