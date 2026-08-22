
import * as React from 'react';
import { useState } from 'react';
import { LabItem, Level5Progress } from '../types';
import { LEVEL_5_DATA, LEVEL_INSTRUCTIONS, LEVEL_PEDAGOGY, COACH_QUESTIONS, numeroDeConcept } from '../constants';
import { CoachFlottant } from './CoachFlottant';
import { FlaskConical, Check, X, RotateCcw, BrainCircuit, AlertTriangle } from 'lucide-react';

interface Level5Props {
  onComplete: () => void;
  onReset: () => void;
  // Controlled state
  progress: Level5Progress;
  onUpdate: (progress: Level5Progress) => void;
  calmMode?: boolean;
}

export const Level5: React.FC<Level5Props> = ({ onComplete, onReset, progress, onUpdate, calmMode = false }) => {
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const currentItem = LEVEL_5_DATA[progress.currentIndex];
  const isFinished = progress.currentIndex >= LEVEL_5_DATA.length;

  const handleDecision = (userSaysMatch: boolean) => {
    if (isFinished || feedback) return;

    // Logic: 
    // If item.isMatch is true, user must click YES (userSaysMatch = true).
    // If item.isMatch is false, user must click NO (userSaysMatch = false).
    
    const isCorrect = userSaysMatch === currentItem.isMatch;
    const newScore = isCorrect ? progress.score + 1 : progress.score;
    const newJudged = [...progress.judgedIds, currentItem.id];

    if (isCorrect) {
      setFeedback({ type: 'success', message: "Excellent ! Vous avez reconnu le bon role du concept. " + currentItem.explanation });
    } else {
      setFeedback({ type: 'error', message: "Ce n'est pas le meme mecanisme conceptuel. Verifiez si la situation illustre vraiment le terme affiche. " + currentItem.explanation });
    }

    // Delay before next card
    setTimeout(() => {
      setFeedback(null);
      onUpdate({
        currentIndex: progress.currentIndex + 1,
        score: newScore,
        judgedIds: newJudged
      });
      
      if (progress.currentIndex + 1 >= LEVEL_5_DATA.length) {
        setTimeout(onComplete, 1000);
      }
    }, 2500);
  };

  const instructions = LEVEL_INSTRUCTIONS[5];
  const pedagogy = LEVEL_PEDAGOGY[5];

  // Ici le bloc en cours est le cas de laboratoire affiche, il n'y a rien a
  // selectionner. La question change donc toute seule d'un cas au suivant.
  const numeroConcept = numeroDeConcept(currentItem?.id);
  const questionDuCoach = (numeroConcept && COACH_QUESTIONS[5]?.[numeroConcept])
    || pedagogy.question;

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-space-800/50 rounded-3xl border border-space-600 backdrop-blur-xl animate-in zoom-in duration-500 max-w-2xl mx-auto mt-20">
        <FlaskConical className="w-20 h-20 text-green-400 mb-6" />
        <h2 className="text-4xl font-bold text-white mb-4">Expérience Terminée</h2>
        <p className="text-xl text-gray-300 mb-8">
          Maîtrise des concepts : <span className="text-space-accent font-bold">{progress.score} / {LEVEL_5_DATA.length}</span>
        </p>
        <button onClick={onReset} className="px-8 py-3 bg-space-accent text-space-900 font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
          <RotateCcw className="w-5 h-5" /> Recommencer
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto p-4 relative min-h-[calc(100vh-200px)]">

      <CoachFlottant
        question={questionDuCoach}
        consigne={instructions.text}
        source={pedagogy.source}
        cleRejeu="laboratoire"
        calmMode={calmMode}
      />

      {/* HEADER: Instructions & Score */}
      <div className="w-full mb-8 space-y-4">
        <div className="flex justify-between items-center text-sm font-bold text-gray-400 px-4">
          <span>Cas {progress.currentIndex + 1} / {LEVEL_5_DATA.length}</span>
          <span>Score : {progress.score}</span>
        </div>
      </div>

      {/* CARD */}
      <div className="relative w-full max-w-lg perspective-1000">
        <div className={`
          relative bg-space-900 text-white rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 
          flex flex-col items-center text-center gap-6 min-h-[400px] justify-center transition-all duration-500
          ${feedback 
            ? (feedback.type === 'success' ? 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : 'border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]') 
            : 'border-space-700'
          }
        `}>
          
          <div className="w-16 h-16 bg-space-800 rounded-full flex items-center justify-center mb-2 shadow-inner border border-space-600">
            <BrainCircuit className="w-8 h-8 text-space-accent" />
          </div>


          <div className="space-y-2">
            <p className="text-xs font-bold text-space-gold uppercase tracking-widest">Le Concept</p>
            <h3 className="text-3xl font-black text-white">
              {currentItem.term}
            </h3>
          </div>

          <div className="w-10 h-1 bg-space-700 rounded-full" />

          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Situation Historique</p>
            <p className="text-lg font-medium text-gray-300 leading-relaxed italic">
              "{currentItem.situation}"
            </p>
          </div>

          {/* Feedback Overlay */}
          {feedback && (
            <div className={`
              absolute inset-0 z-20 flex flex-col items-center justify-center p-6 rounded-2xl backdrop-blur-md border-4 border-transparent
              ${feedback.type === 'success' ? 'bg-green-900/90 text-green-100' : 'bg-red-900/90 text-red-100'}
              ${calmMode ? '' : 'animate-in fade-in zoom-in duration-300'}
            `}>
              {feedback.type === 'success' ? <Check className="w-16 h-16 mb-4" /> : <AlertTriangle className="w-16 h-16 mb-4" />}
              <p className="font-bold text-lg">{feedback.message}</p>
            </div>
          )}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-6 mt-10 w-full max-w-lg justify-center">
        <button
          onClick={() => handleDecision(false)}
          disabled={!!feedback}
          className="flex-1 py-4 bg-red-900/50 hover:bg-red-600 border border-red-500/50 hover:border-red-500 text-red-200 hover:text-white rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
        >
          <X className="w-6 h-6" /> Faux (Piège)
        </button>

        <button
          onClick={() => handleDecision(true)}
          disabled={!!feedback}
          className="flex-1 py-4 bg-green-900/50 hover:bg-green-600 border border-green-500/50 hover:border-green-500 text-green-200 hover:text-white rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
        >
          <Check className="w-6 h-6" /> Vrai (Correspond)
        </button>
      </div>

    </div>
  );
};
