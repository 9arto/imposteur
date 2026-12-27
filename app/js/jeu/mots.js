/* Imposteur — LES MOTS (tout public).
   Chaque ligne « a|b » réunit deux mots proches : a ou b est le mot secret, et l'autre sert
   au mode « mot proche » (l'imposteur reçoit un mot voisin sans savoir qu'il est l'imposteur).
   `pour` : rien = thème « En famille » ; 'tous' = aussi « Entre amis » ; 'amis' = seulement « Entre amis » (la trentaine).
   Règles : mots connus de tous, de 7 à 90 ans (hors thèmes 'amis') ; jamais deux fois le même mot ; rien de vexant.
   Personnes connues : seulement des vedettes de plusieurs générations, sans polémique, et une vedette proche en face.
   Les mots de la famille ne sont PAS ici : ils restent sur le téléphone qui les a tapés. */
window.App = window.App || {};
App.MOTS = [
  { id: 'noel', nom: 'Noël et fêtes', paires: [
    'Sapin|Couronne de Noël', 'Père Noël|Saint Nicolas', 'Traîneau|Luge', 'Renne|Cerf', 'Boule de Noël|Guirlande',
    'Bûche de Noël|Galette des rois', 'Cadeau|Carte de vœux', 'Bonhomme de neige|Boule de neige', 'Crèche|Église',
    'Réveillon|Anniversaire', 'Cheminée|Bougie', 'Feu d\'artifice|Pétard', 'Calendrier de l\'Avent|Agenda',
    'Huile parfumée|Encens', 'Houx|Gui', 'Marché de Noël|Brocante', 'Lutin|Nain', 'Papier cadeau|Ruban', 'Chocolat chaud|Vin chaud', 'Flocon|Glaçon', 'Chaussons|Sabots'] },
  { id: 'cuisine', nom: 'À table', paires: [
    'Raclette|Fondue', 'Crêpe|Gaufre', 'Pizza|Quiche', 'Foie gras|Pâté', 'Huître|Moule', 'Purée|Gratin', 'Spaghetti|Lasagnes',
    'Croissant|Pain au chocolat', 'Glace|Sorbet', 'Moutarde|Ketchup', 'Confiture|Miel', 'Soupe|Salade', 'Hamburger|Hot-dog',
    'Riz|Semoule', 'Beurre|Fromage blanc', 'Tarte|Tiramisu', 'Frites|Chips', 'Jambon|Saucisson', 'Yaourt|Crème dessert', 'Couscous|Paella', 'Brioche|Pain de mie', 'Cacahuète|Olive', 'Mayonnaise|Vinaigrette', 'Sel|Poivre', 'Sandwich|Croque-monsieur', 'Nouilles|Raviolis'] },
  { id: 'fruits', nom: 'Fruits et légumes', paires: [
    'Orange|Clémentine', 'Pomme|Poire', 'Fraise|Framboise', 'Cerise|Raisin', 'Carotte|Navet', 'Courgette|Concombre',
    'Melon|Pastèque', 'Citron|Pamplemousse', 'Abricot|Pêche', 'Tomate|Poivron', 'Oignon|Ail', 'Noix|Noisette', 'Ananas|Noix de coco',
    'Mangue|Papaye', 'Prune|Mirabelle', 'Chou-fleur|Brocoli', 'Potiron|Citrouille', 'Haricot vert|Petit pois', 'Radis|Betterave', 'Kiwi|Figue', 'Myrtille|Cassis'] },
  { id: 'animaux', nom: 'Animaux', paires: [
    'Chien|Loup', 'Chat|Tigre', 'Cheval|Âne', 'Lapin|Écureuil', 'Dauphin|Requin', 'Abeille|Guêpe', 'Pingouin|Mouette',
    'Vache|Chèvre', 'Grenouille|Crapaud', 'Escargot|Tortue', 'Perroquet|Pigeon', 'Lion|Panthère', 'Souris|Hérisson',
    'Éléphant|Rhinocéros', 'Girafe|Zèbre', 'Ours|Koala', 'Canard|Cygne', 'Hibou|Aigle', 'Renard|Blaireau', 'Baleine|Phoque', 'Fourmi|Araignée', 'Sanglier|Cochon', 'Cigogne|Flamant rose', 'Lézard|Serpent', 'Méduse|Pieuvre', 'Kangourou|Autruche', 'Coq|Paon'] },
  { id: 'lieux', nom: 'Lieux', paires: [
    'Plage|Piscine', 'Montagne|Volcan', 'Cinéma|Théâtre', 'Hôpital|Pharmacie', 'Boulangerie|Pâtisserie', 'Château|Palais',
    'Camping|Hôtel', 'Gare|Aéroport', 'Bibliothèque|Librairie', 'Zoo|Cirque', 'Restaurant|Cantine', 'Forêt|Jungle', 'Île|Désert',
    'Marché|Supermarché', 'École|Université', 'Chapelle|Cathédrale', 'Parc|Jardin', 'Grotte|Tunnel', 'Ferme|Haras', 'Musée|Galerie', 'Stade|Gymnase', 'Mairie|Préfecture', 'Phare|Moulin', 'Garage|Station-service', 'Manège|Toboggan', 'Prison|Caserne'] },
  { id: 'voyages', nom: 'Villes et pays', paires: [
    'Paris|Londres', 'Italie|Espagne', 'Tour Eiffel|Arc de Triomphe', 'New York|Los Angeles', 'Égypte|Maroc', 'Japon|Chine',
    'Bretagne|Normandie', 'Marseille|Nice', 'Venise|Amsterdam', 'Canada|Finlande', 'Brésil|Mexique', 'Australie|Afrique du Sud', 'Suisse|Belgique',
    'Grèce|Portugal', 'Rome|Athènes', 'Inde|Thaïlande', 'Corse|Sardaigne', 'Alpes|Pyrénées', 'Lyon|Bordeaux', 'Russie|Islande', 'Irlande|Écosse'] },
  { id: 'films', pour: 'tous', nom: 'Films et dessins animés', paires: [
    'Harry Potter|Le Seigneur des anneaux', 'Le Roi lion|Tarzan', 'La Reine des neiges|Cendrillon', 'Titanic|Pirates des Caraïbes',
    'Star Wars|Star Trek', 'Astérix|Lucky Luke', 'Spider-Man|Batman', 'Shrek|La Belle et la Bête', 'Jurassic Park|King Kong',
    'Mickey|Bugs Bunny', 'Maman, j\'ai raté l\'avion|Le Père Noël est une ordure', 'James Bond|Indiana Jones', 'Toy Story|Pinocchio',
    'Aladdin|Mulan', 'E.T.|Gremlins', 'Ratatouille|Kung Fu Panda', 'Les Bronzés|Les Visiteurs', 'Intouchables|Bienvenue chez les Ch\'tis', 'Le Monde de Nemo|La Petite Sirène'] },
  { id: 'metiers', nom: 'Métiers', paires: [
    'Pompier|Policier', 'Médecin|Infirmier', 'Boucher|Poissonnier', 'Coiffeur|Barbier', 'Professeur|Directeur d\'école', 'Pilote d\'avion|Astronaute',
    'Plombier|Électricien', 'Facteur|Livreur', 'Dentiste|Opticien', 'Clown|Magicien', 'Jardinier|Fleuriste', 'Avocat|Juge', 'Cuisinier|Serveur',
    'Maçon|Menuisier', 'Vétérinaire|Éleveur', 'Boulanger|Fromager', 'Journaliste|Photographe', 'Chauffeur de bus|Conducteur de train', 'Agriculteur|Vigneron', 'Banquier|Comptable', 'Pharmacien|Kinésithérapeute'] },
  { id: 'maison', nom: 'À la maison', paires: [
    'Canapé|Fauteuil', 'Douche|Baignoire', 'Couteau|Ciseaux', 'Balai|Aspirateur', 'Four|Micro-ondes', 'Oreiller|Couverture',
    'Téléphone|Télévision', 'Miroir|Fenêtre', 'Horloge|Réveil', 'Lave-linge|Lave-vaisselle', 'Escalier|Échelle', 'Lampe|Lampe de poche', 'Clé|Cadenas',
    'Frigo|Congélateur', 'Rideau|Volet', 'Tapis|Paillasson', 'Grenier|Cave', 'Bouilloire|Cafetière', 'Poubelle|Panier à linge', 'Radiateur|Ventilateur', 'Armoire|Commode', 'Éponge|Serpillière', 'Casserole|Poêle', 'Savon|Shampoing', 'Sonnette|Interphone'] },
  { id: 'loisirs', nom: 'Sports et loisirs', paires: [
    'Football|Rugby', 'Tennis|Badminton', 'Ski|Snowboard', 'Vélo|Trottinette', 'Pétanque|Bowling', 'Échecs|Dames', 'Judo|Boxe',
    'Danse|Gymnastique', 'Pêche à la ligne|Chasse au trésor', 'Puzzle|Mots croisés', 'Karaoké|Concert', 'Monopoly|Scrabble', 'Guitare|Violon',
    'Natation|Plongée', 'Escalade|Randonnée', 'Jardinage|Bricolage', 'Tricot|Couture', 'Belote|Tarot', 'Cerf-volant|Frisbee'] },
  { id: 'objets', nom: 'Objets et vêtements', paires: [
    'Parapluie|Parasol', 'Chaussette|Gant', 'Écharpe|Cravate', 'Lunettes|Jumelles', 'Valise|Sac à dos', 'Bague|Collier', 'Bonnet|Casquette',
    'Stylo|Crayon', 'Pyjama|Peignoir', 'Bottes|Pantoufles', 'Marteau|Tournevis', 'Brosse à dents|Peigne', 'Ballon|Bulle de savon',
    'Portefeuille|Sac à main', 'Ceinture|Bretelles', 'Appareil photo|Caméra', 'Cahier|Carnet', 'Montre|Bracelet', 'Jean|Jogging'] },
  { id: 'nature', nom: 'Nature et histoires', paires: [
    'Lune|Soleil', 'Pluie|Neige', 'Orage|Tempête', 'Arc-en-ciel|Aurore boréale', 'Rivière|Lac', 'Rose|Tulipe', 'Champignon|Châtaigne',
    'Fantôme|Vampire', 'Sorcière|Fée', 'Dragon|Dinosaure', 'Pirate|Chevalier', 'Princesse|Reine', 'Robot|Extraterrestre',
    'Sable|Gravier', 'Brouillard|Nuage', 'Sapin géant|Chêne', 'Étoile filante|Comète', 'Loup-garou|Zombie', 'Ogre|Géant'] },
  { id: 'stars', pour: 'tous', nom: 'Stars', paires: [
    'Omar Sy|Jamel Debbouze', 'Louis de Funès|Bourvil', 'Jean Dujardin|Dany Boon', 'Florence Foresti|Muriel Robin',
    'Jean-Paul Belmondo|Alain Delon', 'Marilyn Monroe|Audrey Hepburn', 'Leonardo DiCaprio|Tom Cruise', 'Charlie Chaplin|Laurel et Hardy',
    'Nagui|Michel Drucker', 'Philippe Etchebest|Cyril Lignac', 'Kylian Mbappé|Zinédine Zidane', 'Teddy Riner|Antoine Dupont',
    'Marion Cotillard|Sophie Marceau'] },
  { id: 'chanteurs', pour: 'tous', nom: 'Chanteurs et chanteuses', paires: [
    'Johnny Hallyday|Eddy Mitchell', 'Céline Dion|Lara Fabian', 'Jean-Jacques Goldman|Francis Cabrel', 'Édith Piaf|Dalida',
    'Charles Aznavour|Jacques Brel', 'Michel Sardou|Julien Clerc', 'Madonna|Lady Gaga', 'Beyoncé|Rihanna', 'Taylor Swift|Ariana Grande',
    'Stromae|Angèle', 'Jul|Soprano', 'Aya Nakamura|Dua Lipa', 'Vianney|Louane'] },
  { id: 'tubes', pour: 'tous', nom: 'Groupes et tubes', paires: [
    'ABBA|Queen', 'Les Beatles|Les Rolling Stones', 'Daft Punk|Indochine', 'BTS|One Direction', 'La Macarena|La Danse des canards',
    'Petit Papa Noël|Jingle Bells', 'Frère Jacques|Au clair de la lune', 'La Marseillaise|Joyeux anniversaire',
    'Alexandrie Alexandra|Les Lacs du Connemara', 'Libérée, délivrée|Hakuna Matata', 'Gangnam Style|Despacito', 'YMCA|Les Démons de minuit',
    'I Will Survive|We Will Rock You'] },
  { id: 'tele', pour: 'tous', nom: 'Télé et jeux vidéo', paires: [
    'Mario|Sonic', 'Pikachu|Pac-Man', 'Minecraft|Fortnite', 'Koh-Lanta|Fort Boyard', 'The Voice|Star Academy',
    'Top Chef|Le Meilleur Pâtissier', 'Les Simpson|Bob l\'éponge', 'Stranger Things|Mercredi', 'Naruto|Dragon Ball',
    'Peppa Pig|La Pat\' Patrouille', 'Les Minions|Les Schtroumpfs', 'Questions pour un champion|Qui veut gagner des millions ?',
    'Plus belle la vie|Un gars, une fille'] },
  { id: 'actuel', pour: 'tous', nom: 'La vie d\'aujourd\'hui', paires: [
    'Selfie|Emoji', 'YouTube|TikTok', 'WhatsApp|Instagram', 'Netflix|Disney+', 'Intelligence artificielle|Moteur de recherche',
    'Montre connectée|Enceinte connectée', 'Écouteurs sans fil|Casque audio', 'Drone|Voiture télécommandée',
    'Voiture électrique|Vélo électrique', 'Escape game|Laser game', 'QR code|Code-barres', 'Friteuse sans huile|Robot cuiseur',
    'Télétravail|Visioconférence',
    'Trottinette électrique|Gyroroue', 'Podcast|Radio', 'Mot de passe|Code secret', 'Colis|Recommandé'] },
  { id: 'marques', pour: 'amis', nom: 'Marques', paires: [
    'Apple|Samsung', 'Nike|Adidas', 'McDonald\'s|Burger King',
    'Coca-Cola|Pepsi', 'Ikea|Leroy Merlin', 'Zara|H&M',
    'Fnac|Darty', 'Lidl|Carrefour', 'Peugeot|Renault',
    'Nutella|Kinder', 'Starbucks|Nespresso', 'Sephora|L\'Oréal',
    'Gucci|Louis Vuitton'] },
  { id: 'reseaux', pour: 'amis', nom: 'Réseaux et applis', paires: [
    'Snapchat|BeReal', 'Facebook|LinkedIn', 'Tinder|Meetic',
    'Uber|BlaBlaCar', 'Uber Eats|Deliveroo', 'Vinted|Leboncoin',
    'Airbnb|Booking', 'Spotify|Deezer', 'Google Maps|Waze',
    'ChatGPT|Siri', 'Twitch|Discord', 'Doctolib|Ameli',
    'PayPal|Lydia'] },
  { id: 'series', pour: 'amis', nom: 'Séries', paires: [
    'Friends|How I Met Your Mother', 'Game of Thrones|Vikings', 'Breaking Bad|Narcos',
    'La Casa de papel|Lupin', 'Squid Game|Black Mirror', 'The Walking Dead|The Last of Us',
    'Kaamelott|Caméra Café', 'Grey\'s Anatomy|Dr House', 'Bref|Dix pour cent',
    'Prison Break|Lost', 'Desperate Housewives|Gossip Girl', 'Emily in Paris|La Chronique des Bridgerton',
    'The Big Bang Theory|Malcolm'] },
  { id: 'jeuxvideo', pour: 'amis', nom: 'Jeux vidéo', paires: [
    'Call of Duty|Counter-Strike', 'GTA|Red Dead Redemption', 'FIFA|Rocket League',
    'Les Sims|Animal Crossing', 'Zelda|Assassin\'s Creed', 'League of Legends|World of Warcraft',
    'PlayStation|Xbox', 'Game Boy|Nintendo Switch', 'Mario Kart|Crash Bandicoot',
    'Tetris|Candy Crush', 'Among Us|Fall Guys', 'Guitar Hero|Just Dance',
    'Tomb Raider|Resident Evil'] },
  { id: 'souvenirs', pour: 'amis', nom: 'Souvenirs 90-2000', paires: [
    'Tamagotchi|Furby', 'Pogs|Cartes Pokémon', 'Cassette vidéo|DVD',
    'Walkman|Baladeur MP3', 'MSN Messenger|Skyblog', 'Nokia 3310|BlackBerry',
    'Cabine téléphonique|Minitel', 'Club Dorothée|Les Minikeums', 'Spice Girls|Britney Spears',
    'La Tecktonik|Le Moonwalk', 'Loft Story|Secret Story', 'Diddl|Hello Kitty',
    'Power Rangers|Tortues Ninja'] },
  { id: 'soirees', pour: 'amis', nom: 'Soirées et sorties', paires: [
    'Mojito|Spritz', 'Bière|Cidre', 'Champagne|Vin rouge',
    'Apéro|Brunch', 'Barbecue|Pique-nique', 'Boîte de nuit|Bar à cocktails',
    'Festival|Fête foraine', 'Enterrement de vie de garçon|Mariage', 'Blind test|Quiz',
    'Action ou vérité|Je n\'ai jamais', 'Beer-pong|Fléchettes', 'Kebab|Tacos',
    'Sushi|Poke bowl',
    'Raclette party|Crémaillère', 'Tournée|Happy hour', 'Playlist|DJ', 'Gueule de bois|Nuit blanche'] },
  { id: 'boulot', pour: 'amis', nom: 'Boulot et quotidien', paires: [
    'Réunion|Entretien d\'embauche', 'Open space|Machine à café', 'Crédit immobilier|Loyer',
    'Impôts|Facture', 'Colocation|Pendaison de crémaillère', 'Déménagement|Travaux',
    'Salle de sport|Yoga', 'Appli de rencontre|Premier rendez-vous', 'Baby-sitter|Belle-mère',
    'Embouteillage|Contrôle technique', 'Grasse matinée|Sieste', 'Lundi matin|Vendredi soir',
    'Jour férié|RTT',
    'Salaire|Prime', 'Démission|Retraite', 'Sonnerie|Alarme incendie', 'Ticket restaurant|Note de frais'] }
];
