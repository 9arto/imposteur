// Tests de base : données gardées, nombres à la française, échappement. Lancer : node tests/base_test.js
const path = require('path');
const App = require(path.join(__dirname, 'load.js'))(['js/icons.js', 'js/storage.js', 'js/ui.js']);
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('ÉCHEC :', m); } };

// 1. Règle n° 1 : d'anciennes données passent par normalize() sans rien perdre.
const old = { nom: 'Papi', famille: ['Le chien', 3], reglages: { nb: 2, futur: 1 }, champInconnu: { garde: true } };
const n = App.db.normalize(JSON.parse(JSON.stringify(old)));
ok(n.nom === 'Papi' && n.famille.join() === 'Le chien' && n.reglages.nb === 2 && n.reglages.futur === 1, 'prénom, mots et réglages gardés');
ok(n.champInconnu && n.champInconnu.garde === true, 'champ inconnu gardé');
ok(n.schemaVersion === App.db.SCHEMA, 'numéro de schéma');
ok(JSON.stringify(App.db.normalize(n)) === JSON.stringify(n), 'normalize deux fois = même résultat');
ok(App.db.normalize(null).famille.length === 0 && App.db.normalize('n importe quoi').famille.length === 0, 'données absentes ou cassées');
ok(n.aide.vu === false && n.aide.manche === '', 'aide de départ proposée aux anciens téléphones');
const na = App.db.normalize({ aide: { vu: true, manche: 'ABCDE.1', futur: 2 } }).aide;
ok(Array.isArray(na.formes) && App.db.normalize({ aide: { formes: ['mime', 3] } }).aide.formes.join() === 'mime', 'façons de jouer découvertes : retenues');
ok(na.vu === true && na.manche === 'ABCDE.1' && na.futur === 2, 'aide déjà vue : retenue');
ok(['x', null, [1], 3].every((x) => App.db.normalize({ aide: x }).aide.vu === false), 'aide abîmée : remise à zéro');
ok(n.sons === true && App.db.normalize({ sons: false }).sons === false && App.db.normalize({ sons: 'x' }).sons === true, 'sons : oui par défaut, coupés si demandé');
// Palmarès : ajouté sans rien perdre, sans doublon, regroupé par prénom.
ok(Array.isArray(n.historique) && !n.historique.length, 'ancien téléphone : palmarès vide');
App.db.data = App.db.normalize(null);
const g = (le, j) => ({ le, g: 'qui', j });
ok(App.db.noter([g(1, [['Léa', 3], ['Tom', 1]])]) && !App.db.noter([g(1, [['Léa', 3]])]), 'une partie notée une seule fois');
App.db.noter([g(2, [['lea', 2], ['Tom', 5]])]);
const pl = App.db.palmares();
ok(pl.length === 2 && pl[0].nom === 'Tom' && pl[0].pts === 6 && pl[0].v === 1 && pl[1].nom === 'lea' && pl[1].pts === 5 && pl[1].n === 2, 'même prénom (accents, majuscules) = même personne : ' + JSON.stringify(pl));
App.db.data.effaceLe = 2; App.db.data.historique = [];
ok(!App.db.noter([g(2, [['Tom', 1]])]) && App.db.noter([g(3, [['Tom', 1]])]), 'après effacement, les anciennes parties ne reviennent pas');
// Questions maison et questions déjà posées : ajoutées sans rien perdre.
ok(Array.isArray(n.maison) && !n.maison.length && JSON.stringify(n.posees) === '{}', 'ancien téléphone : ni question maison ni question posée');
const nm = App.db.normalize({ famille: ['Chat'], maison: [{ j: 'qui', q: 'ronfle ?' }, 3], posees: { qui: [1] }, historique: [] });
ok(nm.maison.length === 1 && nm.posees.qui[0] === 1 && nm.famille[0] === 'Chat', 'questions maison et posées gardées');
// Données illisibles : mises de côté, pas écrasées.
App.db.load.call(App.db); // localStorage vide
ok(App.db.data.famille.length === 0, 'premier lancement');

