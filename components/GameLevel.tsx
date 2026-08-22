import * as React from 'react';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { GameItem, Match, Point } from '../types';
import { MatchLine } from './MatchLine';
import { BrainCircuit, CheckCircle, HelpCircle, Rocket, Globe, Bot, Satellite, Star, Sparkles, ArrowRight, RotateCcw, Wand2 } from 'lucide-react';
import { CONCEPT_SOURCE_LABELS, LEVEL_INSTRUCTIONS, LEVEL_PEDAGOGY, COACH_QUESTIONS, numeroDeConcept } from '../constants';
import { CoachFlottant } from './CoachFlottant';

interface GameLevelProps {
  data: GameItem[];
  rightColumnTitle: string;
  onComplete: () => void;
  shuffleLeftColumn?: boolean;
  shuffleExamples?: boolean;
  swapColumns?: boolean;
  level: number;
  contentLevel?: 1 | 2;
  pageSize?: number;
  // Les aides liees a l'oeuvre : la ligne Indice sous chaque carte et le
  // coup de pouce qui surligne la bonne reponse. Elles tombent ensemble.
  showClues?: boolean;
  // Controlled props
  matches: Match[];
  shuffledOrder: GameItem[] | null;
  shuffledExamples: GameItem[] | null;
  onUpdate: (matches: Match[], shuffledOrder: GameItem[], shuffledExamples: GameItem[]) => void;
  onReset: () => void;
  calmMode?: boolean;
}

