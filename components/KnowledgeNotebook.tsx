import * as React from 'react';
import { useState, useEffect } from 'react';
import { GameItem } from '../types';
import { X, Book, Brain, Search, Eye, EyeOff, Download, Award, User, FileText, Filter } from 'lucide-react';
import { PEDAGOGICAL_FRAME } from '../constants';

interface KnowledgeNotebookProps {
  isOpen: boolean;
  onClose: () => void;
  acquiredItems: GameItem[];
}

type FilterType = 'all' | 'theory' | 'history';

export const KnowledgeNotebook: React.FC<KnowledgeNotebookProps> = ({ isOpen, onClose, acquiredItems = [] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [revealedCards, setRevealedCards] = useState<Set<string>>(new Set());

  // Reset states when opening
  useEffect(() => {
    if (isOpen) {
      setSearchQuery('');
      setRevealedCards(new Set());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // --- LOGIC ---

  // Determine User Rank
  const getRank = (count: number) => {
    if (count >= 15) return { label: "Maître de la Vérité", color: "text-purple-400", border: "border-purple-500", icon: Award };
    if (count >= 5) return { label: "Enquêteur Initié", color: "text-space-accent", border: "border-space-accent", icon: Brain };
    return { label: "Novice Curieux", color: "text-gray-400", border: "border-gray-500", icon: User };
  };

  const rank = getRank(acquiredItems.length);
  const RankIcon = rank.icon;

  // Filter Items
  const filteredItems = acquiredItems.filter(item => {
    if (!item) return false;
    
    const matchesSearch = 
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.example.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    // Filter logic: Level 2 IDs start with '2-' (Theory), Level 1 IDs are numbers (History)
    if (activeFilter === 'theory') return item.id.startsWith('2-'); 
    if (activeFilter === 'history') return !item.id.startsWith('2-');
    return true;
  });

  // Toggle Flashcard
  const toggleCard = (id: string) => {
    const newSet = new Set(revealedCards);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setRevealedCards(newSet);
  };

  const handleExport = () => {
    // Simulation of export
    const content = acquiredItems.map(i => `${i.term}: ${i.example}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'carnet-enquete-vulcain.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-space-800 border border-space-600 rounded-3xl shadow-2xl w-full max-w-5xl h-[85vh] flex overflow-hidden flex-col md:flex-row">
        
        {/* --- LEFT SIDEBAR: PROFILE --- */}
        <div className="w-full md:w-72 bg-space-900/80 border-b md:border-b-0 md:border-r border-space-700 p-6 flex flex-col items-center text-center shrink-0">
          <div className={`w-24 h-24 rounded-full bg-space-800 border-4 flex items-center justify-center mb-4 shadow-lg ${rank.border} ${rank.color}`}>
             <RankIcon className="w-12 h-12" />
          </div>
          <h3 className="text-white font-bold text-lg mb-1">Enquêteur</h3>
          <p className={`text-xs font-bold uppercase tracking-wider mb-6 px-3 py-1 rounded-full bg-white/5 ${rank.color}`}>{rank.label}</p>
          
          <div className="w-full bg-space-800 rounded-full h-2 mb-2 overflow-hidden border border-white/5">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-1000" style={{ width: `${Math.min(100, (acquiredItems.length / 22) * 100)}%` }} />
          </div>
          <p className="text-xs text-gray-500 mb-6">{acquiredItems.length} / 22 indices trouvés</p>

          <div className="w-full text-left bg-space-800/70 border border-space-700 rounded-2xl p-4 mb-4">
            <h4 className="text-space-gold font-bold text-xs uppercase tracking-wider mb-3">Progression de maitrise</h4>
            <div className="space-y-2">
              {PEDAGOGICAL_FRAME.masterySteps.map((step, index) => (
                <div key={step} className="flex items-center gap-2 text-xs text-gray-300">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${acquiredItems.length > index * 2 ? 'bg-space-accent text-space-900' : 'bg-space-700 text-gray-500'}`}>
                    {index + 1}
                  </span>
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full text-left bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4 mb-4">
            <h4 className="text-yellow-300 font-bold text-xs uppercase tracking-wider mb-2">Mode enseignant</h4>
            <p className="text-xs text-yellow-100/80 leading-relaxed">
              Objectif : expliquer comment une oeuvre de vulgarisation devient comprehensible par un cas historique. Trace ecrite attendue : une phrase de restitution argumentee.
            </p>
          </div>

          <div className="mt-auto w-full hidden md:block">
            <button onClick={handleExport} className="w-full py-3 px-4 bg-space-800 hover:bg-space-700 border border-space-600 hover:border-space-500 rounded-xl text-sm text-gray-300 hover:text-white flex items-center justify-center gap-2 transition-all shadow-lg group">
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" /> 
              Exporter le rapport
            </button>
          </div>
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="flex-1 flex flex-col min-w-0 bg-space-900/30">
          
          {/* HEADER */}
          <div className="p-6 border-b border-space-700 bg-space-900/50 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-space-accent/20 rounded-lg border border-space-accent/30">
                  <Book className="w-6 h-6 text-space-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Carnet de Bord</h2>
                  <p className="text-xs text-gray-400 hidden sm:block uppercase tracking-wider">Archive des connaissances</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* SEARCH & FILTER BAR */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Rechercher un indice..." 
                  className="w-full bg-space-800 border border-space-600 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-space-accent focus:border-transparent outline-none placeholder-gray-600 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="flex bg-space-800 p-1 rounded-xl border border-space-600 shrink-0">
                {(['all', 'theory', 'history'] as FilterType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                      activeFilter === f 
                        ? 'bg-space-600 text-white shadow-md' 
                        : 'text-gray-500 hover:text-gray-300 hover:bg-space-700/50'
                    }`}
                  >
                    {f === 'all' && <Filter className="w-3 h-3" />}
                    {f === 'all' ? 'Tout' : f === 'theory' ? 'Théorie' : 'Histoire'}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-space-accent/10 border border-space-accent/20 rounded-2xl p-4">
              <h3 className="text-space-accent font-bold text-sm mb-2">Question de restitution</h3>
              <p className="text-sm text-blue-100/85 leading-relaxed">
                Comment l'exemple de Vulcain aide-t-il a comprendre <span className="font-semibold text-white">La Theorie que Pierre a batie</span> ?
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Aide : utilisez au moins deux mots du carnet, puis rattachez-les a Mercure, Le Verrier ou Einstein.
              </p>
            </div>
          </div>

          {/* GRID CONTENT */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-space-800/20">
            {filteredItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-60 space-y-4">
                <div className="w-20 h-20 rounded-full bg-space-800 flex items-center justify-center">
                    <FileText className="w-8 h-8" />
                </div>
                <div className="text-center">
                    <p className="text-lg font-medium">Aucune donnée trouvée.</p>
                    {acquiredItems.length === 0 && <p className="text-sm mt-1">Jouez aux niveaux pour remplir votre carnet !</p>}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-20 md:pb-0">
                {filteredItems.map((item) => {
                  const isRevealed = revealedCards.has(item.id);
                  const isTheory = item.id.startsWith('2-');

                  return (
                    <div 
                      key={item.id} 
                      onClick={() => toggleCard(item.id)}
                      className={`
                        relative group p-5 rounded-2xl border cursor-pointer transition-all duration-300 overflow-hidden
                        ${isRevealed 
                          ? 'bg-space-800 border-space-500 shadow-[0_0_15px_rgba(56,189,248,0.15)]' 
                          : 'bg-space-800/40 border-space-700 hover:border-space-600 hover:bg-space-800/60'
                        }
                      `}
                    >
                      <div className="flex justify-between items-start mb-3 relative z-10">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${
                          isTheory 
                            ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' 
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                        }`}>
                          {isTheory ? 'Concept' : 'Fait Historique'}
                        </span>
                        <button className="text-gray-500 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
                          {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      <h3 className={`font-bold text-lg mb-2 relative z-10 transition-colors ${isRevealed ? 'text-white' : 'text-gray-200'}`}>
                        {item.term}
                      </h3>
                      
                      {isRevealed ? (
                        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 relative z-10">
                          <p className="text-sm font-medium text-space-accent mb-2">{item.example}</p>
                          <p className="text-xs text-gray-300 leading-relaxed border-l-2 border-space-600 pl-3">
                            {item.description}
                          </p>
                          <div className="mt-3 bg-space-900/50 border border-white/10 rounded-lg p-3">
                            <p className="text-[11px] text-space-gold font-bold uppercase tracking-wider mb-1">Trace active</p>
                            <p className="text-xs text-gray-300 leading-relaxed">
                              Dans l'oeuvre, ce concept raconte un maillon de la chaine. Dans Vulcain, il devient un indice historique a reformuler.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 py-3 flex items-center justify-center bg-space-900/40 rounded-lg border border-dashed border-space-700/50 group-hover:bg-space-900/60 transition-colors">
                          <span className="text-xs text-gray-500 font-medium flex items-center gap-2">
                            <Eye className="w-3 h-3" />
                            Cliquer pour révéler la définition
                          </span>
                        </div>
                      )}
                      
                      {/* Decorative gradient background on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-space-700/0 via-space-700/0 to-space-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
