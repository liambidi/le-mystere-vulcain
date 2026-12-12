
import { GameItem, TransitionQuiz, LabItem } from './types';

export const LEVEL_1_DATA: GameItem[] = [
  {
    id: '1',
    term: "La Théorie que Pierre a bâtie",
    example: "La Mécanique Céleste de Newton.",
    description: "Au 19ème siècle, c'est la vérité absolue. Elle permet de prédire la position de toutes les planètes à la seconde près. Le Verrier est le \"grand bâtisseur\" qui l'utilise.",
    clue: "Un édifice intellectuel vieux de 200 ans."
  },
  {
    id: '2',
    term: "L'Erreur de Signe (ou l'anomalie)",
    example: "Les 43 secondes d'arc de Mercure.",
    description: "Il y a un \"bug\". L'orbite de Mercure se décale un tout petit peu trop vite par rapport aux calculs (l'avance du périhélie). C'est infime, mais ça ne \"colle\" pas.",
    clue: "Un minuscule grain de sable dans l'engrenage."
  },
  {
    id: '3',
    term: "L'Argument Qualitatif",
    example: "\"C'est comme pour Neptune !\"",
    description: "Le Verrier a déjà découvert Neptune par le calcul en supposant qu'une planète cachée perturbait Uranus. Il utilise le même argument qualitatif : \"Si Mercure bouge bizarrement, c'est qu'une autre planète tire dessus.\"",
    clue: "Le piège de l'analogie séduisante."
  },
  {
    id: '4',
    term: "La Simulation Numérique",
    example: "Les Calculs de la Planète Vulcain.",
    description: "Le Verrier (qui est une calculatrice humaine) détermine la masse et la position exacte de cette planète hypothétique qu'il baptise \"Vulcain\". Sur le papier, elle existe.",
    clue: "Des mathématiques parfaites pour un objet imaginaire."
  },
  {
    id: '5',
    term: "Le Facteur Oublié",
    example: "La courbure de l'Espace-Temps.",
    description: "Ce que Le Verrier ignore, c'est que proche du Soleil (très lourd), la gravité de Newton ne marche plus parfaitement. Il manque la Relativité.",
    clue: "Une loi de la nature encore inconnue à l'époque."
  },
  {
    id: '6',
    term: "L'Expert Reconnu",
    example: "Urbain Le Verrier lui-même.",
    description: "Il est directeur de l'Observatoire de Paris, arrogant, craint et respecté. Il affirme que Vulcain existe. Son autorité \"écrase\" les doutes.",
    clue: "Quand le prestige remplace la preuve."
  },
  {
    id: '7',
    term: "Le Test Expérimental",
    example: "La chasse aux éclipses & Lescarbault.",
    description: "Un médecin amateur (Lescarbault) prétend avoir vu passer Vulcain devant le Soleil. C'est la \"preuve\" expérimentale attendue.",
    clue: "Une observation unique et douteuse."
  },
  {
    id: '8',
    term: "La Conférence Spécialisée",
    example: "La bataille des astronomes.",
    description: "D'autres astronomes (comme Liais au Brésil) regardaient le soleil au même moment et n'ont rien vu. Ils critiquent l'observation de Lescarbault.",
    clue: "La confrontation des témoignages contradictoires."
  },
  {
    id: '9',
    term: "La Controverse Publique",
    example: "Vulcain existe-t-elle ?",
    description: "Pendant 50 ans, le monde scientifique se déchire. Les journaux en parlent. On \"veut\" y croire, mais on ne la trouve jamais lors des éclipses suivantes.",
    clue: "Le débat quitte les labos pour les journaux."
  },
  {
    id: '10',
    term: "La Confusion générale",
    example: "L'impasse de la fin du 19ème siècle.",
    description: "Le Verrier meurt. On ne trouve pas Vulcain, mais on ne peut pas renoncer à Newton. La physique est coincée. On invente des ceintures d'astéroïdes invisibles pour sauver la théorie.",
    clue: "Une science en crise qui tourne en rond."
  },
  {
    id: '11',
    term: "La Nouvelle Théorie",
    example: "La Relativité Générale (Einstein, 1915).",
    description: "Einstein arrive, change les règles du jeu. Il calcule l'orbite de Mercure avec sa nouvelle théorie : le résultat tombe pile sur les 43 secondes d'écart. Vulcain n'a jamais existé.",
    clue: "Le changement radical des règles du jeu."
  }
];

