/* Ramdam — LES QUESTIONS des jeux. Convenables pour toute la famille. On peut en ajouter ou en retirer librement :
   qui : suite de « Qui de nous… » ; onde : « un bout|l'autre bout » ; connais : « question|réponse|réponse|réponse|réponse » ({n} = le prénom de la personne). */
window.App = window.App || {};
App.QUESTIONS = {
  qui: [
    'arriverait en retard à son propre mariage ?', 'survivrait le plus longtemps sur une île déserte ?', 'parlerait à un inconnu dans l\'ascenseur ?', 'finirait la bûche en cachette ?',
    'pleure devant les films ?', 'pourrait devenir célèbre par accident ?', 'répond aux messages trois jours après ?', 'gagnerait à la loterie et perdrait le ticket ?',
    'rigole au pire moment ?', 'ferait le tour du monde sur un coup de tête ?', 'serait le meilleur espion ?', 'se ferait démasquer en premier dans un braquage ?',
    'adopterait dix chats ?', 'chante faux avec le plus de conviction ?', 'achète des choses inutiles en promotion ?', 'dort n\'importe où ?',
    'négocierait le prix d\'une baguette ?', 'se perdrait avec un GPS ?', 'ferait un discours sans l\'avoir préparé ?', 'triche aux jeux de société ?',
    'est de mauvaise foi quand la partie est perdue ?', 'a le plus de vieilles choses dans ses placards ?', 'tiendrait une semaine sans téléphone ?', 'ne tiendrait pas une heure sans téléphone ?',
    'garderait un secret jusqu\'au bout ?', 'vendrait un secret contre une part de gâteau ?', 'ferait le meilleur chef dans un film catastrophe ?', 'crierait le plus fort dans une maison hantée ?',
    'mettrait le feu à la cuisine en faisant des pâtes ?', 'pourrait manger le même plat toute l\'année ?', 'commande toujours le plat de son voisin ?', 'a déjà fait semblant d\'aimer un cadeau ?',
    'offre les meilleurs cadeaux ?', 'ferait un excellent président ?', 'ferait un président catastrophique ?', 'danserait en premier à un mariage ?',
    'danserait en dernier à un mariage ?', 'partirait en vacances avec la plus grosse valise ?', 'oublierait sa valise ?', 'se dispute avec les objets ?',
    'connaît les potins de tout le monde ?', 'aurait dû naître à une autre époque ?', 'raconte toujours la même histoire ?', 'raconte la fin des films ?',
    's\'endort avant la fin du film ?', 'gagnerait un concours de grimaces ?', 'ferait le meilleur complice pour une bêtise ?', 'a fait le plus de bêtises dans son enfance ?',
    'ferait rire un garde royal ?', 'se plaint du froid en plein été ?', 'prend toute la couette ?', 'serait encore debout à l\'aube ?',
    'ira au lit juste après minuit ?', 'lâchera ses bonnes résolutions en premier ?', 'tiendra ses bonnes résolutions toute l\'année ?', 'pourrait vivre dans une cabane au fond des bois ?',
    'répare tout avec du ruban adhésif ?', 'lit la notice avant de monter un meuble ?', 'a toujours raison, même quand c\'est faux ?', 'donnerait son dernier carré de chocolat ?'
  ],
  onde: [
    'Froid|Chaud', 'Ennuyeux|Passionnant', 'Facile à faire|Difficile à faire', 'Mauvais cadeau|Super cadeau', 'Calme|Bruyant', 'Bon marché|Hors de prix', 'Sans danger|Très dangereux', 'Ringard|À la mode',
    'Petit|Immense', 'Inutile|Indispensable', 'Mou|Dur', 'Lent|Rapide', 'Plat du quotidien|Plat de fête', 'Mauvais pour la santé|Bon pour la santé', 'Sent mauvais|Sent bon', 'Méchant|Gentil',
    'Pour les enfants|Pour les adultes', 'Triste|Joyeux', 'Rare|Banal', 'Moche|Magnifique', 'Vite oublié|Inoubliable', 'Léger|Lourd', 'Sucré|Salé', 'Sale|Propre',
    'Ne fait pas peur|Terrifiant', 'Facile à écrire|Difficile à écrire', 'Romantique|Pas romantique du tout', 'Sérieux|Ridicule', 'Pire métier|Métier de rêve', 'Vacances ratées|Vacances parfaites', 'Animal nul|Animal génial', 'Se mange avec les doigts|Se mange avec des couverts',
    'Ancien|Moderne', 'Fragile|Incassable', 'Reposant|Épuisant', 'Pas drôle|Hilarant', 'Mauvaise habitude|Bonne habitude', 'Superpouvoir inutile|Superpouvoir génial', 'On en parle à table|Sujet à éviter à table', 'Petite bêtise|Énorme bêtise',
    'Le matin|Le soir', 'Pour une personne|Pour un groupe', 'Sous-coté|Surcoté', 'Film à fuir|Chef-d\'œuvre', 'Gros effort|Sans effort', 'Sent l\'hiver|Sent l\'été', 'Se garde un jour|Se garde toute la vie', 'Discret|Voyant'
  ],
  connais: [
    'Après une sale journée, il faut à {n}…|Un bon plat|Un câlin|La paix|En parler pendant une heure', 'Le week-end parfait de {n} ?|Ne rien faire|Partir quelque part|Voir du monde|Finir un projet', 'Une araignée dans la chambre. {n}…|S\'en occupe calmement|Crie|Appelle à l\'aide|Déménage', '{n} gagne un million. Premier achat ?|Une maison|Un voyage|Une voiture|Rien, tout à la banque',
    'Ce qui agace le plus {n} ?|Le bruit|Le retard|Le désordre|Qu\'on lui coupe la parole', 'Le petit déjeuner de {n} ?|Sucré|Salé|Juste un café|Rien du tout', 'En vacances, {n} préfère…|La plage|La montagne|Une grande ville|Rester à la maison', 'Le superpouvoir de {n} ?|Voler|Être invisible|Lire les pensées|Arrêter le temps',
    'Au restaurant, {n}…|Prend toujours la même chose|Goûte la nouveauté|Met une heure à choisir|Pique dans l\'assiette d\'à côté', 'Le talent caché de {n} ?|La cuisine|La danse|L\'organisation|La mauvaise foi', 'Pendant un film, {n}…|S\'endort|Commente tout|Regarde son téléphone|Ne dit pas un mot', '{n} se fâche. Et après ?|Boude|S\'explique tout de suite|Fait une blague|Oublie en cinq minutes',
    'Le plat que {n} mangerait tous les jours ?|Pâtes|Pizza|Fromage|Chocolat', 'Ce que {n} emporterait sur une île déserte ?|Son téléphone|Un bon livre|Un oreiller|De quoi manger', 'La saison de {n} ?|Printemps|Été|Automne|Hiver', '{n} au volant ?|Calme|Râle|Chante|Préfère se laisser conduire',
    'Le pire cadeau pour {n} ?|Un vêtement|Un objet de cuisine|Un abonnement au sport|Une surprise devant tout le monde', 'Le cadeau préféré de {n} ?|Un voyage|Un objet utile|Quelque chose fait main|Un bon repas', 'À une fête, {n}…|Danse|Discute dans la cuisine|S\'occupe de la musique|Regarde l\'heure', 'La corvée que {n} déteste le plus ?|La vaisselle|Le ménage|Le linge|Les courses',
    'Le réveil sonne. {n}…|Se lève aussitôt|Repousse une fois|Repousse cinq fois|Ne l\'entend pas', '{n} a une heure de libre. C\'est pour…|Dormir|Les écrans|Bouger|Ranger', 'L\'animal qui ressemble à {n} ?|Le chat|Le chien|L\'ours|L\'écureuil', 'Devant un meuble à monter, {n}…|Lit la notice|Improvise|Laisse quelqu\'un d\'autre faire|Finit avec trois vis en trop',
    'Le plus grand luxe pour {n} ?|Du temps|Du silence|Un massage|Quelqu\'un qui cuisine', 'Ce que {n} regarde en premier chez quelqu\'un ?|Les yeux|Le sourire|Les mains|Les chaussures', '{n} devient célèbre grâce à…|Une chanson|Une invention|Un scandale|Une vidéo ratée', 'La cachette de {n} pour un trésor ?|Un placard|Le jardin|La banque|Tellement bien qu\'on ne le retrouvera pas',
    'Pour s\'excuser, {n}…|Le dit clairement|Cuisine quelque chose|Fait comme si de rien n\'était|Attend que l\'autre commence', 'Le compliment préféré de {n} ?|Qu\'est-ce qu\'on rit avec toi|Quelle intelligence !|Tu as bon goût|On peut compter sur toi', '{n} change de vie. Pour faire quoi ?|Ouvrir un restaurant|Vivre à la campagne|Partir à l\'étranger|Rien, tout va bien', 'Le péché mignon de {n} ?|Grignoter|Acheter en ligne|Traîner au lit|Les potins',
    'Un an sans… Le plus dur pour {n} ?|Musique|Sucre|Internet|Voyages', 'Ce que {n} perd le plus souvent ?|Ses clés|Son téléphone|Patience|Jamais rien', 'La soirée idéale à deux pour {n} ?|Un restaurant|Un film sous le plaid|Une sortie improvisée|Un jeu', 'Dans un film d\'horreur, {n}…|Meurt en premier|Survit|Est le coupable|Part dès le début',
    'Il pleut toute la journée. {n}…|Sort quand même|Reste sous la couette|Cuisine|Tourne en rond', 'Le souvenir que {n} préfère garder ?|Des photos|Des billets et tickets|Des objets|Tout dans la tête', '{n} fait les courses. Résultat ?|Pile la liste|Le double de la liste|La liste oubliée|Que des choses à grignoter', 'Ce que {n} ferait en premier avec une machine à voyager dans le temps ?|Voir le futur|Revoir son enfance|Voir les dinosaures|Corriger une bêtise'
  ],

  /* Téléphone dessiné : phrases toutes prêtes (bouton « Donne-moi une idée », ou à la place d'une phrase manquante). */
  dessin: [
    'Un chat qui conduit un tracteur', 'Mamie fait du ski', 'Une girafe dans un ascenseur', 'Un cochon qui prend son bain', 'Le père Noël coincé dans la cheminée', 'Un éléphant sur un vélo',
    'Une baleine qui mange une pizza', 'Un fantôme qui a peur du noir', 'Un pingouin à la plage', 'Un ours qui se brosse les dents', 'Une vache sur la Lune', 'Un escargot qui fait la course',
    'Un robot qui passe l\'aspirateur', 'Papi au concert de rock', 'Une licorne chez le dentiste', 'Un dragon qui souffle ses bougies', 'Une souris qui poursuit un chat', 'Un pirate qui a le mal de mer',
    'Un canard sous la pluie avec un parapluie', 'Un lion chez le coiffeur', 'Un bonhomme de neige qui bronze', 'Un poisson qui apprend à voler', 'Un chien qui promène son maître', 'Une sorcière en panne de balai',
    'Un vampire qui boit un jus de tomate', 'Un loup déguisé en mouton', 'Une tortue sur un skateboard', 'Un extraterrestre au supermarché', 'Un crocodile qui se fait masser', 'Un roi qui épluche des patates',
    'Un hérisson qui fait éclater des ballons', 'Une poule qui pond un œuf géant', 'Un singe qui répare une voiture', 'Un mariage sous la mer', 'Un cheval en talons hauts', 'Un gâteau plus grand que la maison',
    'Un kangourou facteur', 'Un chevalier qui a perdu sa clé', 'Une fourmi qui soulève un camion', 'Un renard qui joue du piano', 'Une mouche dans la soupe', 'Une dispute pour la télécommande',
    'Un bébé qui conduit un bus', 'Un cactus qui veut un câlin', 'Un éléphant caché derrière un arbre', 'Une chaussette perdue dans l\'espace', 'Un poulpe qui joue de la batterie', 'Un yéti dans un jacuzzi',
    'Un hamster qui soulève des haltères', 'Un magicien qui rate son tour', 'Une grenouille au restaurant', 'Un dinosaure à l\'école', 'Un réveil qui sonne trop tôt', 'Un voleur qui oublie son sac',
    'Une fusée en forme de carotte', 'Un surfeur poursuivi par un requin', 'Une statue qui éternue', 'Un chat qui regarde un film d\'horreur', 'Une course de caddies', 'Un hibou qui a sommeil',
    'Un camping sous l\'orage', 'Un sapin de Noël qui s\'enfuit', 'Un ogre qui fait un régime', 'Un astronaute qui tond la pelouse', 'Une abeille qui déteste les fleurs', 'Un tango entre deux flamants roses',
    'Un barbecue au pôle Nord', 'Un avion conduit par des moutons', 'Un gorille qui tricote', 'Une moto tirée par des escargots', 'Un bouchon de champagne qui casse la fenêtre', 'Un karaoké qui tourne mal'
  ]
};