export const GameLevel: React.FC<GameLevelProps> = ({ 
  data, 
  rightColumnTitle, 
  onComplete, 
  shuffleLeftColumn = false,
  shuffleExamples = true,
  swapColumns = false,
  level,
  contentLevel,
  pageSize = 11, // Default to show all if not specified
  showClues = true,
  matches,
  shuffledOrder,
  shuffledExamples,
  onUpdate,
  onReset,
  calmMode = false
}) => {
  
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [wrongSelection, setWrongSelection] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [hintActive, setHintActive] = useState(false);
  
  const termRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const exampleRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [lineCoordinates, setLineCoordinates] = useState<{id: string, start: Point, end: Point}[]>([]);

  // Reset page index if data changes (Level switch)
  useEffect(() => {
    setPageIndex(0);
    setHintActive(false);
  }, [level]);

  // Initialize Layout (Run once per mount/level)
  useEffect(() => {
    if (!shuffledOrder || !shuffledExamples) {
      const newItems = shuffleLeftColumn 
        ? [...data].sort(() => Math.random() - 0.5)
        : data;
      
      const newExamples = shuffleExamples
        ? [...data].sort(() => Math.random() - 0.5)
        : data;
      
      onUpdate(matches, newItems, newExamples);
    }
  }, [data, shuffleLeftColumn, shuffleExamples]);

  const items = shuffledOrder || data;
  const examples = shuffledExamples || data;

  // --- PAGINATION LOGIC ---
  const { currentLeftItems, currentRightItems, isPageComplete } = useMemo(() => {
    const start = pageIndex * pageSize;
    const end = start + pageSize;

    const masterSource = swapColumns ? examples : items;
    const slaveSource = swapColumns ? items : examples;

    const visibleMasterItems = masterSource.slice(start, end);

    const visibleSlaveItems = visibleMasterItems.map(master => {
      return slaveSource.find(slave => slave.id === master.id)!;
    });

    const shuffledVisibleSlaveItems = [...visibleSlaveItems].sort((a, b) => {
       return (a.id.charCodeAt(0) + a.id.length) - (b.id.charCodeAt(0) + b.id.length);
    });
    shuffledVisibleSlaveItems.sort(() => Math.random() - 0.5);

    const pageIds = visibleMasterItems.map(i => i.id);
    const pageMatches = matches.filter(m => pageIds.includes(m.termId));
    const isComplete = pageMatches.length === visibleMasterItems.length;

    return {
      currentLeftItems: swapColumns ? visibleMasterItems : visibleMasterItems,
      currentRightItems: shuffledVisibleSlaveItems,
      isPageComplete: isComplete
    };
  }, [items, examples, pageIndex, pageSize, swapColumns, matches]);


  // Update line coordinates
  const updateCoordinates = useCallback(() => {
    if (!containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const newCoords: {id: string, start: Point, end: Point}[] = [];

    const visibleIds = currentLeftItems.map(i => i.id);
    const visibleMatches = matches.filter(m => visibleIds.includes(m.termId));

    visibleMatches.forEach(match => {
      const termEl = termRefs.current.get(match.termId);
      const exampleEl = exampleRefs.current.get(match.exampleId);

      if (termEl && exampleEl) {
        const termRect = termEl.getBoundingClientRect();
        const exampleRect = exampleEl.getBoundingClientRect();

        let startPoint: Point;
        let endPoint: Point;

        if (swapColumns) {
           startPoint = {
             x: exampleRect.right - containerRect.left,
             y: exampleRect.top + exampleRect.height / 2 - containerRect.top
           };
           endPoint = {
             x: termRect.left - containerRect.left,
             y: termRect.top + termRect.height / 2 - containerRect.top
           };
        } else {
           startPoint = {
             x: termRect.right - containerRect.left,
             y: termRect.top + termRect.height / 2 - containerRect.top
           };
           endPoint = {
             x: exampleRect.left - containerRect.left,
             y: exampleRect.top + exampleRect.height / 2 - containerRect.top
           };
        }

        newCoords.push({
          id: match.termId,
          start: startPoint,
          end: endPoint
        });
      }
    });

    setLineCoordinates(newCoords);
  }, [matches, currentLeftItems, swapColumns]);

  useEffect(() => {
    updateCoordinates();
    window.addEventListener('resize', updateCoordinates);
    const t = setTimeout(updateCoordinates, 100);
    return () => {
      window.removeEventListener('resize', updateCoordinates);
      clearTimeout(t);
    };
  }, [updateCoordinates, pageIndex]);

  // Interaction Handlers
  const handleTermClick = (id: string) => {
    if (matches.find(m => m.termId === id)) return;
    setSelectedTermId(id);
    setWrongSelection(null);
    setHintActive(false); // Reset hint on click
  };

  const handleExampleClick = (item: GameItem) => {
    if (matches.find(m => m.exampleId === item.id)) return;
    
    if (selectedTermId) {
      if (selectedTermId === item.id) {
        const newMatch = { termId: selectedTermId, exampleId: item.id };
        const newMatches = [...matches, newMatch];
        onUpdate(newMatches, items, examples);
        setSelectedTermId(null);
        
        if (newMatches.length === items.length) {
          setTimeout(onComplete, 1500);
        }
      } else {
        setWrongSelection(item.id);
        setTimeout(() => setWrongSelection(null), 800);
        setSelectedTermId(null);
      }
    }
  };

  const handleNextPage = () => {
    setPageIndex(prev => prev + 1);
  };

  const handleHint = () => {
    setHintActive(true);
    setTimeout(() => setHintActive(false), 2000);
  };

  const instructionLevel = contentLevel ?? (level as 1 | 2);
  const instructions = LEVEL_INSTRUCTIONS[instructionLevel];
  const pedagogy = LEVEL_PEDAGOGY[instructionLevel];
  const selectedItem = selectedTermId ? items.find(item => item.id === selectedTermId) : null;

  // La question du coach est rhetorique et attachee au concept en cours, pas a
  // l'etape. Tant qu'aucune carte n'est choisie, on retombe sur la question
  // generale de l'etape.
  const numeroConcept = numeroDeConcept(selectedTermId);
  const questionDuCoach = (numeroConcept && COACH_QUESTIONS[instructionLevel]?.[numeroConcept])
    || pedagogy.question;

  const TermCard: React.FC<{ item: GameItem }> = ({ item }) => {
    const isMatched = matches.some(m => m.termId === item.id);
    const isSelected = selectedTermId === item.id;
    const isHintTarget = hintActive && selectedTermId && item.id === selectedTermId;
    
    return (
      <div
        ref={el => { if (el) termRefs.current.set(item.id, el) }}
        onClick={() => handleTermClick(item.id)}
        data-etat={isMatched ? 'OK' : undefined}
        className={`
          marque-etat relative p-5 rounded-2xl cursor-pointer transition-all duration-300 group
          flex items-center justify-between
          backdrop-blur-md border
          ${isMatched 
            ? 'bg-green-900/20 border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.1)] grayscale-0 opacity-70' 
            : isSelected
              ? 'bg-space-800/80 border-space-accent shadow-[0_0_20px_rgba(56,189,248,0.4)] scale-105 z-10'
              : 'bg-space-800/40 border-space-700/50 hover:bg-space-800/60 hover:border-space-500 hover:shadow-lg'
          }
        `}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <span className={`font-bold text-sm md:text-base tracking-wide transition-colors ${isMatched ? 'text-green-400' : 'text-gray-100'}`}>
          {item.term}
        </span>
        {isMatched && <CheckCircle className="w-5 h-5 text-green-500 animate-in zoom-in duration-300" />}
        <div className={`
            absolute ${swapColumns ? '-left-1.5' : '-right-1.5'} top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 
            transition-all duration-300
            ${isMatched ? 'bg-space-900 border-green-500 scale-75' : isSelected ? 'bg-space-accent border-white scale-125' : 'bg-space-900 border-space-600'}
        `} />
      </div>
    );
  };

  const ExampleCard: React.FC<{ item: GameItem }> = ({ item }) => {
    const isMatched = matches.some(m => m.exampleId === item.id);
    const isWrong = wrongSelection === item.id;
    // Hint Logic: Highlight this card if it matches the selectedTermId
    const isHinted = hintActive && selectedTermId === item.id;

    return (
      <div
        ref={el => { if (el) exampleRefs.current.set(item.id, el) }}
        onClick={() => handleExampleClick(item)}
        // L'etat ne passe plus par la seule couleur : une pastille OK ou X
        // double le vert et le rouge, indistinguables en cas de deuteranopie.
        data-etat={isMatched ? 'OK' : isWrong ? 'X' : undefined}
        className={`
          marque-etat relative p-5 rounded-2xl cursor-pointer transition-all duration-300
          flex flex-col gap-2 backdrop-blur-md border
          ${isMatched 
            ? 'bg-green-900/20 border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.1)] opacity-70' 
            : isWrong
              ? 'bg-red-900/30 border-red-500 animate-shake shadow-[0_0_20px_rgba(239,68,68,0.3)]'
              : isHinted
                ? 'bg-yellow-500/20 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.6)] scale-105 animate-pulse'
                : selectedTermId && selectedTermId === item.id 
                  ? 'bg-space-800/30 border-space-700/50' // Default when match is theoretically selected but not clicked
                  : 'bg-space-800/30 border-space-700/50 hover:bg-space-800/50 hover:border-space-500'
          }
        `}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className={`absolute ${swapColumns ? '-right-1.5' : '-left-1.5'} top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all duration-300 ${isMatched ? 'bg-space-900 border-green-500 scale-75' : 'bg-space-900 border-space-600'}`} />

        {/* Trois etages nets : l'enonce, la lecture, puis les reperes.
            Auparavant les quatre blocs avaient le meme poids et deux d'entre
            eux etaient encadres, on ne savait pas par ou commencer. */}
        <div className="font-bold text-base md:text-[1.05rem] leading-snug text-gray-50">
          {item.example}
        </div>

        <div className="text-sm text-blue-100/85 leading-relaxed">
          {item.description}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1.5 border-t border-white/10 text-[0.68rem] uppercase tracking-wider text-gray-400">
          {showClues && item.clue && !isMatched && (
            <span>Indice : {item.clue}</span>
          )}
          <span>Source : {CONCEPT_SOURCE_LABELS[item.id] || "Lecture de l'oeuvre"}</span>
        </div>
      </div>
    );
  };

  return (
    <div className={`relative w-full max-w-7xl mx-auto p-4 md:p-8 ${calmMode ? 'motion-reduce:transition-none' : ''}`} ref={containerRef}>

      {/* Filet de progression, sous la navigation. La barre fixee en bas
          recouvrait le contenu sans marge de securite et parlait de SYNC. */}
      <div className="sticky top-0 z-40 -mx-4 md:-mx-8 mb-4 px-4 md:px-8 pt-1 pb-2 bg-space-900/70 backdrop-blur-sm">
        <div className="h-[3px] w-full bg-space-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-space-accent transition-all duration-700 ease-out"
            style={{ width: `${(matches.length / items.length) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-4 mt-1.5 text-[0.7rem] text-gray-400">
          <span className="font-mono tabular-nums text-space-accent">
            {matches.length} sur {items.length} concepts relies
          </span>
          {isPageComplete && matches.length < items.length && (
            <button
              onClick={handleNextPage}
              className="flex items-center gap-2 px-5 py-1.5 bg-space-accent text-space-900 rounded-full font-bold text-xs hover:bg-white transition-colors"
            >
              Page suivante <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>


      {/* INSTRUCTIONS */}
      <CoachFlottant
        question={questionDuCoach}
        consigne={instructions.text}
        source={pedagogy.source}
        cleRejeu={`jeu-${instructionLevel}`}
        calmMode={calmMode}
      />

      {wrongSelection && (
        <div className="mb-6 bg-red-500/10 border border-red-400/30 rounded-2xl p-4 backdrop-blur-sm relative z-30 animate-in fade-in slide-in-from-top-2">
          <div className="text-red-200 font-bold text-sm mb-1">Feedback d'erreur</div>
          <p className="text-sm text-red-100/85 leading-relaxed">
            La carte choisie ne joue pas le meme role dans la chaine de l'oeuvre. Revenez au concept selectionne : cherchez si la proposition parle d'une definition, d'une preuve, d'une anomalie ou d'une autorite.
          </p>
        </div>
      )}

      {/* HEADER CONTROLS */}
      <div className="absolute top-0 right-4 md:right-8 z-40 flex items-center gap-3">
        {showClues && selectedTermId && !matches.find(m => m.termId === selectedTermId) && (
           <button
             onClick={handleHint}
             className="p-2.5 bg-yellow-500/10 hover:bg-yellow-500/30 text-yellow-400 rounded-full border border-yellow-500/30 hover:border-yellow-500 transition-all shadow-lg animate-in fade-in"
             title="Coup de Pouce (Indice)"
           >
             <Wand2 className="w-5 h-5" />
           </button>
        )}
        
        <button
          onClick={onReset}
          className="p-2.5 bg-space-800/80 backdrop-blur hover:bg-red-900/80 text-white rounded-full border border-space-700 hover:border-red-500/50 transition-all shadow-lg hover:shadow-red-900/20"
          title="Recommencer le niveau"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
         {/* Common Stars */}
         <div className="absolute top-[20%] left-[5%] animate-pulse" style={{ animationDuration: '3s' }}>
            <Star className="w-6 h-6 text-yellow-600/40 fill-yellow-600/20" />
         </div>
         <div className="absolute bottom-[30%] right-[50%] animate-pulse" style={{ animationDuration: '5s' }}>
            <Star className="w-4 h-4 text-blue-400/40 fill-blue-400/20" />
         </div>

         {instructionLevel === 1 ? (
            <>
               <div className="absolute top-[2%] right-[10%] animate-pulse" style={{ animationDuration: '6s' }}>
                  <Bot className="w-24 h-24 text-green-400 fill-green-900/50 -rotate-12 drop-shadow-[0_0_10px_rgba(74,222,128,0.3)]" />
               </div>
               
               <div className="absolute bottom-[5%] left-[5%] animate-pulse" style={{ animationDuration: '8s' }}>
                  <Globe className="w-32 h-32 text-indigo-500 fill-indigo-900/50 rotate-12 opacity-60" />
               </div>

               <div className="absolute top-[40%] left-[2%] opacity-40 animate-spin" style={{ animationDuration: '20s' }}>
                  <Satellite className="w-20 h-20 text-blue-300 fill-blue-900/30" />
               </div>
               
               <div className="absolute bottom-[40%] right-[2%]">
                  <Sparkles className={`w-12 h-12 text-yellow-400 ${calmMode ? '' : 'animate-pulse'}`} />
               </div>
            </>
         ) : (
            <>
               <div className="absolute top-[10%] left-[2%] animate-pulse" style={{ animationDuration: '4s' }}>
                  <Rocket className="w-28 h-28 text-orange-500 fill-red-600/80 rotate-45 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]" />
               </div>

               <div className="absolute bottom-[15%] right-[5%] animate-pulse" style={{ animationDuration: '5s' }}>
                  <Bot className="w-24 h-24 text-blue-300 fill-blue-900/50 rotate-12 drop-shadow-[0_0_10px_rgba(96,165,250,0.3)]" />
               </div>

               <div className="absolute top-[50%] right-[15%] opacity-30">
                  <Globe className="w-16 h-16 text-teal-600 fill-teal-900/50 -rotate-12" />
               </div>
               
               <div className="absolute bottom-[5%] left-[20%] animate-ping" style={{ animationDuration: '3s' }}>
                  <Star className="w-8 h-8 text-yellow-200" />
               </div>
            </>
         )}
      </div>

      {/* SVG Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
        {lineCoordinates.map(line => (
          <MatchLine key={line.id} start={line.start} end={line.end} />
        ))}
      </svg>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 relative z-20 mt-4 bg-[#030711]/70 border border-space-accent/15 rounded-3xl p-4 md:p-6 shadow-2xl shadow-black/30">
        
        {swapColumns ? (
          <>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-space-gold mb-6 flex items-center gap-2 uppercase tracking-wider drop-shadow-md">
                <HelpCircle className="w-6 h-6" />
                {rightColumnTitle}
              </h2>
              {currentLeftItems.map((item) => (
                <ExampleCard key={item.id} item={item} />
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-space-accent mb-6 flex items-center gap-2 uppercase tracking-wider drop-shadow-md">
                <BrainCircuit className="w-6 h-6" />
                Concepts
              </h2>
              {currentRightItems.map((item) => (
                <TermCard key={item.id} item={item} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-space-accent mb-6 flex items-center gap-2 uppercase tracking-wider drop-shadow-md">
                <BrainCircuit className="w-6 h-6" />
                Concepts
              </h2>
              {currentLeftItems.map((item) => (
                <TermCard key={item.id} item={item} />
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-space-gold mb-6 flex items-center gap-2 uppercase tracking-wider drop-shadow-md">
                <HelpCircle className="w-6 h-6" />
                {rightColumnTitle}
              </h2>
              {currentRightItems.map((item) => (
                <ExampleCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}

      </div>
      
    </div>
  );
};