export const LEVEL_2_DATA: GameItem[] = [
  {
    id: '2-1',
    term: "La Théorie (que Pierre a bâtie)",
    example: "Le plus haut degré de certitude.",
    description: "Un ensemble cohérent d'explications, de notions et de lois fondamentales, soutenu par des preuves expérimentales. Ce n'est pas une simple \"devinette\".",
    clue: "Ce n'est pas juste une idée en l'air."
  },
  {
    id: '2-2',
    term: "L'Erreur de Signe",
    example: "Confondre positif et négatif.",
    description: "Une faute de calcul élémentaire. En physique théorique, cela peut mener à prédire l'inverse de la réalité (ex: attraction au lieu de répulsion).",
    clue: "Une inversion fatale dans les équations."
  },
  {
    id: '2-3',
    term: "L'Argument Qualitatif",
    example: "Raisonnement par analogie.",
    description: "Un raisonnement basé sur la nature des choses ou des descriptions, sans données chiffrées précises. Souvent une approche intuitive (\"à la louche\").",
    clue: "Sans chiffres, juste avec les mains."
  },
  {
    id: '2-4',
    term: "La Simulation Numérique",
    example: "Imiter le système par le calcul.",
    description: "L'utilisation de calculs complexes (ordinateur ou main) pour imiter le comportement d'un système physique et prédire son évolution future.",
    clue: "Un monde virtuel fait de chiffres."
  },
  {
    id: '2-5',
    term: "Le Facteur Oublié",
    example: "Le Biais de modèle.",
    description: "Une variable ou une loi physique qui influence le résultat mais qui n'a pas été prise en compte. Cela rend le modèle incomplet.",
    clue: "L'ingrédient manquant de la recette."
  },
  {
    id: '2-6',
    term: "L'Expert Reconnu",
    example: "L'Autorité scientifique.",
    description: "Sociologie des sciences : Un scientifique dont la réputation est si importante que sa parole a temporairement valeur de preuve, parfois au détriment de la critique.",
    clue: "Quand le messager compte plus que le message."
  },
  {
    id: '2-7',
    term: "Le Test Expérimental",
    example: "Le juge de paix.",
    description: "Une procédure méthodique dans des conditions contrôlées destinée à valider, réfuter ou quantifier une hypothèse.",
    clue: "La réalité qui tranche le débat."
  },
  {
    id: '2-8',
    term: "La Conférence Spécialisée",
    example: "La revue par les pairs.",
    description: "Le processus où les scientifiques présentent leurs résultats à d'autres experts pour critique et validation avant acceptation.",
    clue: "Le grand oral face aux collègues."
  },
  {
    id: '2-9',
    term: "La Controverse Publique",
    example: "Science et Société.",
    description: "Un débat scientifique qui sort du cadre académique pour impliquer les médias et le public. Arguments souvent émotionnels ou politiques.",
    clue: "Quand la science fait la une des journaux."
  },
  {
    id: '2-10',
    term: "La Confusion Générale",
    example: "La Crise de Paradigme.",
    description: "Selon Kuhn, phase de \"crise\" où le modèle dominant accumule trop d'anomalies, mais aucun nouveau modèle ne l'a encore remplacé.",
    clue: "Le vieux modèle ne marche plus, le nouveau n'est pas là."
  },
  {
    id: '2-11',
    term: "La Nouvelle Théorie",
    example: "Le Changement de Paradigme.",
    description: "Un nouveau cadre explicatif qui englobe l'ancienne théorie tout en résolvant les anomalies et les erreurs précédentes.",
    clue: "Une révolution dans la façon de penser."
  }
];

export const LEVEL_3_PAGES = [
  `Voici {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{5|le Facteur Oublié}}
Qui invalide {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{6|l'Expert Reconnu}}
Qui élimine {{5|le Facteur Oublié}}
Qui invalide {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{7|le Test Expérimental}}
Qui réfute {{6|l'Expert Reconnu}}
Qui élimine {{5|le Facteur Oublié}}
Qui invalide {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{8|la Conférence Spécialisée}}
Qui critique {{7|le Test Expérimental}}
Qui réfute {{6|l'Expert Reconnu}}
Qui élimine {{5|le Facteur Oublié}}
Qui invalide {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{9|la Controverse Publique}}
Qui discrédite {{8|la Conférence Spécialisée}}
Qui critique {{7|le Test Expérimental}}
Qui réfute {{6|l'Expert Reconnu}}
Qui élimine {{5|le Facteur Oublié}}
Qui invalide {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{10|la Confusion générale}}
Qui envahit {{9|la Controverse Publique}}
Qui discrédite {{8|la Conférence Spécialisée}}
Qui critique {{7|le Test Expérimental}}
Qui réfute {{6|l'Expert Reconnu}}
Qui élimine {{5|le Facteur Oublié}}
Qui invalide {{4|la Simulation Numérique}}
Qui infirme {{3|l'Argument Qualitatif}}
Qui masque {{2|l'Erreur de Signe}}
Qui mine {{1|la Théorie que Pierre a bâtie}}`,
  `Et voici {{11|la nouvelle Théorie}}
que Pierre a bâtie…`
];

export const LEVEL_4_VIDEO_URL = "https://www.youtube.com/watch?v=Nflhk_9NzDI";

export const LEVEL_4_TRANSCRIPT = `Et si on pouvait résumer tout le parcours, parfois chaotique, de la découverte scientifique en un simple poème ? C'est l'idée qu'on va explorer aujourd'hui. On va suivre l'histoire fascinante de la naissance des idées, de la manière dont elles sont mises à l'épreuve et comment, parfois, il faut tout jeter pour recommencer.

Voici la Théorie que Pierre a bâtie... (Voir vidéo pour la suite)`;

// --- LEVEL 5 DATA (LE LABORATOIRE, ETAPE 1 DU PARCOURS) ---
/* Depuis le 2026-11-10, le laboratoire ouvre le parcours. L'apprenant juge des
   cas reels AVANT toute definition : il se trompera, c'est prevu, et ses
   erreurs servent de matiere aux etapes Theorie et Histoire.

   Regles de conception des cas :
   - les onze concepts sont tous couverts au moins une fois ;
   - 11 cas vrais et 8 pieges, pour qu'on ne gagne pas en repondant toujours
     Vrai (l'ancienne version comptait 7 vrais sur 10) ;
   - un piege n'est jamais absurde : c'est un cas reel qui illustre un concept
     VOISIN, et l'explication dit lequel ;
   - l'ordre alterne pour qu'un concept vu juste avant ne donne pas la reponse.
   Aucun cas ne parle de Vulcain : l'affaire est gardee pour l'etape Histoire. */

