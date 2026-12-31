# Charte des questions

But : faire rire et **faire raconter**. Une bonne question provoque « oh, tu te souviens quand… ».

## Règles
1. **Une situation précise, pas une généralité.** Un objet, un lieu, une heure, une phrase entre guillemets.
2. **Un vrai choix.** En débat, les deux camps se défendent. Éviter Pour / Contre : écrire les deux réponses.
3. **Quatre réponses vraiment différentes** à « Tu me connais ? », dont une drôle. Pas de « oui, non, parfois, jamais ».
4. **Varier les tournures** : pas plus d'une question sur cinq en « a le plus » ou « le mieux ».
5. **Compris à 10 ans comme à 70 ans**, sauf en Couple et Amis.
6. **Pas d'accord avec {n}** : l'appli ne sait pas si c'est un homme ou une femme.
7. **Pas de redite** : chercher le mot-clé dans les fichiers `questions*.js` ; `node tests/redites_test.js tout` montre aussi les ressemblances moyennes, à relire.
8. **Court** : limites dans `tests/longueurs_test.js`.

## Interdits
- Poids, régime, physique, argent réel de quelqu'un, qui a le mieux réussi.
- Deuil, maladie, désir ou projet d'enfant, rupture douloureuse, violence, même « d'autrefois ».
- Politique, religion, sexe explicite, expressions visant un peuple ou un groupe.
- Une question dont la réponse désigne un souffre-douleur. On taquine une manie, jamais une personne.

## Ton par thème
| Thème | Ton | Matière |
|---|---|---|
| Réveillon | festif, complice | minuit, buffet, vœux, résolutions, l'année passée |
| Famille | tendre, taquin | repas, voiture, manies, transmission, bêtises d'enfance |
| Couple | complice, doux | quotidien à deux, petites négociations, débuts |
| Amis | plus piquant | soirées, messages, retards, week-ends, dossiers |
| Boulot | moqueur envers le bureau | réunions, café, mails, pots de départ |
| Souvenirs | nostalgique, concret | école, chambre, premiers appareils, vacances |
| Fêtes | chaleureux | sapin, cadeaux, cuisine, invités |
| Été | léger | plage, valise, route, barbecue |
| Halloween | peur pour rire | déguisements, films, bruits dans la maison |
| Anniversaire | festif | gâteau, surprise, cadeaux, âge avec humour |

## « Tu préfères ? » (`app/js/jeu/questions_pref.js`)
Un cas de conscience ou un vrai désaccord, pas un petit choix rigolo : on doit avoir envie d'en parler après le vote. Au besoin, une mise en situation devant (`situation|choix A|choix B`, 62 signes au plus). Deux choix qui coupent la table en deux, 48 signes au plus chacun, à l'infinitif ou sans verbe. Ni « tu », ni « ton », ni accord : le même texte sert à « Que voterait Max ? ». Comparer avec Le Débat, qui a déjà des « Tu préfères ».

## Exemples
| À éviter | Mieux |
|---|---|
| a le caractère le plus têtu ? | refuserait le GPS et nous ferait visiter trois villages ? |
| fait toujours trop à manger ? | dit « il n'y a presque rien » devant un repas pour vingt ? |
| La saison préférée de {n} ? | {n} casse un verre chez des amis : l'avoue, le cache, accuse le chat, en rachète six |
| Les bonnes résolutions ne servent à rien. Pour / Contre | Résolution ratée le 3 janvier : on recommence, ou l'an prochain ? |

## « Tu me connais ? » : erreurs déjà faites, à ne pas refaire (29/12/2026, remarques de Jérémy en jouant)
| Problème vu | Règle |
|---|---|
| La personne concernée lisait son propre prénom (« … à Jérémy ? ») | Chaque question s'écrit deux fois : avec {n}, et en « tu » dans `app/js/jeu/questions_tu.js` |
| « l'autre » au lieu du prénom | Dans ce jeu à deux, écrire {m} (« l'autre » est aussi remplacé à l'écran) |
| Question sans contexte (« referait le même premier pas ? ») | Elle se lit seule : avec qui, de quoi, à quel moment. Jamais « cette histoire », « vous », « au départ » sans le dire |
| Réponses accordées à « il » après « tu » (« Tu… Crie ») | Réponses à la 3e personne : les réécrire en « tu » |
| Couple trop sage | Couple : aussi de l'intime (désir doux, séduction, gestes, aveux), jamais de sexe explicite |

Avant de livrer : lire la question **des deux côtés** (la personne concernée et l'autre), comme à l'écran.

