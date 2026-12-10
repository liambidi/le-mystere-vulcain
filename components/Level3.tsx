import * as React from 'react';
import { useState, useMemo, useEffect } from 'react';
import { GameItem } from '../types';
import { CheckCircle, AlertCircle, Sparkles, ChevronRight, Volume2, VolumeX, Gauge, Info, Rocket, Globe, Bot, Satellite, Star, RotateCcw } from 'lucide-react';
import { playPoemAudio, stopAudio, preloadPoemAudio, setPlaybackRate } from '../services/geminiService';
import { CONCEPT_SOURCE_LABELS, LEVEL_2_DATA, LEVEL_INSTRUCTIONS, LEVEL_PEDAGOGY, COACH_QUESTIONS } from '../constants';
import { CoachFlottant } from './CoachFlottant';

interface Level3Props {
  data: GameItem[];
  pages: string[];
  onComplete: () => void;
  // Controlled props
  pageIndex: number;
  foundIds: Set<string>;
  shuffledItemOrder: GameItem[] | null;
  onUpdate: (pageIndex: number, foundIds: Set<string>, shuffledItemOrder: GameItem[]) => void;
  onReset: () => void;
  calmMode?: boolean;
  showVulcanLinks?: boolean;
}

interface TextPart {
  type: 'text' | 'concept';
  content: string;
  id?: string;
}