/* Une phrase simple par concept, affichee sous son nom sur la carte. Sans
   elle, un apprenant qui n'a encore vu aucune definition jouerait a pile ou
   face au lieu de juger. */
export const LAB_GLOSES: Record<number, string> = {
  1: "Un cadre cohérent, soutenu par des preuves, qui permet de prédire.",
  2: "Une faute de calcul élémentaire qui fait prédire autre chose que la réalité.",
  3: "Conclure à partir d'une impression ou d'une ressemblance, sans mesure.",
  4: "Imiter un système par le seul calcul pour prévoir son évolution.",
  5: "Un élément réel que le modèle ne prend pas en compte.",
  6: "Quand la réputation d'un savant pèse plus lourd que ses preuves.",
  7: "Un dispositif contrôlé où l'hypothèse peut échouer.",
  8: "L'examen d'un résultat par d'autres spécialistes capables de le refaire.",
  9: "Un débat scientifique qui sort du cercle des spécialistes.",
  10: "La crise : l'ancien cadre accumule les anomalies, aucun nouveau n'est prêt.",
  11: "Un nouveau cadre qui remplace l'ancien et résout ses anomalies."
};

export const LEVEL_5_DATA: LabItem[] = [
  {
    id: 'l1',
    concept: 1,
    term: "La Théorie Scientifique",
    periode: "1758, astronomie",
    situation: "En appliquant la gravitation de Newton, Halley annonce qu'une comète vue en 1531, 1607 et 1682 reviendra vers 1758. Clairaut affine le calcul. Elle réapparaît à Noël 1758.",
    isMatch: true,
    explanation: "Vrai. Une théorie n'est pas une supposition : c'est un cadre éprouvé qui permet de prédire. Ici, la gravitation de Newton annonce un événement des décennies à l'avance, et la nature le confirme."
  },
  {
    id: 'l2',
    concept: 3,
    term: "L'Argument Qualitatif",
    periode: "1609, astronomie",
    situation: "Kepler cherche l'orbite de Mars. Son meilleur modèle circulaire s'écarte de 8 minutes d'arc des mesures de Tycho Brahe. Il refuse cet écart minuscule et abandonne le cercle.",
    isMatch: false,
    explanation: "Faux. C'est l'inverse d'un argument qualitatif : Kepler tranche sur un chiffre, un écart de 8 minutes d'arc. Un argument qualitatif conclut à partir d'une impression ou d'une ressemblance, sans mesure."
  },
  {
    id: 'l3',
    concept: 2,
    term: "L'Erreur de Signe",
    periode: "1999, exploration spatiale",
    situation: "La sonde Mars Climate Orbiter est perdue en arrivant à Mars. Un logiciel donnait la poussée des moteurs en unités anglo-saxonnes, le programme de navigation l'attendait en unités métriques.",
    isMatch: true,
    explanation: "Vrai. Une faute de calcul élémentaire, ici une conversion d'unités oubliée (un facteur 4,45), et la trajectoire calculée ne correspond plus à la réelle : la sonde passe beaucoup trop près de Mars."
  },
  {
    id: 'l4',
    concept: 1,
    term: "La Théorie Scientifique",
    periode: "2002, enseignement",
    situation: "Dans le comté de Cobb, aux États-Unis, on colle dans les manuels de biologie un autocollant : « L'évolution est une théorie, pas un fait. »",
    isMatch: false,
    explanation: "Faux. L'autocollant prend « théorie » au sens courant de simple supposition. En science, une théorie est un cadre cohérent, soutenu par des preuves et capable de prédire : l'évolution en est une, au sens fort. Un tribunal a ordonné le retrait des autocollants en 2005."
  },
  {
    id: 'l5',
    concept: 3,
    term: "L'Argument Qualitatif",
    periode: "vers 1895, astronomie",
    situation: "Percival Lowell observe Mars à la lunette et dessine des lignes droites qui se croisent. Pour lui, des formes aussi régulières ne peuvent être que des canaux creusés par des êtres intelligents.",
    isMatch: true,
    explanation: "Vrai. Lowell conclut à partir d'une ressemblance avec des ouvrages d'ingénieurs, sans aucune mesure capable de la tester. Les sondes spatiales ont montré que ces lignes étaient une illusion d'optique."
  },
  {
    id: 'l6',
    concept: 4,
    term: "La Simulation Numérique",
    periode: "1901, aéronautique",
    situation: "Les frères Wright construisent une petite soufflerie dans leur atelier et y testent environ deux cents formes d'ailes miniatures pour mesurer leur portance.",
    isMatch: false,
    explanation: "Faux. La soufflerie imite bien le vol, mais avec de l'air et des maquettes, pas avec des calculs : c'est un test expérimental. Une simulation numérique imite le système par le seul calcul."
  },
  {
    id: 'l7',
    concept: 5,
    term: "Le Facteur Oublié",
    periode: "1847, médecine",
    situation: "À Vienne, Ignaz Semmelweis impose le lavage des mains au chlore : la mortalité des accouchées chute. Mais il ne sait pas expliquer pourquoi, et beaucoup de médecins rejettent sa méthode.",
    isMatch: true,
    explanation: "Vrai. Le modèle médical de l'époque ignorait les microbes, que Pasteur et Lister ne feront admettre qu'à partir des années 1860. Sans ce facteur, le résultat restait inexplicable. Le rejet tenait aussi à une raison sociale : Semmelweis accusait les médecins eux-mêmes."
  },
  {
    id: 'l8',
    concept: 7,
    term: "Le Test Expérimental",
    periode: "IVe siècle av. J.-C., physique",
    situation: "Aristote affirme qu'un corps lourd tombe plus vite qu'un corps léger, parce que chaque chose cherche à rejoindre son lieu naturel.",
    isMatch: false,
    explanation: "Faux. Aristote raisonne sur la nature des choses, sans dispositif capable de lui donner tort : c'est un argument qualitatif. Un test expérimental organise des conditions contrôlées où l'hypothèse peut échouer."
  },
  {
    id: 'l9',
    concept: 6,
    term: "L'Expert Reconnu",
    periode: "1862 à 1900, géologie",
    situation: "Lord Kelvin, le physicien le plus respecté de son temps, calcule d'après le refroidissement du globe que la Terre a moins de 100 millions d'années, puis moins encore. Beaucoup de géologues raccourcissent leurs propres estimations pour ne pas le contredire.",
    isMatch: true,
    explanation: "Vrai. Le prestige de Kelvin a pesé plus lourd que les objections des géologues et de Darwin. Il lui manquait pourtant des facteurs que l'on connaissait mal ou pas du tout, dont la radioactivité, découverte en 1896."
  },
  {
    id: 'l10',
    concept: 4,
    term: "La Simulation Numérique",
    periode: "1922, météorologie",
    situation: "Lewis Fry Richardson découpe l'atmosphère en cases et calcule à la main, étape par étape, l'évolution du temps sur six heures. Il lui faut des semaines de calcul, et sa prévision est très fausse.",
    isMatch: true,
    explanation: "Vrai. Richardson imite l'atmosphère par le seul calcul : c'est une simulation numérique, avant les ordinateurs. Son échec venait surtout des données de départ, pas de la méthode, que les premiers ordinateurs reprendront en 1950."
  },
  {
    id: 'l11',
    concept: 8,
    term: "La Conférence Spécialisée",
    periode: "1989, chimie",
    situation: "Stanley Pons et Martin Fleischmann annoncent lors d'une conférence de presse qu'ils ont obtenu la fusion nucléaire à température ambiante, avant que d'autres chercheurs aient pu examiner leurs résultats.",
    isMatch: false,
    explanation: "Faux. Une conférence de presse n'est pas une conférence spécialisée : les journalistes ne peuvent pas refaire l'expérience. C'est justement le contournement de l'examen par les pairs qui a rendu l'affaire si bruyante."
  },
  {
    id: 'l12',
    concept: 7,
    term: "Le Test Expérimental",
    periode: "1919, astronomie",
    situation: "Pendant une éclipse totale, des équipes britanniques photographient les étoiles proches du Soleil, depuis l'île de Principe et depuis Sobral au Brésil, pour mesurer si leur lumière est déviée autant que le prédit Einstein.",
    isMatch: true,
    explanation: "Vrai. Le dispositif pouvait donner tort à Einstein : la déviation mesurée aurait pu correspondre à la valeur newtonienne, deux fois plus faible. La précision des plaques a été discutée, mais des mesures ultérieures ont confirmé le résultat."
  },
  {
    id: 'l13',
    concept: 9,
    term: "La Controverse Publique",
    periode: "1927 et 1930, physique",
    situation: "Aux congrès Solvay, Niels Bohr et Albert Einstein s'affrontent devant leurs collègues physiciens sur le sens de la mécanique quantique.",
    isMatch: false,
    explanation: "Faux. Le débat reste entre spécialistes, dans un congrès de physiciens : c'est plutôt une conférence spécialisée. Une controverse publique sort de ce cercle et mobilise la presse, le public ou des intérêts politiques."
  },
  {
    id: 'l14',
    concept: 8,
    term: "La Conférence Spécialisée",
    periode: "1989, physique",
    situation: "Quelques semaines après l'annonce de la fusion froide, au congrès de la Société américaine de physique à Baltimore, des équipes présentent à leurs collègues leurs tentatives pour reproduire l'expérience. Elles échouent.",
    isMatch: true,
    explanation: "Vrai. Des spécialistes capables de refaire le travail l'examinent et le critiquent devant leurs pairs. C'est ce filtre qui a fait tomber la fusion froide en quelques semaines."
  },
  {
    id: 'l15',
    concept: 10,
    term: "La Confusion Générale",
    periode: "2011, physique",
    situation: "L'expérience OPERA mesure des neutrinos qui semblent arriver plus vite que la lumière. Quelques mois plus tard, l'équipe trouve la cause : un câble de fibre optique mal branché.",
    isMatch: false,
    explanation: "Faux. C'est une anomalie isolée, vite expliquée par un défaut de mesure. La confusion générale, ou crise, survient quand les anomalies s'accumulent pendant des années sans que l'ancien cadre parvienne à les absorber ni qu'un nouveau soit prêt."
  },
  {
    id: 'l16',
    concept: 9,
    term: "La Controverse Publique",
    periode: "années 1950 à 1990, santé",
    situation: "Des études relient le tabac au cancer du poumon. Les industriels financent alors des campagnes dans la presse pour présenter la question comme « encore débattue ». Une note interne de 1969 résume : « Le doute est notre produit. »",
    isMatch: true,
    explanation: "Vrai. La question sort du cercle des chercheurs : presse, publicité, intérêts économiques et politiques s'en emparent. Les arguments ne cherchent plus à établir les faits, mais à peser sur l'opinion."
  },
  {
    id: 'l17',
    concept: 11,
    term: "La Nouvelle Théorie",
    periode: "IIe siècle, astronomie",
    situation: "Ptolémée combine cercles et épicycles pour que son modèle, où la Terre est au centre, reproduise les mouvements observés des planètes. Le système servira plus de mille ans.",
    isMatch: false,
    explanation: "Faux. Les épicycles ajustent un cadre où la Terre reste au centre, ils ne le remplacent pas. La nouvelle théorie viendra de Copernic puis de Kepler : un autre cadre, qui explique les mêmes mouvements autrement."
  },
  {
    id: 'l18',
    concept: 10,
    term: "La Confusion Générale",
    periode: "1887 à 1905, physique",
    situation: "L'expérience de Michelson et Morley ne détecte pas l'éther, le milieu censé porter la lumière. Pendant près de vingt ans, les physiciens ajoutent des hypothèses pour le sauver, sans qu'aucune ne convainque tout le monde.",
    isMatch: true,
    explanation: "Vrai. Le cadre dominant accumule les difficultés, on le rapièce, mais rien ne l'a encore remplacé : c'est la crise au sens de Kuhn. Elle se dénoue en 1905 avec la relativité restreinte d'Einstein."
  },
  {
    id: 'l19',
    concept: 11,
    term: "La Nouvelle Théorie",
    periode: "années 1960, géologie",
    situation: "La découverte de bandes magnétiques symétriques au fond des océans conduit à la tectonique des plaques. Elle explique d'un même geste la dérive des continents, les séismes, les volcans et la formation des montagnes.",
    isMatch: true,
    explanation: "Vrai. C'est un nouveau cadre, pas un ajustement : il reprend l'intuition de Wegener (1912), lui donne un mécanisme et résout ce que la géologie des continents fixes laissait inexpliqué."
  }
];

