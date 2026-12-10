import * as React from 'react';
import { useState } from 'react';
import { LEVEL_4_VIDEO_URL, LEVEL_4_TRANSCRIPT, LEVEL_INSTRUCTIONS, LEVEL_PEDAGOGY } from '../constants';
import { ArrowRight, Bot, Globe, Sparkles, ScrollText, AlertTriangle, Play, PlayCircle, Info } from 'lucide-react';

interface Level4Props {
  onComplete: () => void;
  calmMode?: boolean;
}

export const Level4: React.FC<Level4Props> = ({ onComplete, calmMode = false }) => {
  const [showTranscript, setShowTranscript] = useState(false);
  // Le lecteur n'est monte qu'au clic : tant que personne ne demande la video,
  // aucune requete ne part vers YouTube et la page reste legere.
  const [lecteurLance, setLecteurLance] = useState(false);

  // Parse the transcript into paragraphs for better readability
  const transcriptParagraphs = LEVEL_4_TRANSCRIPT.split('\n').filter(p => p.trim() !== '');
  const instructions = LEVEL_INSTRUCTIONS[4];
  const pedagogy = LEVEL_PEDAGOGY[4];

  // La video est celle de Liam, chaine @lepetitbidi, et elle est integrable :
  // verifie le 2026-08-22 par l'oEmbed de YouTube, qui renvoie bien un iframe.
  // L'ancienne carte renvoyait vers YouTube en pretendant que des droits de
  // diffusion l'imposaient, ce qui etait faux.
  const identifiantVideo = LEVEL_4_VIDEO_URL.split('v=')[1]?.split('&')[0] ?? '';
  const affiche = `https://i.ytimg.com/vi/${identifiantVideo}/maxresdefault.jpg`;
  const lecteur = `https://www.youtube-nocookie.com/embed/${identifiantVideo}`
    + '?autoplay=1&rel=0&modestbranding=1&hl=fr&cc_lang_pref=fr';

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] max-w-6xl mx-auto w-full p-4 relative">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-black/60 rounded-3xl z-0 backdrop-blur-sm border border-space-800 shadow-2xl" />

      {/* Background Audience (Aliens watching the movie) */}
      <div className={`absolute -bottom-10 left-[10%] z-0 pointer-events-none ${calmMode ? '' : 'animate-pulse'}`} style={{ animationDuration: '4s' }}>
         <Bot className="w-24 h-24 text-green-500 fill-green-900 rotate-[-10deg] opacity-80" />
      </div>
      <div className={`absolute -bottom-8 right-[15%] z-0 pointer-events-none ${calmMode ? '' : 'animate-pulse'}`} style={{ animationDuration: '5s' }}>
         <Bot className="w-20 h-20 text-blue-400 fill-blue-900 rotate-[5deg] opacity-80" />
      </div>
      <div className="absolute -bottom-12 left-[40%] z-0 pointer-events-none">
         <Globe className="w-32 h-32 text-blue-900 fill-blue-900 opacity-90" />
      </div>

      <div className="relative z-10 w-full flex flex-col gap-6 items-center">
        
        {/* INSTRUCTIONS */}
        <div className="w-full bg-space-800/60 border border-space-700 p-4 rounded-2xl backdrop-blur-sm animate-in slide-in-from-top-4">
          <h3 className="text-blue-300 font-bold text-lg mb-1 flex items-center gap-2">
            <PlayCircle className="w-5 h-5" />
            {instructions.title}
          </h3>
          <p className="text-gray-300 text-sm mb-2">{instructions.text}</p>
          <div className="flex items-center gap-2 text-xs text-space-gold bg-space-900/50 p-2 rounded-lg inline-flex">
            <Info className="w-3 h-3" />
            <span className="italic">{instructions.tip}</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3">
            <div className="bg-space-900/50 border border-white/10 rounded-xl p-3">
              <div className="text-xs uppercase tracking-wider text-space-gold font-bold mb-1">Comparaison abstrait / concret</div>
              <p className="text-xs text-gray-300 leading-relaxed">{pedagogy.comparison}</p>
            </div>
          </div>
        </div>

        {/* AI WARNING BANNER */}
        <div className="w-full bg-orange-500/10 border border-orange-500/40 rounded-lg p-3 flex items-center justify-center gap-3 text-orange-200 animate-in slide-in-from-top-4 duration-700">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          <span className="text-sm font-semibold">Attention : Cette vidéo a été générée par une Intelligence Artificielle.</span>
        </div>

        {/* LECTEUR, dans la page. On ne quitte jamais le site. */}
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(56,189,248,0.2)] border-4 border-space-700 relative group">

          {lecteurLance ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={lecteur}
              title="Pour commencer : le cycle de la science"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setLecteurLance(true)}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-6 p-8 text-center"
              aria-label="Lancer la vidéo d'ouverture"
            >
              <img
                src={affiche}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-45"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />

              <div className="relative z-10 w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-110 transition-transform duration-300">
                <Play className="w-10 h-10 text-white fill-white ml-1" />
              </div>
              <div className="relative z-10 max-w-lg">
                <h3 className="text-2xl font-bold text-white mb-2">Pour commencer : le cycle de la science</h3>
                <p className="text-gray-300">La vidéo se lance ici même, sans quitter la page.</p>
              </div>
            </button>
          )}

          {/* Shine effect on screen border */}
          <div className="absolute inset-0 border-4 border-white/5 rounded-xl pointer-events-none z-20" />
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full justify-center items-center mt-4">
           <button 
             onClick={() => setShowTranscript(!showTranscript)}
             className="flex items-center gap-2 px-6 py-3 bg-space-800 hover:bg-space-700 text-gray-300 rounded-full border border-space-600 transition-colors"
           >
             <ScrollText className="w-5 h-5" />
             {showTranscript ? "Masquer la transcription" : "Lire la transcription"}
           </button>

           <button
             onClick={onComplete}
             className="group relative flex items-center gap-2 px-8 py-3 bg-space-accent hover:bg-white text-space-900 font-bold rounded-full shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all transform hover:scale-105"
           >
             Passer au poème
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>

        {/* Transcript Section */}
        {showTranscript && (
          <div className="w-full max-w-4xl bg-space-900/90 border border-space-700 rounded-xl p-6 md:p-8 mt-4 animate-in slide-in-from-bottom-10 fade-in duration-500 shadow-2xl overflow-y-auto max-h-[40vh] custom-scrollbar">
             <h3 className="text-xl font-bold text-space-gold mb-4 flex items-center gap-2">
               <Sparkles className="w-5 h-5" />
               La Synthèse (NotebookLM)
             </h3>
             <div className="space-y-4 text-gray-300 leading-relaxed font-serif text-lg">
               {transcriptParagraphs.map((para, idx) => (
                 <p key={idx} className={para.startsWith('Partie') ? 'text-space-accent font-bold mt-6 text-xl' : ''}>
                   {para}
                 </p>
               ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
};
