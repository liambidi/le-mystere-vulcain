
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

// --- LEVEL 5 DATA (THE LAB - HISTORICAL SITUATIONS) ---
export const LEVEL_5_DATA: LabItem[] = [
  {
    id: 'l1',
    term: "L'Erreur de Signe",
    situation: "La sonde Mars Climate Orbiter s'est écrasée en 1999 car une équipe utilisait des mètres et l'autre des pieds pour les calculs.",
    isMatch: true,
    explanation: "Vrai ! Une simple erreur d'unité/calcul (facteur 3.28) a détruit un projet à 300 millions de dollars."
  },
  {
    id: 'l2',
    term: "Le Facteur Oublié",
    situation: "Au 19e siècle, Ignaz Semmelweis prouve que se laver les mains sauve des vies, mais il est rejeté car on ne connaît pas encore l'existence des microbes.",
    isMatch: true,
    explanation: "Vrai ! Les microbes étaient le facteur clé manquant pour expliquer sa théorie."
  },
  {
    id: 'l3',
    term: "L'Argument Qualitatif",
    situation: "L'astronome Percival Lowell dessine des canaux sur Mars car 'ça ressemble à des lignes artificielles vues de loin'.",
    isMatch: true,
    explanation: "Vrai ! C'était une analogie visuelle trompeuse (illusion d'optique), sans données physiques concrètes."
  },
  {
    id: 'l4',
    term: "L'Expert Reconnu",
    situation: "Lord Kelvin, physicien le plus respecté de son temps, affirme que la Terre est trop jeune pour l'évolution de Darwin. Il avait tort.",
    isMatch: true,
    explanation: "Vrai ! Son autorité a bloqué les géologues pendant des décennies. Il ignorait la radioactivité."
  },
  {
    id: 'l5',
    term: "La Controverse Publique",
    situation: "L'affaire de l'Homme de Piltdown : un faux crâne préhistorique présenté dans tous les journaux comme le 'chaînon manquant' pendant 40 ans.",
    isMatch: true,
    explanation: "Vrai ! Le désir du public et la presse ont maintenu cette fraude en vie malgré les doutes scientifiques."
  },
  {
    id: 'l6',
    term: "La Théorie Scientifique",
    situation: "Je pense que les fantômes existent parce que j'ai entendu un bruit bizarre hier soir.",
    isMatch: false,
    explanation: "Faux ! C'est une hypothèse personnelle ou une croyance, pas une théorie (qui nécessite un cadre et des preuves)."
  },
  {
    id: 'l7',
    term: "Le Test Expérimental",
    situation: "En 1919, Arthur Eddington voyage en Afrique pour photographier une éclipse solaire et vérifier si la lumière se courbe comme prédit par Einstein.",
    isMatch: true,
    explanation: "Vrai ! C'est l'expérience cruciale qui a validé la Relativité Générale."
  },
  {
    id: 'l8',
    term: "La Simulation Numérique",
    situation: "Katherine Johnson calcule à la main les trajectoires des fusées Mercury et Apollo pour la NASA.",
    isMatch: true,
    explanation: "Vrai ! Avant les ordinateurs électroniques, les 'calculatrices humaines' simulaient les orbites par le calcul."
  },
  {
    id: 'l9',
    term: "La Nouvelle Théorie",
    situation: "Ptolémée ajoute des épicycles complexes pour sauver son modèle géocentrique (Terre au centre).",
    isMatch: false,
    explanation: "Faux ! C'est l'inverse : c'est du 'bricolage' pour sauver l'ancienne théorie. La nouvelle théorie sera celle de Copernic."
  },
  {
    id: 'l10',
    term: "La Conférence Spécialisée",
    situation: "Un débat houleux sur Twitter entre deux comptes anonymes au sujet du climat.",
    isMatch: false,
    explanation: "Faux ! Une conférence spécialisée (revue par les pairs) se fait dans un cadre académique rigoureux, pas sur les réseaux sociaux."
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
    author: "Universcience / Le Blob", 
    work: "La Théorie que Pierre a bâtie", 
    desc: "La vidéo originale et le poème qui ont inspiré la structure narrative de ce jeu. Une magnifique vulgarisation.",
    category: "Vidéo",
    url: "https://leblob.fr/"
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
    desc: "L'outil expérimental de Google utilisé pour générer la synthèse vidéo et l'analyse de texte du niveau 4.",
    category: "Outil",
    url: "https://notebooklm.google.com/"
  }
];