export const SOURCES_DATA = [
  { 
    author: "Thomas Levenson", 
    work: "The Hunt for Vulcan (2015)", 
    desc: "L'ouvrage de référence sur l'histoire d'Urbain Le Verrier et la planète fantôme. Une enquête minutieuse sur l'échec d'un génie.",
    category: "Livre",
    url: "https://www.penguinrandomhouse.com/books/220308/the-hunt-for-vulcan-by-thomas-levenson/"
  },
  { 
    author: "Thomas Kuhn", 
    work: "La Structure des révolutions scientifiques (1962)", 
    desc: "La source des concepts de 'Paradigme', 'Science normale' et 'Anomalie' utilisés comme toile de fond épistémologique de ce jeu.",
    category: "Livre",
    url: "https://plato.stanford.edu/entries/thomas-kuhn/"
  },
  { 
    author: "Jean-Marc Lévy-Leblond",
    work: "La Théorie que Pierre a bâtie, dans Impasciences (2000)",
    desc: "La comptine dont la chaîne de concepts structure ce jeu (Bayard, 2000, p. 35-36), adaptée de Frederick Winsor, The Space Child's Mother Goose (1958).",
    category: "Livre",
    url: "https://catalogue.bnf.fr/ark:/12148/cb375676641"
  },
  { 
    author: "NASA Solar System", 
    work: "Mercury: The Smallest Planet", 
    desc: "Données scientifiques actuelles sur Mercure, son orbite excentrique et sa précession du périhélie.",
    category: "Web",
    url: "https://science.nasa.gov/mercury"
  },
  { 
    author: "Observatoire de Paris", 
    work: "Urbain Le Verrier (1811-1877)", 
    desc: "Biographie officielle de l'astronome qui a découvert Neptune 'au bout de sa plume' et cherché Vulcain toute sa vie.",
    category: "Web",
    url: "https://www.obspm.fr/urbain-le-verrier.html"
  },
  { 
    author: "NotebookLM", 
    work: "Synthèse IA", 
    desc: "L'outil expérimental de Google utilisé pour générer la synthèse vidéo et l'analyse de texte de l'étape Vidéo.",
    category: "Outil",
    url: "https://notebooklm.google.com/"
  }
];

