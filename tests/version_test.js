// Mise à jour forcée : un téléphone en retard sur l'organisateur se recharge, une seule fois.
const assert = require('assert'), fs = require('fs');
global.window = global;
const memoire = {};
global.sessionStorage = { getItem: (k) => memoire[k] || null, setItem: (k, v) => { memoire[k] = v; } };
global.App = { VERSION: '0.18.3', actions: {} };
eval(fs.readFileSync(__dirname + '/../app/js/update.js', 'utf8'));
let n = 0; App.update.apply = () => { n++; };
const s = (v) => App.update.suivre(JSON.stringify({ v }));
s('0.18.3'); s('0.18.2'); s('0.9.9'); s(undefined); s('abc'); App.update.suivre('{'); assert.strictEqual(n, 0);
s('0.18.10'); s('0.18.10'); assert.strictEqual(n, 1);
s('0.19.0'); assert.strictEqual(n, 2);
console.log('version : OK');
