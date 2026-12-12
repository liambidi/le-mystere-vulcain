
import * as React from 'react';
import { useState, useMemo } from 'react';
import { GameLevel } from './components/GameLevel';
import { Level3 } from './components/Level3';
import { Level4 } from './components/Level4';
import { Level5 } from './components/Level5';
import { VictoryModal } from './components/VictoryModal';
import { Introduction } from './components/Introduction';
import { KnowledgeNotebook } from './components/KnowledgeNotebook';
import { SourcesModal } from './components/SourcesModal';
import { GameState, Match, GameItem, Level1Progress, Level2Progress, Level3Progress, Level5Progress } from './types';
import { ArrowRight, Brain, History, Book, Feather, PlayCircle, Layers, Zap, Home, FlaskConical, Library, Eye, Gauge, ChevronLeft, ChevronRight } from 'lucide-react';
import { LEVEL_1_DATA, LEVEL_2_DATA, LEVEL_3_PAGES, TRANSITION_QUIZ_1, TRANSITION_QUIZ_2, LEVEL_PEDAGOGY } from './constants';

// Ordre du parcours, revu le 2026-12-10 : la video ouvre le jeu en mise en
// appetit, puis le poeme et le laboratoire font produire avant toute
// definition, la theorie et l'histoire viennent ensuite. Les debriefs, quiz et
// questions du coach sont ranges par nature d'etape (kind), pas par numero :
// changer l'ordre ici suffit a tout deplacer.
const PHASES = [
  { lvl: 1, kind: 'video', icon: PlayCircle, label: "Vidéo" },
  { lvl: 2, kind: 'poem', icon: Feather, label: "Poème" },
  { lvl: 3, kind: 'lab', icon: FlaskConical, label: "Laboratoire" },
  { lvl: 4, kind: 'theory', icon: Book, label: "Théorie" },
  { lvl: 5, kind: 'history', icon: History, label: "Histoire" }
] as const;

const DERNIER_NIVEAU = PHASES.length;

type PhaseKind = typeof PHASES[number]['kind'];

// Le reglage d'aide a trois crans, du plus accompagne au plus nu. Le libelle
// dit ce qui change pour l'apprenant, l'aide affichee et le nombre de cartes
// montrees a la fois, et non un niveau abstrait comme Facile ou Difficile.
type NiveauAide = 'easy' | 'medium' | 'hard';

const NIVEAUX_AIDE = [
  {
    cle: 'easy',
    Icone: Layers,
    libelle: 'Avec les indices',
    infobulle: "Indice affiché sous chaque carte et coup de pouce disponible. Étapes 4 et 5 : 4 cartes à la fois. Étape 2 : liens Vulcain affichés.",
    actif: 'bg-space-accent/20 text-space-accent shadow-[0_0_10px_rgba(56,189,248,0.2)] border border-space-accent/30'
  },
  {
    cle: 'medium',
    Icone: Gauge,
    libelle: 'Sans indices',
    infobulle: "Aucun indice affiché, aucun coup de pouce. Étapes 4 et 5 : 5 cartes à la fois. Étape 2 : liens Vulcain masqués.",
    actif: 'bg-space-gold/20 text-space-gold shadow-[0_0_10px_rgba(251,191,36,0.2)] border border-space-gold/30'
  },
  {
    cle: 'hard',
    Icone: Zap,
    libelle: "Sans indices, tout d'un coup",
    infobulle: "Aucun indice affiché, aucun coup de pouce. Étapes 4 et 5 : les 11 cartes en une seule page. Étape 2 : liens Vulcain masqués.",
    actif: 'bg-red-500/20 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)] border border-red-500/30'
  }
] as const;