export const PEDAGOGICAL_FRAME = {
  workTitle: "La Théorie que Pierre a bâtie",
  historicalCase: "la planète Vulcain",
  thesis: "Ce site vulgarise l'œuvre La Théorie que Pierre a bâtie à travers l'exemple historique de la planète Vulcain. L'objectif n'est pas seulement de retenir une anecdote d'astronomie, mais de comprendre comment une théorie scientifique se construit, résiste aux anomalies, puis peut être remplacée par un nouveau cadre explicatif.",
  journey: [
    {
      title: "Mise en appétit",
      text: "Une courte vidéo montre le cycle de la science en entier. Vous ne comprendrez pas tout, c'est voulu."
    },
    {
      title: "Première intuition",
      text: "Avant toute définition, vous recomposez le poème et jugez des cas réels tirés de l'histoire des sciences. Vos erreurs sont prévues : elles servent la suite."
    },
    {
      title: "Concept abstrait",
      text: "Vous identifiez les notions de l'œuvre : théorie, anomalie, facteur oublié, test, controverse, nouvelle théorie."
    },
    {
      title: "Exemple historique",
      text: "Vous voyez ces notions agir dans l'affaire Vulcain : Mercure résiste aux calculs, Le Verrier propose une planète, la communauté teste."
    }
  ],
  timeline: [
    "1859 - Le Verrier annonce Vulcain pour expliquer l'anomalie de Mercure.",
    "1877 - Le Verrier meurt sans que la planète soit confirmée.",
    "1915 - Einstein explique l'orbite de Mercure avec la relativité générale."
  ],
  masterySteps: [
    "Définir le concept",
    "Le reconnaître dans Vulcain",
    "Le rattacher à l'œuvre",
    "Le transférer vers un autre cas"
  ]
};

