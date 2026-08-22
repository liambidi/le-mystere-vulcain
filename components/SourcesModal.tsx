
import * as React from 'react';
import { X, Library, BookOpen, ExternalLink, Video, Globe, Wrench } from 'lucide-react';
import { SOURCES_DATA } from '../constants';

interface SourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourcesModal: React.FC<SourcesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const getIcon = (category: string) => {
    switch (category) {
      case 'Livre': return BookOpen;
      case 'Vidéo': return Video;
      case 'Web': return Globe;
      case 'Outil': return Wrench;
      default: return BookOpen;
    }
  };

  const getColor = (category: string) => {
    switch (category) {
      case 'Livre': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Vidéo': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Web': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'Outil': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-space-800 border border-space-600 rounded-3xl shadow-2xl w-full max-w-3xl p-8 relative flex flex-col max-h-[85vh]">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-6 shrink-0">
          <div className="p-3 bg-space-700 rounded-xl">
            <Library className="w-8 h-8 text-space-gold" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Bibliothèque & Sources</h2>
            <p className="text-gray-400 text-sm">Les références qui ont construit ce jeu.</p>
          </div>
        </div>

        <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2">
          {SOURCES_DATA.map((source, index) => {
            const Icon = getIcon(source.category || 'Livre');
            const style = getColor(source.category || 'Livre');

            return (
              <div key={index} className="p-5 bg-space-900/50 border border-space-700 rounded-xl hover:border-space-500 transition-colors flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className={`p-3 rounded-lg border ${style} shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${style}`}>
                      {source.category || 'Source'}
                    </span>
                    <h3 className="font-bold text-white text-lg leading-tight">{source.work}</h3>
                  </div>
                  <p className="text-space-gold text-sm font-medium mb-1">{source.author}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{source.desc}</p>
                </div>

                {source.url && (
                  <a 
                    href={source.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="shrink-0 flex items-center gap-2 px-4 py-2 bg-space-800 hover:bg-space-700 text-white text-sm font-bold rounded-lg border border-space-600 hover:border-space-accent transition-all group"
                  >
                    Consulter
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-space-700 text-center text-gray-500 text-sm shrink-0">
          <p>Développé avec passion pour la vulgarisation scientifique.</p>
        </div>
      </div>
    </div>
  );
};
