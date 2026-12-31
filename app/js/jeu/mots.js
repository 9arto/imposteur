/* Imposteur — LES MOTS (tout public).
   Chaque ligne « a|b » réunit deux mots de la même famille mais nettement différents (pas des quasi-synonymes) : a ou b est le mot secret, et l'autre sert
   au mode « mot proche » (l'imposteur reçoit un mot de la même famille sans savoir qu'il est l'imposteur).
   `pour` : rien = thème « En famille » ; 'tous' = aussi « Entre amis » ; 'amis' = seulement « Entre amis » (la trentaine).
   Règles : mots connus de tous, de 7 à 90 ans (hors thèmes 'amis') ; jamais deux fois le même mot ; rien de vexant.
   Personnes connues : seulement des vedettes de plusieurs générations, sans polémique, et une autre vedette connue en face, pas son sosie.
   Les mots de la famille ne sont PAS ici : ils restent sur le téléphone qui les a tapés. */
window.App = window.App || {};
App.MOTS = [
  { id: 'noel', nom: 'Noël et fêtes', paires: [
    'Sapin|Bonhomme de neige', 'Père Noël|Petite souris', 'Traîneau|Montgolfière', 'Renne|Cheval', 'Boule de Noël|Étoile au sommet',
    'Bûche de Noël|Dinde', 'Cadeau|Tirelire', 'Boule de neige|Luge', 'Crèche|Maison en pain d\'épices', 'Réveillon|Anniversaire',
    'Cheminée|Radiateur', 'Feu d\'artifice|Guirlande lumineuse', 'Calendrier de l\'Avent|Pochette-surprise', 'Encens|Bougie parfumée', 'Houx|Trèfle',
    'Marché de Noël|Fête foraine', 'Lutin|Magicien', 'Papier cadeau|Carte de vœux', 'Chocolat chaud|Jus d\'orange', 'Flocon|Confetti',
    'Chaussons|Chaussettes de Noël'] },
  { id: 'reveillon', pour: 'tous', nom: 'Réveillon', paires: [
    'Cotillons|Bougies', 'Serpentin|Ballon de baudruche', 'Minuit|Midi', 'Bonne résolution|Liste de courses', 'Toast|Discours',
    'Sarbacane|Langue de belle-mère', 'Paillettes|Nœud papillon', 'Décompte|Loterie', 'Bisous sous le gui|Poignée de main', 'Canapé apéritif|Verrine',
    'Champagne sans alcool|Sirop de grenadine', 'Galette des rois|Pièce montée', 'Agenda|Album photo', 'Chapeau pointu|Bandeau lumineux', 'Boule à facettes|Lampion',
    'Piste de danse|Table de jeux', 'Chenille|Macarena', 'Nouvel An chinois|Carnaval', 'Vœux|Compliments', 'Grasse matinée|Nuit blanche'] },
  { id: 'ete', pour: 'tous', nom: 'Été', paires: [
    'Parasol|Éventail', 'Château de sable|Cabane', 'Crème solaire|Baume à lèvres', 'Tong|Botte de ski', 'Arrosoir|Jet d\'eau', 'Caravane|Chalet', 'Glaçon|Braise', 'Coup de soleil|Rhume', 'Moustique|Guêpe', 'Matelas gonflable|Hamac', 'Plancha|Réchaud', 'Lunettes de plongée|Bonnet de bain', 'Plongeoir|Toboggan', 'Coquillage|Galet', 'Sandale|Palme', 'Sorbet|Gaufre'] },
  { id: 'halloween', pour: 'tous', nom: 'Halloween', paires: [
    'Citrouille|Melon d\'eau', 'Araignée velue|Scorpion', 'Drap blanc|Cape noire', 'Canines pointues|Griffes', 'Squelette|Momie', 'Balai volant|Tapis volant', 'Chaudron|Cocotte-minute', 'Toile d\'araignée|Filet de pêche', 'Chouette|Pie', 'Manoir hanté|Souterrain', 'Cimetière|Labyrinthe', 'Déguisement|Uniforme', 'Revenant|Croque-mitaine', 'Potion|Sirop', 'Masque|Cagoule', 'Bonbons|Cornichons'] },
  { id: 'anniversaire', pour: 'tous', nom: 'Anniversaire', paires: [
    'Gâteau à étages|Tarte aux fraises', 'Invitation|Facture', 'Surprise|Devinette', 'Piñata|Jeu de quilles', 'Magnétophone|Enceinte', 'Ventriloque|Jongleur', 'Dragées|Caramel', 'Chaises musicales|Colin-maillard', 'Âge|Pointure', 'Album souvenir|Livre d\'or', 'Carte cadeau|Chèque', 'Guirlande de fanions|Banderole', 'Meilleur ami|Voisin', 'Goûter|Petit déjeuner', 'Kermesse|Anniversaire de mariage', 'Bouquet|Plante verte'] },
  { id: 'cuisine', nom: 'À table', paires: [
    'Raclette|Barbecue', 'Crêpe|Gâteau au chocolat', 'Pizza|Sushi', 'Foie gras|Saumon fumé', 'Huître|Escargot de Bourgogne',
    'Purée|Frites', 'Lasagnes|Couscous', 'Croissant|Tartine', 'Glace|Tarte aux pommes', 'Moutarde|Huile d\'olive',
    'Confiture|Fromage', 'Soupe|Salade composée', 'Hamburger|Sandwich', 'Riz|Pâtes', 'Beurre|Crème chantilly',
    'Tiramisu|Mousse de fruits', 'Chips|Cacahuète', 'Saucisson|Cornichon', 'Yaourt|Compote', 'Paella|Choucroute',
    'Brioche|Biscotte', 'Sel|Sucre', 'Croque-monsieur|Omelette'] },
  { id: 'fruits', nom: 'Fruits et légumes', paires: [
    'Orange|Banane', 'Pomme|Kiwi', 'Fraise|Abricot', 'Cerise|Melon', 'Carotte|Salade verte',
    'Courgette|Champignon de Paris', 'Pastèque|Noix de coco', 'Citron|Piment', 'Pêche|Raisin', 'Tomate|Aubergine',
    'Oignon|Persil', 'Noix|Olive verte', 'Ananas|Figue', 'Mangue|Framboise', 'Prune|Mûre',
    'Chou-fleur|Épinard', 'Potiron|Concombre', 'Petit pois|Maïs', 'Radis|Pomme de terre', 'Myrtille|Datte'] },
  { id: 'animaux', nom: 'Animaux', paires: [
    'Chien|Lapin', 'Chat|Singe', 'Âne|Chameau', 'Loup|Écureuil', 'Dauphin|Tortue de mer',
    'Abeille|Papillon', 'Pingouin|Flamant rose', 'Vache|Cochon', 'Grenouille|Poisson rouge', 'Escargot|Fourmi',
    'Perroquet|Hibou', 'Lion|Éléphant', 'Souris|Hérisson', 'Rhinocéros|Crocodile', 'Girafe|Kangourou',
    'Ours|Gorille', 'Canard|Poule', 'Aigle|Chauve-souris', 'Renard|Sanglier', 'Baleine|Pieuvre',
    'Araignée|Coccinelle', 'Cygne|Paon', 'Lézard|Ver de terre', 'Requin|Méduse'] },
  { id: 'lieux', nom: 'Lieux', paires: [
    'Plage|Parc d\'attractions', 'Montagne|Désert', 'Cinéma|Bibliothèque', 'Hôpital|Caserne', 'Boulangerie|Pharmacie',
    'Château|Phare', 'Camping|Croisière', 'Gare|Station-service', 'Zoo|Musée', 'Restaurant|Boucherie',
    'Forêt|Champ de blé', 'Île|Grotte', 'Marché|Brocante de village', 'École|Colonie de vacances', 'Cathédrale|Pyramide',
    'Jardin|Balcon', 'Ferme|Usine', 'Stade|Piscine', 'Mairie|Poste', 'Manège|Aquarium',
    'Prison|Internat'] },
  { id: 'voyages', nom: 'Villes et pays', paires: [
    'Paris|New York', 'Italie|Japon', 'Tour Eiffel|Mont-Saint-Michel', 'Londres|Marrakech', 'Égypte|Australie',
    'Chine|Brésil', 'Bretagne|Corse', 'Marseille|Strasbourg', 'Venise|Las Vegas', 'Canada|Grèce',
    'Mexique|Suisse', 'Belgique|Portugal', 'Espagne|Islande', 'Rome|Dubaï', 'Inde|Irlande',
    'Alpes|Côte d\'Azur', 'Lyon|Lille', 'Russie|Maroc'] },
  { id: 'films', pour: 'tous', nom: 'Films et dessins animés', paires: [
    'Harry Potter|Star Wars', 'Le Roi lion|Ratatouille', 'La Reine des neiges|Les 101 Dalmatiens', 'Titanic|Intouchables', 'Astérix|Tintin',
    'Spider-Man|James Bond', 'Shrek|E.T.', 'Jurassic Park|Les Dents de la mer', 'Mickey|Popeye', 'Maman, j\'ai raté l\'avion|Le Père Noël est une ordure',
    'Indiana Jones|Pirates des Caraïbes', 'Aladdin|Pinocchio', 'Les Bronzés|La Grande Vadrouille', 'Le Monde de Nemo|Bambi', 'Cendrillon|Mary Poppins'] },
  { id: 'metiers', nom: 'Métiers', paires: [
    'Pompier|Facteur', 'Médecin|Vétérinaire', 'Boucher|Fleuriste', 'Coiffeur|Dentiste', 'Professeur|Bibliothécaire',
    'Pilote d\'avion|Chauffeur de taxi', 'Plombier|Peintre en bâtiment', 'Clown|Présentateur télé', 'Jardinier|Pêcheur', 'Avocat|Policier',
    'Cuisinier|Boulanger', 'Maçon|Électricien', 'Agriculteur|Menuisier', 'Banquier|Vendeur', 'Pharmacien|Opticien',
    'Journaliste|Écrivain', 'Astronaute|Plongeur sous-marin'] },
  { id: 'maison', nom: 'À la maison', paires: [
    'Canapé|Lit', 'Douche|Lavabo', 'Couteau|Fourchette', 'Aspirateur|Lave-linge', 'Four|Frigo',
    'Oreiller|Tapis', 'Téléphone|Ordinateur', 'Miroir|Tableau', 'Réveil|Calendrier', 'Escalier|Ascenseur',
    'Lampe|Bougie chauffe-plat', 'Clé|Télécommande', 'Rideau|Porte', 'Grenier|Garage', 'Bouilloire|Grille-pain',
    'Poubelle|Boîte aux lettres', 'Ventilateur|Chauffage', 'Armoire|Étagère', 'Éponge|Torchon', 'Casserole|Assiette',
    'Savon|Dentifrice', 'Sonnette|Judas'] },
  { id: 'loisirs', nom: 'Sports et loisirs', paires: [
    'Football|Tennis', 'Rugby|Boxe', 'Ski|Surf', 'Vélo|Patins à roulettes', 'Pétanque|Fléchettes',
    'Échecs|Cartes', 'Judo|Escrime', 'Danse|Natation', 'Pêche à la ligne|Cueillette de champignons', 'Puzzle|Coloriage',
    'Karaoké|Théâtre amateur', 'Monopoly|Cache-cache', 'Guitare|Batterie', 'Plongée|Parachute', 'Randonnée|Équitation',
    'Jardinage|Cuisine', 'Tricot|Peinture', 'Cerf-volant|Yo-yo'] },
  { id: 'objets', nom: 'Objets et vêtements', paires: [
    'Parapluie|Imperméable', 'Chaussette|Bonnet', 'Écharpe|Ceinture', 'Lunettes|Appareil auditif', 'Valise|Panier',
    'Bague|Montre', 'Casquette|Couronne', 'Stylo|Gomme', 'Pyjama|Maillot de bain', 'Bottes|Tongs',
    'Marteau|Scie', 'Brosse à dents|Rasoir', 'Ballon|Toupie', 'Portefeuille|Trousseau de clés', 'Appareil photo|Jumelles',
    'Cahier|Journal', 'Jean|Robe'] },
  { id: 'nature', nom: 'Nature et histoires', paires: [
    'Lune|Nuage', 'Pluie|Canicule', 'Orage|Tremblement de terre', 'Arc-en-ciel|Éclipse', 'Rivière|Mer',
    'Rose|Cactus', 'Châtaigne|Pomme de pin', 'Fantôme|Zombie', 'Sorcière|Sirène', 'Dragon|Licorne',
    'Pirate|Cow-boy', 'Princesse|Chevalier', 'Robot|Extraterrestre', 'Sable|Boue', 'Étoile filante|Soleil',
    'Chêne|Palmier', 'Loup-garou|Vampire', 'Ogre|Lutin farceur', 'Volcan|Iceberg'] },
  { id: 'stars', pour: 'tous', nom: 'Stars', paires: [
    'Omar Sy|Louis de Funès', 'Jamel Debbouze|Florence Foresti', 'Jean Dujardin|Jean-Paul Belmondo', 'Dany Boon|Muriel Robin', 'Alain Delon|Bourvil',
    'Marilyn Monroe|Charlie Chaplin', 'Leonardo DiCaprio|Brad Pitt', 'Nagui|Cyril Lignac', 'Michel Drucker|Stéphane Bern', 'Kylian Mbappé|Teddy Riner',
    'Zinédine Zidane|Tony Parker', 'Sophie Marceau|Mimie Mathy', 'Coluche|Annie Cordy'] },
  { id: 'chanteurs', pour: 'tous', nom: 'Chanteurs et chanteuses', paires: [
    'Johnny Hallyday|Charles Aznavour', 'Céline Dion|Édith Piaf', 'Jean-Jacques Goldman|Michel Sardou', 'Dalida|Claude François', 'Jacques Brel|Renaud',
    'Madonna|Michael Jackson', 'Tina Turner|Elvis Presley', 'Julien Clerc|Florent Pagny', 'Stromae|Francis Cabrel', 'Tino Rossi|Patrick Bruel',
    'Mireille Mathieu|Kendji Girac', 'Sylvie Vartan|Eddy Mitchell', 'Mylène Farmer|Lady Gaga'] },
  { id: 'tubes', pour: 'tous', nom: 'Groupes et tubes', paires: [
    'ABBA|Les Enfoirés', 'Les Beatles|La Bande à Basile', 'Queen|Indochine', 'La Macarena|La Marseillaise', 'Petit Papa Noël|Joyeux anniversaire',
    'Frère Jacques|Alexandrie Alexandra', 'La Danse des canards|Les Lacs du Connemara', 'Libérée, délivrée|Sur le pont d\'Avignon', 'Au clair de la lune|La Chenille', 'YMCA|La Bamba',
    'I Will Survive|Le Petit Bonhomme en mousse', 'Les Rolling Stones|La Compagnie Créole', 'Jingle Bells|La Vie en rose'] },
  { id: 'tele', pour: 'tous', nom: 'À la télé', paires: [
    'Columbo|Joséphine, ange gardien', 'Intervilles|Le Juste Prix', 'Des chiffres et des lettres|Les Z\'amours', 'Koh-Lanta|The Voice', 'Fort Boyard|Questions pour un champion',
    'Top Chef|La Roue de la fortune', 'Les Simpson|Peppa Pig', 'Plus belle la vie|Les Feux de l\'amour', 'Les Schtroumpfs|Babar', 'Tom et Jerry|Barbapapa',
    'Zorro|Lucky Luke', 'Motus|Thalassa', 'Inspecteur Gadget|Maya l\'abeille'] },
  { id: 'actuel', pour: 'tous', nom: 'La vie d\'aujourd\'hui', paires: [
    'Selfie|Visioconférence', 'YouTube|WhatsApp', 'Carte postale|Répondeur', 'Netflix|Radio', 'Intelligence artificielle|GPS',
    'Montre connectée|Aspirateur robot', 'Écouteurs sans fil|Batterie externe', 'Drone|Trottinette électrique', 'Voiture électrique|Panneaux solaires', 'Carte sans contact|Chèque-vacances',
    'QR code|Mot de passe', 'Friteuse sans huile|Distributeur automatique', 'Télétravail|Caisse automatique', 'Colis|SMS'] },
  { id: 'marques', pour: 'amis', nom: 'Marques', paires: [
    'Apple|Sony', 'Nike|Levi\'s', 'McDonald\'s|Starbucks', 'Coca-Cola|Red Bull', 'Ikea|Decathlon',
    'Zara|Sephora', 'Fnac|Leroy Merlin', 'Lidl|Picard', 'Peugeot|Tesla', 'Nutella|Haribo',
    'Gucci|Rolex', 'Samsung|Nespresso', 'Adidas|Kinder',
    'Puma|Lacoste', 'Burger King|Domino\'s', 'Orangina|Perrier', 'Oreo|Pringles', 'Darty|Castorama', 'Renault|Ferrari', 'Chanel|Dior', 'Carrefour|Action'] },
  { id: 'reseaux', pour: 'amis', nom: 'Réseaux et applis', paires: [
    'Snapchat|Spotify', 'Facebook|Leboncoin', 'Tinder|BlaBlaCar', 'Uber|Airbnb', 'Uber Eats|Vinted',
    'Instagram|Twitch', 'Google Maps|Shazam', 'ChatGPT|Wikipédia', 'Discord|LinkedIn', 'Doctolib|Ameli',
    'PayPal|Amazon', 'Deezer|Booking', 'Skype|Waze',
    'Strava|Yuka', 'Duolingo|Too Good To Go', 'Pinterest|Zoom'] },
  { id: 'series', pour: 'amis', nom: 'Séries', paires: [
    'Friends|Game of Thrones', 'How I Met Your Mother|Grey\'s Anatomy', 'Breaking Bad|Kaamelott', 'La Casa de papel|Emily in Paris', 'Squid Game|La Chronique des Bridgerton',
    'The Walking Dead|Desperate Housewives', 'Vikings|The Big Bang Theory', 'Lupin|Dr House', 'Bref|Lost', 'Prison Break|Malcolm',
    'Black Mirror|Caméra Café', 'Scènes de ménages|The Crown', 'Gossip Girl|Narcos',
    'Stranger Things|Peaky Blinders', 'Dexter|Sherlock', 'The Office|Mercredi', 'Un gars, une fille|Buffy', 'Sex and the City|24 heures chrono'] },
  { id: 'jeuxvideo', pour: 'amis', nom: 'Jeux vidéo', paires: [
    'Call of Duty|Mario Kart', 'GTA|Les Sims', 'FIFA|Just Dance', 'Animal Crossing|Resident Evil', 'Zelda|Candy Crush',
    'League of Legends|Among Us', 'PlayStation|Game Boy', 'Crash Bandicoot|Tomb Raider', 'World of Warcraft|Fall Guys', 'Guitar Hero|Rocket League',
    'Red Dead Redemption|Counter-Strike', 'Street Fighter|Assassin\'s Creed', 'Pokémon Go|The Witcher',
    'Minecraft|Tetris', 'Fortnite|Pac-Man', 'Sonic|Rayman', 'Wii Sports|Dofus', 'Donkey Kong|Mortal Kombat'] },
  { id: 'souvenirs', pour: 'amis', nom: 'Souvenirs 90-2000', paires: [
    'Tamagotchi|Pogs', 'Furby|Cartes Pokémon', 'Cassette vidéo|Cabine téléphonique', 'Walkman|Nokia 3310', 'MSN Messenger|Minitel',
    'Club Dorothée|Loft Story', 'Spice Girls|Power Rangers', 'La Tecktonik|Pin\'s', 'Diddl|Tortues Ninja', 'Skyblog|Encyclopédie sur CD-ROM', 'Yu-Gi-Oh|Scoubidou', 'Beyblade|Malabar', 'Carambar|Game Boy Color',
    'Fax|Disquette', 'Télécarte|Appareil jetable', 'Bal de fin d\'année|Boum'] },
  { id: 'soirees', pour: 'amis', nom: 'Soirées et sorties', paires: [
    'Mojito|Café', 'Bière|Champagne', 'Apéro|Dîner aux chandelles', 'Pique-nique|Soirée jeux de société', 'Boîte de nuit|Soirée pyjama',
    'Festival|Mariage', 'Blind test|Action ou vérité', 'Beer-pong|Baby-foot', 'Kebab|Brunch', 'Crémaillère|Enterrement de vie de garçon',
    'Happy hour|After', 'Playlist|Photomaton', 'Gueule de bois|Fou rire',
    'Escape game|Bowling', 'Cocktail|Shooter', 'Soirée déguisée|Feu de camp', 'Food truck|Terrasse', 'Videur|Barman', 'Dernier métro|Taxi', 'Poker|Jeu de la bouteille', 'Tequila|Rhum arrangé'] },
  { id: 'boulot', pour: 'amis', nom: 'Boulot et quotidien', paires: [
    'Réunion|Pause déjeuner', 'Open space|Parking', 'Crédit immobilier|Salaire', 'Impôts|Courses de la semaine', 'Colocation|Belle-famille',
    'Déménagement|Vacances', 'Salle de sport|Sieste', 'Entretien d\'embauche|Premier rendez-vous', 'Baby-sitter|Femme de ménage', 'Embouteillage|Panne de réveil',
    'Lundi matin|Jour férié', 'Démission|Retraite', 'Ticket restaurant|Carte de fidélité',
    'Machine à café|Imprimante', 'Badge|Mail', 'Pot de départ|Séminaire', 'Stagiaire|Patron', 'Heures sup|Arrêt maladie', 'Prime|Fiche de paie', 'Voisin bruyant|Propriétaire', 'Contrôle technique|Amende', 'Code Wi-Fi|Clé USB', 'Ex|Coup de foudre'] }
];