/* Le champ `question` est ce que le coach demande tant qu'aucun concept n'est
   choisi : depuis le 2026-08-22 il porte la methode, reformulee en question.
   Le champ `coach` n'est plus affiche nulle part, l'encart creme qui le portait
   a disparu. Il est garde comme source de ces reformulations, ce projet n'ayant
   pas d'historique de version propre. Ne pas le rebrancher sans le dire.
   Le champ `source` s'affiche en pied de bulle. */
export const LEVEL_PEDAGOGY = {
  1: {
    contract: "But : comprendre le vocabulaire de l'œuvre avant de l'appliquer à Vulcain. Réussite : définir un concept et dire ce qu'il permet d'observer dans une enquête scientifique.",
    question: "Deux définitions peuvent parler du même mot. Laquelle parle du même rôle ?",
    coach: "Choisissez d'abord le concept, puis cherchez la définition qui parle du même rôle dans la construction d'une théorie.",
    source: "Repère critique : les notions de théorie, anomalie et changement de cadre s'appuient sur une lecture épistémologique proche de Kuhn.",
    debrief: "Vous venez de préparer la grammaire de l'œuvre. Les mots ne sont pas des définitions isolées : ils forment une chaîne pour raconter comment un savoir tient, vacille, puis se reconstruit.",
    comparison: "Dans l'œuvre : la théorie est la structure que Pierre a bâtie. Dans Vulcain : cette structure est la mécanique newtonienne, assez solide pour prédire les planètes, mais pas parfaite pour Mercure."
  },
  2: {
    contract: "But : relier chaque concept abstrait au moment historique qui le rend concret. Réussite : expliquer pourquoi Vulcain a paru crédible avant d'être abandonnée.",
    question: "Cette carte apporte-t-elle une preuve, une anomalie, une analogie, une autorité, ou une nouvelle théorie ?",
    coach: "Demandez-vous si la carte de droite est une preuve, une anomalie, une analogie, une autorité ou une nouvelle théorie.",
    source: "Repère critique : l'histoire de Le Verrier, Lescarbault et Mercure vient du récit historique de la chasse à Vulcain.",
    debrief: "Vous avez transformé l'œuvre en enquête historique. Vulcain montre que même une hypothèse élégante peut survivre longtemps quand elle protège une théorie dominante.",
    comparison: "Dans l'œuvre : l'anomalie mine la théorie. Dans Vulcain : les 43 secondes d'arc de Mercure obligent les savants à chercher une explication."
  },
  3: {
    contract: "But : restituer la logique de l'œuvre sous forme mémorable. Réussite : replacer chaque concept dans la chaîne narrative du poème.",
    question: "Que dit le vers précédent, et qu'est-ce qui pourrait agir dessus ?",
    coach: "Le bon choix est le prochain maillon de la chaîne : cherchez ce qui agit sur le vers précédent.",
    source: "Repère critique : cette étape reprend la structure cumulative de La Théorie que Pierre a bâtie.",
    debrief: "Vous avez recomposé la chaîne de l'œuvre. Le poème sert de mémoire active : il montre les dépendances entre concepts, pas une simple liste.",
    comparison: "Dans l'œuvre : chaque vers ajoute une cause. Dans Vulcain : chaque étape ajoute une raison de croire, douter ou changer de théorie."
  },
  4: {
    contract: "But : prendre du recul sur tout le parcours. Réussite : expliquer le cycle théorie, anomalie, controverse, nouveau modèle.",
    question: "Qu'est-ce qui appartient à l'œuvre, et qu'est-ce qui appartient à Vulcain ?",
    coach: "Pendant la vidéo, repérez ce qui appartient à l'œuvre et ce qui appartient au cas Vulcain.",
    source: "Repère critique : la vidéo synthétise le parcours et doit être confrontée aux sources affichées dans la bibliothèque.",
    debrief: "Vous avez vu le cycle en entier, sans tout comprendre : c'est voulu. Le poème vous demande maintenant de le reconstruire, maillon par maillon.",
    comparison: "Dans l'œuvre : la science se raconte comme une chaîne. Dans Vulcain : cette chaîne prend la forme d'une erreur productive."
  },
  /* Le laboratoire ouvre le parcours depuis le 2026-11-10 : il ne verifie plus
     un acquis, il fait produire une premiere intuition avant tout apport. */
  5: {
    contract: "But : se faire une première idée des onze concepts sur des cas réels, avant toute définition. Réussite : à la fin, pouvoir dire quel cas vous a surpris, et pourquoi.",
    question: "La question n'est pas de savoir si l'histoire est vraie. Correspond-elle exactement au concept affiché ?",
    coach: "Ne jugez pas si l'histoire est vraie ou intéressante : jugez si elle correspond exactement au concept affiché.",
    source: "Repère critique : chaque cas résume un épisode réel de l'histoire des sciences. Un résumé simplifie toujours, la bibliothèque donne des sources pour approfondir.",
    debrief: "Vous venez de juger dix-neuf cas sans définition en main. Les cas où vous avez hésité sont les plus utiles : gardez-en un en tête. Les étapes Théorie et Histoire vont vous donner les outils pour trancher, et vous retrouverez ces onze concepts dans l'affaire Vulcain.",
    comparison: "Dans le laboratoire : les concepts se devinent sur des cas dispersés. Dans la théorie : ils se définissent. Dans Vulcain : ils s'enchaînent dans une seule histoire."
  }
};