export const Level3: React.FC<Level3Props> = ({ 
  data, 
  pages, 
  onComplete,
  pageIndex,
  foundIds,
  shuffledItemOrder,
  onUpdate,
  onReset,
  calmMode = false,
  showVulcanLinks = false
}) => {
  const [pageSolved, setPageSolved] = useState(false);
  const [wrongAttempt, setWrongAttempt] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);

  // Tooltip State
  const [hoveredItem, setHoveredItem] = useState<GameItem | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const isLevelComplete = useMemo(() => {
      return pageIndex === pages.length - 1 && pageSolved;
  }, [pageIndex, pageSolved, pages.length]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  // Initialize random deck if needed and persist it
  useEffect(() => {
    if (!shuffledItemOrder) {
      const newOrder = [...data].sort(() => Math.random() - 0.5);
      onUpdate(pageIndex, foundIds, newOrder);
    }
  }, []); // Run once on mount

  const items = shuffledItemOrder || data;

  useEffect(() => {
    const getCleanText = (index: number) => {
      if (index >= pages.length) return "";
      return pages[index].replace(/{{(\d+)\|([^}]+)}}/g, '$2');
    };
    pages.forEach((_, idx) => {
      preloadPoemAudio(getCleanText(idx));
    });
  }, [pages]);

  const parts = useMemo(() => {
    const template = pages[pageIndex];
    const result: TextPart[] = [];
    const regex = /{{(\d+)\|([^}]+)}}/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(template)) !== null) {
      if (match.index > lastIndex) {
        result.push({
          type: 'text',
          content: template.substring(lastIndex, match.index)
        });
      }
      result.push({
        type: 'concept',
        id: match[1],
        content: match[2]
      });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < template.length) {
      result.push({
        type: 'text',
        content: template.substring(lastIndex)
      });
    }
    return result;
  }, [pages, pageIndex]);

  const currentCleanText = useMemo(() => {
    const template = pages[pageIndex];
    return template.replace(/{{(\d+)\|([^}]+)}}/g, '$2');
  }, [pages, pageIndex]);

  const targetId = useMemo(() => {
    for (const part of parts) {
      if (part.type === 'concept' && part.id && !foundIds.has(part.id)) {
        return part.id;
      }
    }
    return null;
  }, [parts, foundIds]);

  // Check if page is already solved (e.g. when returning to a solved page)
  useEffect(() => {
    if (!targetId && !pageSolved) {
      setPageSolved(true);
    } else if (targetId && pageSolved) {
        // Reset local solved state if we navigated to a page that isn't solved yet
        setPageSolved(false);
    }
  }, [targetId, pageSolved, pageIndex]);

  const handleConceptSelect = (item: GameItem) => {
    if (pageSolved || !targetId) return;

    if (item.id === targetId) {
      // Create new Set for immutability
      const newFoundIds = new Set(foundIds);
      newFoundIds.add(item.id);
      
      // Update Parent State
      onUpdate(pageIndex, newFoundIds, items);
      
      setPageSolved(true);
      setWrongAttempt(null);
      
      if (!isMuted) {
        playPoemAudio(currentCleanText, playbackSpeed, pageIndex + 1);
      }

    } else {
      setWrongAttempt(item.id);
      setTimeout(() => setWrongAttempt(null), 800);
    }
  };

  const handleNextPage = () => {
    stopAudio();
    if (pageIndex < pages.length - 1) {
      onUpdate(pageIndex + 1, foundIds, items);
      setPageSolved(false);
    } else {
      onComplete();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) stopAudio();
  };

  const toggleSpeed = () => {
    const newSpeed = playbackSpeed === 1.0 ? 1.5 : playbackSpeed === 1.5 ? 2.0 : 1.0;
    setPlaybackSpeed(newSpeed);
    setPlaybackRate(newSpeed);
  };

  // Hover handlers for definition tooltip
  const handleConceptHover = (e: React.MouseEvent, id: string) => {
    // Map Poem ID (e.g. '1') to Level 2 Definition ID (e.g. '2-1')
    const definitionId = `2-${id}`;
    const defItem = LEVEL_2_DATA.find(i => i.id === definitionId);
    
    if (defItem) {
      setHoveredItem(defItem);
      setTooltipPos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleConceptMove = (e: React.MouseEvent) => {
    if (hoveredItem) {
      setTooltipPos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleConceptLeave = () => {
    setHoveredItem(null);
  };

  const instructions = LEVEL_INSTRUCTIONS[3];
  const pedagogy = LEVEL_PEDAGOGY[3];

  // Le poeme est cumulatif : la page N introduit le concept N, tous les vers du
  // dessous sont deja trouves. Le bloc en cours est donc le numero de la page.
  const questionDuCoach = COACH_QUESTIONS[3]?.[pageIndex + 1] || pedagogy.question;

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] max-w-7xl mx-auto w-full gap-4 md:gap-8 relative">
      
      <CoachFlottant
        question={questionDuCoach}
        consigne={instructions.text}
        source={pedagogy.source}
        cleRejeu="poeme"
        calmMode={calmMode}
      />

      {/* Background Decorations - NOW VISIBLE & FUN */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
         {/* Rocket - Top Right, Bright Orange/Red */}
         <div className={`absolute top-[5%] right-[2%] ${calmMode ? '' : 'animate-pulse'}`}>
           <Rocket className="w-24 h-24 text-orange-500 fill-red-600 -rotate-45 drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]" />
         </div>

         {/* Alien/Bot - Top Left, Neon Green */}
         <div className={`absolute top-[10%] left-[2%] ${calmMode ? '' : 'animate-pulse'}`} style={{ animationDuration: '3s' }}>
           <Bot className="w-20 h-20 text-green-400 fill-green-900/50 -rotate-12 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
         </div>

         {/* Planet - Bottom Left, Blue/Purple */}
         <div className="absolute bottom-[25%] left-[5%]">
           <Globe className="w-32 h-32 text-blue-400 fill-indigo-900/80 rotate-12 drop-shadow-[0_0_20px_rgba(96,165,250,0.4)] opacity-80" />
         </div>

         {/* Star - Middle Right, Yellow */}
         <div className={`absolute top-[40%] right-[10%] ${calmMode ? '' : 'animate-spin'}`} style={{ animationDuration: '10s' }}>
            <Star className="w-12 h-12 text-yellow-400 fill-yellow-200 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
         </div>

         {/* Satellite - Bottom Right */}
         <div className="absolute bottom-[10%] right-[5%]">
            <Satellite className="w-16 h-16 text-gray-300 fill-gray-700 rotate-45 opacity-60" />
         </div>
      </div>

      {/* Tooltip Overlay */}
      {hoveredItem && (
        <div 
          className="fixed z-50 pointer-events-none p-4 max-w-sm w-full bg-space-900/95 backdrop-blur-md border border-space-gold rounded-xl shadow-2xl animate-in fade-in duration-200"
          style={{ 
            top: tooltipPos.y + 20, 
            left: Math.min(tooltipPos.x - 150, window.innerWidth - 340) // Prevent going off-screen right
          }}
        >
          <div className="flex items-start gap-3">
             <Info className="w-5 h-5 text-space-gold mt-1 shrink-0" />
             <div>
               <h4 className="font-bold text-white text-lg mb-1">{hoveredItem.term}</h4>
               <p className="text-sm text-gray-300 leading-relaxed">{hoveredItem.description}</p>
             </div>
          </div>
        </div>
      )}

      {/* HEADER CONTROLS: Audio + Reset */}
      <div className="absolute top-0 right-0 z-20 flex gap-2 items-center">
        
        <div className="flex bg-space-900/80 backdrop-blur rounded-full p-1 border border-space-700 ml-2">
            <button 
            onClick={toggleSpeed}
            className="p-2 flex items-center gap-1 text-space-accent hover:text-white transition-colors"
            title="Vitesse de lecture"
            >
            <Gauge className="w-5 h-5" />
            <span className="text-xs font-bold w-6">{playbackSpeed}x</span>
            </button>

            <button 
            onClick={toggleMute}
            className="p-2 text-space-accent hover:text-white transition-colors border-l border-space-700"
            title={isMuted ? "Activer la narration" : "Couper le son"}
            >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
        </div>

        <button
          onClick={onReset}
          className="p-2.5 bg-space-800 hover:bg-red-900/80 text-white rounded-full border border-space-700 hover:border-red-500/50 transition-all shadow-lg ml-2"
          title="Recommencer le niveau"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Top: The Book Page */}
      <div 
        className="flex-1 bg-space-800/60 backdrop-blur-sm rounded-2xl border border-space-700 relative shadow-inner overflow-hidden flex flex-col z-10"
      >
        <div className="absolute top-4 left-6 md:left-8 text-xs font-mono text-gray-500 z-10 pointer-events-none">
          PAGE {pageIndex + 1} / {pages.length}
        </div>

        <div className="flex-1 overflow-y-auto w-full p-6 md:p-10 flex flex-col items-center custom-scrollbar">
          <div className="max-w-2xl text-center font-serif text-xl md:text-2xl leading-loose whitespace-pre-wrap text-gray-300 my-auto animate-in fade-in slide-in-from-bottom-4 duration-500" key={pageIndex}>
            {parts.map((part, index) => {
              if (part.type === 'text') {
                return <span key={index}>{part.content}</span>;
              }

              if (foundIds.has(part.id!)) {
                  return (
                      <span 
                          key={index}
                          onMouseEnter={(e) => handleConceptHover(e, part.id!)}
                          onMouseMove={handleConceptMove}
                          onMouseLeave={handleConceptLeave}
                          className="inline-block px-3 py-0.5 mx-1.5 rounded-md bg-blue-500/10 text-blue-100 font-medium border border-blue-400/30 animate-in fade-in duration-500 cursor-help hover:bg-blue-500/20 hover:border-blue-400 transition-colors"
                      >
                          {part.content}
                      </span>
                  );
              }

              return (
                <span 
                  key={index}
                  className="inline-block px-4 py-1 mx-1 rounded bg-space-900 ring-1 ring-space-500/80 text-transparent min-w-[120px] animate-pulse"
                >
                  ? ? ?
                </span>
              );
            })}
          </div>
          
          {pageSolved && (
              <button
                  onClick={handleNextPage}
                  className="mt-12 mb-4 group flex items-center gap-2 px-6 py-3 bg-space-accent text-space-900 font-bold rounded-full shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:bg-white transition-all transform hover:scale-105 animate-in zoom-in duration-300 shrink-0"
              >
                  {pageIndex === pages.length - 1 ? "Terminer" : "Page Suivante"}
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
          )}
        </div>
      </div>

      {/* Bottom: Concept Selection Deck */}
      <div className="h-1/3 md:h-48 bg-space-900 border-t border-space-700 p-4 overflow-y-auto shrink-0 relative z-10">
        <h3 className="text-center text-space-gold text-sm font-bold uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
           <Sparkles className="w-4 h-4" />
           {pageSolved ? "Bravo ! Continuez..." : "Quel est le prochain élément ?"}
           <Sparkles className="w-4 h-4" />
        </h3>
        
        <div className="flex flex-wrap justify-center gap-3">
            {items.map((item) => {
                const isUsed = foundIds.has(item.id);
                const isWrong = wrongAttempt === item.id;
                // Premiere page seulement : la bonne carte est montree, pour
                // apprendre le geste du jeu. L'apprenant clique quand meme
                // lui-meme. Les pages suivantes restent sans aide.
                const estExemple = pageIndex === 0 && !pageSolved && item.id === targetId;
                
                return (
                    <button
                        key={item.id}
                        onClick={() => handleConceptSelect(item)}
                        disabled={isUsed || pageSolved}
                        className={`
                            relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border
                            ${isUsed 
                                ? 'bg-space-800 text-gray-600 border-space-800 opacity-40 scale-95'
                                : estExemple
                                    // order-first : les cartes sont melangees et le
                                    // bandeau defile ; sur mobile la carte montree
                                    // tombait hors de vue. Elle passe en tete.
                                    ? 'carte-exemple order-first bg-space-gold/20 border-space-gold text-white ring-2 ring-space-gold/70 scale-105 shadow-[0_0_24px_rgba(251,191,36,0.45)] mt-5'
                                : isWrong
                                    ? 'bg-red-900/50 border-red-500 text-red-200 animate-shake'
                                    : 'bg-space-700 hover:bg-space-600 border-space-600 hover:border-space-accent text-white hover:scale-105 shadow-lg'
                            }
                        `}
                    >
                        {estExemple && (
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-space-gold px-2.5 py-0.5 text-xs font-bold text-space-900">
                            Commencez par celle-ci
                          </span>
                        )}
                        <span>{item.term}</span>
                        {showVulcanLinks && (
                          <span className="mt-1.5 block rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] leading-snug text-blue-100/75">
                            {CONCEPT_SOURCE_LABELS[item.id] || item.example}
                          </span>
                        )}
                        {isUsed && <CheckCircle className="absolute -top-2 -right-2 w-4 h-4 text-green-500 bg-space-900 rounded-full" />}
                        {isWrong && <AlertCircle className="absolute -top-2 -right-2 w-4 h-4 text-red-500 bg-space-900 rounded-full" />}
                    </button>
                );
            })}
        </div>
      </div>
    </div>
  );
};
