/* Ramdam — TU PRÉFÈRES ? : « la situation|un choix|l'autre choix », ou « un choix|l'autre choix » quand il n'y a rien à expliquer.
   À lire avant d'en ajouter : docs/QUESTIONS_CHARTE.md. Le même texte sert à « Que voterait Max ? » : ni « tu », ni « ton », ni accord au masculin ou au féminin.
   Un bon dilemme : chacun a un avis, les deux camps se défendent, et on a envie d'en parler après le vote.
   pref = pour tous ; prefFamille, prefAmis, prefCouple = sortent d'abord selon l'ambiance ; prefReveillon, prefFetes, prefEte, prefHalloween = s'ajoutent à leur date (table.SAISONS). */
(function (Q) {
  const mettre = (cle, t) => { Q[cle] = t.split('\n').map((x) => x.trim()).filter(Boolean); };

  mettre('pref', `
    Un portefeuille plein de billets, sans aucun nom dedans|Le rapporter|Le garder
    Un bouton donne un million, mais un inconnu perd son travail|Appuyer|Ne pas y toucher
    Une pilule efface le pire souvenir d'une vie|L'avaler|Garder ce souvenir
    Une machine offre un bonheur parfait, mais faux|Se brancher|Rester dans la vraie vie
    Un musée brûle, il reste une minute|Sauver le chat du gardien|Sauver le chef-d'œuvre
    Un don à offrir à un enfant qui naît|La gentillesse|L'intelligence
    Le serveur a oublié une bouteille sur l'addition|Le lui dire|Payer et filer
    Un ticket gagnant trouvé par terre|Chercher à qui il est|L'encaisser
    Revenir à ses dix ans en sachant déjà tout|Tout recommencer|Rester ici
    Un an sans téléphone contre 20 000 €|Accepter|Refuser
    Ne plus jamais travailler, mais vivre avec peu|Signer tout de suite|Continuer à travailler
    Un bouton supprime tous les réseaux sociaux|Appuyer|Les laisser
    Une voiture sans chauffeur, plus sûre que n'importe qui|Lâcher le volant|Garder le volant
    Une machine connaît le métier idéal de chacun|L'écouter|Choisir et se tromper
    Un film montre toute sa vie, moments gênants compris|Le regarder|Le détruire
    Lire dans les pensées, sans pouvoir l'arrêter|Prendre ce don|Surtout pas
    Une nouvelle vie ailleurs, avec un nouveau nom|Partir|Rester
    La banque verse deux fois la même somme|Le signaler|Attendre qu'elle réclame
    Un vase cassé dans un magasin, sans témoin|Aller le dire|Le reposer doucement
    Une coupe de cheveux catastrophique|Le dire au salon|Remercier et pleurer dehors
    Le plat du restaurant est raté|Le renvoyer|Dire que c'était très bon
    Quelqu'un double toute la file d'attente|Le dire tout haut|Soupirer très fort
    Un enfant hurle dans le train depuis une heure|En parler aux parents|Mettre un casque
    Quelqu'un vole une place de parking sous le nez|Descendre s'expliquer|Chercher plus loin
    Un voisin fait la fête un mardi à deux heures|Sonner chez lui|Mettre un oreiller sur la tête
    Une vieille dame a besoin d'aide, le train part|Aider et rater le train|Courir vers le train
    Un message anonyme promet un secret sur un proche|L'ouvrir|Le supprimer
    L'avion est trop plein : 600 € pour partir demain|Prendre l'argent|Partir maintenant
    Cloner un animal qu'on a adoré|Le cloner|Il était unique
    De la viande fabriquée en laboratoire|En manger sans souci|Jamais de la vie
    Le plus dur à pardonner|Un mensonge|Une absence
    Le pire défaut chez quelqu'un|La radinerie|La mauvaise foi
    Après une trahison|La vengeance parfaite|L'indifférence totale
    Ce qui compte à la fin d'une vie|Avoir tout osé|N'avoir blessé personne
    Le vrai luxe|Avoir du temps|Avoir de l'argent
    Un inconnu dit exactement ce qu'il pense, tout le temps|Du courage|De l'impolitesse
    Un salaire doublé, à dix mille kilomètres de tous|Faire ses valises|Refuser le poste
    Un génie accorde un seul vœu|La richesse|Ne plus jamais avoir peur
    Un voyage dans l'espace, retour dans dix ans|Embarquer|Regarder d'en bas
    Une découverte géniale, mais signée par quelqu'un d'autre|La donner au monde|La garder pour soi
    Un inconnu propose d'échanger sa vie, au hasard|Tenter|Garder la sienne
    Un sans-faute grâce à une erreur de correction|Le dire au prof|Garder la note
    La dernière part de gâteau|La prendre franchement|La proposer en priant pour un non
    Le chien ou le canapé neuf|Le chien monte dessus|Le chien reste par terre
    Tomber sur le journal intime d'un inconnu|Le lire en entier|Le refermer
    Avoir raison et se fâcher|Avoir tort et garder la paix
    Plaire à tout le monde|Compter énormément pour une personne
    Une vie calme, sans regrets|Une vie folle, pleine de regrets
    Beaucoup de talent et peu d'amis|Beaucoup d'amis et aucun talent
    Réussir tard|Réussir trop tôt
    Changer le passé une seule fois|Voir l'avenir une seule fois
    Tout le monde entend ses pensées une heure|Tout le monde lit ses messages une heure
    Ne plus pouvoir mentir|Ne plus savoir quand on nous ment
    Se faire trahir par un ami|Trahir un ami sans qu'il le sache
    Gagner un million aujourd'hui|En gagner deux dans dix ans
  `);

  mettre('prefFamille', `
    Un enfant découvre que le Père Noël n'existe pas|Avouer|Nier encore un an
    Un cadeau de famille affreux|Le revendre discrètement|Le garder par respect
    Deux cousins fâchés, un seul mariage|Inviter les deux|En inviter un seul
    Un enfant rapporte un mot de la maîtresse signé par lui-même|Punir|Rire en cachette
    Un ado rentre deux heures trop tard|Le punir|En parler le lendemain
    Lire les messages de son ado|Si on s'inquiète, oui|Jamais
    Un enfant ne finit pas son assiette|Il la finit|Il sort de table
    Le premier téléphone|En primaire|Pas avant le lycée
    Les petits jouent contre les grands|Les laisser gagner|Jouer pour de vrai
    Un secret de famille retrouvé dans une lettre|Tout raconter|Remettre la lettre à sa place
    La recette secrète de Mamie|La publier partout|La garder dans la famille
    La maison de famille coûte trop cher|La vendre|Se serrer la ceinture
    Un enfant veut arrêter le piano|Il finit l'année|Il arrête demain
    Un enfant veut quitter l'école pour devenir artiste|Le soutenir|Exiger un diplôme d'abord
    Vivre avec ses beaux-parents contre un loyer gratuit|Dire oui|Payer un loyer
    Un repas tourne à la dispute|Changer de sujet|Vider son sac
    Un proche demande une grosse somme à emprunter|Prêter|Refuser et l'assumer
    Une vérité gênante apprise sur un beau-frère|Le dire à la famille|N'en parler qu'à lui
    Le prénom choisi pour un bébé est ridicule|Le dire aux parents|Dire que c'est joli
    Les photos des enfants sur les réseaux|Pourquoi pas|Jamais
    Un enfant de cinq ans dit un gros mot parfait|Le reprendre|Éclater de rire
    Argent de poche|Contre des corvées|Sans condition
    Le téléphone à table|Interdit pour tous|Chacun fait comme il veut
    Un cousin s'invite pour une semaine|Ouvrir la porte|Inventer des travaux
    Un parent veut suivre son ado sur les réseaux|Accepter|Bloquer
    Un enfant dénonce la bêtise de son frère|Le remercier|Lui dire de ne pas rapporter
    Le vase de Mamie est cassé, elle n'a rien vu|Avouer|Recoller et se taire
    Dimanche en famille ou grasse matinée|Y aller chaque semaine|Une fois par mois suffit
    Le plat de Mamie est immangeable|Le dire avec douceur|En reprendre une part
    Partir en vacances avec toute la famille|Une maison pour tous|Chacun sa location
    Des parents qui disent tout à leurs enfants|Des parents qui gardent leurs secrets
    Une enfance très libre|Une enfance très encadrée
    Des parents très stricts|Des parents beaucoup trop cool
    Des parents ont un petit préféré|Ça arrive partout|Ça ne se fait pas
    Vivre tous dans la même rue|Se voir une fois par an, mais dix jours
    Dîner avec un ancêtre d'il y a deux cents ans|Dîner avec un descendant dans deux cents ans
    Hériter de la maison, avec les travaux|Hériter des souvenirs, sans la maison
    Une famille bruyante qui se dit tout|Une famille calme qui ne se dit rien
    Échanger sa vie avec le plus jeune de la table|Échanger sa vie avec le plus âgé de la table
    Avouer sa plus grosse bêtise d'enfance|Apprendre celle de ses parents
  `);

  mettre('prefAmis', `
    Un ami se fait tromper|Le lui dire|Ne pas s'en mêler
    Un ami épouse la mauvaise personne|Parler avant le mariage|Sourire sur les photos
    L'ex d'un ami envoie un message charmant|Répondre|Bloquer
    Un ami ne rembourse pas ses 200 €|Les réclamer|Garder l'ami, oublier l'argent
    Un ami oublie toujours sa carte au moment de payer|Le dire devant tous|Payer et noter dans un coin
    Un ami chante faux et veut passer à la télé|Lui dire la vérité|L'encourager
    Un ami demande un alibi pour une soirée|Mentir pour lui|Refuser
    Un ami se lance dans un projet voué à l'échec|Le prévenir|Le laisser essayer
    Deux amis se séparent|Choisir un camp|Garder les deux
    Les amis partent en week-end sans prévenir|En parler|Faire comme si de rien n'était
    Un téléphone déverrouillé oublié sur la table|Regarder|Le retourner
    Un ami raconte une histoire complètement fausse|Rétablir la vérité|Le laisser briller
    Un ami annule au dernier moment, encore|Lui dire ses quatre vérités|Ne plus l'inviter
    Un secret confié par un ami, mais très drôle|Le garder pour toujours|Le raconter sans le nom
    Le conjoint d'un ami est insupportable|Le dire à l'ami|Serrer les dents
    Un rendez-vous ennuyeux dès l'entrée|Partir avant le dessert|Rester par politesse
    Une photo de groupe où une seule personne est ratée|La publier|La supprimer
    Après trois rendez-vous, plus envie|Le dire en face|Ne plus répondre
    Un ami boit et veut conduire|Lui prendre les clés de force|Appeler un taxi en douce
    Un ami devient très riche|Il paie les tournées|On partage comme avant
    Tomber sous le charme de l'ex d'un ami|Foncer|S'interdire d'y penser
    Garder son ex dans la bande|Bien sûr|Très mauvaise idée
    Une amitié sans ambiguïté après une nuit ensemble|C'est possible|C'est fichu
    Le chef demande si un collègue a vraiment travaillé|Couvrir le collègue|Dire la vérité
    Un collègue vole une idée en réunion|Le dire devant tous|Régler ça en privé
    Une promotion, mais il faut diriger ses amis|Accepter|Refuser
    Se faire porter pâle pour un concert|Sans hésiter|Jamais de la vie
    Un collègue gagne plus pour le même travail|Demander une augmentation|Chercher ailleurs
    Un voyage entre amis|Tout le monde suit le programme|Chacun fait sa vie
    Un ami demande : « elle est comment, ma nouvelle coupe ? »|La vérité|Un beau mensonge
    Un ami franc qui blesse parfois|Un ami gentil qui ne dit jamais rien
    Un ami qui juge|Un ami qui répète
    Perdre son meilleur ami|Perdre tous les autres
    Montrer ses messages à toute la table|Montrer son historique de recherche
    Laisser la table écrire à son ex|Laisser la table écrire à son chef
    Se souvenir de toutes ses soirées|N'en garder que les bonnes
    Travailler avec toute la table|Habiter avec toute la table
    Entendre ce que les amis disent dans son dos|Leur dire tout ce qu'on pense d'eux
    La vie d'avant les téléphones|La vie avec les téléphones
    Un tatouage choisi par la table|Un an de célibat choisi par la table
    Un ami avoue une grosse dette de jeu|Lui prêter l'argent|Lui refuser et l'aider autrement
    Le meilleur ami et l'amour de sa vie se détestent|Les forcer à s'entendre|Les voir séparément
    Un ami raconte un secret du groupe à son conjoint|C'est normal en couple|C'est une trahison
    Un ami plagie son discours de témoin sur internet|Le dire aux mariés|Applaudir quand même
    Un ami sort avec quelqu'un de vingt ans de moins|Se réjouir|Lui dire son malaise
    L'ex d'un ami invite à son anniversaire|Y aller|Décliner par loyauté
    Une appli montre un ami en couple parmi les célibataires|Lui en parler d'abord|Prévenir son conjoint
    Un ami demande de noter son nouvel amour sur dix|Donner la vraie note|Dire dix sans réfléchir
    Gagner au loto avec un ticket offert par un ami|Partager moitié-moitié|Lui offrir un beau cadeau
    Un ami casse un objet précieux et ne dit rien|Le confronter|Attendre qu'il avoue
    Un ami lance une cagnotte pour un voyage de luxe|Participer|L'ignorer
    Être témoin de mariage alors qu'on n'y croit pas|Accepter|Refuser honnêtement
    Un ami propose de tout plaquer pour ouvrir un bar|Signer demain|Rester client
    Un vieil ami tient des propos insupportables|Couper les ponts|Rester et discuter
    Un ami est devenu célèbre et ne répond plus|Insister|Tourner la page
    Un message méchant sur soi, reçu par erreur|Répondre « je l'ai lu »|Faire semblant de rien
    Un ami vole un petit objet dans un magasin|Lui faire rapporter|Ça ne regarde que lui
    Un cambriolage parfait, sans victime, avec toute la bande|En être|Rester à la maison
    Dix ans de moins, mais sans aucun des amis actuels|Rajeunir|Garder la bande
    La même bande d'amis pour la vie|Une nouvelle bande tous les cinq ans
    Un an sans réseaux sociaux|Un an sans sorties
    Connaître la date de rupture de tous les couples|La garder pour soi|Ne jamais vouloir la savoir
    Un détecteur de mensonges posé sur la table|Jouer le jeu|Partir en courant
    Un chef généreux mais détestable|Un chef adorable mais radin
    Un métier passionnant payé 1 500 €|Un métier ennuyeux payé 5 000 €
    La semaine de quatre jours, mais dix heures par jour|Signer tout de suite|Garder cinq jours
    Un collègue part en vacances et ment sur un arrêt maladie|Se taire|En parler au chef
    Le grand amour à l'autre bout du monde|Tout quitter|Rester près des amis
    Un rendez-vous à l'aveugle organisé par la table|Accepter|Plutôt rester célibataire
    Payer sa part au premier rendez-vous|Toujours moitié-moitié|Celui qui invite paie
    Coucher le premier soir|Aucun problème|Mieux vaut attendre
    Redonner une chance à quelqu'un qui a trompé|Une seule fois|Jamais
    Lire toute la conversation des amis sans soi|Ouvrir|Effacer
    Une soirée filmée du début à la fin|La regarder ensemble|La détruire
    Revivre la meilleure soirée de sa vie|En vivre une nouvelle, au hasard
  `);

  mettre('prefCouple', `
    Un ex envoie un message la nuit|Le montrer à l'autre|N'en rien dire
    Un baiser échangé avec quelqu'un d'autre, une seule fois|L'avouer|Garder le secret
    Le code du téléphone de l'autre|On se le donne|Chacun le sien
    Fouiller dans le téléphone de l'autre|Si on a un doute, oui|Jamais
    L'infidélité, ça commence|Au premier message caché|Au premier baiser
    Rêver de quelqu'un d'autre|Le raconter au réveil|Garder ça pour soi
    Un fantasme jamais avoué|Le murmurer ce soir|Le garder secret
    Flirter un peu, sans aller plus loin|Sans gravité|Déjà trop
    L'autre part travailler un an à l'étranger|Tout quitter pour suivre|S'aimer à distance
    Une dispute à minuit|En parler jusqu'au bout|Dormir et voir demain
    Après une grosse dispute|Se réconcilier sous la couette|Se réconcilier avec des mots
    L'argent du couple|Un seul compte|Chacun le sien
    L'autre offre une tenue affreuse|La porter une fois|Le dire tout de suite
    Des vacances l'un sans l'autre|C'est sain|C'est non
    Dîner en tête à tête avec un ex|Aucun problème|Hors de question
    Quelqu'un drague l'autre en pleine soirée|S'en amuser|Aller marquer sa place
    Une nuit blanche, un seul programme|Se parler jusqu'à l'aube|Ne presque pas parler
    La passion ou la tendresse, s'il faut choisir|La passion|La tendresse
    L'autre grossit le nombre de ses conquêtes|Le savoir|Ne jamais le savoir
    Le conjoint et la famille se détestent|Défendre le conjoint|Rester neutre
    Le premier « je t'aime » arrive trop tôt|Le dire aussi|Dire « merci »
    Séduire à nouveau, comme au premier soir|Avec un regard|Avec des mots
    Un scénario pour pimenter la soirée|Deux inconnus dans un bar|Un rendez-vous les yeux bandés
    Un massage, mais un seul en reçoit|Le recevoir|Le donner
    Un désir soudain au mauvais moment|S'éclipser cinq minutes|Faire monter l'attente
    Dormir chacun dans sa chambre|Une bonne idée|Le début de la fin
    Une ancienne lettre d'amour d'un ex|La jeter|La garder dans une boîte
    L'autre ment sur un détail sans importance|Le relever|Laisser passer
    Un couple se dit tout|Oui, même ce qui fâche|Non, il faut du mystère
    Refaire toute l'histoire depuis le début|À l'identique|En changeant une chose
    Un couple qui se dispute et rit beaucoup|Un couple calme qui rit moins
    Se sentir désirable chaque jour|Se sentir en sécurité chaque jour
    Un amour fou de deux ans|Un amour tranquille de cinquante ans
    Aimer un peu plus que l'autre|Recevoir un peu plus d'amour que l'autre
    Un long baiser en public|Une main qui s'égare sous la table
    Prendre les commandes|Se laisser faire
    Des soirées toujours surprenantes|Des habitudes à deux, bien à soi
    Lire les vieux messages de l'autre à ses ex|Lui faire lire les siens
    Une semaine sans aucun baiser|Une semaine sans se parler
    La jalousie qui prouve qu'on tient à l'autre|La confiance totale, même trop
  `);

  mettre('prefReveillon', `
    Un ex appelle à minuit pile|Décrocher|Laisser sonner
    Une invitation bien plus drôle arrive à 20 heures|Rester fidèle au plan|Changer de fête
    Le téléphone, au moment des douze coups|Filmer pour s'en souvenir|Le laisser dans sa poche
    Quelqu'un arrive les mains vides au réveillon|Lui faire une remarque|Ne rien dire
    Un bouton pour rejouer toute l'année|Appuyer|Passer à la suite
    Un message de réconciliation à écrire avant minuit|L'envoyer|Attendre que l'autre le fasse
    Une résolution dite devant tous, avec un gage à la clé|S'engager|Garder ça pour soi
    Le voisin se plaint du bruit à 23 h 50|L'inviter à boire un verre|Baisser le son
    Le premier invité part à 0 h 10|Il a bien raison|C'est un abandon
    Un vœu qui se réalise, mais que tout le monde entend|Le dire|S'en passer
    Garder tout de l'année passée|N'en garder que le meilleur mois
    Tenir une seule résolution|En réaliser une à la place de quelqu'un
  `);

  mettre('prefFetes', `
    Un cadeau reçu fait double emploi|Le dire|Le revendre en silence
    Un cadeau offert se retrouve sur un site de vente|En parler|Le racheter pour rire
    Dire la vérité sur le Père Noël|Quand l'enfant demande|Quand il devine tout seul
    Noël avec sa famille ou sa belle-famille|Un an sur deux|Toujours les deux, en courant
    Des cadeaux pour les adultes aussi|Oui, pour tous|Seulement pour les enfants
    Un invité n'a rien apporté pour les enfants|Le couvrir|Le laisser s'expliquer
    Un Noël sans cadeaux, mais tous ensemble|Dire oui|Dire non
    Une liste précise, avec les liens|Une vraie surprise, tant pis si elle est ratée
  `);

  mettre('prefEte', `
    Une serviette réserve un transat vide depuis l'aube|La déplacer|La respecter
    Le voisin de plage met sa musique à fond|Aller lui parler|Déménager sa serviette
    Un message du chef en pleines vacances|Répondre|L'ignorer jusqu'au retour
    La location ne ressemble pas aux photos|Faire un scandale|Faire avec
    Un inconnu demande de surveiller ses affaires|Accepter|Inventer une excuse
    Un plat bizarre offert par des gens adorables|Tout manger|Le glisser au chien
    Partir trois mois avec un sac à dos|Partir dix jours dans un palace
    Des vacances sans aucune photo|Des vacances où tout est filmé
  `);

  mettre('prefHalloween', `
    Une maison de rêve à moitié prix, mais hantée|L'acheter|Fuir
    Un bruit dans la cave à trois heures|Descendre voir|Fermer la porte à clé
    Une planche pour appeler les esprits|Essayer|Hors de question
    Un enfant sans déguisement sonne pour des bonbons|Lui en donner|Lui demander un effort
    Un fantôme propose de tout dire sur la famille|L'écouter|Lui claquer la porte
    Une voyante connaît toute la vérité sur l'avenir|Entrer|Passer son chemin
    Vivre la nuit comme un vampire, sans vieillir|Garder le soleil et les rides
    Un mois dans un château hanté pour 5 000 €|Accepter|Refuser
  `);
})(window.App.QUESTIONS);