export const CONCEPT_SOURCE_LABELS: Record<string, string> = {
  "1": "Vulcain / Le Verrier",
  "2": "Mercure : anomalie orbitale",
  "3": "Analogie avec Neptune",
  "4": "Calculs de Le Verrier",
  "5": "Relativité générale",
  "6": "Autorité de l'Observatoire",
  "7": "Observation de Lescarbault",
  "8": "Débat entre astronomes",
  "9": "Presse et controverse",
  "10": "Crise du modèle newtonien",
  "11": "Einstein, 1915",
  "2-1": "Épistémologie : théorie",
  "2-2": "Épistémologie : anomalie",
  "2-3": "Épistémologie : analogie",
  "2-4": "Épistémologie : modèle",
  "2-5": "Épistémologie : facteur oublié",
  "2-6": "Sociologie des sciences",
  "2-7": "Épistémologie : preuve",
  "2-8": "Revue critique",
  "2-9": "Science et société",
  "2-10": "Kuhn : crise",
  "2-11": "Kuhn : changement de cadre"
};

// --- INSTRUCTIONS ---
export const LEVEL_INSTRUCTIONS = {
  1: {
    title: "L'Architecte des Savoirs",
    text: "Associez chaque concept scientifique fondamental à sa définition précise. Comprenez les règles du jeu avant de découvrir l'histoire.",
    tip: "Prenez le temps de lire : ces notions sont les clés de l'énigme."
  },
  2: {
    title: "L'Affaire Vulcain (1859)",
    text: "Reconstituez la chronologie des événements. Reliez chaque étape de la découverte de Vulcain au concept scientifique qu'elle illustre.",
    tip: "Comment une erreur de signe a-t-elle pu tromper le plus grand génie du siècle ?"
  },
  3: {
    title: "La Plume de l'Histoire",
    text: "Complétez le poème 'La Théorie que Pierre a bâtie'. Retrouvez les concepts manquants pour raconter la légende avec vos propres mots.",
    tip: "Écoutez la voix du narrateur pour vous imprégner du rythme."
  },
  4: {
    title: "Avant l’enquête",
    text: "Regardez d'abord. Cette vidéo raconte comment la science avance, non pas en ligne droite, mais en cercles. Ne cherchez pas à tout retenir : les étapes suivantes vous feront comprendre.",
    tip: "Gardez en tête un mot qui vous intrigue : vous le retrouverez dans le poème."
  },
  5: {
    title: "Le Laboratoire des Intuitions",
    text: "Avant toute leçon, fiez-vous à votre intuition. Chaque carte présente un cas réel de l'histoire des sciences : illustre-t-il vraiment le concept affiché ? Vous allez vous tromper, c'est prévu.",
    tip: "Un cas peut être vrai et passionnant, et pourtant illustrer un autre concept que celui affiché."
  }
};

// --- TRANSITION QUIZZES ---
export const TRANSITION_QUIZ_1: TransitionQuiz = {
  level: 1,
  questions: [
    {
      question: "Qu'est-ce qu'une théorie scientifique ?",
      options: [
        "Une simple devinette sans preuve.",
        "Un ensemble cohérent de lois soutenu par des preuves.",
        "Une opinion partagée par beaucoup de gens."
      ],
      correctIndex: 1,
      explanation: "Exact ! Une théorie est le plus haut degré de certitude en science, bâtie sur des faits."
    }
  ]
};

export const TRANSITION_QUIZ_2: TransitionQuiz = {
  level: 2,
  questions: [
    {
      question: "Pourquoi Le Verrier a-t-il inventé Vulcain ?",
      options: [
        "Il l'a vue dans son télescope.",
        "Pour expliquer l'anomalie de l'orbite de Mercure.",
        "C'était une blague mathématique."
      ],
      correctIndex: 1,
      explanation: "Le Verrier pensait qu'une planète cachée perturbait Mercure, comme Neptune perturbait Uranus."
    }
  ]
};


/* ---------------------------------------------------------------------------
   LES QUESTIONS DU COACH, une par concept et par etape

   Le coach ne pose plus une question unique par etape, mais une question
   rhetorique attachee au bloc sur lequel l'apprenant travaille. L'intention est
   maieutique : la question ne donne pas la reponse, elle remet a l'apprenant le
   critere qui lui permet de trancher lui-meme.

   La cle exterieure est le niveau de LEVEL_PEDAGOGY, pas le numero d'etape
   affiche a l'ecran. Les deux ne coincident pas, voir la table dans le
   composant CoachFlottant. La cle interieure est le numero canonique du
   concept, celui du poeme, de 1 a 11.
   --------------------------------------------------------------------------- */

/* Les memes onze concepts reviennent d'une etape a l'autre, mais chaque ecran
   leur donne ses propres identifiants : '1' a '11' pour le poeme, '2-1' a
   '2-11' pour les definitions scientifiques, 'l1' a 'l19' pour le laboratoire.
   Cette table ramene tout au numero canonique. Pour le laboratoire, elle est
   construite a partir du champ `concept` de chaque cas, pour ne jamais avoir
   deux listes a tenir a jour. */
const CONCEPTS_LABORATOIRE: Record<string, number> = Object.fromEntries(
  LEVEL_5_DATA.map(cas => [cas.id, cas.concept])
);

export function numeroDeConcept(id: string | null | undefined): number | null {
  if (!id) return null;
  if (CONCEPTS_LABORATOIRE[id]) return CONCEPTS_LABORATOIRE[id];
  const abstrait = id.match(/^2-(\d+)$/);
  if (abstrait) return Number(abstrait[1]);
  const simple = id.match(/^(\d+)$/);
  if (simple) return Number(simple[1]);
  return null;
}

