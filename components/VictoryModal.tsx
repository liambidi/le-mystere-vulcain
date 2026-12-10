import * as React from 'react';
import { useState } from 'react';
import { fetchHistoricalInsight } from '../services/geminiService';
import { Sparkles, RefreshCw, BookOpen, Star, Trophy } from 'lucide-react';
import { LEVEL_1_DATA, PEDAGOGICAL_FRAME } from '../constants';

interface VictoryModalProps {
  onRestart: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({ onRestart }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(LEVEL_1_DATA[10].id);

  const handleGetInsight = async () => {
    setLoading(true);
    const item = LEVEL_1_DATA.find(i => i.id === selectedTopic);
    if (item) {
      const text = await fetchHistoricalInsight(item.term, item.description);
      setInsight(text);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 top-[72px] z-50 flex items-center justify-center p-4 bg-space-900/90 backdrop-blur-sm animate-in fade-in duration-500">
      <div className="bg-space-800 border border-space-600 rounded-2xl shadow-2xl max-w-4xl w-full p-8 relative overflow-hidden flex flex-col max-h-full">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-space-accent/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 text-center space-y-6 overflow-y-auto custom-scrollbar pr-2">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-white mb-4 shadow-lg shadow-orange-500/20">
            <Trophy className="w-10 h-10 animate-pulse" />
          </div>

          <h2 className="text-4xl font-bold text-white">
            Synthèse finale
          </h2>

          <div className="flex justify-center gap-2 text-space-gold">
            <Star className="w-8 h-8 fill-current drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
            <Star className="w-8 h-8 fill-current drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
            <Star className="w-8 h-8 fill-current drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
          </div>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Vous avez vulgarisé l'œuvre par l'exemple : Vulcain montre comment une théorie solide peut être fragilisée par une anomalie, défendue par une hypothèse, puis dépassée par un nouveau cadre.
          </p>

          <div className="bg-space-900/50 rounded-xl p-6 text-left border border-space-700 mt-6">
            <h3 className="text-space-gold font-semibold flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5" />
              Carte de synthèse finale
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {[
                ["La théorie", "Newton explique presque tout."],
                ["L'anomalie", "Mercure résiste aux calculs."],
                ["L'hypothèse", "Vulcain sauve provisoirement le modèle."],
                ["La controverse", "Les observations se contredisent."],
                ["La nouvelle théorie", "Einstein explique sans Vulcain."]
              ].map(([title, text]) => (
                <div key={title} className="bg-space-800/70 border border-white/10 rounded-xl p-3">
                  <div className="text-space-accent text-xs font-bold uppercase tracking-wider mb-2">{title}</div>
                  <p className="text-xs text-gray-300 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-space-accent/10 border border-space-accent/20 rounded-xl p-4">
              <p className="text-sm text-blue-100/90 leading-relaxed">
                Phrase de restitution : <span className="font-semibold text-white">{PEDAGOGICAL_FRAME.historicalCase}</span> rend <span className="font-semibold text-white">{PEDAGOGICAL_FRAME.workTitle}</span> concrète, parce qu'elle transforme chaque concept de l'œuvre en moment historique observable.
              </p>
            </div>
          </div>

          <div className="bg-space-900/50 rounded-xl p-6 text-left border border-space-700 mt-6">
            <h3 className="text-space-accent font-semibold flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5" />
              Éclairage de l'IA
            </h3>

            {!insight && !loading && (
              <div className="space-y-4">
                <p className="text-sm text-gray-400">
                  Sélectionnez un sujet pour prolonger le contexte historique avec Gemini :
                </p>
                <div className="flex flex-wrap gap-2">
                  <select
                    className="bg-space-800 border border-space-600 text-white text-sm rounded-lg focus:ring-space-accent focus:border-space-accent block w-full p-2.5"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                  >
                    {LEVEL_1_DATA.map(item => (
                      <option key={item.id} value={item.id}>{item.term}</option>
                    ))}
                  </select>
                  <button
                    onClick={handleGetInsight}
                    className="w-full px-4 py-2 bg-space-700 hover:bg-space-600 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    Demander à l'IA
                  </button>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center py-4 space-x-2 text-space-accent">
                <div className="w-2 h-2 rounded-full bg-current animate-pulse" style={{ animationDelay: '0s' }} />
                <div className="w-2 h-2 rounded-full bg-current animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 rounded-full bg-current animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            )}

            {insight && (
              <div className="animate-in slide-in-from-bottom-2 fade-in duration-300">
                <p className="text-gray-200 leading-relaxed italic">"{insight}"</p>
                <button onClick={() => setInsight(null)} className="mt-3 text-xs text-space-accent hover:underline">
                  Poser une autre question
                </button>
              </div>
            )}
          </div>

          <div className="pt-4">
            <button
              onClick={onRestart}
              className="group relative inline-flex items-center gap-2 px-8 py-3 bg-space-accent hover:bg-blue-400 text-space-900 font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)]"
            >
              <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              Recommencer l'aventure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
