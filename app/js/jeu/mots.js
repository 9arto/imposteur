/* Imposteur — LES MOTS (tout public).
   Chaque ligne « a|b » réunit deux mots proches : a ou b est le mot secret, et l'autre sert
   au mode « mot proche » (l'imposteur reçoit un mot voisin sans savoir qu'il est l'imposteur).
   Règles : mots connus de tous, de 7 à 90 ans ; jamais deux fois le même mot ; rien de vexant.
   Les mots de la famille ne sont PAS ici : ils restent sur le téléphone qui les a tapés. */
window.App = window.App || {};
App.MOTS = [
  { id: 'noel', nom: 'Noël et fêtes', paires: [
    'Sapin|Couronne de Noël', 'Père Noël|Saint Nicolas', 'Traîneau|Luge', 'Renne|Cerf', 'Boule de Noël|Guirlande',
    'Bûche de Noël|Galette des rois', 'Cadeau|Carte de vœux', 'Bonhomme de neige|Boule de neige', 'Crèche|Église',
    'Réveillon|Anniversaire', 'Cheminée|Bougie', 'Feu d\'artifice|Pétard', 'Calendrier de l\'Avent|Agenda'] },
  { id: 'cuisine', nom: 'À table', paires: [
    'Raclette|Fondue', 'Crêpe|Gaufre', 'Pizza|Quiche', 'Foie gras|Pâté', 'Huître|Moule', 'Purée|Gratin', 'Spaghetti|Lasagnes',
    'Croissant|Pain au chocolat', 'Glace|Sorbet', 'Moutarde|Ketchup', 'Confiture|Miel', 'Soupe|Salade', 'Hamburger|Hot-dog'] },
  { id: 'fruits', nom: 'Fruits et légumes', paires: [
    'Orange|Clémentine', 'Pomme|Poire', 'Fraise|Framboise', 'Cerise|Raisin', 'Carotte|Navet', 'Courgette|Concombre',
    'Melon|Pastèque', 'Citron|Pamplemousse', 'Abricot|Pêche', 'Tomate|Poivron', 'Oignon|Ail', 'Noix|Noisette', 'Ananas|Noix de coco'] },
  { id: 'animaux', nom: 'Animaux', paires: [
    'Chien|Loup', 'Chat|Tigre', 'Cheval|Âne', 'Lapin|Écureuil', 'Dauphin|Requin', 'Abeille|Guêpe', 'Pingouin|Mouette',
    'Vache|Chèvre', 'Grenouille|Crapaud', 'Escargot|Tortue', 'Perroquet|Pigeon', 'Lion|Panthère', 'Souris|Hérisson'] },
  { id: 'lieux', nom: 'Lieux', paires: [
    'Plage|Piscine', 'Montagne|Volcan', 'Cinéma|Théâtre', 'Hôpital|Pharmacie', 'Boulangerie|Pâtisserie', 'Château|Palais',
    'Camping|Hôtel', 'Gare|Aéroport', 'Bibliothèque|Librairie', 'Zoo|Cirque', 'Restaurant|Cantine', 'Forêt|Jungle', 'Île|Désert'] },
  { id: 'voyages', nom: 'Villes et pays', paires: [
    'Paris|Londres', 'Italie|Espagne', 'Tour Eiffel|Arc de Triomphe', 'New York|Los Angeles', 'Égypte|Maroc', 'Japon|Chine',
    'Bretagne|Normandie', 'Marseille|Nice', 'Venise|Amsterdam', 'Canada|Finlande', 'Brésil|Mexique', 'Australie|Afrique du Sud', 'Suisse|Belgique'] },
  { id: 'films', nom: 'Films et dessins animés', paires: [
    'Harry Potter|Le Seigneur des anneaux', 'Le Roi lion|Tarzan', 'La Reine des neiges|Cendrillon', 'Titanic|Pirates des Caraïbes',
    'Star Wars|Star Trek', 'Astérix|Lucky Luke', 'Spider-Man|Batman', 'Shrek|La Belle et la Bête', 'Jurassic Park|King Kong',
    'Mickey|Bugs Bunny', 'Maman, j\'ai raté l\'avion|Le Père Noël est une ordure', 'James Bond|Indiana Jones', 'Toy Story|Pinocchio'] },
  { id: 'metiers', nom: 'Métiers', paires: [
    'Pompier|Policier', 'Médecin|Infirmier', 'Boucher|Poissonnier', 'Coiffeur|Barbier', 'Professeur|Directeur d\'école', 'Pilote d\'avion|Astronaute',
    'Plombier|Électricien', 'Facteur|Livreur', 'Dentiste|Opticien', 'Clown|Magicien', 'Jardinier|Fleuriste', 'Avocat|Juge', 'Cuisinier|Serveur'] },
  { id: 'maison', nom: 'À la maison', paires: [
    'Canapé|Fauteuil', 'Douche|Baignoire', 'Couteau|Ciseaux', 'Balai|Aspirateur', 'Four|Micro-ondes', 'Oreiller|Couverture',
    'Téléphone|Télévision', 'Miroir|Fenêtre', 'Horloge|Réveil', 'Lave-linge|Lave-vaisselle', 'Escalier|Échelle', 'Lampe|Lampe de poche', 'Clé|Cadenas'] },
  { id: 'loisirs', nom: 'Sports et loisirs', paires: [
    'Football|Rugby', 'Tennis|Badminton', 'Ski|Snowboard', 'Vélo|Trottinette', 'Pétanque|Bowling', 'Échecs|Dames', 'Judo|Boxe',
    'Danse|Gymnastique', 'Pêche à la ligne|Chasse au trésor', 'Puzzle|Mots croisés', 'Karaoké|Concert', 'Monopoly|Scrabble', 'Guitare|Violon'] },
  { id: 'objets', nom: 'Objets et vêtements', paires: [
    'Parapluie|Parasol', 'Chaussette|Gant', 'Écharpe|Cravate', 'Lunettes|Jumelles', 'Valise|Sac à dos', 'Bague|Collier', 'Bonnet|Casquette',
    'Stylo|Crayon', 'Pyjama|Peignoir', 'Bottes|Pantoufles', 'Marteau|Tournevis', 'Brosse à dents|Peigne', 'Ballon|Bulle de savon'] },
  { id: 'nature', nom: 'Nature et histoires', paires: [
    'Lune|Soleil', 'Pluie|Neige', 'Orage|Tempête', 'Arc-en-ciel|Aurore boréale', 'Rivière|Lac', 'Rose|Tulipe', 'Champignon|Châtaigne',
    'Fantôme|Vampire', 'Sorcière|Fée', 'Dragon|Dinosaure', 'Pirate|Chevalier', 'Princesse|Reine', 'Robot|Extraterrestre'] }
];