export const PEDAGOGICAL_FRAME = {
  workTitle: "La Theorie que Pierre a batie",
  historicalCase: "la planete Vulcain",
  thesis: "Ce site vulgarise l'oeuvre La Theorie que Pierre a batie a travers l'exemple historique de la planete Vulcain. L'objectif n'est pas seulement de retenir une anecdote d'astronomie, mais de comprendre comment une theorie scientifique se construit, resiste aux anomalies, puis peut etre remplacee par un nouveau cadre explicatif.",
  journey: [
    {
      title: "Concept abstrait",
      text: "Vous identifiez les notions de l'oeuvre : theorie, anomalie, facteur oublie, test, controverse, nouvelle theorie."
    },
    {
      title: "Exemple historique",
      text: "Vous voyez ces notions agir dans l'affaire Vulcain : Mercure resiste aux calculs, Le Verrier propose une planete, la communaute teste."
    },
    {
      title: "Restitution",
      text: "Vous reformulez le mecanisme de l'oeuvre avec le poeme, le carnet, la video et des cas de transfert."
    }
  ],
  timeline: [
    "1859 - Le Verrier annonce Vulcain pour expliquer l'anomalie de Mercure.",
    "1877 - Le Verrier meurt sans que la planete soit confirmee.",
    "1915 - Einstein explique l'orbite de Mercure avec la relativite generale."
  ],
  masterySteps: [
    "Definir le concept",
    "Le reconnaitre dans Vulcain",
    "Le rattacher a l'oeuvre",
    "Le transferer vers un autre cas"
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
    contract: "But : comprendre le vocabulaire de l'oeuvre avant de l'appliquer a Vulcain. Reussite : definir un concept et dire ce qu'il permet d'observer dans une enquete scientifique.",
    question: "Deux définitions peuvent parler du même mot. Laquelle parle du même rôle ?",
    coach: "Choisissez d'abord le concept, puis cherchez la définition qui parle du même rôle dans la construction d'une théorie.",
    source: "Repère critique : les notions de théorie, anomalie et changement de cadre s'appuient sur une lecture épistémologique proche de Kuhn.",
    debrief: "Vous venez de preparer la grammaire de l'oeuvre. Les mots ne sont pas des definitions isolees : ils forment une chaine pour raconter comment un savoir tient, vacille, puis se reconstruit.",
    comparison: "Dans l'oeuvre : la theorie est la structure que Pierre a batie. Dans Vulcain : cette structure est la mecanique newtonienne, assez solide pour predire les planetes, mais pas parfaite pour Mercure."
  },
  2: {
    contract: "But : relier chaque concept abstrait au moment historique qui le rend concret. Reussite : expliquer pourquoi Vulcain a paru credible avant d'etre abandonnee.",
    question: "Cette carte apporte-t-elle une preuve, une anomalie, une analogie, une autorité, ou une nouvelle théorie ?",
    coach: "Demandez-vous si la carte de droite est une preuve, une anomalie, une analogie, une autorité ou une nouvelle théorie.",
    source: "Repère critique : l'histoire de Le Verrier, Lescarbault et Mercure vient du récit historique de la chasse à Vulcain.",
    debrief: "Vous avez transforme l'oeuvre en enquete historique. Vulcain montre que meme une hypothese elegante peut survivre longtemps quand elle protege une theorie dominante.",
    comparison: "Dans l'oeuvre : l'anomalie mine la theorie. Dans Vulcain : les 43 secondes d'arc de Mercure obligent les savants a chercher une explication."
  },
  3: {
    contract: "But : restituer la logique de l'oeuvre sous forme memorable. Reussite : replacer chaque concept dans la chaine narrative du poeme.",
    question: "Que dit le vers précédent, et qu'est-ce qui pourrait agir dessus ?",
    coach: "Le bon choix est le prochain maillon de la chaîne : cherchez ce qui agit sur le vers précédent.",
    source: "Repère critique : cette étape reprend la structure cumulative de La Théorie que Pierre a bâtie.",
    debrief: "Vous avez recompose la chaine de l'oeuvre. Le poeme sert de memoire active : il montre les dependances entre concepts, pas une simple liste.",
    comparison: "Dans l'oeuvre : chaque vers ajoute une cause. Dans Vulcain : chaque etape ajoute une raison de croire, douter ou changer de theorie."
  },
  4: {
    contract: "But : prendre du recul sur tout le parcours. Reussite : expliquer le cycle theorie, anomalie, controverse, nouveau modele.",
    question: "Qu'est-ce qui appartient à l'œuvre, et qu'est-ce qui appartient à Vulcain ?",
    coach: "Pendant la vidéo, repérez ce qui appartient à l'œuvre et ce qui appartient au cas Vulcain.",
    source: "Repère critique : la vidéo synthétise le parcours et doit être confrontée aux sources affichées dans la bibliothèque.",
    debrief: "La synthese ne conclut pas seulement l'histoire : elle explicite la demarche scientifique vulgarisee par l'oeuvre.",
    comparison: "Dans l'oeuvre : la science se raconte comme une chaine. Dans Vulcain : cette chaine prend la forme d'une erreur productive."
  },
  5: {
    contract: "But : verifier que les concepts sont transferables hors de Vulcain. Reussite : justifier pourquoi un autre cas historique illustre ou non le concept.",
    question: "La question n'est pas de savoir si l'histoire est vraie. Correspond-elle exactement au concept affiché ?",
    coach: "Ne jugez pas si l'histoire est vraie ou intéressante : jugez si elle correspond exactement au concept affiché.",
    source: "Repère critique : les cas de laboratoire servent à tester la compréhension, pas à remplacer les sources principales.",
    debrief: "Vous avez teste la portee de l'oeuvre. Si vous reconnaissez les memes mecanismes ailleurs, vous avez compris la demarche, pas seulement l'anecdote.",
    comparison: "Dans l'oeuvre : le schema est general. Dans Vulcain : il est incarne. Dans le laboratoire : il devient transferable."
  }
};