// Nombre de cartes montrees a la fois dans les etapes Theorie et Histoire, cran par cran.
const CARTES_PAR_PAGE: Record<NiveauAide, number> = {
  easy: 4,
  medium: 5,
  hard: 11
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [difficulty, setDifficulty] = useState<NiveauAide>('medium');
  const [resetKey, setResetKey] = useState(0);
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);
  const [isSourcesOpen, setIsSourcesOpen] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizValidated, setQuizValidated] = useState(false);
  const [calmMode, setCalmMode] = useState(false);

  // App Version Key to force refresh on updates
  const APP_VERSION = "v2-anecdotes";

  // Persisted State
  const [level1State, setLevel1State] = useState<Level1Progress>({
    matches: [],
    shuffledOrder: null,
    shuffledExamples: null
  });

  const [level2State, setLevel2State] = useState<Level2Progress>({
    matches: [],
    shuffledOrder: null,
    shuffledExamples: null
  });

  const [level3State, setLevel3State] = useState<Level3Progress>({
    pageIndex: 0,
    foundIds: new Set(),
    shuffledItemOrder: null
  });

  const [level5State, setLevel5State] = useState<Level5Progress>({
    currentIndex: 0,
    score: 0,
    judgedIds: []
  });

  const handleStart = () => {
    setGameState(GameState.PLAYING);
    setCurrentLevel(1);
  };

  // Toute etape passe par l'ecran de bilan, la derniere comprise : depuis que
  // l'histoire ferme le parcours, son quiz sur Vulcain disparaissait si l'on
  // allait droit a la victoire.
  const handleLevelComplete = () => {
    setGameState(GameState.TRANSITION);
    setQuizAnswer(null); // Reset quiz for transition
    setQuizValidated(false);
  };

  const handleNextLevel = () => {
    if (currentLevel >= DERNIER_NIVEAU) {
      setGameState(GameState.VICTORY);
      return;
    }
    setCurrentLevel(prev => prev + 1);
    setGameState(GameState.PLAYING);
  };

  const handleRestart = () => {
    setCurrentLevel(1);
    setGameState(GameState.PLAYING);
    setResetKey(prev => prev + 1);
    // Reset Progress
    setLevel1State({ matches: [], shuffledOrder: null, shuffledExamples: null });
    setLevel2State({ matches: [], shuffledOrder: null, shuffledExamples: null });
    setLevel3State({ pageIndex: 0, foundIds: new Set(), shuffledItemOrder: null });
    setLevel5State({ currentIndex: 0, score: 0, judgedIds: [] });
  };

  const handleLevelReset = () => {
    setResetKey(prev => prev + 1); // Force remount of the component
    if (currentPhaseKind === 'poem') {
      setLevel3State({ pageIndex: 0, foundIds: new Set(), shuffledItemOrder: null });
    } else if (currentPhaseKind === 'history') {
      setLevel1State({ matches: [], shuffledOrder: null, shuffledExamples: null });
    } else if (currentPhaseKind === 'theory') {
      setLevel2State({ matches: [], shuffledOrder: null, shuffledExamples: null });
    } else if (currentPhaseKind === 'lab') {
      setLevel5State({ currentIndex: 0, score: 0, judgedIds: [] });
    }
  };

  const handleHome = () => {
    setGameState(GameState.INTRO);
  };

  const jumpToLevel = (level: number) => {
    setCurrentLevel(level);
    setGameState(GameState.PLAYING);
  };

  const currentPhase = PHASES.find(phase => phase.lvl === currentLevel)!;
  const currentPhaseKind: PhaseKind = currentPhase.kind;

  // State Update Handlers
  const updateLevel1 = (matches: Match[], shuffledOrder: GameItem[], shuffledExamples: GameItem[]) => {
    setLevel1State({ matches, shuffledOrder, shuffledExamples });
  };

  const updateLevel2 = (matches: Match[], shuffledOrder: GameItem[], shuffledExamples: GameItem[]) => {
    setLevel2State({ matches, shuffledOrder, shuffledExamples });
  };

  const updateLevel3 = (pageIndex: number, foundIds: Set<string>, shuffledItemOrder: GameItem[]) => {
    setLevel3State({ pageIndex, foundIds, shuffledItemOrder });
  };

  const updateLevel5 = (progress: Level5Progress) => {
    setLevel5State(progress);
  };

  // Get Acquired Knowledge for Notebook (Memoized for performance)
  const acquiredItems = useMemo(() => {
    let items: GameItem[] = [];
    // level1State stores Histoire, level2State stores Theorie.
    if (level1State.matches.length > 0) {
       items = items.concat(level1State.matches.map(m => LEVEL_1_DATA.find(i => i.id === m.termId)).filter(Boolean) as GameItem[]);
    }
    if (level2State.matches.length > 0) {
       items = items.concat(level2State.matches.map(m => LEVEL_2_DATA.find(i => i.id === m.termId)).filter(Boolean) as GameItem[]);
    }
    // Poem uses the historical chain.
    if (level3State.foundIds.size > 0) {
       // Filter unique IDs to avoid duplicates if L2 and L3 share data source
       const l3Ids = Array.from(level3State.foundIds);
       const l3Items = l3Ids.map(id => LEVEL_1_DATA.find(i => i.id === id)).filter(Boolean) as GameItem[];
       
       // Deduplicate
       const existingIds = new Set(items.map(i => i.id));
       l3Items.forEach(item => {
         if (!existingIds.has(item.id)) {
           items.push(item);
         }
       });
    }
    return items;
  }, [level1State.matches, level2State.matches, level3State.foundIds]);

  const currentQuiz = currentPhaseKind === 'theory' ? TRANSITION_QUIZ_1 : currentPhaseKind === 'history' ? TRANSITION_QUIZ_2 : null;
  const quizPedagogyLevel = currentPhaseKind === 'theory' ? 1 : 2;
  const transitionPedagogyLevel = currentPhaseKind === 'poem' ? 3 : currentPhaseKind === 'lab' ? 5 : 4;

  return (
    <div
      // Le mode calme est porte par un attribut sur la racine : la feuille de
      // style coupe alors toutes les animations d'un coup, au lieu de compter
      // sur chaque composant pour retirer les siennes.
      data-calme={calmMode ? 'oui' : 'non'}
      // Le fond reprend la teinte du decor ci-dessous. Le decor est en position
      // fixe, donc il ne peint que la fenetre : des que la page depasse une
      // hauteur d'ecran, le reste retombait sur un bg-space-900 plus clair et
      // une bande nette apparaissait. Visible sous le pied de page.
      className="min-h-screen bg-[#0b1017] text-white selection:bg-space-accent selection:text-space-900 overflow-hidden relative font-sans"
    >
      
      {/* MODALS */}
      <KnowledgeNotebook 
        isOpen={isNotebookOpen} 
        onClose={() => setIsNotebookOpen(false)} 
        acquiredItems={acquiredItems} 
      />
      <SourcesModal
        isOpen={isSourcesOpen}
        onClose={() => setIsSourcesOpen(false)}
      />

      {/* --- FOND : SCHEMA D'ORBITE ---
          Les trois nappes floues et le conic-gradient en rotation venaient du
          registre du jeu video spatial. Deux ellipses au trait fin, immobiles,
          disent le sujet : l'orbite de Mercure et celle de la planete supposee.
          Le contraste du texte devient constant sur toute la page. */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0b1017]"
        aria-hidden="true"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 44vw 18vw at 50% 46%, transparent 61%, rgba(159,199,221,.13) 61.4%, transparent 62%)',
            'radial-gradient(ellipse 30vw 12vw at 50% 46%, transparent 61%, rgba(224,177,100,.12) 61.4%, transparent 62%)',
            'radial-gradient(circle 5px at 50% 46%, rgba(240,189,86,.4), transparent 70%)'
          ].join(', '),
          backgroundRepeat: 'no-repeat'
        }}
      />

      <header className="relative z-30 pt-4 px-4 text-center">
        {/* HEADER LEFT: HOME + NOTEBOOK + SOURCES */}
        <div className="absolute top-4 left-4 md:left-8 flex gap-2">
          <button 
            onClick={handleHome}
            className="p-2.5 bg-space-800/60 backdrop-blur hover:bg-space-700 text-space-accent rounded-xl border border-white/10 hover:border-space-accent transition-all shadow-lg group"
            title="Retour à l'accueil"
          >
            <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
          
          {gameState !== GameState.INTRO && (
            <button 
              onClick={() => setIsNotebookOpen(true)}
              className="p-2.5 bg-space-800/60 backdrop-blur hover:bg-space-700 text-green-400 rounded-xl border border-white/10 hover:border-green-400 transition-all shadow-lg group"
              title="Ouvrir le Carnet de Bord"
            >
              <Book className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          )}

          <button 
            onClick={() => setIsSourcesOpen(true)}
            className="p-2.5 bg-space-800/60 backdrop-blur hover:bg-space-700 text-space-gold rounded-xl border border-white/10 hover:border-space-gold transition-all shadow-lg group"
            title="Sources"
          >
            <Library className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={() => setCalmMode(prev => !prev)}
            className={`p-2.5 backdrop-blur rounded-xl border transition-all shadow-lg group ${
              calmMode
                ? 'bg-space-accent/20 text-space-accent border-space-accent/50'
                : 'bg-space-800/60 hover:bg-space-700 text-blue-200 border-white/10 hover:border-blue-200'
            }`}
            title="Mode lisibilité calme"
          >
            <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        <div className="flex flex-col items-center">
          {/* Cartouche de page de titre : la date situe le recit avant meme
              que le titre ne soit lu. */}
          <div className="cartouche-titre mb-6">
            <span className="block text-[0.66rem] font-mono uppercase tracking-[0.3em] text-space-gold/80 mb-2">
              1859, l'affaire Vulcain
            </span>
            <h1 className="titre-serif text-3xl md:text-4xl font-normal tracking-normal text-blue-50">
              Le Mystère Vulcain
            </h1>
          </div>
          
          {/* Level Navigation */}
          {gameState !== GameState.INTRO && (
            <div className="flex flex-col gap-4 w-full items-center animate-in fade-in slide-in-from-top-4 duration-700">
              {/* Frise de progression : un trait continu relie les cinq etapes,
                  les niveaux franchis restent marques. La navigation dit
                  desormais ou l'on en est, pas seulement ou l'on peut aller. */}
              {/* Deux chevrons discrets encadrent la frise : ils menent a l'etape
                  d'avant ou d'apres, sans viser une pastille. Ils s'effacent aux
                  deux bouts du parcours, la ou il n'y a plus d'etape ou aller. */}
              <div className="flex items-start justify-center gap-1 max-w-full">
              <button
                type="button"
                onClick={() => jumpToLevel(currentLevel - 1)}
                disabled={currentLevel <= 1}
                aria-label={currentLevel > 1 ? `Étape précédente : ${PHASES[currentLevel - 2].label}` : 'Étape précédente'}
                title="Étape précédente"
                className="chevron-frise shrink-0 grid place-items-center w-[30px] h-[30px] rounded-full text-white/35 hover:text-space-gold hover:bg-white/5 transition-colors disabled:opacity-0 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <nav className="frise flex flex-wrap justify-center min-w-0" aria-label="Étapes du parcours">
                {PHASES.map((item) => {
                  const estCourant = currentLevel === item.lvl && gameState === GameState.PLAYING;
                  const estFranchi = item.lvl < currentLevel;
                  return (
                    <button
                      key={item.lvl}
                      onClick={() => jumpToLevel(item.lvl)}
                      aria-current={estCourant ? 'step' : undefined}
                      className={`
                        relative z-10 flex flex-col items-center gap-2 px-5 pb-1 text-sm font-bold transition-colors duration-300
                        ${estCourant ? 'text-white' : estFranchi ? 'text-blue-200' : 'text-gray-400 hover:text-white'}
                      `}
                    >
                      <span
                        className={`
                          grid place-items-center w-[30px] h-[30px] rounded-full border font-mono text-xs
                          ${estCourant
                            ? 'bg-space-gold border-space-gold text-space-900'
                            : estFranchi
                              ? 'bg-space-800 border-space-gold/60 text-space-gold'
                              : 'bg-space-900 border-white/25 text-gray-400'}
                        `}
                      >
                        {item.lvl}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
              <button
                type="button"
                onClick={() => jumpToLevel(currentLevel + 1)}
                disabled={currentLevel >= DERNIER_NIVEAU}
                aria-label={currentLevel < DERNIER_NIVEAU ? `Étape suivante : ${PHASES[currentLevel].label}` : 'Étape suivante'}
                title="Étape suivante"
                className="chevron-frise shrink-0 grid place-items-center w-[30px] h-[30px] rounded-full text-white/35 hover:text-space-gold hover:bg-white/5 transition-colors disabled:opacity-0 disabled:pointer-events-none"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              </div>

              {/* Difficulty Toggle */}
              {(['poem', 'history', 'theory'].includes(currentPhaseKind)) && gameState === GameState.PLAYING && (
                <div className="flex flex-wrap justify-center max-w-full bg-black/40 backdrop-blur rounded-full p-1 border border-white/5">
                  {/* Le reglage dit ce qu'il change, et non un niveau abstrait :
                      Facile et Difficile ne disaient pas que ce sont les indices
                      lies a l'oeuvre qui apparaissent ou disparaissent. Les trois
                      crans sont decrits une seule fois, dans NIVEAUX_AIDE. */}
                  {NIVEAUX_AIDE.map(({ cle, Icone, libelle, infobulle, actif }) => (
                    <button
                      key={cle}
                      onClick={() => setDifficulty(cle)}
                      title={infobulle}
                      aria-pressed={difficulty === cle}
                      className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                        difficulty === cle
                          ? actif
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      <Icone className="w-3 h-3 shrink-0" />
                      {libelle}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <main className={`relative z-20 min-h-[calc(100vh-140px)] flex flex-col items-center p-4 ${
        gameState === GameState.PLAYING && currentPhaseKind === 'video' ? 'justify-start' : 'justify-center'
      }`}>
        
        {/* INTRO SCREEN */}
        {gameState === GameState.INTRO && (
          <Introduction onStart={handleStart} />
        )}

        {/* GAME LEVEL */}
        {gameState === GameState.PLAYING && (
          <>
            {currentPhaseKind === 'poem' ? (
              <Level3 
                key={`level3-${difficulty}-${resetKey}`}
                data={LEVEL_1_DATA}
                pages={LEVEL_3_PAGES}
                onComplete={handleLevelComplete}
                onReset={handleLevelReset}
                pageIndex={level3State.pageIndex}
                foundIds={level3State.foundIds}
                shuffledItemOrder={level3State.shuffledItemOrder}
                onUpdate={updateLevel3}
                calmMode={calmMode}
                showVulcanLinks={difficulty === 'easy'}
              />
            ) : currentPhaseKind === 'history' || currentPhaseKind === 'theory' ? (
              <GameLevel 
                key={`${currentLevel}-${difficulty}-${resetKey}`} 
                level={currentLevel}
                contentLevel={currentPhaseKind === 'theory' ? 1 : 2}
                data={currentPhaseKind === 'theory' ? LEVEL_2_DATA : LEVEL_1_DATA}
                rightColumnTitle={currentPhaseKind === 'theory' ? "Définitions Scientifiques" : "Exemples Historiques"}
                
                swapColumns={currentPhaseKind === 'history'} 
                shuffleLeftColumn={true} 
                shuffleExamples={currentPhaseKind === 'theory'} 
                pageSize={CARTES_PAR_PAGE[difficulty]}
                showClues={difficulty === 'easy'} 
                
                onComplete={handleLevelComplete}
                onReset={handleLevelReset}
                
                matches={currentPhaseKind === 'history' ? level1State.matches : level2State.matches}
                shuffledOrder={currentPhaseKind === 'history' ? level1State.shuffledOrder : level2State.shuffledOrder}
                shuffledExamples={currentPhaseKind === 'history' ? level1State.shuffledExamples : level2State.shuffledExamples}
                onUpdate={currentPhaseKind === 'history' ? updateLevel1 : updateLevel2}
                calmMode={calmMode}
              />
            ) : currentPhaseKind === 'lab' ? (
              <Level5 
                key={`level5-${resetKey}-${APP_VERSION}`}
                onComplete={handleLevelComplete}
                onReset={handleLevelReset}
                progress={level5State}
                onUpdate={updateLevel5}
                calmMode={calmMode}
              />
            ) : (
              <Level4 
                onComplete={handleLevelComplete}
              />
            )}
          </>
        )}

        {/* TRANSITION / QUIZ SCREEN */}
        {gameState === GameState.TRANSITION && (
           <div className="max-w-xl mx-auto p-12 text-center space-y-8 animate-in fade-in slide-in-from-right duration-500 bg-space-800/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
             
             {/* Quiz Logic */}
             {currentQuiz ? (
               <>
                 <div className="text-left bg-space-900/55 border border-white/10 rounded-2xl p-5">
                   <h3 className="text-space-gold font-bold text-sm uppercase tracking-wider mb-2">Debrief du niveau {currentLevel}</h3>
                   <p className="text-gray-300 text-sm leading-relaxed mb-3">
                     {LEVEL_PEDAGOGY[quizPedagogyLevel as 1 | 2].debrief}
                   </p>
                   <div className="bg-space-accent/10 border border-space-accent/20 rounded-xl p-3">
                     <div className="text-space-accent font-bold text-xs uppercase tracking-wider mb-1">Comparaison abstrait / concret</div>
                     <p className="text-blue-100/85 text-sm leading-relaxed">
                       {LEVEL_PEDAGOGY[quizPedagogyLevel as 1 | 2].comparison}
                     </p>
                   </div>
                 </div>
                 <div className="space-y-4">
                   <h3 className="text-2xl font-bold text-space-accent flex items-center justify-center gap-2">
                     <Brain className="w-8 h-8" />
                     Question de validation
                   </h3>
                   <p className="text-lg text-white">{currentQuiz.questions[0].question}</p>
                   
                   <div className="grid gap-3 mt-4">
                     {currentQuiz.questions[0].options.map((opt, idx) => (
                       <button
                         key={idx}
                         onClick={() => {
                           if (quizValidated) return;
                           setQuizAnswer(idx);
                           if (idx === currentQuiz.questions[0].correctIndex) {
                             setQuizValidated(true);
                           }
                         }}
                         className={`
                           p-4 rounded-xl text-left transition-all border border-white/10
                           ${quizAnswer === idx 
                             ? idx === currentQuiz.questions[0].correctIndex 
                               ? 'bg-green-500/20 border-green-500 text-green-200' 
                               : 'bg-red-500/20 border-red-500 text-red-200'
                             : 'bg-space-900/50 hover:bg-space-800 text-gray-300'
                           }
                         `}
                       >
                         {opt}
                       </button>
                     ))}
                   </div>

                   {quizValidated && (
                     <div className="animate-in fade-in slide-in-from-bottom-2 mt-4 p-4 bg-green-900/30 rounded-lg text-green-200 text-sm">
                       {currentQuiz.questions[0].explanation}
                     </div>
                   )}
                 </div>

                 {quizValidated && (
                   <button
                    onClick={handleNextLevel}
                    className="mt-6 group relative inline-flex items-center gap-3 px-10 py-4 bg-white hover:bg-space-accent text-space-900 font-bold text-lg rounded-full transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)] z-10"
                  >
                    {currentLevel >= DERNIER_NIVEAU ? "Terminer l'aventure" : "Niveau Suivant"}
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                 )}
               </>
             ) : (
               // Default transition for levels without quiz
               <>
                 <h2 className="text-4xl font-black text-white relative z-10">Niveau {currentLevel} Terminé !</h2>
                 <div className="text-left bg-space-900/55 border border-white/10 rounded-2xl p-5">
                   <h3 className="text-space-gold font-bold text-sm uppercase tracking-wider mb-2">Debrief du niveau {currentLevel}</h3>
                   <p className="text-gray-300 text-sm leading-relaxed mb-3">
                     {LEVEL_PEDAGOGY[transitionPedagogyLevel as 3 | 4 | 5].debrief}
                   </p>
                   <div className="bg-space-accent/10 border border-space-accent/20 rounded-xl p-3">
                     <div className="text-space-accent font-bold text-xs uppercase tracking-wider mb-1">Comparaison abstrait / concret</div>
                     <p className="text-blue-100/85 text-sm leading-relaxed">
                       {LEVEL_PEDAGOGY[transitionPedagogyLevel as 3 | 4 | 5].comparison}
                     </p>
                   </div>
                 </div>
                 <button
                  onClick={handleNextLevel}
                  className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white hover:bg-space-accent text-space-900 font-bold text-lg rounded-full transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)] z-10"
                >
                  Niveau {currentLevel + 1}
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
               </>
             )}
           </div>
        )}

      </main>

      {/* VICTORY MODAL : hors de <main>, qui forme un calque z-20 sous
          l'en-tete z-30. Dedans, la frise des etapes passait par-dessus la
          fenetre de victoire sur mobile. Le voile commence a 72 px du haut
          (VictoryModal) pour laisser cliquables l'accueil et le carnet. */}
      {gameState === GameState.VICTORY && (
        <VictoryModal onRestart={handleRestart} />
      )}
    </div>
  );
}