// 2. Nombres tapés à la française.
ok(App.ui.num('1,25') === 1.25 && App.ui.num(' 80 ') === 80 && App.ui.num('') === null && App.ui.num('abc') === null, 'lecture des nombres');
ok(App.ui.fmtNum(1.25) === '1,25' && App.ui.fmtNum(2.5) === '2,5' && App.ui.fmtNum(1.239) === '1,24' && App.ui.fmtNum(null) === '–', 'affichage des nombres');

// 3. Échappement du texte de l'utilisateur.
ok(App.ui.esc('<img src=x onerror=alert(1)>') === '&lt;img src=x onerror=alert(1)&gt;', 'échappement HTML');

// 4. Export sans clé API.
App.db.data = App.db.normalize({ apiKey: 'secret' });
ok(!App.db.exportJSON().includes('secret'), 'export sans clé API');

// 4 bis. Panne : mémoire pleine. save() doit dire non, et les données d'avant rester lisibles.
App.db.data = App.db.normalize({ famille: ['Avant'] });
ok(App.db.save() === true, 'save() renvoie true quand c\'est enregistré');
const real = App.localStorage && App.localStorage.setItem;
ok(!!real, 'mémoire du bac à sable accessible');
if (real) {
  App.localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
  App.db.data.famille.push('Après');
  ok(App.db.save() === false, 'save() renvoie false quand la mémoire est pleine');
  App.localStorage.setItem = real;
  ok(App.db.load().famille.length === 1, 'données d\'avant intactes');
}

// 5. Version affichée dans l'appli = VERSION du service worker (sinon les téléphones restent sur l'ancienne).
const fs = require('fs');
const sw = fs.readFileSync(path.join(__dirname, '..', 'app', 'sw.js'), 'utf8').match(/const VERSION = '[^']*-v([\d.]+)'/);
const ap = fs.readFileSync(path.join(__dirname, '..', 'app', 'js', 'app.js'), 'utf8').match(/App\.VERSION = '([\d.]+)'/);
ok(sw && ap && sw[1] === ap[1], 'version identique dans sw.js et app.js : ' + (sw && sw[1]) + ' / ' + (ap && ap[1]));

// 6. Sécurité (CSP) : la règle est là, et rien dans le code ne la contourne (sinon le bouton ne marcherait pas sur l'iPhone).
const appDir = path.join(__dirname, '..', 'app');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (f === '_apercu') continue; if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(html|js)$/.test(f)) files.push(p); } })(appDir);
const src = files.map((p) => fs.readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, '')).join('\n'); // sans les commentaires
const html = fs.readFileSync(path.join(appDir, 'index.html'), 'utf8');
ok(/http-equiv="Content-Security-Policy"[^>]*script-src 'self';/.test(html) && !/unsafe-inline|unsafe-eval/.test(html), 'CSP stricte présente dans index.html');
ok(!/<script>/.test(html.replace(/<!--[\s\S]*?-->/g, '')), 'aucun script écrit dans le HTML');
const inl = src.match(/\son[a-z]+\s*=\s*["']/g);
ok(!inl, 'aucun onclick="…" (interdit par la CSP) : ' + (inl || []).join(' '));
const sty = src.match(/\sstyle\s*=\s*["\\]/g);
ok(!sty, 'aucun style="…" dans le HTML (utiliser une classe) : ' + (sty || []).length);
// Chaque data-act="nom" a son action enregistrée.
for (const m of new Set(Array.from(src.matchAll(/data-act="([a-zA-Z.]+)"|App\.B\('([a-zA-Z.]+)'/g)).map((x) => x[1] || x[2]))) {
  const esc = m.replace(/\./g, '\\.');
  ok(new RegExp("App\\.actions(\\['" + esc + "'\\]|\\." + esc + ")\\s*=").test(src), 'action enregistrée : ' + m);
}

// 7. Hors ligne : chaque fichier chargé par index.html est dans la liste du service worker, et existe.
const liste = fs.readFileSync(path.join(appDir, 'sw.js'), 'utf8');
for (const m of html.matchAll(/(?:src|href)="((?:js|css|icons)\/[^"]+)"/g)) ok(liste.includes("'" + m[1] + "'") && fs.existsSync(path.join(appDir, m[1])), 'fichier hors ligne : ' + m[1]);

console.log(fails ? fails + ' échec(s)' : 'base : tout est bon');
process.exitCode = fails ? 1 : 0;
