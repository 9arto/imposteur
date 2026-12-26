/* Imposteur — FAÇONS DE JOUER : tous les textes propres à chaque mode, au même endroit.
   Le moteur est le même pour toutes : chacun passe à son tour, puis on débat et on vote.
   Une idée dépend du numéro de tour, jamais de la carte : elle ne trahit pas l'imposteur. */
window.App = window.App || {};
App.FORMES = {
  mots: {
    nom: 'Un mot', annonce: 'Un mot chacun', note: 'Chacun dit un mot d\'indice. Simple et rapide.',
    regle: 'À tour de rôle, dis un mot d\'indice à voix haute. Trop clair, tu aides l\'imposteur. Trop vague, tu as l\'air suspect.',
    toi: 'Dis un seul mot d\'indice, à voix haute.', ecoute: 'Écoute bien son indice.', fini: 'C\'est dit', debat: 'indices',
    parler: 'Ni trop clair, ni trop vague. L\'imposteur s\'aide du thème.', parlerProche: 'Ni trop clair, ni trop vague. Ton mot est peut-être le mauvais.',
    ecouter: 'Un indice bizarre ? Retiens qui l\'a donné.', discuter: 'Demandez à chacun d\'expliquer son indice, sans dire le mot.', bizarre: 'un indice bizarre',
    aide: ['Un indice chacun', 'À ton tour, dis un seul mot à voix haute.', '« Arbre »', '« Décembre »', '« Joli »']
  },
  questions: {
    nom: 'Questions', annonce: 'Questions pièges', note: 'Chacun interroge la personne de son choix. Plus de débat, manches plus longues.',
    regle: 'À tour de rôle, choisis quelqu\'un et pose-lui une question sur le mot. Il répond à voix haute, sans dire le mot. On n\'interroge pas la personne qui vient de nous interroger.',
    toi: 'Choisis quelqu\'un et pose-lui une question sur le mot.', ecoute: 'Si on t\'interroge, réponds sans dire le mot.', fini: 'J\'ai ma réponse', debat: 'réponses',
    parler: 'Reste flou : trop précis, tu aides l\'imposteur.', parlerProche: 'Reste flou. Ton mot est peut-être le mauvais.',
    ecouter: 'Une réponse bizarre ? Retiens qui l\'a donnée.', discuter: 'Revenez sur les réponses bizarres, sans dire le mot.', bizarre: 'une réponse bizarre',
    aide: ['Des questions pièges', 'À ton tour, choisis quelqu\'un et pose-lui une question. Il répond sans dire le mot.', '« Il a des épines ? »', '« Tu en as un chez toi ? »', '« Ça va ? »'],
    idee: (p) => 'Une idée : « ' + App.auTour(p, ['On en trouve chez toi ?', 'Ça coûte cher ?', 'La dernière fois, c\'était quand ?', 'Ça te fait penser à qui ?', 'C\'est plutôt l\'été ou l\'hiver ?', 'Ça tient dans une main ?',
      'Ça plaît aux enfants ?', 'Quelle couleur te vient en tête ?', 'Ça fait du bruit ?', 'Tu pourrais t\'en passer ?', 'Ça existait il y a cent ans ?', 'Quel souvenir ça te rappelle ?']) + ' »'
  },
  mime: {
    nom: 'Mime', annonce: 'Mime, sans parler', note: 'Chacun mime son mot quelques secondes, sans parler. Fous rires garantis.',
    regle: 'À tour de rôle, mime quelques secondes ce que le mot t\'évoque, sans parler ni faire de bruit. Trop clair, tu aides l\'imposteur.',
    toi: 'Mime ton mot quelques secondes, sans parler.', ecoute: 'Regarde bien son mime.', fini: 'C\'est mimé', debat: 'mimes',
    parler: 'Mime un détail, pas tout le mot : l\'imposteur regarde.', parlerProche: 'Mime un détail. Ton mot est peut-être le mauvais.',
    ecouter: 'Un mime bizarre ? Retiens qui l\'a fait.', discuter: 'Demandez à chacun d\'expliquer son mime, sans dire le mot.', bizarre: 'un mime bizarre',
    aide: ['Un mime chacun', 'À ton tour, mime ce que le mot t\'évoque, sans parler.', 'Décorer un arbre', 'Se piquer le doigt', 'Sourire'],
    idee: (p) => 'Pour rire : ' + App.auTour(p, ['au ralenti', 'comme un robot', 'avec une seule main', 'comme si tu étais très fatigué', 'en restant assis', 'comme une star de cinéma', 'comme si c\'était brûlant', 'les yeux fermés', 'en accéléré', 'comme si on t\'espionnait', 'très fièrement', 'comme un tout petit enfant'])
  },
  histoire: {
    nom: 'Histoire', annonce: 'Histoire à plusieurs', note: 'Chacun ajoute une phrase à la même histoire, avec une allusion au mot.',
    regle: 'Inventez une histoire ensemble : à tour de rôle, ajoute une phrase avec une allusion au mot, sans le dire. Trop claire, tu aides l\'imposteur.',
    toi: 'Continue l\'histoire : une phrase, avec une allusion à ton mot.', debut: 'Commence l\'histoire : une phrase, avec une allusion à ton mot.', ecoute: 'Écoute bien sa phrase.', fini: 'C\'est dit', debat: 'phrases',
    parler: 'Glisse un détail, pas plus : l\'imposteur écoute.', parlerProche: 'Glisse un détail. Ton mot est peut-être le mauvais.',
    ecouter: 'Une phrase bizarre ? Retiens qui l\'a dite.', discuter: 'Demandez à chacun où était son allusion, sans dire le mot.', bizarre: 'une phrase bizarre',
    aide: ['Une histoire ensemble', 'À ton tour, ajoute une phrase à l\'histoire, avec une allusion au mot.', '« Il décorait l\'arbre »', '« Ça sentait la forêt »', '« Il faisait beau »'],
    idee: (p) => (p.t ? 'Une idée : « ' + App.auTour(p, ['Et soudain…', 'Mais personne ne savait que…', 'Pendant ce temps, Mamie…', 'Le lendemain matin…', 'Par malheur…', 'C\'est là que le chien…', 'Tout le monde a crié, car…', 'Heureusement…', 'Trois heures plus tard…', 'En ouvrant la porte…', 'Le voisin, furieux…', 'Et le pire, c\'est que…'])
      : 'Un début : « ' + App.auTour(p, ['Hier soir, à minuit…', 'Il était une fois un facteur…', 'Le jour du mariage…', 'Au fond du jardin…', 'Dans le train de nuit…', 'Quand le Père Noël s\'est réveillé…', 'Un matin, le maire…'])) + ' »'
  },
  surprise: {
    nom: 'Surprise', note: 'Ça commence par un mot chacun, puis le jeu change de façon de jouer à chaque manche.'
  }
};
/* Ce que reçoit l'imposteur. */
App.IMPOSTEUR = {
  sait: { nom: 'Il le sait', note: 'Il connaît le thème, pas le mot. Il doit bluffer.' },
  proche: { nom: 'Mot proche', note: 'Il reçoit un mot voisin, sans savoir que c\'est lui.' },
  hasard: { nom: 'Au hasard', note: 'Il reçoit un mot sans aucun rapport. À lui de vite comprendre et d\'improviser.' }
};
/* Modes d'imposteur choisis pour la partie (un seul connu si l'organisateur a une ancienne version). */
App.modes = (p) => (p.reg ? p.reg.modes : [p.mode]);
/* Petits défis : courts, sans matériel, faisables à tout âge, jamais gênants. Leur nombre est dans App.moteur.DEFIS. */
App.DEFIS = [
  'Parle en chantant jusqu\'à la prochaine manche.', 'Parle comme un robot jusqu\'à la prochaine manche.', 'Chuchote jusqu\'à la prochaine manche.', 'Parle comme un pirate jusqu\'à la prochaine manche.',
  'Finis tes phrases par « mon capitaine » jusqu\'à la prochaine manche.', 'Parle au ralenti jusqu\'à la prochaine manche.', 'Chante le refrain de ton choix.', 'Imite un animal. La table devine lequel.',
  'Raconte une blague, même mauvaise.', 'Fais ta plus belle grimace.', 'Présente la météo de demain, comme à la télé.', 'Fais un discours, comme si tu avais gagné un prix.',
  'Fais un compliment à la personne à ta droite.', 'Regarde quelqu\'un dix secondes sans rire.', 'Dis « bonne année » avec joie, puis colère, puis peur.', 'Imite un feu d\'artifice, bruits compris.',
  'Fais décoller une fusée : compte de 10 à 0.', 'Raconte ta journée en dix secondes.', 'Commente la table comme un match, dix secondes.', 'Fais une annonce, comme dans un train.',
  'Essaie de vendre ta chaise à la table.', 'Fais la statue pendant dix secondes.', 'Fais rire quelqu\'un sans parler.', 'Fais un vœu pour toute la table, à voix haute.'
];
/* Façon de jouer affichée. Au salon, « surprise » se présente comme la première manche : un mot chacun. */
App.forme = (p) => App.FORMES[p && p.forme !== 'surprise' ? p.forme : 'mots'] || App.FORMES.mots;
App.auTour = (p, l) => l[(p.r * 5 + p.t) % l.length];
/* Typographie : pas de retour à la ligne juste après « ou juste avant » ? : */
App.fin = (t) => App.ui.esc(t).replace(/« /g, '«\u00a0').replace(/ ([»?:!])/g, '\u00a0$1');
