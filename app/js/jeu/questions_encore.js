/* Ramdam — LE GRAND STOCK, pour enchaîner les parties sans redite. Une ligne = une entrée ; les champs sont séparés par « | ».
   Ce qui existe déjà n'est pas ajouté deux fois. Mêmes règles que les autres listes : tout public, rien de vexant, ni politique ni religion. */
(function (Q) {
  const L = (t) => t.split('\n').map((x) => x.trim()).filter(Boolean);
  const ajouter = (liste, texte, deja) => L(texte).forEach((x) => { if (!deja.has(x)) { deja.add(x); liste.push(x); } });
  const tout = (jeu) => new Set([].concat(...Object.values(Q.paquets).map((p) => p[jeu]), ...Object.values(jeu === 'qui' ? Q.persoQui : Q.persoDebat)));
  const vusQui = tout('qui'), vusDebat = tout('debat');
  const qui = (th, t) => ajouter(Q.paquets[th].qui, t, vusQui);
  const debat = (th, t) => ajouter(Q.paquets[th].debat, t.split('\n').map((x) => (x.trim() && x.split('|').length === 1 ? x.trim() + '|Pour|Contre' : x)).join('\n'), vusDebat);

  /* ---------- Qui de nous… ---------- */
  qui('couple', `
    dirait oui à un week-end surprise sans poser de question ?
    fait semblant d'écouter en regardant son téléphone ?
    se lève pour vérifier que la porte est fermée ?
    promet de ranger « tout à l'heure » ?
    a les pieds glacés au lit ?
    choisit le film puis s'endort devant ?
    goûte dans l'assiette de l'autre sans demander ?
    garde une vieille affaire que l'autre veut jeter ?
    dépense le plus en petits achats discrets ?
    conduit pendant que l'autre commente ?
    met le plus de temps à se préparer ?
    répond « comme tu veux » puis n'est pas d'accord ?
    retient les prénoms des amis de l'autre ?
    ferait un gâteau raté avec beaucoup d'amour ?
    appelle ses parents devant une panne ?
    propose un animal de plus à la maison ?
    danse dans la cuisine sans prévenir ?
    organise les vacances à la minute ?
    perd les clés et accuse l'autre ?`);
  qui('amis', `
    a le plus d'applications de rencontre dans son passé ?
    raconte sa vie au chauffeur de taxi ?
    arrive les mains vides et repart avec les restes ?
    a déjà dormi habillé après une fête ?
    a le plus de photos floues de nos soirées ?
    dit « je suis en route » depuis son canapé ?
    tenterait un saut en parachute sur un pari ?
    connaît tous les potins avant tout le monde ?
    négocie même à la boulangerie ?
    a un talent caché parfaitement inutile ?
    se ferait virer d'un karaoké ?
    pleure de rire à ses propres blagues ?
    commande toujours la même chose ?
    finirait ami avec son contrôleur ?
    a déjà oublié où était garée sa voiture ?
    lancerait une entreprise impossible ?
    change de coupe de cheveux après chaque rupture ?`);
  qui('reveillon', `
    tiendra le moins longtemps après minuit ?
    a la résolution la plus improbable pour l'an prochain ?
    lancera la chenille ?
    ratera le décompte ?
    mangera encore à trois heures du matin ?
    enverra le même message de vœux à tout le monde ?`);
  qui('boulot', `
    ferait une sieste au bureau sans se faire prendre ?
    répond à ses mails en vacances ?
    a le bureau le plus en désordre ?
    deviendrait chef et changerait complètement ?
    arrive toujours à la réunion avec un café ?
    dit « on en reparle » pour ne jamais en reparler ?
    organiserait le pot de départ ?
    a déjà envoyé un mail au mauvais destinataire ?
    pourrait tout plaquer pour ouvrir un gîte ?
    connaît la machine à café mieux que son métier ?`);
  qui('souvenirs', `
    faisait semblant d'être malade avant un contrôle ?
    a gardé son doudou le plus longtemps ?
    se perdait dans les magasins étant petit ?
    avait le plus mauvais goût en musique ?
    a cassé quelque chose sans jamais l'avouer ?
    était le clown de la classe ?
    collectionnait les objets les plus bizarres ?
    a eu le premier amoureux ?
    écrivait un journal intime ?`);
  qui('fetes', `
    ouvre ses cadeaux avec le plus de soin ?
    commence les courses de Noël le 24 ?
    met un pull de fête toute la journée ?
    mange les chocolats du calendrier d'avance ?
    chante les chansons de Noël dès novembre ?
    a cru le plus longtemps au Père Noël ?
    fait la sieste après la bûche ?
    décore le plus la maison ?`);
  qui('ete', `
    revient avec un coup de soleil ?
    oublie la crème puis la réclame à tout le monde ?
    remplit la valise trois fois trop ?
    se perd en randonnée ?
    ramène du sable jusque dans son lit ?
    fait la sieste à l'ombre tout l'après-midi ?
    gagnerait un concours de châteaux de sable ?`);
  qui('halloween', `
    crierait devant une fausse araignée ?
    passerait la nuit dans une maison hantée ?
    a le déguisement le plus bricolé ?
    mangerait tous les bonbons avant les enfants ?
    regarde un film d'horreur entre ses doigts ?
    se cache pour faire peur aux autres ?
    entend des bruits bizarres la nuit ?
    survivrait le dernier dans un film d'épouvante ?`);
  qui('anniversaire', `
    oublie les anniversaires sans son téléphone ?
    fait semblant de ne pas vouloir de fête ?
    prend deux parts de gâteau ?
    chante le plus fort la chanson d'anniversaire ?
    offre toujours un cadeau fait maison ?
    cache le plus mal une surprise ?
    a fêté l'anniversaire le plus mémorable ?
    souffle les bougies à la place des autres ?`);

  /* ---------- Le Débat ---------- */
  debat('couple', `
    Il faut connaître le code du téléphone de l'autre.
    Les petits gestes comptent plus que les grands cadeaux.
    On peut dormir dans deux chambres et s'aimer très fort.
    Tu préfères : un dîner aux chandelles ou une soirée plateau télé ?|Chandelles|Plateau
    Chacun doit avoir des sorties sans l'autre.
    Il vaut mieux régler une dispute tout de suite.|Tout de suite|Demain
    Les opposés s'attirent vraiment.
    Tu préfères : des mots doux tous les jours ou une grande surprise par an ?|Les mots|La surprise
    On peut tout pardonner par amour.
    Un couple doit avoir des projets pour durer.
    Les surnoms en public, c'est permis.
    Il faut présenter ses comptes à l'autre.`);
  debat('amis', `
    Partir en vacances entre amis, ça casse des amitiés.
    Un vrai ami dit ce qui fâche.
    On peut avoir un meilleur ami à tout âge.
    Tu préfères : une grande bande ou trois amis sûrs ?|La bande|Les trois
    Prêter sa voiture à un ami, c'est normal.
    Il faut répondre à un message dans la journée.
    Une amitié à distance tient aussi bien.
    Arriver en retard entre amis, ce n'est pas grave.
    Tu préfères : une soirée chez quelqu'un ou dehors ?|Chez quelqu'un|Dehors
    On ne sort jamais avec l'ex d'un ami.
    Offrir de l'argent en cadeau, c'est très bien.
    Les amis d'enfance restent les meilleurs.`);
  debat('famille', `
    Tu préfères : un repas de fête à la maison ou au restaurant ?|Maison|Restaurant
    Les enfants devraient choisir le menu une fois par semaine.
    C'est au plus jeune de débarrasser.
    Tu préfères : des vacances toute la famille ou en petit comité ?|Tous|Petit comité
    Les bulletins de notes d'autrefois, on peut les ressortir.
    Les jeux de société finissent toujours en dispute.
    On apprend plus des grands-parents que de l'école.
    Tu préfères : une grande maison de famille ou des voyages ?|La maison|Les voyages
    Ranger sa chambre, ça ne sert à rien si on la referme.`);
  debat('reveillon', `
    Le réveillon doit se fêter jusqu'au petit matin.
    Tu préfères : un réveillon déguisé ou très chic ?|Déguisé|Chic
    Il faut des feux d'artifice à minuit.
    Le repas du réveillon est trop long.
    Tu préfères : danser toute la nuit ou jouer toute la nuit ?|Danser|Jouer
    Les messages de vœux peuvent attendre fin janvier.`);
  debat('boulot', `
    Le télétravail vaut mieux que le bureau.
    Tu préfères : un métier passion mal payé ou l'inverse ?|La passion|Le salaire
    On peut être ami avec son chef.
    La pause café fait partie du travail.
    Une réunion devrait durer dix minutes au plus.
    Tu préfères : commencer à 6 h ou finir à 21 h ?|Tôt|Tard`);
  debat('souvenirs', `
    L'enfance d'avant était plus libre.
    Les dessins animés d'avant étaient meilleurs.
    Il faut garder ses vieux jouets.
    La colonie de vacances, c'est un souvenir à vivre.`);
  debat('fetes', `
    On peut mettre le sapin dès novembre.
    Tu préfères : dinde ou repas original à Noël ?|Dinde|Original
    Les cadeaux doivent rester une surprise.
    La galette se mange aussi en février.
    Ouvrir les cadeaux le soir vaut mieux que le matin.|Le soir|Le matin
    Le calendrier de l'Avent, c'est aussi pour les adultes.`);
  debat('ete', `
    Tu préfères : camping ou hôtel ?|Camping|Hôtel
    Le barbecue est une affaire de spécialiste.
    Les vacances sans programme sont les meilleures.
    Lire à la plage, c'est mieux que se baigner.`);
  debat('halloween', `
    Halloween est aussi une fête pour les adultes.
    Tu préfères : sorcière ou fantôme ?|Sorcière|Fantôme
    Les films d'horreur sont amusants.
    La soupe de potiron vaut les bonbons.
    Faire peur aux autres, c'est de bonne guerre.`);
  debat('anniversaire', `
    Une fête surprise, c'est toujours une bonne idée.
    Il faut fêter tous les anniversaires en grand.
    On devrait cacher son âge après quarante ans.
    Le cadeau compte plus que la fête.|Le cadeau|La fête`);

  /* ---------- Même longueur d'onde ---------- */
  const vusOnde = new Set([].concat(Q.onde, ...Object.values(Q.persoOnde)));
  ajouter(Q.onde, `
    Légume triste|Légume de fête
    Film pour enfants|Film qui fait peur
    Petit plaisir|Grand luxe
    Utile à la maison|Gadget au placard
    Se mange chaud|Se mange froid
    Vieux comme le monde|Dernier cri
    Animal mignon|Animal inquiétant
    Métier tranquille|Métier stressant
    Facile à cuisiner|Plat de chef
    Musique pour dormir|Musique pour danser
    Habit du dimanche|Habit de jardin
    Bruit agréable|Bruit insupportable
    Sport de paresseux|Sport extrême
    Dessert léger|Dessert qui cale
    Invention inutile|Invention géniale
    Qu'on prête volontiers|Qu'on ne prête jamais
    Se fait en silence|Se fait en chantant
    Mode réussie|Mode à oublier
    Petite peur|Grosse frayeur
    Courage|Pure folie
    Politesse|Excès de politesse
    Ville calme|Ville qui ne dort pas
    Odeur d'enfance|Odeur d'hôpital
    Qu'on garde|Qu'on jette
    Surestimé|Sous-estimé
    Se rate souvent|Toujours réussi
    Démodé|Indémodable
    Héros|Méchant
    Matin difficile|Matin parfait
    Secret sans importance|Secret énorme
    Fait grandir|Fait retomber en enfance
    Un peu salé|Vraiment sucré
    Temps de canapé|Temps de sortie
    Objet de riche|Objet de tous les jours
    Talent utile|Talent pour épater`, vusOnde);
  const onde = { Reveillon: ['Plat de fête|Plat de tous les jours', 'Minuit réussi|Minuit raté', ],
    Ete: ['Baignade idéale|Eau glacée', 'Valise légère|Déménagement', 'Plage de rêve|Plage bondée', 'Glace classique|Glace bizarre', 'Coup de chaud|Petite brise'],
    Halloween: ['Bonbon adoré|Bonbon détesté', 'Maison accueillante|Maison hantée', 'Petit frisson|Cauchemar', 'Citrouille ratée|Œuvre d\'art'],
    Anniversaire: ['Fête intime|Fête géante', 'Gâteau maison|Pièce montée', 'Cadeau attendu|Vraie surprise', 'Âge qu\'on crie|Âge qu\'on cache', 'Discours court|Discours sans fin'] };
  Object.keys(onde).forEach((k) => { Q['onde' + k].push(...onde[k].filter((x) => Q['onde' + k].indexOf(x) < 0)); });

  /* ---------- Petit bac ---------- */
  const vusBac = new Set(Q.bac);
  ajouter(Q.bac, `
    Arbre ou fleur
    Couleur
    Capitale
    Fromage
    Légume
    Fruit
    Dessert
    Objet rond
    Objet en bois
    Chose qui vole
    Chose qui roule
    Chose qui brille
    Chose verte
    Chose jaune
    Chose froide
    Chose chaude
    Chose molle
    Chose qui pique
    Animal de la ferme
    Animal marin
    Oiseau
    Insecte
    Dans la salle de bain
    Dans la chambre
    Dans le garage
    Au supermarché
    Au restaurant
    À la montagne
    À la piscine
    En pique-nique
    Au camping
    Héros de fiction
    Titre de chanson
    Titre de film
    Émission de télé
    Jeu ou jouet
    Instrument de musique
    Outil
    Appareil ménager
    Accessoire de mode
    Chaussure ou chapeau
    Épice ou condiment
    Sauce
    Bonbon ou gâteau
    Plat italien
    Plat de chez nous
    Ville de France
    Pays lointain
    Fleuve ou montagne
    Langue parlée
    Métier d'autrefois
    Métier en uniforme
    Raison d'être en retard
    Chose qu'on perd
    Chose qu'on oublie
    Chose qu'on collectionne
    Chose qu'on emprunte
    Cadeau raté
    Bruit
    Défaut
    Qualité
    Émotion
    Surnom affectueux
    Insulte polie
    Superpouvoir
    Personnage de conte
    Chose qu'on dit aux enfants
    Chose qu'on fait le dimanche
    Activité sous la pluie
    Talent caché
    Peur d'enfant
    Odeur
    Matière
    Chose qui se plie
    Chose qui s'ouvre`, vusBac);

  /* ---------- Mimes ---------- */
  const vusMimes = new Set([].concat(Q.mimes, Q.mimesFacile, Q.mimesDifficile));
  ajouter(Q.mimes, `
    Faire un château de sable
    Tondre la pelouse
    Arroser les plantes
    Faire du pain
    Jouer aux fléchettes
    Se raser
    Mettre du rouge à lèvres
    Faire ses lacets
    Porter une valise trop lourde
    Chasser un moustique
    Faire du stop
    Allumer un feu de camp
    Jouer de la batterie
    Faire de la boxe
    Monter à cheval
    Ramer dans une barque
    Jouer au tennis
    Faire une roue de vélo
    Tricoter
    Scier une planche
    Planter un clou
    Changer une ampoule
    Faire un lit
    Essorer une serpillière
    Sortir les poubelles
    Couper des oignons
    Faire sauter une omelette
    Un facteur
    Un dentiste
    Un policier qui fait la circulation
    Un jardinier
    Un plombier
    Un serveur débordé
    Un moniteur de ski
    Une hôtesse de l'air
    Un chirurgien
    Un peintre
    Un clown
    Un cow-boy
    Un chevalier
    Une sorcière
    Un fantôme
    Un super-héros
    Un crabe
    Une autruche
    Un paresseux
    Un gorille
    Un phoque
    Un dinosaure
    Un papillon
    Un coq au réveil
    Se réveiller en retard
    Avoir très froid
    Marcher contre le vent
    Manger un citron
    Se brûler avec la soupe
    Chercher ses lunettes
    Prendre le métro bondé
    Faire la queue à la poste
    Un joueur de pétanque
    Un pêcheur à la ligne
    Un DJ
    Une ballerine
    Un sumo
    Un sauveteur en mer`, vusMimes);
  ajouter(Q.mimesFacile, `
    Une vache
    Un cochon
    Un canard
    Un lion
    Une souris
    Un ours
    Se laver les mains
    Boire à la paille
    Manger une pomme
    Mettre un manteau
    Dire au revoir
    Applaudir
    Éternuer
    Bâiller
    Rire très fort
    Jouer du piano
    Jouer au basket
    Cueillir des fleurs
    Prendre une photo
    Regarder la télé
    Monter un escalier
    Avoir chaud
    Faire un câlin
    Un roi
    Une princesse
    Faire du toboggan
    Lancer une balle
    Se brosser les cheveux
    Porter un bébé
    Taper à la porte`, vusMimes);
  ajouter(Q.mimesDifficile, `
    Le décalage horaire
    Une grasse matinée ratée
    Un robot en panne
    Une assemblée de copropriété
    Perdre à un jeu et bouder
    Un coup de foudre
    La nostalgie
    Un appel vidéo qui coupe
    Une file d'attente sans fin
    Retenir un fou rire
    Un arrosage automatique
    Un grille-pain
    Une machine à laver
    Un essuie-glace
    Un escalator
    Un caméléon
    Une huître
    Un tire-bouchon
    Un ascenseur en panne
    Faire la paix
    Un lendemain de fête
    Un influenceur
    Un magicien maladroit
    Un doublage mal synchronisé
    Un ballon qui se dégonfle
    Une plante qui pousse
    Un glaçon qui fond
    Un voleur de bonbons
    Un GPS perdu`, vusMimes);

  /* ---------- Téléphone dessiné (idées de phrases) ---------- */
  const vusDessin = new Set([].concat(Q.dessin, Q.dessinReveillon, Q.dessinEte, Q.dessinHalloween, Q.dessinAnniversaire));
  ajouter(Q.dessin, `
    Une girafe coincée dans un ascenseur
    Un pingouin qui vend des glaces
    Mamie championne de skateboard
    Un chat qui fait ses impôts
    Une vache sur un trampoline
    Un dragon enrhumé
    Un poisson qui promène son humain
    Un pirate chez le dentiste
    Un escargot facteur
    Un ours qui fait du yoga
    Une poule qui conduit un tracteur
    Un astronaute qui étend son linge
    Un éléphant sur un vélo
    Une sirène à la boulangerie
    Un fantôme qui a peur du noir
    Un roi en pantoufles
    Un loup végétarien
    Un canard chef d'orchestre
    Un robot qui tricote
    Une baleine dans une baignoire
    Un hérisson chez le coiffeur
    Une grand-mère qui dompte un lion
    Un mouton qui ne veut pas être tondu
    Un singe au volant d'un bus
    Une licorne coincée dans les bouchons
    Un cochon qui plonge
    Un kangourou facteur de pizzas
    Un crocodile qui se brosse les dents
    Une abeille en vacances
    Un extraterrestre à la piscine
    Un chevalier qui fait la vaisselle
    Un lapin magicien qui rate son tour
    Une araignée qui fait du crochet
    Toute la famille dans une petite voiture
    Un chien qui attend le facteur
    Une pizza qui s'enfuit
    Un bonhomme de neige à la plage
    Un volcan qui éternue`, vusDessin);

  /* ---------- Par mode : ce qui sort d'abord en Couple, Amis, Famille ---------- */
  Q.persoMimes = {
    couple: L(`Notre premier baiser
      Une dispute pour la télécommande
      Demander en mariage
      Préparer un dîner aux chandelles
      Voler toute la couverture
      Faire semblant d'écouter l'autre
      Attendre l'autre qui se prépare
      Porter la mariée
      Ronfler à côté de l'autre
      Monter un meuble à deux
      Danser un slow
      Offrir des fleurs
      Se réconcilier
      Faire un massage
      Chercher une place en se disputant`),
    amis: L(`Refaire le monde à trois heures du matin
      Envoyer un message à son ex
      S'éclipser sans dire au revoir
      Payer l'addition en se cachant
      Le copain qui raconte toujours la même histoire
      Rater un créneau devant tout le monde
      Faire un discours de témoin
      Chanter faux au karaoké
      Porter un ami fatigué
      Prendre une photo de groupe impossible
      Arriver en retard et faire comme si de rien
      Un lendemain de soirée
      Faire le videur de boîte
      Une partie de baby-foot acharnée
      Déménager un canapé`),
    famille: L(`Papi qui fait la sieste
      Mamie qui cherche ses lunettes
      Un enfant qui ne veut pas se coucher
      Découper le gâteau en parts égales
      La photo de famille qui n'en finit pas
      Faire la bise à tout le monde
      Ramener les restes à la maison
      Apprendre à faire du vélo
      Un bébé qui découvre un citron
      Se battre pour la dernière part
      Faire la route des vacances
      Réparer la télé
      Raconter une histoire du soir
      Mettre la table`)
  };
  Q.persoDessin = {
    couple: L(`Notre premier rendez-vous vu par un chat
      Une demande en mariage qui tourne mal
      Les deux amoureux sur une île déserte
      Un dîner romantique envahi par les canards
      Nous deux dans cinquante ans
      Le voyage de noces sur la Lune
      L'un ronfle et l'autre ne dort pas
      Deux amoureux sous un tout petit parapluie
      Une surprise découverte trop tôt
      La Saint-Valentin d'un robot
      Monter une tente à deux`),
    amis: L(`La bande entière dans un jacuzzi trop petit
      Le pire karaoké de l'histoire
      Des amis perdus en forêt avec une seule frite
      Celui qui arrive toujours en retard
      Un déménagement par la fenêtre
      Une soirée qui réveille le voisin
      Quatre amis sur une trottinette
      Le champion du monde des excuses
      Nous tous à la maison de retraite
      Un barbecue qui tourne à la catastrophe
      Le braquage le plus maladroit`),
    famille: L(`Le repas de famille chez les pirates
      Papi qui gagne le Tour de France
      Mamie astronaute qui tricote
      Les enfants qui commandent les parents
      La famille au complet dans le sapin
      Un arbre généalogique avec des animaux
      Le chien qui préside le repas
      Des vacances sous la pluie
      La recette secrète qui explose
      Tonton qui danse sur la table
      Le grand ménage avec un dragon
      La famille des cavernes`)
  };
  Q.persoBac = {
    couple: L(`Petit nom d'amoureux
      Idée de soirée à deux
      Voyage de noces
      Défaut en couple
      Cadeau d'amoureux
      Sujet de dispute
      Geste tendre
      Chanson d'amour
      Lieu romantique
      Corvée qu'on évite
      Qualité chez l'autre
      Projet à deux`),
    amis: L(`Excuse pour partir tôt
      Surnom de copain
      Activité entre amis
      Chose qu'on emporte en soirée
      Pari idiot
      Souvenir de colonie
      Plat de dépannage
      Musique de soirée
      Destination entre potes
      Objet jamais rendu
      Manie agaçante
      Sujet qui n'en finit pas`),
    famille: L(`Plat de mamie
      Jouet d'autrefois
      Phrase de parents
      Corvée d'enfant
      Jeu de société
      Prénom d'ancêtre
      Au grenier
      Dans le sac de mamie
      Outil de papi
      Goûter
      Bêtise d'enfant
      Tradition de famille`)
  };

  /* ---------- Encore des questions personnelles ---------- */
  const plus = (dico, mode, t) => { const vus = new Set([].concat(...Object.values(dico))); ajouter(dico[mode], t, mode && vus); };
  plus(Q.persoQui, 'couple', `
    a su dire pardon le premier ?
    garde les billets et les photos de nos sorties ?
    a eu le plus peur de rencontrer la famille de l'autre ?
    s'endort en plein milieu d'une conversation ?
    parle de l'autre à tout le monde ?
    a dit la plus jolie chose à l'autre ?
    ferait le plus long trajet pour une heure ensemble ?
    reconnaît le moins facilement ses torts ?
    surveille le plus la santé de l'autre ?
    a le plus gardé son âme d'enfant ?`);
  plus(Q.persoQui, 'amis', `
    a déjà sauvé la soirée de quelqu'un d'ici ?
    garde rancune le plus longtemps ?
    a le plus gros secret en ce moment ?
    a le plus fait pleurer de rire le groupe ?
    mériterait une statue pour sa patience ?
    partirait en voyage avec nous demain ?
    a le plus changé d'avis sur quelqu'un d'ici ?
    serait le premier à héberger un ami en galère ?
    parle le plus de son enfance ?
    pourrait écrire un livre sur nos bêtises ?`);
  plus(Q.persoQui, 'famille', `
    faisait les pires caprices au supermarché ?
    a la mémoire des anniversaires de tous ?
    a donné le plus de soucis à ses parents ?
    raconte le mieux les histoires d'autrefois ?
    défend toujours les plus petits ?
    avait un ami imaginaire ou aurait pu en avoir un ?
    a le même caractère que ses parents sans le voir ?
    sait réparer n'importe quoi ?
    a le plus voyagé dans sa jeunesse ?`);

  /* ---------- Couple : le grand stock ---------- */
  plus(Q.persoConnais, 'couple', `
    Le premier détail que {n} a remarqué chez l'autre ?|Les yeux|Les mains|La démarche|La tenue
    Au début avec {m}, {n} pensait que ça…|Durerait|Ne durerait pas|Irait doucement|N'arriverait pas
    Côté {n}, qui a su en premier pour {m} ?|Un ami|Un parent|Un collègue|Personne
    Le premier « je t'aime » à {m}, {n} l'a…|Dit en premier|Fait attendre|Murmuré|Écrit
    Le souvenir de vos débuts préféré de {n} ?|Les messages|Les sorties|Les nuits blanches|La timidité
    À vos débuts, {n} faisait semblant d'aimer…|Un film|Un sport|Un plat|Une musique
    Avant de se lancer avec {m}, qu'est-ce qui a fait hésiter {n} ?|La distance|Le caractère|Le passé|Rien du tout
    Le geste de l'autre qui fait fondre {n} ?|Une main tenue|Un café apporté|Un mot laissé|Un regard
    Quand {n} boude, ça dure…|Cinq minutes|Une heure|Jusqu'au soir|Deux jours
    Pour se faire pardonner, {n}…|Cuisine|Plaisante|S'excuse|Attend
    Le reproche que {n} entend le plus ?|Le téléphone|Le rangement|Les horaires|Les dépenses
    La phrase de l'autre qui agace {n} ?|Calme-toi|Comme tu veux|Tu exagères|On verra
    Dans une dispute, {n}…|Argumente|Se ferme|S'emporte|Lâche vite
    Le sujet que {n} évite avec l'autre ?|L'argent|La famille|Le passé|L'avenir
    {n} se sent vraiment aimé par {m} quand {m}…|Écoute|Aide|Câline|Surprend
    La preuve d'amour préférée de {n} ?|Du temps|Des gestes|Des mots|Des cadeaux
    Ce que {n} a appris grâce à l'autre ?|La patience|La cuisine|La confiance|Le lâcher-prise
    La jalousie chez {n} ?|Aucune|Une pointe|Bien cachée|Très visible
    En l'absence de l'autre, {n}…|Dort mal|Profite|Écrit sans cesse|Mange n'importe quoi
    Quand {m} n'est pas là, qu'est-ce qui manque en premier à {n} ?|La voix|Les câlins|Les discussions|Les repas à deux
    La photo de vous que {n} préfère ?|En voyage|Une fête|Toute simple|Nos débuts
    L'endroit « à vous » selon {n} ?|La maison|Un restaurant|Un coin de nature|La voiture
    Le petit déjeuner au lit, pour {n} ?|Un rêve|Des miettes|Une fois par an|Déjà fait
    Si l'autre propose de danser, {n}…|Se lève|Rit|Refuse|Attend un slow
    Au restaurant en tête-à-tête, {n}…|Partage tout|Protège son plat|Choisit pour deux|Hésite longtemps
    En voiture à deux, {n}…|Chante|Dort|Critique|Raconte
    En vacances, {n} veut surtout…|Ne rien faire|Tout visiter|Bien manger|Bouger
    Qui décide de la destination, selon {n} ?|Moi|L'autre|Nous deux|Le budget
    Si vous gagniez au loto, {n} d'abord…|Voyage|Achète une maison|Aide la famille|Arrête de travailler
    Le projet que {n} repousse ?|Des travaux|Un voyage|Une grande fête|Un déménagement
    La retraite à deux, pour {n} ?|Jardin|Voyages|Petits-enfants|Grasse matinée
    Un animal ensemble, {n} choisirait…|Un chien|Un chat|Des poules|Aucun
    La tâche que {n} fait en râlant ?|Linge|Vaisselle|Poubelles|Courses
    La tâche que l'autre fait « mal » selon {n} ?|Le lit|La vaisselle|Le linge|Le rangement
    Au lit, {n} se plaint surtout…|Des ronflements|Du froid|De la couette|De la lumière
    Le côté du lit de {n}, c'est…|Sacré|Négociable|Le milieu|Selon les soirs
    Le matin, avec l'autre, {n}…|Parle tout de suite|Grogne|Sourit|Fuit sous la douche
    Quand l'autre est malade, {n}…|Dorlote|Surveille|S'inquiète trop|Laisse dormir
    Quand {n} est malade…|Veut tout|Veut la paix|Joue la comédie|Nie tout
    La surprise qui plairait à {n} ?|Un week-end|Un dîner|Un objet rêvé|Une lettre
    La surprise que {n} détesterait ?|Fête surprise|Coupe de cheveux|Animal|Voyage sans prévenir
    Le cadeau de l'autre dont {n} se souvient ?|Un bijou ou montre|Un voyage|Un objet fait main|Des fleurs
    Pour les anniversaires de couple, {n}…|Prépare|Oublie|Improvise|S'en moque un peu
    Les mots doux de {n} ?|Fréquents|Rares|Par message|En gestes
    Les baisers en public, pour {n} ?|Volontiers|Discrètement|Jamais|Selon qui regarde
    Ce que {n} cache à l'autre, gentiment ?|Des achats|Des sucreries|Un avis|Rien
    Le plaisir de {n} sans l'autre ?|Sport|Lecture|Amis|Écran
    Les amis de l'autre, pour {n}…|Adoptés|Supportés|Trop présents|Pas assez vus
    La belle-famille, pour {n} ?|Une chance|Un sport|Une épreuve|Loin, tant mieux
    La première rencontre avec la famille, {n}…|Stressait|Était à l'aise|A fait une gaffe|A charmé tout le monde
    La moquerie de l'autre que {n} supporte ?|L'orientation|La cuisine|La mémoire|Les goûts
    L'habitude de l'autre que {n} a attrapée ?|Une expression|Un plat|Un horaire|Une manie
    Ce que {n} ferait pour l'autre sans hésiter ?|Déménager|Changer de métier|Veiller la nuit|Tout à la fois
    La pire sortie de vos débuts, pour {n} ?|Un film raté|Un repas gênant|Une panne|Aucune
    Ce que {n} voudrait faire plus souvent à deux ?|Sortir|Parler|Rire|Ne rien faire
    Ce que {n} voudrait faire moins souvent ?|Courses|Disputes|Écrans|Repas de famille
    Le meilleur talent de l'autre selon {n} ?|Cuisiner|Réparer|Écouter|Faire rire
    Le défaut de l'autre que {n} trouve mignon ?|Distraction|Gourmandise|Entêtement|Maladresse
    Si vous écriviez un livre, {n} le voit…|Romantique|Comique|D'aventure|Plein de surprises
    Le film qui résume votre couple pour {n} ?|Comédie|Aventure|Grand amour|Série sans fin
    La saison de votre couple, selon {n} ?|Printemps|Été|Automne doré|Hiver au chaud
    Le repas qui rappelle l'autre à {n} ?|Un plat maison|Une pizza|Un dessert|Un apéro
    L'objet de l'autre que {n} garderait toujours ?|Un pull|Une lettre|Une photo|Un bijou
    Quand l'autre raconte une histoire connue, {n}…|Écoute encore|Souffle la fin|Lève les yeux|Corrige les détails
    L'argent du ménage, pour {n} ?|Tout commun|Chacun le sien|Un mélange|L'autre gère
    Une soirée chacun de son côté, pour {n}…|C'est parfait|Ça va|Des messages sans arrêt|L'ennui
    La promesse que {n} tient le mieux ?|Fidélité|Soutien|Ponctualité|Patience`);
  plus(Q.persoQui, 'couple', `
    a fait le plus d'efforts pour plaire au début ?
    a raconté votre rencontre en l'embellissant ?
    a relu le plus de fois les premiers messages ?
    a eu le plus le trac au premier rendez-vous ?
    a pensé le premier que c'était sérieux ?
    se souvient de la tenue de l'autre ce jour-là ?
    dit le dernier mot dans une dispute ?
    fait le premier pas pour se réconcilier ?
    sait quand l'autre ment pour un cadeau ?
    devine l'humeur de l'autre en une seconde ?
    fait le plus de compromis ?
    a le plus changé depuis votre rencontre ?
    s'inquiète quand l'autre rentre tard ?
    envoie le plus de petits messages ?
    a les meilleures idées de sorties ?
    laisse traîner ses affaires partout ?
    monopolise la salle de bain ?
    finit le paquet sans le dire ?
    refait ce que l'autre vient de faire ?
    a la mauvaise foi la plus charmante ?
    ronfle mais refuse de le croire ?
    perd son sang-froid avec le GPS ?
    fait rire l'autre même fâché ?
    pense le plus à votre avenir ?
    supporte le mieux la belle-famille ?
    a gardé un secret pour une belle surprise ?
    réclame le plus d'attention ?
    a le plus besoin de son espace ?
    cède devant des yeux de chien battu ?
    dit « je t'aime » le plus souvent ?
    oublie ce que l'autre vient de dire ?
    commence les travaux sans les finir ?
    a le plus de courage face à une araignée ?
    prend les décisions les plus folles ?
    a gardé le premier cadeau ?
    fait la meilleure imitation de l'autre ?
    dépasserait le budget du voyage ?
    propose de rentrer le premier en soirée ?
    tiendrait le mieux un mois sans l'autre ?
    referait tout pareil sans hésiter ?
    connaît le mieux les goûts de l'autre ?
    garde son calme quand tout va de travers ?
    a le plus envie de repartir en voyage de noces ?
    a les meilleures excuses pour la vaisselle ?
    serait perdu sans l'agenda de l'autre ?
    embrasse l'autre sans raison ?
    mériterait un diplôme de patience ?`);
  plus(Q.persoOnde, 'couple', `
    Petit geste|Grande preuve d'amour
    Soirée à deux banale|Soirée inoubliable
    Dispute pour rire|Vraie dispute
    Cadeau raté|Cadeau qui fait pleurer
    Habitude mignonne|Habitude insupportable
    Surnom acceptable|Surnom honteux
    Sujet léger|Sujet qui fâche
    Trop collant|Trop distant
    Rendez-vous ordinaire|Rendez-vous de rêve
    Qu'on partage|Qu'on garde pour soi
    Un peu jaloux|Jaloux maladif
    Corvée tolérable|Corvée détestée
    Voyage d'amoureux|Voyage à éviter
    Gentil mensonge|Mensonge grave
    Petit effort|Gros sacrifice
    Romantique|Ridicule
    Routine douce|Routine pesante
    Se pardonne vite|Ne s'oublie pas
    Plat de tous les soirs|Plat de fête à deux
    Film à voir à deux|À voir seul
    Projet réaliste|Rêve fou
    Surprise appréciée|Surprise redoutée
    Petit défaut|Gros défaut
    Moment tendre|Moment gênant
    Mot doux|Mot qui pique`);
  plus(Q.persoDebat, 'couple', `
    Se coucher fâché, ce n'est pas grave.|Pas grave|Jamais
    Il faut fêter le jour de la rencontre.|Oui|Inutile
    L'amour, ça s'entretient comme un jardin.|D'accord|Ça vient seul
    Chacun son côté du lit, pour toujours.|Sacré|On s'en moque
    Un bon couple se dit absolument tout.|Tout|Pas tout
    Offrir des fleurs, c'est dépassé.|Dépassé|Toujours bon
    Tu préfères : un mot écrit ou un appel ?|Mot écrit|Appel
    Qui cuisine le mieux doit toujours cuisiner.|Logique|À tour de rôle
    On reconnaît un couple à ses disputes.|Vrai|Faux
    Tu préfères : vivre en ville ou à la campagne à deux ?|Ville|Campagne
    Les vacances chez la famille, ce sont des vacances.|Oui|Non
    Il faut garder un jardin secret.|Indispensable|Pas besoin
    Tu préfères : refaire la rencontre ou voir l'avenir ?|La rencontre|L'avenir
    Regarder la suite d'une série sans l'autre : trahison ?|Trahison|Pardonnable
    L'humour compte plus que la beauté.|L'humour|La beauté
    Tu préfères : grande demande ou demande toute simple ?|Grande|Simple
    Le premier qui s'excuse a gagné.|Gagné|Perdu
    On peut aimer sans le dire.|Oui|Il faut le dire
    Tu préfères : un an de voyage ou une maison ?|Voyage|Maison
    Faire chambre à part en voyage, c'est permis.|Permis|Jamais`);

  /* ---------- Amis : le grand stock ---------- */
  plus(Q.persoConnais, 'amis', `
    La première impression que {n} donne ?|De la réserve|De la sympathie|De la froideur|Du bruit
    Comment {n} se fait des amis ?|Par le travail|En soirée|Par d'autres amis|Difficilement
    L'ami idéal, pour {n}, c'est celui qui…|Écoute|Fait rire|Dépanne|Dit vrai
    Quand un ami va mal, {n}…|Appelle|Débarque|Envoie un message|Attend un signe
    Une brouille avec un ami, {n}…|Fait le premier pas|Attend|Oublie|Coupe les ponts
    Le secret d'un autre, {n}…|Le garde|Le dit à une personne|A du mal|Préfère ne rien savoir
    En soirée, {n} finit souvent…|Sur la piste|Dans la cuisine|Sur le canapé|À refaire le monde
    {n} rentre de soirée…|En premier|Au milieu|En dernier|Le lendemain
    Au karaoké, {n}…|Se jette|Chante en groupe|Filme|S'enfuit
    En groupe, {n} choisit le resto…|Toujours|Parfois|Jamais|Et se plaint après
    Pour l'addition, {n} préfère…|Parts égales|Chacun son dû|Offrir|Calculer au centime
    Un ami demande un avis sur son couple…|Franc|Prudent|Évasif|Dit ce qu'il veut entendre
    La vérité qui blesse, {n}…|La dit|L'enrobe|La tait|La fait dire
    Ce que {n} déteste en soirée ?|Les téléphones|La musique forte|Les retards|Les départs
    La manie de {n} qui amuse le groupe ?|Une expression|Un rire|Des retards|Des anecdotes
    Le rôle de {n} en voyage entre amis ?|Organise|Suit|Cuisine|Se perd
    Trois jours tous ensemble, {n}…|Adore|Sature|S'isole un peu|Ne veut plus partir
    Partager une chambre, {n}…|Aucun souci|Boules Quies|Fait la loi|Préfère l'hôtel
    La galère entre amis dont {n} rit encore ?|Une panne|Un train raté|Une tente|Une addition
    La folie que {n} a faite par amitié ?|Un long trajet|Un mensonge|Une nuit blanche|Une grosse dépense
    Le métier de rêve de {n} enfant ?|Vétérinaire|Artiste|Sportif|Aucune idée
    Si {n} plaquait tout, ce serait pour…|La mer|La montagne|Un commerce|Le tour du monde
    Le rêve que {n} n'a pas lâché ?|Voyager|Créer|Bâtir|Apprendre
    La plus grande fierté de {n} ?|Son métier|Sa famille|Un défi réussi|Son caractère
    Ce qui complexe un peu {n} ?|La voix en vidéo|La mémoire|La timidité|Rien du tout
    La peur que {n} avoue rarement ?|La solitude|L'échec|La maladie|Le ridicule
    Ce qui stresse le plus {n} ?|L'argent|Le temps|Les autres|L'imprévu
    Pour décompresser, {n}…|Bouge|Dort|Mange|Voit du monde
    Le dimanche de {n}, c'est…|Lit jusqu'à midi|Marché|Sport|Ménage
    La grande addiction de {n} ?|Téléphone|Sucre|Café|Séries
    Ce que {n} remet toujours à demain ?|Les papiers|Le sport|Le rangement|Un appel
    Le pire achat de {n} ?|Un appareil|Un vêtement|Un abonnement|Un gadget
    Pour parler de soi, {n}…|S'ouvre facilement|Choisit à qui|Garde tout|Tourne en blague
    Ce qui vexe {n} sans qu'on le voie ?|Un oubli|Une moquerie|Un refus|Être interrompu
    Le compliment que {n} ne sait pas recevoir ?|Physique|Talent|Gentillesse|Aucun souci
    Quand {n} a tort…|L'admet|Plaisante|Argumente|Change de sujet
    {n} face à un conflit dans le groupe ?|Arbitre|Prend parti|Fuit|Attise en riant
    La nouvelle personne dans le groupe, {n}…|Accueille|Observe|Teste|Ignore au début
    Le groupe de discussion, {n}…|Répond vite|Lit sans répondre|Envoie des images|L'a mis en sourdine
    Le message à minuit, {n}…|Répond|Voit demain|Appelle|Dort déjà
    Le téléphone qui sonne, {n}…|Décroche|Laisse sonner|Rappelle|Écrit « quoi ? »
    L'anniversaire d'un ami, {n}…|Prépare|Se souvient à temps|Se rattrape|Compte sur les rappels
    Le cadeau de {n}, c'est plutôt…|Utile|Drôle|Sentimental|Une enveloppe
    Recevoir chez soi, pour {n} ?|Un bonheur|Du stress|Selon les gens|Plutôt ailleurs
    Chez des amis, {n} apporte…|Un plat maison|Une bouteille|Des chips|Sa bonne humeur
    Le plat que {n} réussit pour les amis ?|Des pâtes|Un plat mijoté|Un gâteau|Il commande
    La soirée annulée, {n}…|Boude un peu|Respire enfin|Réorganise|S'en va ailleurs
    Le défi entre amis que {n} accepte ?|Sportif|Culinaire|Ridicule|Aucun
    Aux jeux de société, {n}…|Veut gagner|Joue pour rire|Triche un peu|Explique les règles
    La mauvaise foi de {n}, c'est…|Au jeu|En débat|Sur les retards|Inexistante
    En débat, {n}…|Ne lâche rien|Nuance|Écoute|Provoque
    Ce que {n} défendrait coûte que coûte ?|La loyauté|La liberté|La justice|La paix
    La leçon que la vie a donnée à {n} ?|Patience|Méfiance|Audace|Simplicité
    Si c'était à refaire, {n} changerait…|Les études|Un amour|Un lieu|Rien
    La période préférée de {n} ?|L'enfance|L'adolescence|La vingtaine|Maintenant
    La personne que {n} admire le plus ?|Un parent|Un ami|Un ancien prof|Un inconnu courageux
    Ce que {n} envierait à une célébrité ?|L'argent|Le talent|Les voyages|Rien du tout
    Le pouvoir que {n} voudrait ?|Lire les pensées|Voler|Arrêter le temps|Guérir
    Aller au cinéma sans personne, pour {n} ?|Un plaisir|Déjà fait|Jamais|Seulement si obligé
    Le premier geste de {n} au réveil ?|Téléphone|Café|Douche|Se rendormir
    {n} chante à tue-tête surtout…|Au volant|Sous la douche|En cuisinant|En faisant le ménage
    L'excuse favorite de {n} ?|Fatigue|Travail|Famille|Mal à la tête
    Le talent de {n} que le groupe ignore ?|Chanter|Dessiner|Réparer|Imiter
    Ce que le groupe apporte à {n} ?|Du rire|Du soutien|De l'élan|Une famille
    L'ami que {n} appelle à 3 h du matin ?|Un ancien|Le plus proche|Celui qui veille tard|Personne
    Dans vingt ans, l'amitié selon {n} ?|Intacte|Plus calme|Éparpillée|Voisins de chambre`);
  plus(Q.persoQui, 'amis', `
    a fait la meilleure première impression ?
    a fait la pire première impression ?
    connaît le plus de secrets du groupe ?
    a failli dire un secret ce mois-ci ?
    a les meilleures anecdotes de jeunesse ?
    embellit le plus ses histoires ?
    a le rire qu'on reconnaît de loin ?
    ferait mille kilomètres pour un ami ?
    a déjà pleuré devant l'un de nous ?
    donne les meilleurs conseils sans les suivre ?
    dit toujours ce que les autres pensent ?
    s'excuse le plus facilement ?
    est le plus difficile à joindre ?
    prend des nouvelles sans raison ?
    a le plus changé depuis qu'on se connaît ?
    nous ferait le plus honte au restaurant ?
    parle à des inconnus comme à des amis ?
    ramènerait un animal trouvé ?
    finirait perdu avec un GPS ?
    organiserait nos retrouvailles dans vingt ans ?
    a le plus de chances de partir vivre loin ?
    a les goûts musicaux les plus inavouables ?
    regarde en cachette une émission honteuse ?
    a dépensé le plus bêtement cette année ?
    a une collection que personne ne comprend ?
    tient le moins un secret de cadeau ?
    serait le meilleur témoin de mariage ?
    ferait le pire témoin mais le plus drôle ?
    se sacrifierait pour le dernier siège inconfortable ?
    a toujours froid quand les autres ont chaud ?
    raconte ses rêves en détail ?
    transforme tout en compétition ?
    lâche une phrase culte par soirée ?
    a le plus d'exploits dont nous doutons ?
    garderait son sang-froid dans un accident ?
    pourrait tenir un bar et écouter tout le monde ?
    a la vie la plus digne d'une série ?
    cache le mieux quand ça ne va pas ?
    mérite qu'on lui dise merci ce soir ?
    a le plus manqué à quelqu'un d'ici ?
    ferait un discours à la fin de la soirée ?
    a le plus souvent raison au final ?
    serait notre porte-parole à la télé ?
    accepterait un pari à la seconde ?
    vivrait le mieux sans confort ?
    est resté le plus enfant ?
    a le carnet d'adresses le plus incroyable ?
    deviendra le plus sage d'entre nous ?`);
  plus(Q.persoOnde, 'amis', `
    Petit service|Énorme service
    Secret anodin|Secret explosif
    Copain|Frère ou sœur de cœur
    Retard acceptable|Retard impardonnable
    Blague fine|Blague lourde
    Soirée calme|Soirée légendaire
    Franchise utile|Franchise blessante
    Cadeau entre amis|Cadeau empoisonné
    Dépense normale|Folie
    Message sobre|Roman envoyé
    Défi facile|Défi impossible
    Qu'on raconte à tous|Qu'on tait à jamais
    Invité parfait|Invité envahissant
    Vacances entre amis réussies|Vacances qui brouillent
    Petite manie|Manie qui use
    Souvenir tendre|Souvenir honteux
    Conseil sage|Conseil risqué
    Ami discret|Ami pot de colle
    Bonne surprise|Mauvais tour
    Courage|Inconscience
    Talent réel|Talent imaginaire
    Sujet de soirée léger|Sujet qui plombe
    Chanson de groupe|Chanson à bannir`);
  plus(Q.persoDebat, 'amis', `
    Un ami doit venir au déménagement.|Obligé|Au choix
    Lire sans répondre, c'est vexant.|Vexant|Normal
    On peut dire à un ami qu'on n'aime pas son conjoint.|On le dit|On se tait
    Tu préfères : un ami drôle ou un ami sage ?|Drôle|Sage
    Annuler au dernier moment, ça passe.|Ça passe|Non
    On garde un secret même face à son couple.|Oui|Pas face au couple
    Venir sans prévenir, c'est un plaisir.|Plaisir|Intrusion
    Tu préfères : être riche seul ou fauché entre amis ?|Riche|Entre amis
    Il faut se voir au moins une fois par mois.|Oui|Pas besoin
    Un ami peut aussi être un collègue.|Sans souci|À éviter
    Rendre un objet prêté, c'est facultatif au bout d'un an.|Facultatif|Jamais
    Tu préfères : savoir ce qu'on dit de toi ou non ?|Savoir|Ignorer
    Le groupe de discussion doit avoir des règles.|Des règles|Liberté
    Filmer les amis en soirée, c'est permis.|Permis|Interdit
    Tu préfères : week-end improvisé ou prévu un an avant ?|Improvisé|Prévu
    Un vrai ami est toujours disponible.|Toujours|Pas toujours
    On peut se perdre de vue et rester amis.|Oui|Non
    Tu préfères : raconter une honte ou faire un gage ?|La honte|Le gage`);

  /* ---------- Famille : le grand stock ---------- */
  plus(Q.persoConnais, 'famille', `
    Le plat d'enfance préféré de {n} ?|Gratin|Poulet rôti|Crêpes|Soupe maison
    Le plat que {n} détestait petit ?|Épinards|Choux|Foie|Poisson
    À l'école, {n}, c'était plutôt…|La sagesse|Le bavardage|La rêverie|Les bêtises
    La matière préférée de {n} ?|Maths|Français|Sport|La récré
    Le jeu préféré de {n} enfant ?|Dehors|Poupées ou figurines|Billes ou cartes|Construction
    Le trajet pour l'école de {n} ?|À pied|À vélo|En car|En voiture
    La plus grosse bêtise d'enfance de {n} ?|Casser|Se couper les cheveux|Fuguer un peu|Mentir
    Qui grondait le plus chez {n} ?|La mère|Le père|Les grands-parents|Personne
    La chambre d'enfant de {n} ?|Seul|Partagée|Toujours en bazar|Impeccable
    L'argent de poche, {n}…|Économisait|Dépensait vite|N'en avait pas|Le gagnait
    Les vacances d'enfance de {n} ?|À la mer|À la campagne|Chez la famille|À la maison
    La télé chez {n} enfant ?|Rare|Le soir seulement|Toujours allumée|Pas de télé
    Le Noël d'enfance de {n}, c'était…|Grande tablée|En petit comité|Chez les aînés|Très simple
    Le cadeau d'enfance inoubliable de {n} ?|Un vélo|Une poupée ou robot|Un animal|Un jeu
    L'adolescence de {n}, c'était…|Calme|Rebelle|Sportive|Romantique
    La première musique aimée de {n} ?|Variété|Rock|Danse|Ce qui passait
    La première sortie de {n} sans adultes ?|Le bal|Le cinéma|La fête foraine|La ville
    Le premier salaire de {n} est parti…|En économies|En vêtements|Pour la famille|En loisirs
    Le premier véhicule de {n} ?|Vélo|Mobylette|Petite voiture|Aucun
    Quitter la maison, pour {n}, c'était…|Une joie|Un déchirement|Naturel|Très tardif
    Comment {n} a appris à cuisiner ?|Avec sa mère|Avec son père|Sans aide|Pas encore
    Le rôle de {n} dans la fratrie ?|Chef|Casque bleu|Chouchou|Enfant unique
    Ce que {n} a gardé de ses parents ?|Des expressions|Des recettes|Le caractère|Des valeurs
    La phrase de parents que {n} répète ?|Fais attention|Range ta chambre|Mange d'abord|On verra
    La règle de maison chez {n} ?|Les horaires|La politesse|Finir son assiette|Peu de règles
    Ce que {n} ferait autrement que ses parents ?|Plus de temps|Plus de mots|Moins sévère|Rien
    Ce que {n} admire chez les anciens ?|Le courage|La patience|Le savoir-faire|La joie
    La qualité de famille que {n} revendique ?|Travail|Générosité|Humour|Entraide
    Le défaut de famille que {n} reconnaît ?|L'entêtement|Le bavardage|La râlerie|L'inquiétude
    Aux repas de famille, {n}…|Cuisine|Raconte|Sert|Écoute
    Le sujet que {n} relance à table ?|La santé|Les souvenirs|La nourriture|Les nouvelles de chacun
    Après le repas de famille, {n}…|Fait la vaisselle|Fait la sieste|Joue|Marche un peu
    La tradition que {n} veut garder ?|Noël ensemble|Une recette|Les anniversaires|Les vacances
    Pour {n}, la famille, c'est d'abord…|Un refuge|Une fête|Du travail|Des liens
    Un proche a un souci, {n}…|Accourt|Appelle|Aide en argent|S'inquiète en silence
    {n} montre son affection en…|Cuisinant|Aidant|Parlant|Embrassant
    Ce qui émeut le plus {n} ?|Les enfants|Les photos|Les chansons|Les retrouvailles
    Ce qui inquiète {n} pour la famille ?|La santé|La distance|L'argent|Les disputes
    Ce que {n} voudrait transmettre ?|Une valeur|Un savoir-faire|Des recettes|Des histoires
    L'enfant de la famille et {n}, c'est…|Jeux|Histoires|Gâteries|Conseils
    Garder les petits une semaine, {n}…|Adore ça|S'épuise vite|Organise tout|Cède à tout
    La technologie et {n} :|À l'aise|Demande de l'aide|S'énerve|S'en passe
    Quand {n} raconte sa jeunesse, c'est…|Toujours la même|Embelli|Rare|Passionnant
    Ce que {n} regrette d'autrefois ?|La simplicité|Les voisins|La nature|Rien
    La maison idéale de {n} ?|Grand jardin|Vue sur mer|Près des siens|Petite et pratique
    L'activité de {n} quand personne ne regarde ?|Sieste|Grignoter|Chanter|Feuilleter des photos
    Le trésor que {n} conserve ?|Des lettres|Des dessins d'enfants|Un bijou|Des outils
    La chanson qui rappelle sa jeunesse à {n} ?|Une valse|Un tube|Une chanson d'amour|Une comptine
    La chose que {n} sait faire mieux que tous ?|Cuisiner|Réparer|Jardiner|Consoler
    Ce que {n} n'a jamais su faire ?|Nager|Chanter juste|Cuisiner|Dire non
    Le petit plaisir quotidien de {n} ?|Café|Journal ou écran|Jardin|Sieste
    {n} et les animaux de la maison…|Les gâte|Les tolère|Leur parle|Refuse d'en avoir
    Le dimanche en famille rêvé par {n} ?|Grand repas|Balade|Jeux|Chacun se repose
    Le cadeau qui plaît vraiment à {n} ?|Une visite|Des fleurs|Un objet utile|Une photo
    Malade, {n}…|Ne dit rien|Se plaint|Se soigne seul|Appelle vite
    L'ordre chez {n}, c'est…|Maniaque|Correct|Organisé à sa façon|Joyeux bazar
    Le conseil que {n} donnerait aux jeunes ?|Travaillez|Profitez|Soyez prudents|Restez unis`);
  plus(Q.persoQui, 'famille', `
    avait les meilleures notes à l'école ?
    faisait le mur ou en rêvait ?
    mangeait en cachette les gâteaux ?
    dénonçait les autres sans pitié ?
    avait droit à tout parce que c'était le plus jeune ?
    a la plus belle histoire de rencontre ?
    a connu les métiers les plus variés ?
    donne des bonbons en douce aux enfants ?
    s'endort devant la télé en disant qu'il regarde ?
    monte le son parce qu'il n'entend rien ?
    a le dernier mot à table ?
    décide vraiment à la maison ?
    a la patience la plus courte ?
    console le mieux les chagrins ?
    s'inquiète dès qu'on ne répond pas ?
    prépare des restes pour tout le monde ?
    se perd avec la télécommande ?
    appelle pour demander comment envoyer une photo ?
    gagne aux cartes par des moyens douteux ?
    boude quand il perd ?
    lance la chanson à la fin du repas ?
    danse le mieux dans la famille ?
    pleure aux mariages ?
    pense toujours à remercier ?
    a le jardin ou les plantes les plus soignés ?
    bricole sans jamais demander d'aide ?
    part le plus tôt de chaque fête ?
    dit « de mon temps » le plus souvent ?
    ferait rire un enfant qui pleure ?
    a le plus grand cœur sans le montrer ?
    a le plus voyagé par amour ?
    a les mains les plus adroites ?
    réunit tout le monde quand il y a des tensions ?
    connaît un remède de grand-mère pour tout ?
    a la conduite la plus sportive ?
    ferait le meilleur maire du village ?
    garde les enfants comme personne ?
    a toujours un billet à glisser aux jeunes ?`);
  plus(Q.persoOnde, 'famille', `
    Petite bêtise|Grosse bêtise
    Règle normale|Règle trop sévère
    Plat de cantine|Plat de mamie
    Visite courte|Visite qui s'éternise
    Corvée d'enfant douce|Corvée terrible
    Tradition précieuse|Tradition à abandonner
    Conseil utile|Conseil d'un autre âge
    Repas tranquille|Repas animé
    Cadeau utile|Cadeau encombrant
    Parent cool|Parent poule
    Petit mensonge d'enfant|Gros mensonge
    Souvenir flou|Souvenir gravé
    Objet à jeter|Trésor de famille
    Sujet de table calme|Sujet explosif
    Vacances simples|Grandes vacances
    Punition juste|Punition injuste
    Gâterie|Caprice
    Métier facile à expliquer|Métier mystérieux
    Recette facile|Secret de cuisine
    Jeu pour les petits|Jeu pour les grands
    Fierté discrète|Vantardise
    Coup de main|Envahissement
    Odeur de la maison|Odeur de dehors
    Chanson d'autrefois|Chanson d'aujourd'hui`);
  plus(Q.persoDebat, 'famille', `
    On mange tous à table, sans exception.|Obligatoire|Libre
    Les grands-parents peuvent gâter sans limite.|Sans limite|Avec règles
    Le plus grand doit montrer l'exemple.|Normal|Injuste
    Tu préfères : Noël chez soi ou chez les autres ?|Chez soi|Chez les autres
    Les enfants doivent aider dès cinq ans.|Dès cinq ans|Plus tard
    Tu préfères : une famille nombreuse ou une petite ?|Nombreuse|Petite
    Il faut s'appeler au moins une fois par semaine.|Oui|Quand on veut
    Les recettes de famille doivent rester secrètes.|Secrètes|À partager
    L'argent de poche se mérite.|Se mérite|Se donne
    Tu préfères : le repas de midi ou celui du soir en famille ?|Midi|Soir
    On dit toujours ce qu'on pense en famille.|Toujours|Avec tact
    Les vieilles photos gênantes, on les montre.|On montre|On cache
    Tu préfères : revivre ton enfance ou voir l'avenir des tiens ?|L'enfance|L'avenir
    La sieste après le repas, c'est sacré.|Sacré|Perte de temps
    Un animal fait partie de la famille.|Bien sûr|C'est un animal
    Les jeunes devraient apprendre à coudre et bricoler.|Oui|Pas utile
    Le portable à table, même pour les adultes : interdit.|Interdit|Toléré
    Chacun son tour pour recevoir la famille.|À tour de rôle|Qui veut`);

  /* ---------- Compléments ---------- */
  plus(Q.persoQui, 'couple', `
    a appris quelque chose juste pour faire plaisir à l'autre ?
    a le plus envie d'un week-end rien qu'à deux ?
    remarque le premier une nouvelle coupe de cheveux ?
    tient le mieux ses promesses à l'autre ?
    ferait une déclaration devant tout le monde ?
    s'endort toujours en premier ?
    prend le plus soin de l'autre au quotidien ?
    a des souvenirs de vous que l'autre a oubliés ?
    fait le plus rêver l'autre ?`);
  plus(Q.persoQui, 'amis', `
    a la meilleure mémoire de nos bêtises ?
    mettrait tout le monde d'accord sur une destination ?
    prendrait la défense d'un absent ?
    a le plus rougi devant nous ?
    a le plus besoin de vacances en ce moment ?
    ferait le plus beau cadeau avec trois fois rien ?
    garde le plus de vieilles photos de nous ?
    a les conversations les plus profondes après minuit ?
    nous a le plus surpris cette année ?
    ne changera jamais, et tant mieux ?
    donnerait sa place sans hésiter ?
    a la famille la plus folle ?
    aurait dû faire du théâtre ?
    a le courage de partir seul en voyage ?
    fait le premier signe après un long silence ?`);
  plus(Q.persoConnais, 'amis', `
    Ce qui manquerait à {n} sans le groupe ?|Les fous rires|Les conseils|Les sorties|La complicité
    La qualité que {n} pense avoir ?|La fidélité|L'humour|La générosité|L'écoute
    Ce que {n} dirait à son moi de 15 ans ?|Détends-toi|Ose|Travaille|Choisis tes amis
    Quand {n} envie un peu un ami…|Le dit|Plaisante|Se compare|N'envie personne`);
  plus(Q.persoQui, 'famille', `
    a le plus de souvenirs de la maison d'enfance ?
    ressemble le plus à un personnage de série ?
    ferait tout pour éviter une dispute ?
    a les expressions les plus anciennes ?
    offre les cadeaux les plus surprenants ?
    a la meilleure recette que personne ne réussit ?
    a changé les habitudes de toute la maison ?
    a le mieux réalisé ses rêves de jeunesse ?
    réclame le plus de photos ?
    fait la route la plus longue pour venir ?
    a toujours un mot pour détendre ?
    est le plus fier des petits ?
    se vante de sa jeunesse sportive ?
    cache le mieux ses inquiétudes ?`);
  plus(Q.persoConnais, 'famille', `
    Le moment de la journée de famille préféré de {n} ?|Le café|Le repas|La veillée|Le matin calme
    Ce qui fait dire à {n} « c'était mieux avant » ?|Les prix|Les écrans|La politesse|Rien
    La photo que {n} montrerait en premier ?|Un mariage|Un bébé|Des vacances|Sa jeunesse
    Quand la maison est pleine, {n}…|Rayonne|Court partout|Cherche le calme|Compte les jours
    Ce que {n} apprendrait aux petits ?|Cuisiner|Jardiner|Jouer aux cartes|Bricoler
    Le mot qui décrit la famille selon {n} ?|Soudée|Bruyante|Unique|Compliquée`);
  plus(Q.persoOnde, 'famille', `
    Anecdote à raconter|Anecdote à oublier
    Ancienne mode|Retour de mode
    Enfant sage|Petite tornade`);
  plus(Q.persoOnde, 'amis', `
    Sortie tranquille|Expédition
    Ami fiable|Ami imprévisible`);
  ajouter(Q.mimes, `
    Pousser une brouette
    Un boulanger
    Gonfler un ballon
    Faire du trampoline
    Ramasser des champignons
    Essayer un jean trop serré`, vusMimes);
  plus(Q.persoDebat, 'famille', `
    Les cousins sont les premiers amis.|C'est vrai|Pas toujours
    Tu préfères : savoir tous les secrets de famille ou aucun ?|Tous|Aucun
    Un enfant doit choisir ses activités seul.|Seul|Avec aide
    Une grande fête de famille chaque été, c'est à faire.|On le fait|Trop de travail`);
  plus(Q.persoDebat, 'amis', `
    Un ami doit aimer les mêmes choses que nous.|Ça aide|Inutile
    Tu préfères : une soirée sans téléphone ou sans musique ?|Sans téléphone|Sans musique`);
  /* ---------- Réveillon et Famille : des situations précises, qui font raconter (charte : docs/QUESTIONS_CHARTE.md) ---------- */
  qui('reveillon', `
    dira « allez, une dernière » au moins quatre fois ?
    racontera demain une soirée bien plus folle que la vraie ?
    fera semblant de connaître les paroles à minuit ?
    repartira avec le manteau de quelqu'un d'autre ?
    gardera son manteau une heure en disant « je ne reste pas » ?
    téléphonera à minuit cinq sans entendre un seul mot ?
    fera un discours « très court » de douze minutes ?
    dira « demain je ne mange rien » en reprenant du dessert ?
    retrouvera un confetti dans ses affaires au mois de mars ?
    souhaitera la bonne année au voisin, au livreur et au chien ?
    enverra ses vœux le 15 janvier en accusant le réseau ?
    s'inscrira au sport en janvier et ira deux fois ?
    parlera encore de ce réveillon dans dix ans ?
    aura des courbatures demain d'avoir trop dansé ?
    demandera « c'est de qui, ça ? » à chaque chanson ?
    surveillera le four comme une fusée au décollage ?
    proposera un jeu pile quand tout le monde veut partir ?
    regardera l'heure en cachette dès 23 heures ?
    prendra la même résolution pour la troisième année de suite ?
    a eu la meilleure excuse de l'année pour un retard ?
    a le plus râlé cette année pour des choses minuscules ?
    a vécu l'anecdote la plus incroyable de l'année ?
    repartira avec la moitié du buffet dans une boîte ?
    cherchera son téléphone en le tenant à la main ?`);
  plus(Q.persoQui, 'famille', `
    refuserait le GPS et nous ferait visiter trois villages ?
    dit « il n'y a presque rien » devant un repas pour vingt ?
    coupe une part « toute petite » et revient trois fois ?
    essaie tous les prénoms de la famille avant le bon ?
    plie le papier cadeau pour l'an prochain ?
    dit « on y va » puis parle encore une heure dans l'entrée ?
    téléphone pour dire qu'il vient d'envoyer un message ?
    apporte un plat quand on lui a dit de venir les mains vides ?
    a un tiroir où l'on trouve vraiment de tout ?
    freine avec le pied depuis la place du passager ?
    ouvre la fenêtre quand tout le monde a froid ?
    resale la sauce des autres en douce ?
    connaît le cousin du voisin de n'importe qui ?
    fait mettre un pull aux autres parce qu'il a froid ?
    explique un jeu en oubliant la règle la plus importante ?
    invente une règle au moment où il perd ?
    a sa place à table et ne la cède à personne ?
    ressort nos bêtises d'enfants devant les invités ?
    imprime encore ses billets et ses itinéraires ?
    boucle sa valise trois minutes avant de partir ?
    a déjà grondé le mauvais enfant ?
    cache si bien les cadeaux qu'il ne les retrouve plus ?
    prend des nouvelles de l'un en appelant l'autre ?
    donne sa recette en oubliant exprès un ingrédient ?
    croit chuchoter alors que toute la table entend ?
    commence par « ça ne me regarde pas, mais… » ?`);
  debat('reveillon', `
    Résolution ratée le 3 janvier : on recommence ou on attend l'an prochain ?|On recommence|L'an prochain
    Un invité dort à 23 h 45 : on le réveille pour minuit ?|On le réveille|Il dort
    La dernière part de dessert : au plus rapide ou coupée en huit ?|Au plus rapide|En huit
    Plus de réseau à minuit : panique ou soulagement ?|Panique|Soulagement
    L'invité qui part à minuit dix est…|Raisonnable|Un lâcheur
    La musique du 31 : une seule personne décide ou chacun son tour ?|Une seule|Chacun son tour
    La vaisselle du réveillon se fait…|Le soir même|Le 2 janvier
    Resservir le même menu que l'an dernier, c'est…|Une tradition|De la flemme
    À minuit, on embrasse même les gens qu'on connaît à peine.|Tout le monde|Un signe suffit
    Tu préfères : relire tous tes messages de l'année ou revoir toutes tes photos ?|Les messages|Les photos
    Tu préfères : effacer ta pire gaffe de l'année ou revivre ton meilleur jour ?|Effacer|Revivre
    Tu préfères : tout savoir de l'an prochain ou n'avoir aucun indice ?|Tout savoir|Aucun indice
    Un vœu, ça se garde secret ou ça se dit à table ?|Secret|À table
    Celui qui reçoit le 31 a le droit d'aller dormir avant ses invités.|Bien sûr|Jamais
    À minuit, on filme ou on laisse le téléphone dans la poche ?|On filme|Dans la poche
    Tu arrives déguisé et personne ne l'est : tu assumes ou tu te changes ?|J'assume|Je me change`);
  plus(Q.persoDebat, 'famille', `
    Tonton refait la même blague : on rit ou on le lui dit ?|On rit|On le dit
    Un cadeau raté de la famille : on l'avoue ou on le range ?|On l'avoue|Au placard
    Vacances tous ensemble : une seule maison ou chacun la sienne ?|Une maison|Chacun la sienne
    La recette de mamie, on a le droit de l'améliorer ?|On peut|On n'y touche pas
    Un enfant perd au jeu : on le laisse gagner la suivante ?|On le laisse|Il apprend
    Un invité a une heure de retard au repas :|On l'attend|On commence
    Le plat est raté. Le dire au cuisinier ?|Avec tact|On se ressert
    Passer à l'improviste un dimanche, c'est…|Une bonne surprise|Un piège
    L'ado reste dans sa chambre pendant le repas :|On insiste|On le laisse
    Suivre ses enfants adultes sur les réseaux ?|Normal|Surtout pas
    Le groupe de messages de la famille :|Indispensable|En silencieux
    Tout le monde parle en même temps à table :|C'est la vie|Chacun son tour
    Le prénom du futur bébé ne plaît pas :|On le dit|On sourit
    Le chien réclame à table :|On cède|On résiste
    Prêter sa voiture à quelqu'un de la famille :|Sans hésiter|Avec conditions
    Le dernier morceau de fromage revient…|Au plus âgé|Au plus rapide
    Tu préfères : un an sans les plats ou sans les histoires de la famille ?|Sans plats|Sans histoires`);
  plus(Q, 'connaisReveillon', `
    La dernière minute de l'année, {n}…|Compte|Cherche son verre|Cherche du réseau|Est aux toilettes
    À minuit, {n} peut gagner une seule chose :|Du temps|De l'argent|Un voyage|Le silence
    Les huîtres sont à ouvrir, {n}…|S'en charge|Regarde un tuto|Disparaît|N'en mange pas
    La résolution de {n} tiendra jusqu'au…|2 janvier|31 janvier|Printemps|Prochain 31
    Sur la photo de groupe, {n}…|Tient l'appareil|Ferme les yeux|Se cache derrière|La refait dix fois
    On passe la chanson préférée de {n} :|Hurle les paroles|Danse aussitôt|Filme|Monte le son
    À deux heures du matin, on trouve {n}…|Au lit|Sur la piste|Près du buffet|En grand débat
    {n} doit apporter quelque chose le 31 :|Un plat maison|Un plat acheté|Des boissons|Sa bonne humeur
    Quelqu'un que {n} ne connaît pas l'embrasse à minuit :|Rend la bise|Recule|Fait connaissance|Fait semblant
    L'excuse de {n} pour ne pas danser ?|Mal au dos|Mauvaise chanson|Finit son verre|Aucune, ça danse
    Si l'année de {n} était un film :|Une comédie|De l'action|Une enquête|Un film muet
    L'objet que {n} a le plus utilisé cette année ?|La cafetière|Le canapé|La voiture|La télécommande
    Pour faire partir les derniers invités, {n}…|Bâille fort|Range autour|Va se coucher|Sert un café
    {n} retrouve ses résolutions de l'an dernier :|En rigole|Les recopie|Les jette|A tout réussi
    Le premier mot de {n} le 1er janvier ?|Café|Quelle heure ?|Chut|Bonne année`);
  plus(Q.persoConnais, 'famille', `
    {n} casse un verre chez des amis :|L'avoue|Le cache|Accuse le chat|En rachète six
    {n} reçoit un cadeau qui ne plaît pas :|Sourit trop|Le dit|L'offre ailleurs|Le met une fois
    Quand {n} perd son chemin…|Demande|S'entête|Appelle|Visite le coin
    Personne n'ose la dernière part. {n}…|Se dévoue|La coupe en deux|La repropose|La cache
    On appelle {n} pendant la sieste :|Répond quand même|Fait semblant|Rappelle le soir|Râle
    {n} trouve un billet par terre :|Cherche à qui|L'empoche|Paie sa tournée|Le laisse
    Le frigo de {n} contient toujours…|Du fromage|Des restes|Un dessert|De quoi nourrir dix
    {n} prépare le pique-nique :|Trois fois trop|Des chips|Tout maison|Oublie le pain
    Un enfant pose une question gênante à {n} :|Répond|Change de sujet|Rougit|Envoie ailleurs
    {n} perd aux cartes :|Veut une revanche|Accuse les cartes|Boude un peu|Félicite
    {n} aide à un déménagement :|Porte le lourd|Donne les ordres|Apporte à manger|A mal au dos
    Le repas chez les autres s'éternise, {n}…|Aide à ranger|S'endort|Relance un café|File
    {n} retombe sur son bulletin d'école :|Le montre|Le cache|Accuse le prof|Éclate de rire
    Où {n} cacherait un trésor ?|Au grenier|Dans la cuisine|Au jardin|Oublierait où
    Dans la valise de {n}, toujours en trop :|Des pulls|Des chaussures|Des livres|Des médicaments
    {n} rencontre un ancêtre. On parle de…|Ses amours|Ses recettes|Ses secrets|Ses journées
    Au téléphone, {n}…|Raccroche vite|Parle du temps|Dure une heure|Crie
    {n} garde un enfant qui ne veut pas dormir :|Une histoire|Une chanson|Négocie|S'endort avant
    Une araignée dans la salle de bain de {n} :|La sort|Crie|La laisse vivre|Change de pièce
    {n} doit chanter devant la famille :|Fonce|Veut un duo|Fuit|Fait semblant
    {n} cuisine et ça brûle :|Gratte le dessus|Commande|Dit « exprès »|Recommence
    {n} retourne une journée à l'école. Où ?|À la cantine|Au fond|Au premier rang|Dans la cour
    {n} a la télécommande :|Zappe sans fin|Garde sa chaîne|La perd|S'endort avec
    La phrase de {n} en partant ?|Je file|On s'appelle|J'oublie rien ?|Encore un mot
    Quelqu'un raconte une histoire déjà connue. {n}…|Écoute|Dit la fin|Corrige|Rit quand même
    {n} arrive avec dix minutes d'avance :|Attend dehors|Sonne|Fait le tour|Ça n'arrive pas
    Le chat dort sur la chaise de {n} :|Reste debout|Le pousse|Partage|Le photographie
    {n} apprend un secret de famille :|Le garde|Le dit à un seul|Le savait déjà|Se trahit
    La famille ouvre un restaurant. {n} est…|En cuisine|En salle|À la caisse|À table
    {n} retrouve un vieux jouet :|Y joue|Le garde|Le donne|Le répare`);
  plus(Q.persoOnde, 'famille', `
    Se dit à table|Se dit en cuisine
    Cadeau exposé|Cadeau caché
    Excuse valable|Excuse de tonton
    Repas pour deux|Repas pour vingt
    Bêtise racontée|Bêtise niée
    Règle respectée|Règle oubliée
    Se répare|Se rachète
    Facile à avouer|Dur à avouer`);
  plus(Q, 'ondeReveillon', `
    Se dit à minuit|Se dit le lendemain
    Résolution d'un jour|D'une vie
    Se mange debout|Se mange assis
    Fait fuir les invités|Les fait rester
    Vœu classique|Vœu jamais entendu
    À garder de l'année|À oublier vite
    Vœu pour soi|Vœu pour les autres
    Bruit discret|Réveille le voisin`);
  /* Remplacent des redites retirées. */
  qui('anniversaire', `
    dit « il ne fallait pas » en ouvrant déjà le paquet ?
    ajoute des bougies jusqu'à déclencher l'alarme ?`);
  debat('anniversaire', `
    Ta part de gâteau : le coin avec la crème ou le milieu bien moelleux ?|Le coin|Le milieu
    On oublie ton anniversaire : tu le dis ou tu attends de voir ?|Je le dis|J'attends`);
  debat('souvenirs', `
    On retrouve ton journal intime : tu le lis à table ou tu le brûles ?|Je le lis|Je le brûle
    Revoir son premier amour vingt ans après, c'est…|Une belle idée|Une erreur
    Tu préfères : retrouver ton vieux cartable ou ta vieille chambre ?|Le cartable|La chambre`);
  plus(Q.persoConnais, 'couple', `
    La dernière part du plat, {n}…|La laisse|La prend|La partage|La cache
    L'autre ronfle, {n}…|Pousse du coude|Migre au salon|Enregistre|Dort quand même
    L'autre veut repeindre le salon, {n}…|Prend un pinceau|Choisit la couleur|Négocie|Disparaît
    On monte un meuble à deux. {n}…|Dirige|Tient la lampe|Perd une vis|Fait le café
    L'autre demande « ça me va ? ». {n}…|Dit vrai|Dit toujours oui|Hésite trop|Fuit
    Le chauffage, pour {n}…|Plus chaud|Plus froid|Change en douce|Laisse l'autre`);
  plus(Q.persoConnais, 'amis', `
    {n} reçoit « on peut parler ? » :|Appelle aussitôt|Panique|Répond demain|Imagine le pire
    L'addition arrive, {n}…|Divise|Compte au centime|Invite|Va aux toilettes
    {n} connaît le secret d'un ami :|Ne dit rien|Le dit à un seul|Fait des allusions|Se trahit
    On part en week-end dans une heure. {n}…|A tout prêt|Cherche son sac|Dort encore|Avait oublié
    Une photo affreuse de {n} circule :|En rit|La fait effacer|Se venge|En fait son profil
    {n} croise un ex en soirée :|Salue|Se cache|Discute une heure|S'en va`);
  ajouter(Q.onde, `
    Se répare soi-même|Demande un expert
    Se remarque de suite|Passe inaperçu
    Bruit agréable|Bruit insupportable
    Vaut son prix|Hors de prix
    Se fait en pyjama|Demande un costume
    S'apprend en une heure|En une vie
    Bon premier métier|Métier de rêve
    Rentre dans une poche|Dans un camion
    Se raconte à un enfant|Pas avant 18 ans
    Fait dormir|Empêche de dormir
    Invention utile|Invention inutile`, new Set(Q.onde));
  ajouter(Q.mimes, `
    Porter trop de sacs de courses
    Chercher du réseau
    Marcher sur une brique de jouet
    Rater la dernière marche
    Goûter un plat trop pimenté
    Suivre un cours de yoga trop dur
    Ouvrir un bocal récalcitrant
    Rentrer sans réveiller la maison`, vusMimes);
})(window.App.QUESTIONS);
