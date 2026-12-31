/* Ramdam — LOT 1 (0.18.0) : contenu ajouté pour tous les jeux et tous les modes. À lire avant d'en ajouter : docs/QUESTIONS_CHARTE.md.
   Une ligne = une entrée ; champs séparés par « | ». Les redites sont bloquées par tests/redites_test.js. */
(function (Q) {
  const mettre = (dico, cle, t) => { const l = dico[cle] = dico[cle] || [], vus = new Set(l); t.split('\n').map((x) => x.trim()).filter(Boolean).forEach((x) => { if (!vus.has(x)) { vus.add(x); l.push(x); } }); };
  const P = Q.paquets;

  /* ---------- Qui de nous… ---------- */
  mettre(P.reveillon, 'qui', `
    se lèvera pour trinquer et renversera la salière ?
    dira « on est bien, là » vers une heure du matin ?
    connaîtra tous les voisins de table avant l'entrée ?
    se battra avec l'emballage du fromage ?
    inspectera le plan de table avant de dire bonjour ?
    finira la soirée pieds nus ?
    retirera ses chaussures en jurant qu'elles étaient confortables ?
    lancera une danse que personne ne connaît ?
    fera deviner le prix de son manteau ?
    gardera le dernier petit four pour plus tard et l'oubliera ?
    demandera le code du wifi avant de s'asseoir ?
    négociera pour rester « encore une chanson » ?
    rentrera avec des serpentins dans les cheveux ?
    proposera un bain de mer le 1er janvier ?
    lira l'horoscope de toute la table ?
    fera une photo de son assiette avant de goûter ?
    expliquera pourquoi il ne prend jamais de résolutions ?
    parlera déjà des vacances d'été avant minuit ?
    imitera un chanteur entre le plat et le dessert ?
    trouvera la fève avant même qu'on parle de galette ?
    fera croire qu'il a cuisiné un plat du traiteur ?
    tombera dans une grande conversation près des manteaux ?
    réclamera le silence pour écouter l'horloge ?
    applaudira le feu d'artifice du voisin ?
    dormira dans la baignoire si on manque de lits ?
    videra le lave-vaisselle pendant que tout le monde danse ?
    essaiera de compter à l'envers en anglais ?
    aura le meilleur mot de la soirée sans le faire exprès ?
    demandera un café à deux heures du matin ?
    fera son bilan de l'année avec un tableau ?
    offrira un petit cadeau que personne n'attendait ?
    ira voir s'il neige toutes les dix minutes ?
    mettra un pull par-dessus sa belle tenue ?
    trouvera un moule au fond du placard et fera un gâteau à minuit ?`);
  mettre(Q.persoQui, 'famille', `
    demande « tu as mangé ? » avant de dire bonjour ?
    garde une nappe trop belle pour servir ?
    ferme les volets à dix-sept heures ?
    baisse la radio pour mieux se garer ?
    coupe le gâteau en parts au millimètre ?
    découpe encore des articles pour les donner aux autres ?
    écrit ses messages avec un seul doigt ?
    signe ses messages comme une lettre ?
    crie dans le téléphone parce que c'est loin ?
    a un avis sur la façon de charger le coffre ?
    refait le lave-vaisselle derrière les autres ?
    compte les parts avant de compter les invités ?
    prend la météo pour une affaire personnelle ?
    retient le menu de chaque repas de famille ?
    promet un jeu court qui dure trois heures ?
    glisse un légume caché dans l'assiette des enfants ?
    défend une expression que personne n'emploie ailleurs ?
    a déjà rapporté un caillou de chaque voyage ?
    éteint les lumières derrière tout le monde ?
    range si bien les papiers qu'on ne les revoit jamais ?
    fait goûter son café pour prouver qu'il est bon ?
    a gardé la voiture familiale dix ans de trop ?
    fabriquait des cabanes dans le salon ?
    échangeait ses légumes contre le dessert d'un autre ?
    signait son carnet à la place des parents ?
    s'est coupé la frange tout seul un dimanche ?
    accusait le chien pour les biscuits disparus ?
    faisait durer l'histoire du soir une heure ?
    voulait toujours la place près de la fenêtre ?
    a perdu un vêtement neuf dès le premier jour d'école ?
    apprendrait à conduire à un petit sans trembler ?
    tricoterait une écharpe de trois mètres ?
    gagnerait un concours de tartes au village ?
    écrirait un livre sur notre famille ?
    changerait les noms dans ce livre pour éviter un procès ?
    demanderait une remise dans un magasin de luxe ?
    adopte tous les amis de ses enfants ?
    fait trois fois le tour du parking pour gagner dix mètres ?
    traite le robot de cuisine comme un membre de la famille ?
    a une boîte de boutons sans aucun vêtement qui va avec ?
    se relève pour vérifier le gaz ?
    remercie la voix du GPS ?`);
  mettre(Q.persoQui, 'amis', `
    propose une rando et oublie de regarder le dénivelé ?
    écrit « cinq minutes » quand il en reste quarante ?
    lit le message, sourit et oublie de répondre ?
    a gardé un vêtement prêté depuis trois ans ?
    a déjà menti pour rester sous la couette ?
    organise tout puis annule le premier ?
    commande « juste une salade » et pioche les frites des autres ?
    choisit le bar à cause du chien du patron ?
    a survécu au pire camping de nous tous ?
    lance un débat à l'heure de partir ?
    crée un groupe de messages pour chaque sortie ?
    a une théorie sur tout après minuit ?
    fait une capture d'écran au lieu de répondre ?
    connaît quelqu'un « qui peut nous avoir ça moins cher » ?
    s'est déjà trompé de fête ?
    appelle un ami pour garer sa voiture ?
    se découvre une allergie devant le ménage ?
    apporte un jeu dont personne ne comprend les règles ?
    a un surnom dont on a oublié l'origine ?
    transforme une course au pain en aventure de deux heures ?
    pleure à la fin d'une publicité ?
    ferait un discours de mariage à ne pas montrer aux parents ?
    achète le même blouson que nous en disant l'avoir vu avant ?
    monte le son quand on lui parle de ses erreurs ?
    a déjà raté un train en étant sur le quai ?
    croise une connaissance dans n'importe quelle ville ?
    se fait offrir le dessert partout ?
    revient du marché avec un meuble ?
    apprend trois mots d'une langue et ne parle plus que ça ?
    a la voiture qui sert de placard ?
    prend parti dans une dispute à la table d'à côté ?
    connaît par cœur la vie d'inconnus vus sur internet ?
    dirait « j'ai un plan » juste avant la catastrophe ?`);
  mettre(Q.persoQui, 'couple', `
    laisse un fond de lait pour ne pas jeter la bouteille ?
    dit « je n'ai pas faim » puis attaque l'assiette d'à côté ?
    garde les tickets des premiers rendez-vous ?
    sait où l'autre a posé ses lunettes ?
    règle son réveil sur six heures et ne se lève pas ?
    parle pendant les dialogues importants d'un film ?
    a déjà regardé un épisode en cachette ?
    prend les courbes de la route comme un pilote ?
    achète un coussin de plus pour le canapé ?
    refait le lit parce que l'autre l'a mal fait ?
    a un côté du lit non négociable ?
    invente les surnoms les plus ridicules ?
    annonce une mauvaise nouvelle avec un dessert ?
    croit être discret en préparant une surprise ?
    voit une araignée et appelle l'autre ?
    raconte la rencontre en changeant des détails ?
    a fait semblant d'aimer un plat au début ?
    a rangé la chambre à toute vitesse avant la première visite ?
    lit la conversation de l'autre « sans faire exprès » ?
    demande « tu dors ? » jusqu'à ce que ce soit faux ?
    trouve la solution trois jours après la discussion ?
    remplit le panier de choses absentes de la liste ?
    dit « tu te souviens ? » le plus de fois par semaine ?
    ferait dix kilomètres pour la glace préférée de l'autre ?
    laisse une tasse dans chaque pièce ?
    se vante du plat que l'autre a cuisiné ?
    prendrait la défense de l'autre même quand il a tort ?
    baisse le chauffage en douce ?
    danserait un slow au milieu d'un supermarché ?`);

  /* ---------- Le Débat ---------- */
  mettre(P.reveillon, 'debat', `
    Le décompte : à la télé ou sur la montre de quelqu'un ?|La télé|La montre
    Les enfants veillent jusqu'à minuit : oui, ou un faux décompte à 21 heures ?|Le vrai minuit|Le faux
    Une résolution, ça s'annonce devant tout le monde ?|Devant tous|En silence
    Un invité vient avec trois amis non prévus :|Plus on est de fous|C'est non
    Le premier repas de l'année : une soupe ou les restes du buffet ?|La soupe|Les restes
    Tu préfères : une fête géante chez des inconnus ou six amis dans une cuisine ?|Chez des inconnus|Dans la cuisine
    Le karaoké commence. Tu prends le micro ou la fuite ?|Le micro|La fuite
    Des vœux envoyés par un message groupé, ça mérite une réponse ?|Bien sûr|Pas vraiment
    Tu préfères : douze petites joies l'an prochain ou une seule immense ?|Douze petites|Une immense
    Le voisin sonne à cause du bruit : on baisse le son ou on l'invite ?|On baisse|On l'invite
    Quelqu'un raconte l'année entière, mois par mois :|On écoute|On le coupe en mars
    Il neige à minuit : dehors en tenue de fête ou au chaud à la fenêtre ?|Dehors|À la fenêtre
    La galette, on la mange dès le 1er janvier ?|Dès le 1er|On attend
    Tu préfères : perdre ta voix ou ton téléphone le soir du 31 ?|Ma voix|Mon téléphone
    Un ami est seul le 31 mais dit que ça va :|On va le chercher|On le croit
    Tu préfères : tout préparer chez toi ou rouler trois heures pour une fête ?|Chez moi|Je roule
    L'année nouvelle commence vraiment…|Le 1er janvier|À la rentrée
    La tenue achetée pour le 31, on la remet quand ?|Dès le lendemain|L'an prochain`);
  mettre(Q.persoDebat, 'famille', `
    La place devant dans la voiture revient…|Au plus grand|Au premier arrivé
    Un enfant dessine sur le mur du salon :|On efface|On encadre
    Un jouet cassé par un cousin :|Il en rachète un|On répare
    Tu préfères : une journée dans la peau de tes parents ou de tes enfants ?|Mes parents|Mes enfants
    La maison de vacances : même endroit chaque été ?|Toujours le même|On change
    On retrouve les lettres d'amour des grands-parents :|On les lit|On les range
    Le Père Noël : on tient le secret jusqu'à quel âge ?|Qu'il devine seul|On le dit à temps
    Qui a cuisiné ne fait pas la vaisselle.|Règle d'or|On aide tous
    Un ancien veut apprendre les jeux vidéo :|On lui montre|On se fait battre
    Tu préfères : dîner avec la famille d'il y a cent ans ou dans cent ans ?|Il y a cent ans|Dans cent ans
    Une photo de famille chaque année au même endroit :|Une belle idée|Une corvée
    Le chat a cassé le vase de famille :|On recolle|On respire enfin
    On apprend le secret d'un gâteau de famille par erreur :|On le garde|On le publie
    Partir vivre à l'étranger, la famille doit…|Encourager|Retenir un peu
    Les vêtements du grand pour le petit :|Du bon sens|Du neuf aussi
    Le tour de vaisselle :|Un planning|Au jeu de cartes
    Tu préfères : hériter de l'humour ou de la patience de la famille ?|L'humour|La patience
    Un enfant dit un gros mot très drôle :|On rit|On se retient
    Qui choisit le film du dimanche ?|Le plus jeune|Un vote
    Un repas de famille sans dessert, c'est…|Possible|Un scandale`);
  mettre(Q.persoDebat, 'amis', `
    Un ami chante faux et adore ça :|On chante avec|On le lui dit
    On te rend un livre taché :|Je ne dis rien|Je le fais remarquer
    Le groupe part sans attendre le retardataire :|C'est juste|C'est cruel
    Un ami raconte ton histoire mieux que toi :|Je le laisse|Je corrige
    L'addition se partage…|En parts égales|Chacun son plat
    Un ami t'offre un cadeau que tu lui avais offert :|Je ris|Je me tais
    Tu préfères : l'ami toujours en retard ou celui qui part toujours tôt ?|En retard|Qui part tôt
    On te demande ton avis sur un tatouage déjà fait :|Superbe|La vérité
    Deux amis se disputent :|On s'en mêle|On laisse passer
    Tu préfères : un voyage tout organisé ou un billet au hasard ?|Organisé|Au hasard
    Un ami annule pour rester au lit et l'avoue :|Respect|Il devait mentir
    Le conducteur choisit la musique.|C'est la loi|On vote
    Tu préfères : dix amis à une fête ou un ami pendant dix heures ?|Dix amis|Dix heures
    Un ami te doit dix euros depuis un an :|Je réclame|Je fais une croix
    Une photo de groupe où tout le monde est superbe sauf toi :|On la publie|On l'oublie
    Un ami découvre ta série préférée et s'endort :|Je le réveille|Je le quitte
    La dernière frite du plat commun :|On la propose|On la prend
    Tu préfères : lire dans les pensées de tes amis ou rester dans le flou ?|Lire|Le flou
    Appeler sans prévenir par message :|Ça fait plaisir|Ça fait peur
    Un surnom de collège, dix ans après :|On le garde|On l'enterre`);
  mettre(Q.persoDebat, 'couple', `
    La couette : une grande ou deux petites ?|Une grande|Deux petites
    Un épisode regardé sans l'autre :|Une trahison|Un détail
    La télé dans la chambre :|Avec plaisir|Jamais de la vie
    L'autre a tort devant des amis :|On le soutient|On rigole
    Tu préfères : un voyage surprise ou le préparer à deux ?|La surprise|À deux
    Les courses à deux, c'est…|Un moment à nous|Une épreuve
    Une chemise affreuse que l'autre adore :|Elle disparaît|Je fais avec
    Le même mot de passe pour tout le couple :|Pratique|Imprudent
    Tu préfères : une lettre par an ou un petit mot par jour ?|Une lettre|Un petit mot
    Se coucher fâchés :|Jamais|La nuit aide
    Le plat brûlé de l'autre :|On le mange|On commande
    Refaire votre premier rendez-vous au même endroit :|Tout de suite|Mieux vaut ailleurs
    Le dernier réveillé…|Fait le lit|Fait le café
    Chacun ses amis le vendredi soir :|Très sain|Pas trop souvent
    Tu préfères : lire dans les pensées de l'autre une heure ou jamais ?|Une heure|Jamais
    La liste des corvées sur le frigo :|Ça sauve tout|Ça tue l'amour
    Danser en public quand un seul en a envie :|On y va|On regarde
    Les cadeaux utiles, comme un aspirateur :|C'est touchant|C'est risqué`);

  /* ---------- Tu me connais ? ---------- */
  mettre(Q, 'connaisReveillon', `
    {n} arrive à la fête. Premier réflexe ?|Le buffet|Les bises|Un coin calme|La cuisine
    On demande un discours à {n} :|Improvise|Refuse net|Fait pleurer|Dit « bon appétit »
    Le voisin se plaint du bruit. {n}…|S'excuse|L'invite|Se cache|Baisse d'un cran
    Le plat du 31 est brûlé, {n}…|Appelle un livreur|Gratte|Dit que c'est grillé|En rit
    {n} tire la fève :|Montre sa couronne|La glisse à un enfant|L'avale presque|Choisit sa cour
    À une heure du matin, {n} parle surtout de…|Souvenirs|Projets|Nourriture|Du sens de la vie
    Le karaoké de {n}, c'est…|Une chanson triste|Un tube|Un duo|Jamais sans masque
    Le téléphone de {n} à minuit :|En feu|Déchargé|Oublié|En train de filmer
    Ce que {n} aimerait laisser dans l'ancienne année ?|Une habitude|Un objet|Les retards|Rien
    Si {n} pouvait rejouer un mois de l'année ?|Un mois d'été|Un mois de fête|Le mois dernier|Aucun
    Le 2 janvier, {n} est déjà…|En plein ménage|À la salle de sport|Sous un plaid|En train de compter
    Le bruit que fait {n} à minuit ?|Un cri|Un petit « ah »|Une chanson|Un ronflement
    Pour décorer la table, {n}…|Plie les serviettes|Met trois bougies|Délègue|En fait un chef-d'œuvre
    Un feu d'artifice, pour {n}, c'est…|Magique|Trop bruyant|À filmer|À allumer soi-même
    On propose un bain glacé à {n} le 1er janvier :|Y va|Tient la serviette|Trempe un orteil|Reste au lit`);
  mettre(Q.persoConnais, 'famille', `
    {n} entend un bruit bizarre la nuit :|Va voir|Réveille quelqu'un|Se cache|Se rendort
    Le pull tricoté offert à {n} :|Porté une fois|Porté chaque jour|Au chien|En photo seulement
    Le repas est servi, {n} crie…|À table|Ça refroidit|Une minute|Qui a fini le pain
    {n} choisit la place dans l'avion :|Hublot|Couloir|Près de l'aile|Près des toilettes
    Enfant, l'excuse de {n} pour un devoir non fait ?|Le chien|Un mal de ventre|Le cahier perdu|La vérité
    Le déguisement d'enfant de {n} ?|Super-héros|Animal|Costume royal|Un drap troué
    {n} doit réveiller la maison :|Doucement|En chantant|Ouvre les volets|Fait griller du pain
    Ce que {n} vérifie avant de partir ?|Le gaz|La porte|Les fenêtres|Rien du tout
    La salle d'attente, {n}…|Bavarde|Lit une vieille revue|Soupire|Regarde les autres
    {n} et les notices de médicaments :|Lit tout|A tous les effets|Les jette|Appelle un proche
    Une fuite d'eau chez {n} :|Coupe l'eau|Met une bassine|Regarde un tuto|Panique
    Dans la boîte à gants de {n} :|Des papiers|Des bonbons|Des lunettes|Un mystère
    {n} fait les courses avec un enfant :|Cède aux bonbons|Tient bon|Fait la course|Oublie la liste
    Le vêtement que {n} refuse de jeter ?|Un pull troué|Un vieux jean|Des pantoufles|Un tee-shirt
    {n} devient ministre d'un jour. Première loi ?|Sieste payée|Fromage gratuit|Moins de papiers|Plus de fériés
    Au marché, {n}…|Goûte tout|Négocie|Revient chargé|Parle une heure
    Le film que {n} peut revoir vingt fois ?|Une comédie|Un vieux classique|Un dessin animé|Un policier
    La première chose que {n} montre à un invité ?|Le jardin|Les travaux|Les photos|Le canapé
    {n} reçoit une amende :|Paie vite|Conteste|La cache|Accuse le panneau
    {n} parle à une plante :|Chaque matin|Pour s'excuser|Jamais|Elle est en plastique`);
  mettre(Q.persoConnais, 'amis', `
    {n} entre dans une pièce vide :|Allume tout|Oublie pourquoi|Met du son|S'allonge
    {n} doit appeler un service client :|Y va calmement|Repousse un mois|Fait appeler|Raccroche
    Le sac de {n} contient surtout…|Des miettes|Des chargeurs|Des tickets|Tout sauf les clés
    On offre un karaoké à {n} :|Premier au micro|Fait les chœurs|Filme|A mal à la gorge
    {n} voit une célébrité au restaurant :|Demande une photo|Fait semblant|Chuchote fort|Ne la reconnaît pas
    La chambre d'hôtel de {n} après une heure :|Rangée|Explosée|Vide|Transformée en buffet
    {n} raconte une anecdote :|Avec les bruitages|En dix secondes|Oublie la fin|L'embellit
    Un inconnu s'assoit à côté de {n} dans le train :|Casque|Bavardage|Faux sommeil|Change de place
    La recherche internet la plus honteuse de {n} ?|Un symptôme|Un ex|Une recette simple|Son propre nom
    Le réflexe de {n} dans un ascenseur en panne ?|Appuie partout|Raconte sa vie|Compte l'air|S'assoit
    {n} découvre un nouveau sport :|Achète tout|Essaie une fois|S'entraîne à fond|Regarde à la télé
    La note vocale de {n} dure…|Dix secondes|Une minute|Un podcast|Jamais de vocal
    {n} se retrouve dans un film policier :|L'enquête|Le suspect|Le témoin bavard|Le chien
    {n} perd un pari :|Paie de suite|Négocie|L'oublie|Double la mise
    La pire tenue de {n} date…|Du collège|D'un mariage|De l'été dernier|D'aujourd'hui
    Pour impressionner, {n}…|Cuisine|Cite un livre|Danse|Ne fait rien
    {n} trouve une fourmi dans son verre :|La sauve|Change de verre|Boit autour|Crie
    Au bowling, {n}…|Vise la rigole|Gagne sans parler|Danse après chaque lancer|Choisit la boule rose
    {n} aperçoit un collègue au supermarché :|Va le saluer|Change de rayon|Lève la main|Étudie les yaourts`);
  mettre(Q.persoConnais, 'couple', `
    Le bruit de l'autre que {n} connaît par cœur ?|Ses clés|Ses pas|Ses soupirs|Son rire
    La première dispute de {n} avec l'autre portait sur…|Du rangement|Un retard|De la nourriture|Plus aucune idée
    {n} garde le secret d'une surprise :|Une heure|Une semaine|Jusqu'au bout|Fait des indices
    Le tiroir de {n} vu par l'autre :|Un modèle|Un ravin|Un musée|Interdit
    Quand l'autre conduit, {n}…|Dort|Freine|Choisit la musique|Lit la carte
    L'autre part trois jours, {n}…|Mange du surgelé|Prend tout le lit|S'ennuie vite|Invite du monde
    {n} aimerait que l'autre apprenne à…|Cuisiner|Danser|Ranger|Se reposer
    Un dimanche de pluie, {n} propose…|Un film|Une sieste|Du tri|D'aller marcher
    Pour se faire pardonner de {m}, {n}…|Cuisine|Écrit|Plaisante|Fait la vaisselle
    {n} choisit un cadeau pour l'autre :|Des mois avant|La veille|Demande un indice|Achète pour soi
    La chanson dans la voiture, {n}…|Fait la deuxième voix|Change les paroles|Baisse le son|La remet dix fois
    {n} présente l'autre à un ancien camarade :|Avec fierté|Oublie de le faire|Raconte la rencontre|En rougissant
    Une soirée sans écran avec {n}, ça donne…|Un jeu|Une discussion|Un gâteau|Un coucher à 21 h
    L'autre veut un chien, {n}…|A déjà le nom|Dit non|Propose un poisson|Cède en un mois
    {n} pense que l'autre exagère sur…|Le ménage|Les horaires|Les achats|La météo
    La manie que {n} a prise de l'autre ?|Une expression|Un plat|Un rituel|Un rire
    {n} retrouve un vieux message de vos débuts :|Le relit deux fois|Le montre|Rougit|Corrige les fautes`);

  /* ---------- Longueur d'onde ---------- */
  mettre(Q, 'ondeReveillon', `
    Invité idéal|Invité redouté
    Buffet raté|Buffet légendaire
    Danse seul|Danse à deux cents
    Chanson pour manger|Pour sauter
    Se dit en riant|Se dit en pleurant
    Costume du dimanche|Costume de scène
    Se garde un an|Se jette le 2
    Arriver à 19 h|Arriver à minuit
    Premier de l'an calme|Agité
    Plat facile à servir|Vrai casse-tête`);
  mettre(Q, 'onde', `
    Se casse d'un rien|Survit à tout
    Odeur de vacances|Odeur de rentrée
    Se cache facilement|Impossible à cacher
    Fait gagner du temps|Fait perdre du temps
    Animal de compagnie|Animal de zoo
    Se fait seul|Se fait à cent
    Métier de jour|Métier de nuit
    Collant|Glissant
    Bon à l'apéritif|Bon au dessert
    Bonne excuse|Excuse ridicule
    Petit luxe|Folie de milliardaire
    Se porte chez soi|Se porte au palais
    Croustillant|Tout mou
    Fait rire un bébé|Fait rire un juge
    Tient dans une main|Tient dans un hangar
    Se perd tout le temps|Ne se perd jamais
    Héros|Méchant
    Musique de sieste|Musique de stade
    Se fait en silence|Réveille le quartier
    Vieillit bien|Vieillit mal
    Voyage d'une heure|Voyage d'une vie
    Bricolage de débutant|Travail de pro
    Se trouve en forêt|Se trouve en ville
    Bon conseil|Conseil dangereux
    Légume adoré|Légume boudé`);

  /* ---------- Mimes ---------- */
  mettre(Q, 'mimesReveillon', `
    Compter à l'envers jusqu'à minuit
    Déboucher une bouteille qui résiste
    Mener la chenille
    Ouvrir une huître
    Lancer des serpentins
    Faire la bise à vingt personnes
    Marcher avec des chaussures neuves
    Écrire ses vœux
    Se réveiller le 1er janvier
    Tirer les rois
    Regarder un feu d'artifice
    Souffler dans une langue de belle-mère
    Porter un plateau de verres
    Attendre minuit en luttant contre le sommeil
    Danser avec un enfant sur les pieds
    Fermer un pantalon après le repas
    Découper une dinde
    Tenir une résolution pendant dix secondes
    Faire un discours trop long
    Chercher son manteau dans une montagne de manteaux`);
  mettre(Q, 'mimes', `
    Un arbitre de football
    Un chirurgien
    Passer un portique de sécurité
    Un chat qui voit un concombre
    Changer une couche
    Tondre la pelouse
    Faire entrer une valise dans un coffre plein
    Un homme invisible
    Marcher sur la lune
    Un maître-nageur
    Attraper une mouche
    Se faire masser
    Manger des spaghettis
    Coudre un bouton
    Un flamant rose
    Descendre un toboggan
    Se coincer le doigt
    Un caissier de supermarché
    Un paresseux
    Enfiler une combinaison de plongée
    Pêcher une vieille botte
    Un défilé de mode
    Un cosmonaute qui a la nausée
    Écraser du raisin avec les pieds
    Traverser un pont suspendu`);
  mettre(Q, 'mimesFacile', `
    Un crocodile
    Manger une glace
    Un roi
    Sauter à la corde
    Une grenouille
    Boire à la paille
    Un lapin
    Faire un bonhomme de neige
    Mettre des chaussettes
    Taper sur un clavier
    Un oiseau`);
  mettre(Q, 'mimesDifficile', `
    Avoir une chanson dans la tête
    Un parapluie qui se retourne
    Le mal du pays
    Un lave-linge en plein essorage
    Attendre une réponse importante
    La jalousie
    Un ascenseur bondé
    Faire semblant de comprendre
    Un secret trop lourd
    Un courant d'air
    Une bougie qui fond
    Un embouteillage
    Arriver en avance
    Un malentendu
    La gravité
    Un distributeur qui avale la pièce
    Un touriste perdu qui fait comme si de rien n'était
    Une photo qui prend vie`);

  mettre(Q.persoMimes, 'famille', `
    Border un enfant
    Papi qui découvre un écran tactile
    Un enfant qui refuse ses épinards
    Apprendre à quelqu'un à faire ses lacets
    Une photo de famille où tout le monde bouge
    Bercer une poussette qui grince
    Réveiller un ado
    Porter un enfant endormi
    Distribuer les cartes
    Couper un gâteau en parts égales
    Construire une cabane en draps
    Quitter une fête en disant au revoir dix fois
    S'endormir avant l'enfant
    Tirer une petite souris de sous l'oreiller
    Compter pour une partie de cache-cache`);
  mettre(Q.persoMimes, 'amis', `
    Chercher ses clés au fond d'un sac
    Pousser une voiture en panne
    Danser quand le voisin frappe
    Partager une addition compliquée
    Faire semblant d'écouter
    Monter un barbecue sans notice
    Un ami qui raconte la fin du film
    Attendre un retardataire sous la pluie
    Chanter en voiture
    Un mauvais perdant
    Faire tenir cinq personnes sur une photo
    Dormir sur un canapé trop court
    Goûter le plat d'un ami qui cuisine mal
    Un karaoké raté
    Applaudir par politesse`);
  mettre(Q.persoMimes, 'couple', `
    Tirer la couette à soi
    Demander sa main et perdre la bague
    Porter l'autre au-dessus du seuil
    Attendre devant une cabine d'essayage
    Choisir un matelas en magasin
    Faire la paix après une dispute
    Pique-niquer avec des guêpes
    Rentrer tard sur la pointe des pieds
    Peindre un mur à deux
    Partager un parapluie trop petit
    Écrire une lettre d'amour
    Lire une carte routière à l'envers
    Préparer un petit déjeuner au lit
    Un premier baiser très timide
    Suivre un cours de danse à contretemps`);

  /* ---------- Téléphone dessiné ---------- */
  mettre(Q, 'dessinReveillon', `
    Un père qui poursuit une huître
    Minuit qui arrive en retard en courant
    Un cochon qui offre des vœux
    Un chat déguisé en boule à facettes
    Une girafe coiffée d'un chapeau trop petit
    Un tapis de sport abandonné en février
    Un canapé qui avale un invité
    Une chenille de grands-parents dans la neige
    Une fusée remplie de confettis
    Un gâteau qui fait un discours
    Des chaussures qui rentrent seules de soirée
    Un buffet gardé par un lion
    Une montre qui dort à minuit
    Un renne au chômage
    Une galette qui cache un éléphant`);
  mettre(Q, 'dessin', `
    Un facteur poursuivi par ses lettres
    Un escargot en excès de vitesse
    Une vache sur un trampoline
    Un frigo amoureux d'un radiateur
    Un poisson qui promène son humain
    Une pieuvre qui fait la vaisselle
    Un cactus qui cherche un câlin
    Un nuage dans une baignoire
    Un œuf qui a peur d'une poêle
    Une baleine dans une piscine gonflable
    Un chevalier coincé dans une porte tournante
    Un mouton chez le tricoteur
    Une banane en costume cravate
    Un extraterrestre au marché
    Un zèbre qui a perdu ses rayures
    Un réveil jeté par la fenêtre
    Une montagne qui a froid
    Un cheval sur une balançoire
    Une souris qui dirige une fromagerie
    Un volcan qui a le hoquet
    Un parapluie qui a peur de la pluie
    Un juge en pyjama
    Un cirque de fourmis
    Un camion rempli de moustaches
    Un bébé qui conduit un bus
    Une chaussette partie en voyage
    La lune qui lit une histoire
    Un pigeon garde du corps
    Un serpent qui essaie une écharpe
    Une tour de crêpes qui penche`);

  mettre(Q.persoDessin, 'famille', `
    Un pique-nique attaqué par des canards
    Une grand-mère championne de skate
    Un bébé chef de famille
    Un tonton coincé dans un toboggan
    La voiture des vacances qui déborde
    Un poulet rôti qui quitte la table
    Un pull tricoté pour une girafe
    Un arbre généalogique plein de singes
    Un grand-père qui dompte un robot
    Des cousins qui creusent jusqu'en Chine
    Une tente qui s'envole avec la famille
    Un monstre sous le lit qui a peur des enfants`);
  mettre(Q.persoDessin, 'amis', `
    Un camping sur un rond-point
    Un match de foot dans un ascenseur
    Un ami avalé par son canapé
    Une pizza qui arrive en hélicoptère
    Un karaoké dans une grotte
    Une voiture portée par ses passagers
    Un barbecue surveillé par des mouettes
    Un selfie avec un ours derrière
    Un château de cartes dans un train
    Une valise qui part sans son propriétaire
    Des amis perdus dans un magasin de meubles
    Un réveil caché dans une guitare`);
  mettre(Q.persoDessin, 'couple', `
    Deux escargots à un rendez-vous
    Un dîner aux chandelles pendant un orage
    Une couette tirée par deux équipes
    Un bouquet plus grand que la porte
    Cupidon qui rate sa cible
    Deux robots qui se tiennent la main
    Un tandem dans une côte
    Un mariage de pingouins
    Une lettre d'amour mangée par une chèvre
    Une barque qui prend l'eau au coucher du soleil
    Un slow dans une cuisine en feu
    Deux hérissons qui se font un câlin`);

  /* ---------- Petit bac ---------- */
  mettre(Q.persoBac, 'famille', `
    Vu dans un grenier
    Phrase de parent
    Jeu de cour de récré
    Interdit à table
    Prénom de chat
    Pour occuper un enfant
    Souvenir de vacances
    Plat du dimanche
    Vieil appareil
    Bêtise d'enfant`);
  mettre(Q.persoBac, 'amis', `
    Raison d'annuler
    Nom de groupe de rock
    À emporter en week-end
    Pari stupide
    Se dit à 3 h du matin
    Surnom d'ami
    Plat de colocation
    Sport à regarder
    Dans un sac de festival
    Dossier sur un ami`);
  mettre(Q.persoBac, 'couple', `
    Lieu de rendez-vous
    Petit surnom
    À faire un dimanche
    Cadeau à éviter
    Cause de fou rire
    Destination à deux
    Petite manie
    Plat pour deux
    Raison de bouder
    Chanson d'amour`);
  mettre(Q, 'bacReveillon', `
    Sur la table du 31
    Résolution
    Se dit à minuit
    Chanson pour danser
    Se passe en janvier
    À mettre pour le 31
    Fait du bruit
    Brille
    Cadeau de dernière minute`);
  mettre(Q, 'bac', `
    Se trouve sous un lit
    Coûte trop cher
    Se casse facilement
    Sent mauvais
    Objet qui roule
    Se mange avec les doigts
    Dans un film policier
    Qu'on perd souvent
    Nom de bateau
    Nom pour un chien
    Se fait le dimanche
    Dans la boîte à gants
    Plus petit qu'une main
    Chose collante
    Interdit à l'école
    Raison de se disputer
    Mot tendre`);
  /* ---------- Thèmes qui s'épuisaient en deux parties ---------- */
  mettre(P.boulot, 'qui', `
    garde un tiroir de survie rempli de gâteaux ?
    oublie de couper son micro en réunion ?
    imprime quarante pages pour en lire une ?
    a un mot de passe collé sous son clavier ?
    ferait croire à une panne pour finir plus tôt ?
    connaît le prénom de l'agent d'entretien et de ses enfants ?
    reste coincé dans l'ascenseur avec le directeur ?
    envoie un message sur le chef… au chef ?
    prend son café dans la tasse d'un autre ?
    mettrait une plante à la place de sa photo ?
    demande « tu as deux minutes ? » pour une heure ?
    garde son calme face au client impossible ?
    repart d'un salon avec trente stylos gratuits ?
    changerait de métier pour ouvrir une chambre d'hôtes ?`);
  mettre(P.boulot, 'debat', `
    Le micro-ondes du bureau et le poisson :|Chacun ses goûts|Interdit
    Tu préfères : un bureau avec vue ou un bureau avec porte ?|La vue|La porte
    Une réunion qui tenait en un message :|On se lève|On subit
    Un collègue finit tes gâteaux :|Je le dis|J'en cache d'autres
    Le repas de midi entre collègues, on parle travail ?|Un peu|Jamais
    Tu préfères : finir à 15 heures ou commencer à 11 heures ?|Finir tôt|Commencer tard
    Le tutoiement avec tout le monde au travail :|Plus simple|Pas avec tous
    Ton chef t'ajoute sur un réseau social :|J'accepte|Je fais le mort
    Le pot de départ surprise :|On adore|On le prévient
    La musique dans un bureau partagé :|Pour tous|Au casque`);
  mettre(P.souvenirs, 'qui', `
    connaissait par cœur le numéro fixe de ses amis ?
    enregistrait des chansons à la radio sans le début ?
    échangeait ses billes comme un banquier ?
    a pleuré le jour de la photo de classe ?
    faisait signer les plâtres de toute l'école ?
    a mangé de la colle ou de la pâte à sel ?
    avait un cartable plus lourd que lui ?
    a déclaré sa flamme par petit papier plié ?
    rembobinait les cassettes avec un crayon ?
    a enterré un trésor et ne l'a jamais retrouvé ?
    vendait des dessins à ses voisins ?
    connaît encore les récitations de l'école ?
    a gardé sa console sous le lit ?
    s'est endormi en classe et a rêvé tout haut ?`);
  mettre(P.souvenirs, 'debat', `
    Tu préfères : retrouver ton meilleur copain de CP ou ta maîtresse ?|Le copain|La maîtresse
    La cantine de l'école, avec le recul :|Pas si mal|Un traumatisme
    Tu préfères : une journée sans internet comme en 1990 ou un voyage en 2090 ?|1990|2090
    Le goûter de l'époque :|Pain et chocolat|Biscuits industriels
    Rejouer à cache-cache entre adultes :|Tout de suite|Mal aux genoux
    Ton premier téléphone, tu le ressortirais ?|Avec joie|Laissons-le dormir
    Les colonies de vacances :|Le bonheur|L'exil
    Ta coupe de cheveux à quinze ans :|J'assume|Elle n'existe pas
    Tu préfères : relire tes vieux cahiers ou revoir tes vieilles vidéos ?|Les cahiers|Les vidéos
    Une réunion d'anciens élèves :|J'y cours|Je suis malade`);
  mettre(P.fetes, 'qui', `
    secoue les paquets pour deviner ?
    emballe un vélo et on voit que c'est un vélo ?
    emmêle les guirlandes rien qu'en les regardant ?
    met la même chanson de Noël depuis novembre ?
    mange le calendrier de l'Avent en deux jours ?
    fait tomber l'ange du sapin chaque année ?
    ouvre ses paquets sans déchirer le papier ?
    déchire tout en quatre secondes ?
    dit « c'est exactement ce que je voulais » d'une voix bizarre ?
    a découvert la cachette des cadeaux ?
    porte le pull le plus affreux avec fierté ?
    laisse le sapin en place jusqu'en mars ?
    ferait un Père Noël très crédible ?`);
  mettre(P.fetes, 'debat', `
    Les cadeaux : le 24 au soir ou le 25 au matin ?|Le 24|Le 25
    Le sapin : tout en blanc ou toutes les couleurs ?|Tout en blanc|Mille couleurs
    Un cadeau fait à la main :|Le plus beau|Ça dépend des mains
    Tu préfères : Noël à la plage ou sous deux mètres de neige ?|La plage|La neige
    Un budget maximum pour les cadeaux :|Une bonne règle|Trop triste
    Les restes de fête :|Encore meilleurs|Pitié, une soupe
    Tirer au sort à qui l'on offre :|Très malin|Chacun offre à tous
    Le ticket de caisse dans le paquet :|Pratique|Vexant
    Le film de Noël qu'on connaît déjà :|Chaque année|Plus jamais`);
  mettre(P.ete, 'qui', `
    s'endort au soleil et garde la marque du livre ?
    creuse un trou sur la plage à quarante ans passés ?
    négocie un collier de coquillages ?
    entre dans l'eau en vingt minutes, orteil par orteil ?
    plante le parasol qui s'envolera ?
    ramène du sable jusque dans son lit ?
    connaît l'emplacement de chaque moustique ?
    achète une bouée géante et ne peut plus la gonfler ?
    parle au camping comme s'il en était le maire ?
    allume le barbecue avec un litre de fierté et zéro flamme ?
    revient bronzé d'une semaine de pluie ?
    envoie encore de vraies cartes postales ?
    met des tongs pour une randonnée ?
    goûte tous les parfums avant de prendre vanille ?`);
  mettre(P.ete, 'debat', `
    La serviette posée à 8 heures pour réserver :|Bien joué|Une honte
    Tu préfères : une semaine sans climatisation ou sans glaces ?|Sans clim|Sans glaces
    Départ en vacances à quatre heures du matin :|La route est à nous|De la folie
    Le melon : en entrée ou en dessert ?|En entrée|En dessert
    Du sable dans le sandwich :|Ça croque|Tout à la poubelle
    Tu préfères : un moustique ou un ronfleur dans la tente ?|Le moustique|Le ronfleur
    La crème solaire sous un ciel gris :|Toujours|Quand il fait beau
    Visiter un musée quand il fait trente degrés :|Il y fait frais|À la plage
    Les photos de pieds devant la mer :|Un classique|Ça suffit
    Regarder son travail en vacances :|Un coup d'œil|Téléphone éteint`);
  mettre(P.halloween, 'qui', `
    irait voir à la cave avec une bougie ?
    proposerait de se séparer pour aller plus vite ?
    ferait ami-ami avec le fantôme ?
    crierait devant son propre reflet ?
    se déguiserait en drap faute d'idée ?
    volerait les bonbons des plus petits ?
    vérifie derrière le rideau de douche ?
    dormirait lumière allumée après un film ?
    sculpterait une citrouille ratée mais touchante ?
    ferait un vampire qui s'évanouit devant le sang ?
    raconterait une histoire effrayante en riant trop tôt ?
    signerait un pacte sans lire les petites lignes ?
    adopterait la chauve-souris du grenier ?
    survivrait à tout le film grâce à la chance ?`);
  mettre(P.halloween, 'debat', `
    Tu préfères : une nuit dans un château hanté ou dans un cimetière ?|Le château|Le cimetière
    La porte grince. Tu avances ou tu recules ?|J'avance|Je recule
    Tu préfères : être vampire ou loup-garou ?|Vampire|Loup-garou
    Plus de bonbons et on sonne encore :|On éteint tout|On donne des fruits
    Un déguisement : drôle ou terrifiant ?|Drôle|Terrifiant
    Tu préfères : un fantôme bavard ou un zombie timide à la maison ?|Le fantôme|Le zombie
    Les adultes ont le droit de réclamer des bonbons.|Évidemment|Et la dignité ?
    Un film d'épouvante tout seul le soir :|Même pas peur|Jamais
    Faire peur à quelqu'un qui dort :|Très drôle|Trop cruel
    La soupe à la citrouille :|Un délice|De la décoration`);
  mettre(P.anniversaire, 'qui', `
    annonce son anniversaire un mois à l'avance ?
    prétend ne rien vouloir puis vérifie les paquets ?
    a déjà gâché une surprise par un mot de trop ?
    arrive avec une carte signée dans l'ascenseur ?
    chante la chanson une octave trop haut ?
    offre ce qu'il aimerait recevoir ?
    dit avoir vingt-neuf ans depuis longtemps ?
    oublie son propre âge et doit calculer ?
    pleure en lisant une carte musicale ?
    garde les bougies en forme de chiffres ?
    réclame une couronne toute la journée ?
    fait durer son anniversaire une semaine ?
    danserait sur la table à cent ans ?
    choisit un cadeau impossible à emballer ?`);
  mettre(P.anniversaire, 'debat', `
    Dévoiler son âge devant tout le monde :|Sans souci|Secret d'État
    Tu préfères : une fête avec trente invités ou un week-end à deux ?|Trente invités|À deux
    Le gâteau : fait maison et bancal ou acheté et parfait ?|Bancal|Parfait
    Une liste de cadeaux envoyée aux invités :|Efficace|Pas élégant
    Des serveurs qui chantent au restaurant :|Encore|Cachez-moi
    Tu préfères : recevoir un cadeau géant ou cinquante minuscules ?|Un géant|Cinquante petits
    Un cadeau arrivé trois mois en retard :|Toujours bon|C'est raté
    Ouvrir ses cadeaux devant les invités :|Devant tous|Plus tard
    Un vœu soufflé avec les bougies :|J'y crois|C'est de la cire
    Fêter les demi-anniversaires :|Deux gâteaux|Ridicule`);
  mettre(Q, 'connaisFetes', `
    Le sapin de {n} :|Au millimètre|Joyeux chaos|En plastique|Une plante décorée
    {n} emballe un cadeau :|Au cordeau|Au scotch|Dans un sac|Le fait emballer
    Le rôle de {n} le 24 ?|En cuisine|Aux lumières|Sur le canapé|En courses de panique
    {n} repère un cadeau à son nom :|Le secoue|Attend|Le soupèse|Demande un indice
    Le plat de fête que {n} attend ?|Le saumon|La volaille|Le fromage|La bûche
    La décoration de {n} chez soi ?|Tout le village|Une guirlande|Deux bougies|Celle de l'an dernier
    {n} croyait au Père Noël…|Jusqu'à 5 ans|Jusqu'à 10 ans|Jamais vraiment|Encore un peu
    Pour les courses de Noël, {n}…|Finit en octobre|Fait une liste|Court le 24|Offre des bons`);
  mettre(Q, 'connaisEte', `
    À la plage, {n} s'installe…|Près de l'eau|À l'ombre|Loin des gens|Au bar
    Le coup de soleil de {n} :|Chaque année|Jamais|Un seul bras|En forme de lunettes
    {n} au camping :|Comme un poisson dans l'eau|Dort dans la voiture|Range tout|Part à l'hôtel
    La glace de {n} fond, alors…|Lèche plus vite|En met partout|La donne|En reprend une
    Sur la plage, {n} choisit…|Les raquettes|Le château de sable|Les cartes|La sieste
    Le souvenir que {n} rapporte ?|Un aimant|Un caillou|Un plat du coin|Un gros rhume
    {n} entend un moustique la nuit :|Le chasse|Se couvre|Allume tout|Lui parle`);
  mettre(Q, 'connaisHalloween', `
    Le monstre qui ressemble à {n} le matin ?|Une momie|Un zombie|Un loup-garou|Un gentil fantôme
    {n} entre dans la maison hantée…|En tête|Au milieu|En dernier|Garde les sacs
    Le costume fait par {n} :|Une œuvre|Un drap|Acheté|Un chapeau et voilà
    Des enfants sonnent chez {n} :|Bonbons à volonté|Leur fait peur|Éteint la lumière|Se sert aussi
    {n} rencontre un fantôme :|Discute|Court|Lui vend l'appartement|Prend une photo
    La potion de {n} donnerait…|L'invisibilité|La richesse|La parole facile|Le sommeil
    Dans le grenier, {n} trouverait…|Un trésor|Un fantôme|Des araignées|Ses jouets
    Le cri de {n} :|Très aigu|Silencieux|Un gros mot|Un rire`);
  mettre(Q, 'connaisAnniversaire', `
    Quand on chante pour {n}…|Chante aussi|Regarde ses pieds|Dirige|Sourit trop longtemps
    Le vœu de {n} devant les bougies :|Raisonnable|Fou|Toujours le même|Oublie d'en faire
    Le gâteau idéal de {n} :|Au chocolat|Aux fruits|Glacé|Plutôt du fromage
    L'âge que {n} a dans sa tête ?|Sept ans|Vingt ans|Son âge|Cent ans
    {n} ouvre un paquet :|Déchire|Garde le papier|Lit la carte|Devine avant
    On oublie l'anniversaire de {n} :|Le rappelle|Boude|S'en moque|L'a aussi oublié
    Pour ses cent ans, {n} voudrait…|Danser|Dormir|Un grand banquet|Sauter en parachute
    Le cadeau fait par {n} :|Très personnel|Très utile|Très en retard|Très drôle`);
  /* Couple : questions plus intimes (tendre et séducteur, rien d'explicite). Leur version « tu » est dans questions_tu.js. */
  mettre(Q.persoConnais, 'couple', `
    Le geste de {m} qui donne des frissons à {n} ?|Un baiser dans le cou|Une main dans le dos|Un regard appuyé|Un mot à l'oreille
    {n} craque le plus pour {m} quand {m}…|Rit aux éclats|Se concentre|Sort bien habillé|Se réveille à peine
    Le baiser préféré de {n} avec {m} ?|Celui du réveil|Celui sous la pluie|Le tout premier|Celui qu'on vole en cachette
    Une soirée en amoureux avec {m}, {n} choisit…|Bougies et bon plat|Bain à deux|Slow dans le salon|Couette et confidences
    Ce que {n} aimerait entendre plus souvent de {m} ?|Tu me plais|Je t'admire|Tu m'as manqué|Merci
    Pour séduire {m}, l'arme secrète de {n} ?|Le sourire|La cuisine|L'humour|Les yeux doux
    {n} tombe sous le charme de {m} surtout…|Le matin|Sur la piste de danse|Aux fourneaux|Quand {m} défend ses idées
    La tenue de {m} que {n} préfère ?|Très chic|Le vieux tee-shirt|La tenue de sport|Le pyjama
    Dans les bras de {m}, {n}…|S'endort|Parle sans fin|Demande un massage|Ne veut plus bouger
    Quand {m} manque à {n}, c'est surtout…|Son odeur|Sa voix|Sa chaleur|Ses bêtises
    Le petit mot que {n} aimerait trouver dans sa poche ?|J'ai envie de te voir|Tu es tout pour moi|Ce soir, je cuisine|Devine à quoi je pense
    Le moment où {n} se sent le plus proche de {m} ?|Au lit, à discuter|En voiture|Après un fou rire|En se serrant sans rien dire
    La surprise romantique que {n} rêve de recevoir ?|Une nuit ailleurs|Une lettre|Un dîner préparé|Un massage aux bougies
    {n} avoue un faible chez {m} pour…|La voix|Les mains|Le regard|La nuque
    Pour dire « viens près de moi », {n}…|Tapote le canapé|Fait les yeux doux|Vole la télécommande|Le dit tout net
    Le secret d'un couple qui dure, pour {n} ?|Rire ensemble|Se parler|Se toucher souvent|Garder du mystère
    Ce que {n} a gardé en secret de vos débuts ?|Un message|Un ticket|Une photo|Juste le souvenir
    {n} aperçoit {m} de loin dans une salle pleine :|Fait un clin d'œil|Fonce l'embrasser|Regarde sans rien dire|Envoie un message
    Le week-end sans personne avec {m}, {n} veut…|Ne pas quitter le lit|Partir à la mer|Cuisiner à deux|Se promener main dans la main
    Ce qui rend {n} un peu timide devant {m} ?|Un compliment|Un long regard|Danser|Dire ses sentiments
    La façon préférée de {n} de s'endormir avec {m} ?|En cuillère|Une main posée|Les pieds mêlés|Chacun son côté
    Si {n} n'avait qu'une phrase à dire à {m} ce soir ?|Je te choisirais encore|Tu me fais du bien|J'ai envie de toi près de moi|Merci d'être là
    Le surnom tendre que {n} préfère entendre ?|Mon cœur|Chéri ou chérie|Un surnom ridicule|Juste le prénom, tout bas
    Pour {n}, le plus sexy chez {m}, c'est…|L'assurance|L'humour|La douceur|La façon de regarder`);
  mettre(Q.persoQui, 'couple', `
    rougit encore d'un compliment de l'autre ?
    réclame un massage et ne le rend jamais ?
    a craqué en premier, même si l'autre jure le contraire ?
    vole un baiser au milieu d'une dispute pour la finir ?
    regarde l'autre dormir avec un sourire idiot ?
    prépare un bain aux bougies pour se faire pardonner ?
    fait semblant d'avoir froid pour se coller à l'autre ?
    envoie « tu me manques » après deux heures ?
    connaît l'endroit exact qui fait fondre l'autre ?
    lance un slow dans la cuisine sans prévenir ?`);
  mettre(Q.persoDebat, 'couple', `
    Le plus beau des réveils à deux :|Un long câlin|Le petit déjeuner au lit
    Pour dire je t'aime :|Avec des mots|Avec des gestes
    Une soirée en amoureux réussie :|Sortir et se faire beaux|Rester collés à la maison
    Dans la rue avec l'autre :|Main dans la main|Chacun ses mains
    Après une dispute :|Le câlin d'abord|La discussion d'abord
    Le plus romantique :|Une lettre écrite à la main|Une escapade surprise`);
  mettre(Q.persoConnais, 'couple', `
    Le moment de la journée où {n} a le plus envie d'un câlin de {m} ?|Au réveil|En rentrant|Devant un film|Juste avant de dormir
    Quand {m} murmure à son oreille, {n}…|Frissonne|Rougit|Rit bêtement|En redemande
    Le parfum ou l'odeur de {m} qui fait craquer {n} ?|Son parfum|Sa peau au réveil|Ses cheveux lavés|Son pull porté
    Pour un tête-à-tête, l'endroit rêvé de {n} ?|Une cabane|Une plage le soir|Un bel hôtel|Le canapé sous un plaid
    Quand {m} se fait beau ou belle, {n}…|Le dit tout de suite|Regarde en douce|Propose de rester là|Se change aussi
    Le geste discret de {n} pour dire « je t'aime » ?|Serrer la main|Un café apporté|Un regard|Trois petites pressions
    La chanson lente démarre : {n}…|Attrape {m} par la taille|Attend qu'on l'invite|Chante à son oreille|Marche sur ses pieds
    Ce que {n} trouve irrésistible chez {m} au réveil ?|Les cheveux en bataille|La voix endormie|Le premier sourire|La chaleur
    La déclaration qui ferait le plus d'effet à {n} ?|Devant tout le monde|Tout bas, au lit|Écrite à la main|Sans un mot
    Pour réchauffer une soirée avec {m}, {n} commence par…|Éteindre les téléphones|Mettre de la musique|Proposer un massage|Ouvrir une bouteille
    Le baiser que {n} ne refuse jamais à {m} ?|Dans le cou|Sur le front|Sur la main|Volé entre deux portes
    Loin de {m} un soir, {n} envoie…|Un message tendre|Une photo souriante|Un message vocal|Juste un cœur
    Ce qui fait battre le cœur de {n} comme au début ?|Une surprise|Un long regard|Se retrouver après une absence|Un compliment inattendu
    Le jeu de séduction préféré de {n} ?|Faire durer le suspense|Taquiner|Les yeux dans les yeux|Aller droit au but
    Au premier baiser avec {m}, {n} avait surtout…|Le cœur qui cogne|Peur de rater|Un grand calme|Envie de recommencer
    La grasse matinée idéale de {n} avec {m} ?|Des câlins sans fin|Le petit déjeuner au lit|Des confidences|Se rendormir enlacés
    Un compliment de {m} sur son charme, et {n}…|Fond|Joue la modestie|En rajoute|Rend la pareille
    Ce que {n} voudrait ralentir pour mieux savourer avec {m} ?|Les matins|Les dîners|Les câlins|Les vacances
    La petite attention de {m} qui fait le plus d'effet à {n} ?|Un bain qui coule|Un mot sur le miroir|Le plat préféré|Un massage des pieds`);
  mettre(Q.persoQui, 'couple', `
    demande un dernier câlin et fait arriver tout le monde en retard ?
    écrit les messages les plus tendres ?
    fait les yeux doux pour obtenir ce qu'il veut ?
    garde en mémoire chaque détail du premier baiser ?
    propose un massage avec une idée derrière la tête ?
    met un parfum spécialement pour l'autre ?
    s'endort en tenant la main de l'autre ?
    invente une excuse pour rentrer plus tôt à deux ?
    rougit quand on raconte leur rencontre ?
    dit « cinq minutes de câlin » et en prend soixante ?`);
  mettre(Q.persoDebat, 'couple', `
    Le meilleur moment pour un câlin :|Le matin|Le soir
    Pour se séduire à nouveau :|Un dîner habillés chic|Une soirée en pyjama
    Le plus troublant :|Un long regard|Un mot à l'oreille
    Se retrouver après une absence :|Se jeter dans les bras|Faire durer le plaisir
    La surprise la plus tendre :|Préparée pendant des semaines|Improvisée ce soir
    En amoureux :|Danser serrés|Marcher sous les étoiles`);
  mettre(Q.persoConnais, 'couple', `
    Ce que {m} fait sans le savoir et qui charme {n} ?|Fredonner|Froncer les sourcils|Se passer la main dans les cheveux|Parler avec passion
    Quand {m} pose la tête sur son épaule, {n}…|Ne bouge plus d'un millimètre|Embrasse ses cheveux|Passe un bras autour|Parle tout bas
    La saison où {n} a le plus le cœur qui bat pour {m} ?|Sous la neige|Au printemps|En plein été|Sous la pluie d'automne
    Le rendez-vous surprise que {n} organiserait pour {m} ?|Pique-nique au coucher du soleil|Dîner aux chandelles|Nuit sous les étoiles|Retour sur le lieu du premier
    Ce que {n} aime sentir quand {m} dort tout près ?|Son souffle|Sa main|La chaleur|Ses pieds froids
    Pour se réconcilier avec {m}, le geste de {n} ?|Ouvrir les bras|Embrasser sans prévenir|Glisser un mot doux|Préparer un café
    Le slow parfait avec {m}, pour {n}, c'est…|Dans la cuisine|Sur une terrasse|À un mariage|Pieds nus dans le salon
    Ce que {m} porte et qui fait tourner la tête à {n} ?|Du rouge|Une chemise|Un vêtement emprunté|Rien de spécial, juste le sourire
    Si la lumière s'éteint pendant le dîner avec {m}, {n}…|Cherche sa main|Vole un baiser|Allume des bougies|Raconte un secret
    L'aveu que {n} ferait plus facilement à {m} dans le noir ?|Avec toi, je suis bien|J'ai peur sans toi|Je te regarde souvent|J'ai encore le trac
    La photo de {m} que {n} regarde en secret ?|Un fou rire|Un portrait endormi|Une tenue de fête|Un souvenir de vacances
    Le « bonne nuit » idéal de {n} avec {m} ?|Un long baiser|Des confidences|Une caresse dans les cheveux|S'endormir enlacés
    Au milieu d'une foule, {n} garde le contact avec {m} par…|La main|La taille|Des regards|Des messages
    Ce qui a le plus de charme chez {m} quand personne ne regarde ?|Sa façon de chanter|Sa tendresse|Ses grimaces|Son calme
    Pour une nuit d'hôtel avec {m}, {n} emporte d'abord…|Une belle tenue|Des bougies|De quoi grignoter au lit|Une playlist`);
  mettre(Q.persoQui, 'couple', `
    embrasse l'autre au moindre feu rouge ?
    relit les vieux messages tendres le soir ?
    demande « tu m'aimes ? » juste pour l'entendre ?
    pique le pull de l'autre pour garder son odeur ?
    prépare une surprise et vend la mèche d'excitation ?
    fait le premier pas pour se réconcilier sous la couette ?
    dit « reste encore un peu » chaque matin ?
    drague l'autre comme au premier jour ?`);
  mettre(Q.persoDebat, 'couple', `
    Un mot doux :|Dans la poche|Sur le téléphone
    La plus belle preuve de tendresse :|Un massage sans rien demander|Un petit déjeuner surprise
    Pour les retrouvailles du soir :|D'abord un baiser|D'abord raconter la journée
    Le rendez-vous idéal :|Prévu et attendu|Décidé à la dernière minute`);

  /* ---------- Mode Amis enrichi (0.19.0) ---------- */
  mettre(Q.persoQui, 'amis', `
    arrive en retard à une fête organisée chez soi ?
    aurait déjà trouvé un surnom au serveur ?
    finirait la nuit à refaire le monde avec le videur ?
    dit « une dernière et on y va » cinq fois par soirée ?
    a déjà quitté une soirée par la fenêtre ?
    se fait des amis dans la file des toilettes ?
    a déjà gardé un gobelet de festival comme un trophée ?
    change le morceau en plein milieu du refrain ?
    s'endort dans un coin pendant que la fête continue ?
    a déjà cherché son téléphone en téléphonant avec ?
    survivrait le moins longtemps sans batterie ?
    envoie dix messages d'une ligne au lieu d'un seul ?
    répond « mdr » avec un visage de pierre ?
    supprime un message juste après l'envoi ?
    enquête sur un rendez-vous amoureux mieux que la police ?
    aurait un faux profil pour espionner tranquille ?
    connaît le prénom de tous les ex du groupe ?
    a déjà présenté le même « amour de ma vie » trois fois ?
    tomberait sous le charme du moniteur de ski ?
    ferait une demande en mariage dans un fast-food ?
    donnerait un faux numéro avec un grand sourire ?
    se remettrait avec son ex « juste pour voir » ?
    raconterait son rendez-vous minute par minute dès le lendemain ?
    fait croire qu'il connaît le vin en faisant tourner le verre ?
    commande le plat le plus cher quand on partage l'addition ?
    disparaît au moment de payer ?
    a toujours un bon de réduction périmé ?
    vendrait nos secrets pour un burger à deux heures du matin ?
    remplit sa valise la veille à minuit ?
    part trois jours avec six paires de chaussures ?
    perdrait son passeport dans la file d'embarquement ?
    ferait un planning minuté pour des vacances ?
    réserverait un logement affreux « mais très bien placé » ?
    ronfle le plus fort et le nie le lendemain ?
    prend la meilleure chambre sans demander ?
    laisserait la vaisselle « tremper » toute la semaine ?
    colle un mot anonyme sur le frigo de la colocation ?
    mange le yaourt d'un autre et accuse le chat ?
    rendrait une voiture prêtée avec le réservoir vide ?
    se fait passer pour un expert après une seule vidéo ?
    a commencé six sports et gardé seulement les baskets ?
    s'inscrit à la salle de sport et y va deux fois ?
    quitterait son travail en chantant ?
    enverrait à son chef un message destiné au groupe ?
    écrirait « bien à vous » à un ami ?
    fait des captures d'écran « au cas où » ?
    a un avis sur un film après la bande-annonce ?
    tricherait à un jeu où il n'y a rien à gagner ?
    relit la règle du jeu pour prouver qu'il avait raison ?
    boude après une partie perdue ?
    ferait le meilleur menteur dans une émission de télé ?
    serait éliminé le premier dans une émission de survie ?
    nous vendrait pour gagner une télé-réalité ?
    finirait en garde à vue par malentendu ?
    serait le cerveau d'un braquage ?
    ferait tout rater en riant pendant le braquage ?
    aurait un alibi avant même la question ?
    avouerait tout après deux minutes au commissariat ?
    négocierait une trêve avec les zombies ?
    serait mordu en voulant filmer le zombie ?
    pourrait devenir célèbre pour une très mauvaise raison ?
    mériterait un film sur sa vie sentimentale ?`);
  mettre(Q.persoDebat, 'amis', `
    Un ami met ton appel sur haut-parleur sans le dire :|Trahison|Pas grave
    Voir un message arriver et répondre trois jours après :|Normal|Malpoli
    Un groupe de discussion sans l'un des amis :|C'est utile|C'est cruel
    On découvre un profil de rencontre d'un ami en couple :|On parle|On se tait
    Le nouvel amour d'un ami vient à toutes les soirées :|Bienvenue|Parfois non
    Un ami invité arrive avec trois inconnus :|Plus on est de fous|Dehors
    Celui qui ne boit pas paie-t-il autant ?|Oui, on partage|Non, sa part
    Un ami gagne beaucoup plus que les autres :|Il paie plus|Pareil que tous
    Celui qui dort au salon paie-t-il moins ?|Oui, logique|Non, même prix
    Les vacances entre amis avec les enfants des autres :|La joie|Le piège
    Un ami veut se remettre avec un ex affreux :|On l'arrête|On le soutient
    On peut couper les ponts par message.|Ça suffit|C'est lâche
    Un ami copie ton style de la tête aux pieds :|C'est flatteur|C'est gênant
    Le témoin raconte un dossier au mariage :|Obligatoire|Interdit
    Un enterrement de vie de célibataire à 400 € :|On y va|On dit non
    Un cadeau commun :|Tout le monde paie pareil|Chacun met ce qu'il veut
    Un ami vend quelque chose à un ami :|Prix d'ami|Prix normal
    Une soirée « sans cadeau » :|On vient les mains vides|On apporte quand même
    La pire trahison entre amis :|Répéter un secret|Draguer son ex
    Passer la soirée sur son téléphone :|Chacun fait comme il veut|On confisque
    Un ami publie ta photo sans demander :|C'est le jeu|Il l'enlève
    Partager sa position avec ses amis en permanence :|Rassurant|Flippant
    Un ami raconte la fin d'une série :|On pardonne|On ne pardonne pas
    Un ami arrive toujours les mains vides :|On le lui dit|On s'en moque
    Un ami au chômage part en vacances :|Il a raison|Il exagère
    Dire non à une soirée sans donner de raison :|C'est sain|C'est froid
    Le bon moment pour quitter une soirée :|Tant qu'on s'amuse|À la fermeture
    Réveiller un ami à 4 h pour une peine de cœur :|Toujours|Demain matin
    Avoir un ami que personne d'autre ne supporte :|On l'invite|On le voit seul
    Faire semblant d'aimer un cadeau :|Par gentillesse|C'est mentir
    Un ami arrête l'alcool :|On adapte la soirée|On ne change rien
    Au karaoké :|Tout le monde chante|On a le droit de refuser
    Emménager avec son meilleur ami :|Le rêve|La fin de l'amitié
    Un ami te demande d'être garant de son loyer :|J'accepte|Je refuse
    Une amitié qui ne tient que par les souvenirs :|On la garde|On la laisse filer
    Un collègue t'ajoute sur ton réseau privé :|J'accepte|J'ignore
    Un chef peut-il venir à la soirée ?|Oui, sans souci|Jamais
    Dire à un ami que son bébé pleure trop :|Ça se dit|On supporte
    Un ami triche pour rire :|C'est drôle|La partie s'arrête
    Le perdant du jeu fait la vaisselle :|Bonne règle|Mauvaise idée`);
  mettre(Q.persoConnais, 'amis', `
    {n} découvre 200 messages non lus dans le groupe. Son réflexe ?|Tout lire|Lire les trois derniers|Demander un résumé|Tout marquer comme lu
    Le message que {n} enverrait par erreur au mauvais groupe ?|Une critique|Une photo ridicule|Un secret|Une liste de courses
    La raison la plus probable d'un retard de {n} ?|Les vêtements|Les clés|La sieste|Une série à finir
    Dans un braquage de cinéma, le rôle de {n} ?|Le cerveau|Le volant|Le guet|L'otage volontaire
    Ce que {n} sauverait en premier d'une colocation en feu ?|Le téléphone|Les photos|La console|Le fromage
    En colocation, le vrai défaut de {n} ?|La vaisselle|Le bruit|La salle de bain occupée|Les mots sur le frigo
    Le rôle de {n} dans un groupe de rock ?|Chanter devant|Taper sur la batterie|Gérer l'argent|Vendre les t-shirts
    Une émission où {n} irait loin ?|Survie sur une île|Cuisine|Culture générale|Chanson
    L'argument de {n} pour convaincre tout le monde de sortir ?|On n'a qu'une vie|Juste un verre|Je conduis|Il y aura à manger
    Le SMS que {n} regrette encore ?|À un ex|À un chef|À trois heures du matin|À la mauvaise personne
    La technique de drague de {n} ?|L'humour|Le regard mystérieux|Les questions|Attendre un miracle
    Au premier rendez-vous, ce qui ferait fuir {n} ?|Le téléphone sur la table|Parler de son ex|Les gros retards|Ne rien laisser goûter
    Le lieu d'un premier rendez-vous choisi par {n} ?|Un bar|Un musée|Une balade|Un kebab assumé
    La chanson qui fait courir {n} vers la piste ?|Un tube des années 80|Du rap|De l'électro|Une chanson de mariage
    À deux heures du matin, l'envie de {n} ?|Un kebab|Son lit|Une autre fête|Une grande discussion
    Le lendemain de fête, le remède de {n} ?|Dormir|Manger gras|Marcher dehors|Jurer que c'est la dernière
    Ce que {n} emprunte et ne rend jamais ?|Des livres|Des vêtements|Des chargeurs|Des boîtes en plastique
    La phrase que {n} répète le plus aux amis ?|Je te rembourse demain|J'arrive|Je te l'avais dit|On remet ça bientôt
    Pour un pari, {n} irait jusqu'à…|Se raser la tête|Chanter dans le métro|Manger un piment|Rien, trop risqué
    Le tatouage que {n} pourrait vraiment se faire ?|Un mot|Un animal|Un dessin d'ami|Une pizza
    Avec 1 000 € à dépenser ce week-end, {n} choisit…|Un voyage|Des vêtements|Une fête pour tous|Le livret A
    La place préférée de {n} en voiture entre amis ?|Au volant|À la musique|Au fond, pour dormir|Près de la fenêtre
    Le premier objet dans la valise de {n} ?|Un chargeur|Une trousse à pharmacie|Un maillot|Des jeux
    En vacances entre amis, ce qui agace {n} ?|Les levers tardifs|Les visites|La vaisselle|Les comptes d'argent
    Le mensonge préféré de {n} au travail ?|Je suis en réunion|Mon micro ne marche pas|C'est presque fini|Je n'ai pas vu le mail
    Pendant une réunion trop longue, {n} pense à…|Au déjeuner|Aux vacances|À une liste de courses|À une démission théâtrale
    Le dossier que le groupe garde sur {n} ?|Une photo|Une vidéo|Un message|Une histoire de vacances
    Le film que {n} adore sans l'avouer ?|Une romance de Noël|Un dessin animé|Un film d'action idiot|Un vieux nanar
    La superstition de {n} avant un moment important ?|Un vêtement fétiche|Toucher du bois|Une chanson|Aucune, promis
    Le rôle de {n} à un mariage ?|Lancer la danse|Vider le buffet|Pleurer au discours|Consoler les cousins`);
  mettre(Q.persoOnde, 'amis', `
    Message innocent|Message de drague
    Bon plan|Arnaque
    Ex oublié|Ex toujours là
    Petit potin|Scandale
    Film culte|Navet assumé
    Tenue classe|Tenue de clown
    Compliment sincère|Compliment intéressé
    Métier tranquille|Métier de fou
    Bon colocataire|Colocataire à fuir
    Chef cool|Chef cauchemar
    Achat malin|Achat ridicule
    Geste romantique|Geste gênant
    Bonne raison d'annuler|Raison minable
    Plat de lendemain de fête|Plat de grand restaurant
    Chanson qui vide la piste|Chanson qui la remplit
    Mensonge poli|Mensonge honteux
    Bar tranquille|Bar louche
    Se raconte au travail|Ne se raconte qu'ici
    Danger réel|Peur ridicule
    Surnom mignon|Surnom humiliant
    Vacances de rêve|Vacances de survie
    Pari amusant|Pari stupide
    Objet qu'on prête|Objet intouchable
    Tatouage discret|Tatouage regretté
    Voisin de rêve|Voisin de cauchemar`);
  mettre(Q.persoMimes, 'amis', `
    Se prendre une porte vitrée
    Draguer au supermarché
    Un selfie raté dix fois de suite
    Porter six verres à la fois
    Descendre une piste noire quand on débute
    Un DJ qui se prend au sérieux
    Se faire refuser l'entrée d'une boîte
    Faire croire qu'on prend des notes
    Chercher du réseau en pleine montagne
    Dormir debout dans le métro
    Un influenceur devant son assiette
    Mettre une housse de couette
    Un serveur qui renverse le plateau
    Cacher un cadeau trop gros
    Marcher sur la pointe des pieds à quatre heures
    Se battre avec un parasol
    Un arbitre insulté par tout le stade
    Un premier cours de yoga
    Une dispute au téléphone
    Avaler un piment sans rien montrer
    Un voisin qui écoute aux portes
    Une audition pour une émission de chant
    Un démineur très nerveux
    Se réveiller en retard pour un examen
    Un zombie qui cherche ses lunettes`);
  mettre(Q.persoDessin, 'amis', `
    Un zombie en boîte de nuit
    Le chef coincé dans la photocopieuse
    Un kebab couronné roi
    Un premier rendez-vous avec un pingouin
    Un DJ qui mixe avec des pizzas
    Un déménagement à dos de chameau
    Un licenciement par pigeon voyageur
    Un extraterrestre refusé en boîte
    Un canapé qui court un marathon
    Une réunion au fond de la piscine
    Un selfie devant un volcan en colère
    Un chat qui lit les messages de son maître
    Un mariage dans un fast-food
    Un tatouage qui s'enfuit du bras
    Un camping-car garé sur la lune
    Un ex qui revient en montgolfière
    Un barman avec huit bras
    Un requin dans la file d'attente
    Une trottinette avec une remorque de fêtards
    Un réveil poursuivi par un marteau`);
  mettre(Q.persoBac, 'amis', `
    Mensonge pour sécher le sport
    Appli du téléphone
    Phrase de drague ratée
    Raison de quitter quelqu'un
    Chose à ne pas dire au chef
    Cocktail ou boisson
    Série ou film
    Marque connue
    Chanson de karaoké
    Tatouage à éviter
    Chose oubliée en vacances
    Raison de rappeler son ex
    Métier improbable
    Mot d'un message de rupture
    Trouvé sous un canapé
    Nom de boîte de nuit
    Talent inutile
    Dépense honteuse`);
})(window.App.QUESTIONS);
