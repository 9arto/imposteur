#!/bin/bash
# Toutes les vérifications avant publication, en une seule commande : bash tools/verifs.sh
# Si seuls des mots ou des questions ont changé : bash tools/verifs.sh mots (suites et syntaxe seulement).
# Les suites puis les deux parties filmées tournent en même temps. Les pannes passent ensuite,
# l'une après l'autre et seules : un Mac chargé donne de faux soucis (voir docs/VERIFS.md).
cd "$(dirname "$0")/.." || exit 1
L="$(mktemp -d)"; SECONDS=0

# Mode rapide : refusé si l'appli diffère de la version publiée ailleurs que dans les mots, les questions et le numéro de version.
if [ "$1" = mots ]; then
  git rev-parse -q --verify origin/main >/dev/null || { echo "Mode rapide impossible : version publiée inconnue."; exit 1; }
  autres="$( { git diff --name-only origin/main -- app; git ls-files --others --exclude-standard -- app; } | grep -vE '^app/(js/jeu/(mots|questions|questions_plus|questions_perso|questions_encore|questions_lot[0-9]+)\.js|sw\.js|js/app\.js)$')"
  lignes="$(git diff -U0 origin/main -- app/sw.js app/js/app.js | grep -E '^[+-]' | grep -vE "^(\+\+\+|---)|^[+-](const VERSION = 'imposteur-v|App\.VERSION = ')")"
  if [ -n "$autres$lignes" ]; then echo "Mode rapide refusé, autre chose a changé : lancer bash tools/verifs.sh"; printf '%s\n' "$autres" "$lignes"; exit 1; fi
fi

pids=()
for t in tests/*_test.js; do node "$t" >"$L/$(basename "$t" .js).log" 2>&1 & pids+=("$!:$(basename "$t" .js)"); done
{ echo app/sw.js; find app/js tests tools -name '*.js'; } | xargs -P 3 -I{} sh -c 'node --check "$1" || echo "ÉCHEC syntaxe $1" >>"$2/echecs"' _ {} "$L"
for p in "${pids[@]}"; do wait "${p%%:*}" || { echo "ÉCHEC ${p#*:}" >>"$L/echecs"; }; done
echo "suites et syntaxe : ${SECONDS} s"
if [ "$1" = mots ]; then
  if [ -s "$L/echecs" ]; then cat "$L/echecs"; echo "journaux : $L"; exit 1; fi
  echo "tout est bon (mode rapide : parties filmées et pannes non relancées)"; exit 0
fi

node tools/ecrans.js webkit petit clair joueurs=12 proche >"$L/ecrans1.log" 2>&1 & e1=$!
node tools/ecrans.js chromium grand sombre joueurs=5 >"$L/ecrans2.log" 2>&1 & e2=$!
wait $e1 || echo "ÉCHEC écrans webkit" >>"$L/echecs"
wait $e2 || echo "ÉCHEC écrans chromium" >>"$L/echecs"
for f in "$L"/ecrans?.log; do r="$(tail -n1 "$f")"; echo "$r"; case "$r" in *" 0 alerte"*) ;; *) echo "ÉCHEC écrans, voir $f" >>"$L/echecs" ;; esac; done

for m in webkit chromium; do
  node tools/pannes.js $m >"$L/pannes-$m.log" 2>&1
  r="$(tail -n1 "$L/pannes-$m.log")"; echo "$r"
  case "$r" in *" 0 avec souci"*) ;; *) echo "ÉCHEC pannes $m, voir $L/pannes-$m.log" >>"$L/echecs" ;; esac
done

echo "durée totale : ${SECONDS} s (journaux : $L)"
if [ -s "$L/echecs" ]; then cat "$L/echecs"; exit 1; fi
echo "tout est bon"