export const COACH_QUESTIONS: Record<number, Record<number, string>> = {

  /* Etape affichee 4, le poeme. L'apprenant cherche la definition du maillon
     qui vient d'apparaitre. Chaque question part du verbe du vers. */
  3: {
    1:  "Le poème commence par elle. Qu'est-ce qu'une construction assez solide pour qu'on bâtisse tout le reste dessus ?",
    2:  "Ce maillon mine la théorie. Que faut-il pour ébranler un édifice sans le renverser ?",
    3:  "Ce maillon masque l'anomalie. Quel genre de raisonnement fait disparaître un problème sans jamais le résoudre ?",
    4:  "Ce maillon infirme l'argument. Qu'est-ce qui peut donner tort à une intuition, chiffres à l'appui ?",
    5:  "Ce maillon invalide le calcul. Que manque-t-il à un calcul juste pour qu'il décrive quand même le faux ?",
    6:  "Ce maillon élimine le facteur oublié. Qui peut écarter une objection sans avoir à la démontrer fausse ?",
    7:  "Ce maillon réfute l'expert. Qu'est-ce qui contredit une autorité sans jamais lui adresser la parole ?",
    8:  "Ce maillon critique le test. Où un résultat est-il pesé par ceux qui sauraient le refaire ?",
    9:  "Ce maillon discrédite la conférence. Que devient un désaccord quand il sort de la salle ?",
    10: "Ce maillon envahit la controverse. À quoi ressemble un domaine où plus personne ne sait qui croire ?",
    11: "Le poème se referme sur elle. Qu'est-ce qui met fin à une confusion, au lieu de l'arbitrer ?"
  },

  /* Etape affichee 3, l'histoire. L'apprenant relie le concept a l'episode
     reel de la chasse a Vulcain. */
  2: {
    1:  "Cherchez ce que personne ne songeait à mettre en doute, au point qu'on a préféré inventer une planète.",
    2:  "Quel détail est assez petit pour qu'on le néglige, et assez tenace pour ne jamais disparaître ?",
    3:  "Quel épisode ne prouve rien, mais rend l'hypothèse irrésistible parce qu'elle a déjà réussi une fois ?",
    4:  "Quel moment donne à un objet que personne n'a vu une masse, une orbite et une date de passage ?",
    5:  "Que manquait-il à Le Verrier, qu'aucun surcroît de calcul ne pouvait lui fournir ?",
    6:  "Qui, dans cette affaire, pèse plus lourd que ses propres arguments ?",
    7:  "Quel épisode aurait pu trancher, et n'a rien tranché du tout ?",
    8:  "Où les observations de Lescarbault ont-elles été jugées par des gens capables de les refaire ?",
    9:  "À quel moment la question cesse-t-elle d'appartenir aux seuls astronomes ?",
    10: "Quel état laisse une question ouverte pendant cinquante ans sans que rien n'avance ?",
    11: "Qu'est-ce qui a résolu Mercure sans jamais chercher Vulcain ?"
  },

  /* Etape affichee 2, la theorie. L'apprenant relie le concept a sa notion
     epistemologique generale. */
  1: {
    1:  "En science, ce mot ne veut pas dire hypothèse. Quel statut lui donne-t-on exactement ?",
    2:  "Quelle faute peut être minuscule dans l'écriture et totale dans le résultat ?",
    3:  "Comment nomme-t-on le fait de conclure parce que le cas ressemble à un autre, déjà connu ?",
    4:  "Que fait-on quand on ne peut pas expérimenter sur l'objet lui-même ?",
    5:  "Comment appelle-t-on l'écart qui ne vient pas des mesures, mais de ce que le modèle ignore ?",
    6:  "Quel argument n'en est pas un, et emporte pourtant souvent la décision ?",
    7:  "Qu'est-ce qui départage deux théories sans écouter ni l'une ni l'autre ?",
    8:  "Par quel filtre un résultat doit-il passer avant de compter comme un savoir ?",
    9:  "Que devient un désaccord technique quand il se règle hors du laboratoire ?",
    10: "Comment nomme-t-on le moment où les anomalies s'accumulent sans que le cadre ne cède ?",
    11: "Qu'est-ce qui remplace un cadre, au lieu de le réparer ?"
  },

  /* Etape affichee 1, le laboratoire. L'apprenant juge si le cas presente
     correspond exactement au concept affiche. La question porte sur le critere,
     jamais sur l'interet de l'histoire. */
  5: {
    1:  "Ce cas parle-t-il d'un cadre qui prédit, ou d'une simple opinion bien étayée ?",
    2:  "L'écart vient-il de la nature, ou d'une faute dans le calcul lui-même ?",
    3:  "Ce cas conclut-il par ressemblance, ou par mesure ?",
    4:  "Le calcul décrit imite-t-il le système, ou se contente-t-il de le résumer ?",
    5:  "Ce cas parle-t-il de ce que le modèle ignorait, ou de ce que les chercheurs ignoraient ?",
    6:  "Ici, ce qui emporte la décision, est-ce la preuve ou la signature ?",
    7:  "Le dispositif décrit pouvait-il donner tort à celui qui l'a monté ?",
    8:  "L'examen décrit vient-il de gens capables de refaire le travail ?",
    9:  "Le désaccord décrit reste-t-il entre spécialistes, ou en est-il sorti ?",
    10: "Ce cas montre-t-il une anomalie isolée, ou des anomalies qui s'accumulent sans qu'un nouveau cadre soit prêt ?",
    11: "Ce cas remplace-t-il le cadre, ou se contente-t-il de l'ajuster ?"
  }
};
