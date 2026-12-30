#!/bin/bash
# Toutes les vérifications avant publication, en une seule commande : bash tools/verifs.sh
# Si seuls des mots ou des questions ont changé : bash tools/verifs.sh mots (suites et syntaxe seulement).
# Les suites puis les deux parties filmées tournent en même temps. Les pannes passent ensuite,
# l'une après l'autre et seules : un Mac chargé donne de faux soucis (voir docs/VERIFS.md).
cd "$(dirname "$0")/.." || exit 1
# Verrou commun à toutes les applis : un seul contrôle à la fois sur le Mac (le même que dans le skill appli-iphone, outils/verifs.sh).
# Déjà posé par ce même processus si le script commun nous a lancé ; repris tout seul si son propriétaire est arrêté.
VERROU="${VERROU:-/private/tmp/verifs-appli.verrou}"; ATTENTE_MAX="${ATTENTE_MAX:-480}"; attendu=0
a_moi() { [ "$(tr -d ' ' <"$VERROU" 2>/dev/null)" = "$$" ]; }
until a_moi || shlock -f "$VERROU" -p $$; do
  [ $attendu -eq 0 ] && echo "Un autre contrôle tourne déjà sur ce Mac : j'attends mon tour."
  [ $attendu -ge "$ATTENTE_MAX" ] && { echo "NON LANCÉ : un autre contrôle occupe le Mac depuis plus de $((ATTENTE_MAX / 60)) min. Relancer plus tard."; exit 3; }
  sleep 3; attendu=$((attendu + 3))
done
trap 'a_moi && rm -f "$VERROU"' EXIT
[ $attendu -eq 0 ] || echo "attente : ${attendu} s"

L="$(mktemp -d)"; SECONDS=0

# Rien ne doit rester bloqué en silence : au-delà de N secondes, le programme est arrêté et compté en échec.
limite() { perl -e '$t=shift; $p=fork; if(!$p){setpgrp; exec @ARGV; exit 127} $stop=sub{kill "KILL",-$p; print "ARRÊTÉ : plus de $t s\n"; exit 124}; $SIG{$_}=$stop for qw(ALRM TERM INT HUP); alarm $t; waitpid $p,0; exit($? & 127 ? 1 : $? >> 8)' "$@"; }

# Mode rapide : refusé si l'appli diffère de la version publiée ailleurs que dans les mots, les questions et le numéro de version.
if [ "$1" = mots ]; then
  git rev-parse -q --verify origin/main >/dev/null || { echo "Mode rapide impossible : version publiée inconnue."; exit 1; }
  autres="$( { git diff --name-only origin/main -- app; git ls-files --others --exclude-standard -- app; } | grep -vE '^app/(js/jeu/(mots|questions|questions_plus|questions_perso|questions_encore|questions_lot[0-9]+)\.js|sw\.js|js/app\.js)$')"
  lignes="$(git diff -U0 origin/main -- app/sw.js app/js/app.js | grep -E '^[+-]' | grep -vE "^(\+\+\+|---)|^[+-](const VERSION = 'imposteur-v|App\.VERSION = ')")"
  if [ -n "$autres$lignes" ]; then echo "Mode rapide refusé, autre chose a changé : lancer bash tools/verifs.sh"; printf '%s\n' "$autres" "$lignes"; exit 1; fi
fi

pids=()
for t in tests/*_test.js; do limite 180 node "$t" >"$L/$(basename "$t" .js).log" 2>&1 & pids+=("$!:$(basename "$t" .js)"); done
{ echo app/sw.js; find app/js tests tools -name '*.js'; } | xargs -P 3 -I{} sh -c 'node --check "$1" || echo "ÉCHEC syntaxe $1" >>"$2/echecs"' _ {} "$L"
for p in "${pids[@]}"; do wait "${p%%:*}" || { echo "ÉCHEC ${p#*:}" >>"$L/echecs"; }; done
echo "suites et syntaxe : ${SECONDS} s"
if [ "$1" = mots ]; then
  if [ -s "$L/echecs" ]; then cat "$L/echecs"; echo "journaux : $L"; exit 1; fi
  echo "tout est bon (mode rapide : parties filmées et pannes non relancées)"; exit 0
fi

limite 600 node tools/ecrans.js webkit petit clair joueurs=12 proche >"$L/ecrans1.log" 2>&1 & e1=$!
limite 600 node tools/ecrans.js chromium grand sombre joueurs=5 >"$L/ecrans2.log" 2>&1 & e2=$!
wait $e1 || echo "ÉCHEC écrans webkit" >>"$L/echecs"
wait $e2 || echo "ÉCHEC écrans chromium" >>"$L/echecs"
for f in "$L"/ecrans?.log; do r="$(tail -n1 "$f")"; echo "$r"; case "$r" in *" 0 alerte"*) ;; *) echo "ÉCHEC écrans, voir $f" >>"$L/echecs" ;; esac; done

# Soirée avec les autres jeux (à deux, dont « Tu me connais ? », puis à 5) : aucun texte brut à l'écran (voir controle.js).
limite 600 node tools/soiree.js webkit joueurs=2 >"$L/soiree1.log" 2>&1 & s1=$!
limite 600 node tools/soiree.js chromium joueurs=5 nouveaux sombre >"$L/soiree2.log" 2>&1 & s2=$!
wait $s1 || echo "ÉCHEC soirée à deux, voir $L/soiree1.log" >>"$L/echecs"
wait $s2 || echo "ÉCHEC soirée à 5, voir $L/soiree2.log" >>"$L/echecs"
for f in "$L"/soiree?.log; do tail -n1 "$f"; done

for m in webkit chromium; do
  limite 600 node tools/pannes.js $m >"$L/pannes-$m.log" 2>&1
  r="$(tail -n1 "$L/pannes-$m.log")"; echo "$r"
  case "$r" in *" 0 avec souci"*) ;; *) echo "ÉCHEC pannes $m, voir $L/pannes-$m.log" >>"$L/echecs" ;; esac
done

echo "durée totale : ${SECONDS} s (journaux : $L)"
if [ -s "$L/echecs" ]; then cat "$L/echecs"; exit 1; fi
echo "tout est bon"
