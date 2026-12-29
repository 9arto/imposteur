/* Ramdam — Questions personnelles de chaque mode (Couple, Amis, Famille). Elles sortent AVANT les questions générales (table.piocherSoir).
   Règles : du vécu à deux ou en groupe, qui fait raconter un souvenir ; jamais de méchanceté, rien d'explicite, ni politique ni religion. */
(function (Q) {
  Q.persoQui = {
    couple: [
      'a fait le premier pas entre nous ?', 'se souvient le mieux de notre premier rendez-vous ?', 'a su le plus tôt que c\'était sérieux ?', 'était le plus stressé à notre première rencontre ?',
      'revient le premier après une dispute ?', 'dit « ça va » alors que ça ne va pas ?', 'pense le plus souvent à l\'autre dans la journée ?', 'a le plus changé grâce à l\'autre ?',
      'a le plus peur de perdre l\'autre ?', 'devine ce que l\'autre pense sans un mot ?', 'fait le plus de compromis ?', 'garde les petits souvenirs de nous deux ?',
      'a une chose qu\'il n\'a jamais osé dire à l\'autre ?', 'vole la couverture puis fait comme si de rien n\'était ?', 'réclame le plus de câlins ?', 'fait rire l\'autre quand tout va mal ?',
      'a le plus besoin de moments seul ?', 'se vexe en premier pendant un jeu à deux ?', 'raconte nos histoires en les arrangeant ?', 'ressemble de plus en plus à ses parents à la maison ?',
      'oserait tout quitter pour suivre l\'autre ?', 'pense déjà à notre vie dans vingt ans ?', 'fait la tête quand l\'autre rentre tard sans prévenir ?', 'a le plus souvent raison, même si l\'autre refuse de l\'admettre ?'
    ],
    amis: [
      'connaît le plus de secrets sur les autres ?', 'appellerait-on en pleine nuit en cas de gros problème ?', 'a le plus changé depuis qu\'on se connaît ?', 'ressort toujours la même vieille anecdote ?',
      'a la pire histoire d\'amour à raconter ?', 'disparaît dès qu\'il est en couple ?', 'organise tout et râle que personne n\'aide ?', 'a la dette la plus vieille envers quelqu\'un ici ?',
      'a déjà menti à quelqu\'un du groupe pour rester au lit ?', 'finit la soirée à refaire sa vie avec un inconnu ?', 'se souvient de notre toute première rencontre ?', 'lit les messages du groupe sans jamais répondre ?',
      'défendrait un ami même quand il a tort ?', 'serait témoin au mariage de tout le monde ?', 'a le plus gros dossier en photo sur quelqu\'un d\'ici ?', 'a déjà craqué pour la même personne qu\'un autre ici ?',
      'cache le mieux quand ça ne va pas ?', 'partirait vivre loin sans prévenir personne ?', 'dit la vérité même quand personne ne la demande ?', 'a le plus de chances de nous présenter quelqu\'un d\'improbable ?'
    ],
    famille: [
      'était le plus difficile quand il était petit ?', 'a fait la plus grosse bêtise d\'enfance ?', 'connaît toutes les histoires de la famille ?', 'ressemble le plus à un grand-parent ?',
      'a été le chouchou, même si personne ne l\'avoue ?', 'garde les vieilles photos et les dessins d\'enfants ?', 'prend des nouvelles de tout le monde ?', 'raconte à chaque repas le même souvenir de vacances ?',
      'a hérité du caractère le plus têtu ?', 'cuisine comme on le faisait avant ?', 'réconcilie tout le monde après une dispute ?', 'fait semblant d\'aimer un cadeau sans que ça se voie ?',
      'sait ce que les autres cachent avant qu\'ils le disent ?', 'a changé de vie le plus courageusement ?', 'viendrait chercher n\'importe qui à trois heures du matin ?', 'dit « de mon temps » le plus souvent ?',
      'avait le look le plus étonnant à 16 ans ?', 'reste à table le plus longtemps pour discuter ?', 'donne les conseils qu\'on finit par suivre ?', 'manque le plus quand il n\'est pas là ?'
    ]
  };
  Q.persoConnais = {
    couple: [
      'Ce que {n} préfère chez l\'autre ?|Son humour|Sa douceur|Son regard|Sa franchise', 'Le plus beau moment à deux, pour {n} ?|La rencontre|Un voyage|Un soir ordinaire|Il reste à venir',
      '{n} se sent aimé quand l\'autre…|Le dit|Le montre|Prend du temps|Fait un cadeau', 'Ce qui manque le plus à {n} en ce moment ?|Du temps à deux|Des sorties|Du calme|De la surprise',
      'Après une dispute, {n} a besoin…|D\'un câlin|D\'en parler|D\'être seul|D\'un fou rire', 'La plus grande peur de {n} pour vous deux ?|La routine|La distance|Le manque d\'argent|Ne plus se parler',
      'Au premier rendez-vous, {n} a pensé…|C\'est la bonne|À voir|Quel stress|Pas gagné', 'Le défaut de l\'autre que {n} supporte le moins ?|Le retard|Le désordre|Le téléphone|La mauvaise foi',
      'Dans dix ans, {n} vous voit…|Au même endroit|À la campagne|Au bord de la mer|En grand voyage', 'La surprise qui ferait fondre {n} ?|Un week-end|Une lettre|Un dîner maison|Une fête',
      'Quand {n} est jaloux…|Ça se voit|Ça se tait|Ça plaisante|Jamais jaloux', 'Qui décide vraiment, d\'après {n} ?|Moi|L\'autre|Les deux|Ça dépend du sujet',
      'La soirée préférée de {n} avec l\'autre ?|Canapé et film|Restaurant|Sortie entre amis|Cuisiner ensemble', 'Ce que {n} n\'ose pas demander ?|Plus d\'attention|Plus de liberté|Un grand projet|Rien, tout est dit',
      'Le mot d\'amour que {n} préfère ?|Je t\'aime|Tu me manques|Je suis fier de toi|Rentre vite', '{n} referait le même premier pas ?|Sans hésiter|Plus vite|Autrement|Laisserait l\'autre faire',
      'Le geste du quotidien qui touche {n} ?|Un café préparé|Un message|Une corvée faite|Un baiser en partant', 'Si l\'autre part une semaine, {n}…|Appelle chaque soir|Profite au calme|Compte les jours|Voit ses amis',
      'Ce qui a plu en premier à {n} chez l\'autre ?|Le sourire|La voix|L\'humour|L\'assurance', 'La petite manie de l\'autre que {n} adore en secret ?|Sa façon de rire|Ses expressions|Comme il dort|Ses obsessions',
      'Pour {n}, le moment où tout a basculé ?|Un regard|Une discussion|Un baiser|Une galère à deux', 'Quand {n} a le cafard, l\'autre doit…|Écouter|Faire rire|Serrer fort|Laisser tranquille',
      'Le plus difficile pour {n} dans la vie à deux ?|Les corvées|L\'argent|Les familles|Les horaires', '{n} préfère qu\'on lui dise…|Tu es beau à voir|Tu as eu raison|J\'ai besoin de toi|Merci pour tout',
      'Le voyage à deux dont rêve {n} ?|Îles au soleil|Grand Nord|Grande ville|Road trip', 'Si l\'autre oublie une date importante, {n}…|Fait la tête|En rit|Le rappelle avant|Oublie aussi',
      'Ce que {n} voudrait refaire avec l\'autre ?|Le premier voyage|Le premier baiser|Une soirée folle|L\'emménagement', 'Au réveil, {n} a envie…|D\'un câlin|De silence|De parler|De son téléphone',
      'Le sacrifice que {n} a fait pour vous ?|Du temps|Un lieu|Des habitudes|Aucun, c\'est naturel', 'Quand {n} pense à l\'avenir à deux…|Impatient|Serein|Un peu inquiet|Au jour le jour',
      '{n} et les surprises de l\'autre :|Les adore|Les devine|Les redoute|En voudrait plus', 'La chanson qui vous ressemble, pour {n} ?|Romantique|Dansante|Un vieux tube|On n\'en a pas',
      'Ce que les amis disent de vous, selon {n} ?|Inséparables|Explosifs|Très différents|Un vieux couple'
    ],
    amis: [
      'Ce que {n} attend d\'un ami ?|La franchise|La présence|Le rire|La discrétion', 'La plus grande peur de {n} ?|Finir seul|Rater sa vie|La maladie|Perdre ses proches',
      'Quand ça ne va pas, {n}…|Appelle un ami|Se renferme|Sort faire la fête|Fait du sport', '{n} regrette le plus…|Des études|Une histoire d\'amour|Un voyage raté|Rien du tout',
      'Le rêve secret de {n} ?|Changer de métier|Partir loin|Fonder une famille|Devenir connu', 'Un ami trahit {n}. Ensuite ?|C\'est fini|Explication|Pardon rapide|Vengeance douce',
      'Ce qui rend {n} le plus fier ?|Son travail|Ses proches|Son caractère|Une épreuve passée', 'En soirée, au fond, {n} préfère…|Parler à deux|Faire le show|Danser|Rentrer tôt',
      'Si {n} avait une année libre ?|Tour du monde|Projet à soi|Profiter des proches|Ne rien faire', 'Prêter de l\'argent à un ami, pour {n} ?|Sans hésiter|Avec une date|Seulement peu|Jamais',
      'Ce que les autres croient à tort sur {n} ?|Très sûr de soi|Sans soucis|Froid|Toujours partant', 'Le moment dont {n} a le plus honte ?|Une soirée|Un message envoyé|Une chute|Une coupe de cheveux',
      '{n} envie le plus, chez ses amis…|Leur couple|Leur métier|Leur liberté|Leur calme', 'Pour se confier, {n} choisit…|En voiture|Tard le soir|Par message|Jamais vraiment',
      'Ce qui peut fâcher {n} pour de bon ?|Le mensonge|La moquerie|L\'oubli|La radinerie', 'Dans le groupe, {n} se sent plutôt…|Le moteur|Le confident|Le clown|L\'observateur',
      'Ce que {n} referait sans hésiter ?|Un grand départ|Une rupture|Une folie de jeunesse|Un choix d\'études', 'Le vrai luxe pour {n} ?|Du temps|De l\'argent|La santé|La tranquillité',
      'Le plus grand défaut que {n} avoue ?|La paresse|La susceptibilité|Le retard|La franchise', 'En amitié, {n} ne supporte pas…|Être oublié|Être jugé|Être utilisé|Être comparé',
      'Le message que {n} hésite à envoyer ?|À un ex|À un ami perdu|À la famille|Au travail', 'Ce qui fait pleurer {n} ?|Un film|Une chanson|Un adieu|La fatigue',
      '{n} à 20 ans, c\'était plutôt…|Timide|Fêtard|Studieux|Rebelle', 'La qualité que {n} cherche chez les gens ?|L\'humour|La loyauté|La simplicité|L\'audace',
      'Quand {n} tombe amoureux…|Le dit à tous|Le cache bien|Disparaît|Demande conseil', 'Un service que {n} refuserait à un ami ?|Déménager|Mentir pour lui|Héberger un mois|Aucun',
      'Ce que {n} voudrait changer chez soi ?|La confiance|La patience|L\'organisation|Rien de grave', 'La nuit, {n} repense surtout…|Au travail|À l\'amour|À la famille|À de vieilles gaffes',
      'Le compliment qui touche {n} ?|Sur son physique|Sur son travail|Sur son cœur|Sur son humour', 'Le groupe se sépare. {n}…|Relance tout le monde|Garde un ou deux|Attend|Se refait des amis'
    ],
    famille: [
      'Le meilleur souvenir d\'enfance de {n} ?|Les vacances|Les fêtes|Les grands-parents|Les bêtises', 'Petit, {n} voulait devenir…|Vétérinaire|Artiste|Pompier ou pilote|Maîtresse ou maître',
      'Le plat de famille préféré de {n} ?|Un gâteau|Un plat mijoté|Les crêpes|Le repas de fête', 'Ce que {n} voudrait transmettre ?|La gentillesse|Le courage|Les recettes|L\'humour',
      'À l\'école, {n} était plutôt…|Sage|Bavard|Rêveur|Turbulent', 'Ce qui rend {n} le plus heureux ?|Tous réunis|Des nouvelles|Un coup de main|Du calme',
      'La grande fierté de {n} ?|Ses enfants|Son travail|Sa maison|Son parcours', 'Si {n} revivait un âge ?|L\'enfance|Vingt ans|Trente ans|Maintenant, très bien',
      'Face à un souci de famille, {n}…|Agit tout de suite|Écoute|S\'inquiète la nuit|Dédramatise', 'La tradition à garder, pour {n} ?|Le repas de fête|Les cadeaux|Les jeux|Les photos',
      'Le voyage en famille rêvé par {n} ?|La mer|La montagne|Un pays lointain|La maison suffit', 'Ce que {n} a appris de ses parents ?|Travailler dur|Partager|Se débrouiller|Rire de tout',
      'Le surnom ou souvenir qui gêne {n} ?|Un surnom|Une photo|Une bêtise|Un vieux look', 'Petit, qu\'est-ce qui faisait peur à {n} ?|Le noir|Les chiens|L\'école|Rien du tout',
      'La personne de la famille que {n} appelle ?|Un parent|Un frère ou sœur|Un grand-parent|Un cousin', 'Ce que {n} regrette de ne pas avoir appris ?|Une recette|Un instrument|Une langue|Le bricolage',
      'La punition que {n} connaissait le mieux ?|La chambre|Plus de télé|La grosse voix|Jamais puni', 'Ce que {n} aime le plus aux réunions ?|Le repas|Les discussions|Les enfants|Le départ',
      'L\'objet de famille que {n} garderait ?|Les photos|Un bijou|Un meuble|Un carnet de recettes', 'Ce qui a le plus marqué la vie de {n} ?|Une naissance|Un départ|Une rencontre|Un métier',
      'De qui {n} tient son caractère ?|Sa mère|Son père|Un grand-parent|De personne', 'Le moment de vie le plus fort de {n} ?|Un mariage|Une naissance|Un diplôme|Un voyage',
      'Ce que {n} faisait en cachette, enfant ?|Manger des bonbons|Lire tard|Sortir|Fouiller', 'Enfant, {n} se disputait surtout pour…|La télé|La place|Les jouets|La salle de bain',
      'Le bruit ou l\'odeur d\'enfance de {n} ?|La cuisine|Le jardin|La mer|La maison des aînés', 'Ce que {n} voudrait dire plus souvent ?|Je t\'aime|Merci|Pardon|Viens me voir',
      'Le premier métier ou petit boulot de {n} ?|Vente|Restauration|Travaux des champs|Bureau ou atelier', 'Quand la famille se dispute, {n}…|Calme le jeu|Donne son avis|Se tait|Change de sujet',
      'Ce que {n} trouve dur à comprendre ?|Les écrans|La mode|La musique|Les horaires des autres', 'Le souvenir que {n} revivrait demain ?|Un Noël d\'enfance|Des vacances|Un mariage|Une naissance'
    ]
  };
  Q.persoOnde = {
    couple: [
      'Preuve d\'amour|Geste banal', 'On en rit|On en reparlera', 'Jamais sans toi|Fais-le sans moi', 'Romantique|Gênant', 'Petit oubli|Drame à la maison', 'Ça me fait fondre|Ça me crispe',
      'Secret gardé|À se dire ce soir', 'Cadeau du cœur|Cadeau de dernière minute', 'Comme au début|Vieux couple', 'Notre meilleur souvenir|À oublier', 'Jalousie mignonne|Jalousie pénible', 'Projet pour demain|Rêve lointain'
    ],
    amis: [
      'Vrai ami|Simple connaissance', 'On en rit encore|Sujet interdit', 'Secret bien gardé|Déjà tout le groupe sait', 'Excuse crédible|Mensonge énorme', 'Soirée mythique|Soirée à oublier',
      'Service normal|Abus d\'amitié', 'Bonne idée à 2 h|Regret à 9 h', 'Pardonnable|Fin de l\'amitié', 'Digne du groupe|Honte du groupe', 'Il faut le dire|Mieux vaut se taire'
    ],
    famille: [
      'Tradition sacrée|On peut s\'en passer', 'Souvenir tendre|Souvenir de honte', 'Bêtise pardonnée|Encore reprochée', 'Recette de famille|Plat raté', 'Conseil à suivre|Conseil à oublier',
      'Vacances de rêve|Vacances galère', 'Très de notre famille|Pas du tout nous', 'Cadeau gardé à vie|Cadeau au grenier', 'Vie d\'enfant facile|Vie d\'enfant sévère', 'Sujet de table|Sujet à éviter'
    ]
  };
  Q.persoDebat = {
    couple: [
      'On devrait avoir une soirée à deux chaque semaine, sans écran.|Pour|Contre', 'Dire un mensonge pour ne pas blesser l\'autre, c\'est acceptable.|Pour|Contre',
      'L\'amour, ça se voit dans les gestes plus que dans les mots.|Les gestes|Les mots', 'Tu préfères : revivre notre rencontre ou voir notre futur ?|La rencontre|Le futur',
      'Chacun devrait garder son jardin secret.|Pour|Contre', 'Une dispute de temps en temps, c\'est bon signe.|Pour|Contre',
      'Tu préfères : déménager pour l\'autre ou vivre un an à distance ?|Déménager|La distance', 'On se connaît mieux après un voyage qu\'après un an ensemble.|Pour|Contre'
    ],
    amis: [
      'Il faut prévenir un ami que son couple va dans le mur.|Pour|Contre', 'Tu préfères : un ami très franc ou un ami très doux ?|Franc|Doux',
      'Entre amis, on peut tout se dire.|Pour|Contre', 'Un ami qui annule trois fois, on arrête de l\'inviter.|Pour|Contre',
      'Travailler avec ses amis, c\'est une bonne idée.|Pour|Contre', 'Tu préfères : connaître tous les secrets du groupe ou aucun ?|Tous|Aucun'
    ],
    famille: [
      'On élevait mieux les enfants avant.|Pour|Contre', 'Les grands-parents ont le droit de gâter sans limite.|Pour|Contre',
      'L\'aîné a la vie plus dure que le dernier.|Pour|Contre', 'On devrait se réunir en famille au moins une fois par mois.|Pour|Contre',
      'Tu préfères : revivre ton enfance ou voir tes petits-enfants grands ?|L\'enfance|L\'avenir', 'Il faut finir son assiette, comme avant.|Pour|Contre'
    ]
  };
})(window.App.QUESTIONS);