export const CONCEPT_SOURCE_LABELS: Record<string, string> = {
  "1": "Vulcain / Le Verrier",
  "2": "Mercure : anomalie orbitale",
  "3": "Analogie avec Neptune",
  "4": "Calculs de Le Verrier",
  "5": "Relativite generale",
  "6": "Autorite de l'Observatoire",
  "7": "Observation de Lescarbault",
  "8": "Debat entre astronomes",
  "9": "Presse et controverse",
  "10": "Crise du modele newtonien",
  "11": "Einstein, 1915",
  "2-1": "Epistemologie : theorie",
  "2-2": "Epistemologie : anomalie",
  "2-3": "Epistemologie : analogie",
  "2-4": "Epistemologie : modele",
  "2-5": "Epistemologie : facteur oublie",
  "2-6": "Sociologie des sciences",
  "2-7": "Epistemologie : preuve",
  "2-8": "Revue critique",
  "2-9": "Science et societe",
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
    title: "Le Verdict du Temps",
    text: "Visionnez la synthèse finale pour comprendre comment la science avance, non pas en ligne droite, mais en cercles vertueux.",
    tip: "Une vidéo vaut mille mots."
  },
  5: {
    title: "Le Laboratoire des Concepts",
    text: "Analysez la situation historique proposée. Correspond-elle vraiment au concept affiché en haut de la carte ?",
    tip: "Attention aux pièges ! Vérifiez si l'exemple illustre bien la définition du concept."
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
   '2-11' pour les definitions scientifiques, 'l1' a 'l10' pour le laboratoire.
   Cette table ramene tout au numero canonique. */
const CONCEPTS_LABORATOIRE: Record<string, number> = {
  l1: 2, l2: 5, l3: 3, l4: 6, l5: 9, l6: 1, l7: 7, l8: 4, l9: 11, l10: 8
};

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

  /* Etape affichee 1, le poeme. L'apprenant cherche la definition du maillon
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

  /* Etape affichee 2, l'histoire. L'apprenant relie le concept a l'episode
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

  /* Etape affichee 3, la theorie. L'apprenant relie le concept a sa notion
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

  /* Etape affichee 4, le laboratoire. L'apprenant juge si le cas presente
     correspond exactement au concept affiche. La question porte sur le critere,
     jamais sur l'interet de l'histoire. */
  5: {
    1:  "Ce cas parle-t-il d'un cadre qui prédit, ou d'une simple opinion bien étayée ?",
    2:  "Ce cas décrit-il une anomalie mesurée, ou seulement une chose surprenante ?",
    3:  "Ce cas conclut-il par ressemblance, ou par mesure ?",
    4:  "Le calcul décrit imite-t-il le système, ou se contente-t-il de le résumer ?",
    5:  "Ce cas parle-t-il de ce que le modèle ignorait, ou de ce que les chercheurs ignoraient ?",
    6:  "Ici, ce qui emporte la décision, est-ce la preuve ou la signature ?",
    7:  "Le dispositif décrit pouvait-il donner tort à celui qui l'a monté ?",
    8:  "L'examen décrit vient-il de gens capables de refaire le travail ?",
    9:  "Le désaccord décrit reste-t-il entre spécialistes, ou en est-il sorti ?",
    11: "Ce cas remplace-t-il le cadre, ou se contente-t-il de l'ajuster ?"
  }
};
