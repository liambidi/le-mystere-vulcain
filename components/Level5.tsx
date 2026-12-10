
import * as React from 'react';
import { useState } from 'react';
import { Level5Progress } from '../types';
import { LEVEL_5_DATA, LAB_GLOSES, LEVEL_INSTRUCTIONS, LEVEL_PEDAGOGY, COACH_QUESTIONS, numeroDeConcept } from '../constants';
import { CoachFlottant } from './CoachFlottant';
import { FlaskConical, Check, X, RotateCcw, BrainCircuit, Lightbulb, ArrowRight } from 'lucide-react';

interface Level5Props {
  onComplete: () => void;
  onReset: () => void;
  // Controlled state
  progress: Level5Progress;
  onUpdate: (progress: Level5Progress) => void;
  calmMode?: boolean;
}

/* Le laboratoire ouvre le parcours depuis le 2026-11-10. L'apprenant n'a encore
   vu aucune definition : il juge a l'intuition, et l'explication qui suit
   chaque reponse est son premier contact avec le concept. Deux consequences :
   - l'erreur n'est pas sanctionnee, le message le dit ;
   - l'explication reste affichee jusqu'a ce que l'apprenant clique sur
     « Cas suivant ». L'ancienne version passait seule a la carte suivante au
     bout de 2,5 secondes, trop court pour lire une explication. */
export const Level5: React.FC<Level5Props> = ({ onComplete, onReset, progress, onUpdate, calmMode = false }) => {
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', titre: string } | null>(null);

  const currentItem = LEVEL_5_DATA[progress.currentIndex];
  const isFinished = progress.currentIndex >= LEVEL_5_DATA.length;
  const estDernierCas = progress.currentIndex + 1 >= LEVEL_5_DATA.length;

  // L'apprenant tranche : on affiche le verdict et l'explication, sans avancer.
  const handleDecision = (userSaysMatch: boolean) => {
    if (isFinished || feedback) return;
    const isCorrect = userSaysMatch === currentItem.isMatch;
    if (isCorrect) {
      setFeedback({ type: 'success', titre: "Bien vu." });
    } else {
      setFeedback({ type: 'error', titre: "Pas cette fois, et c'est normal à ce stade." });
    }
  };

  // L'apprenant a lu l'explication : on enregistre la reponse et on avance.
  const passerAuSuivant = () => {
    if (!feedback) return;
    onUpdate({
      currentIndex: progress.currentIndex + 1,
      score: feedback.type === 'success' ? progress.score + 1 : progress.score,
      judgedIds: [...progress.judgedIds, currentItem.id]
    });
    setFeedback(null);
  };

  const instructions = LEVEL_INSTRUCTIONS[5];
  const pedagogy = LEVEL_PEDAGOGY[5];

  // Ici le bloc en cours est le cas de laboratoire affiche, il n'y a rien a
  // selectionner. La question change donc toute seule d'un cas au suivant.
  const numeroConcept = numeroDeConcept(currentItem?.id);
  const questionDuCoach = (numeroConcept && COACH_QUESTIONS[5]?.[numeroConcept])
    || pedagogy.question;

  // Le bilan. Le score n'est pas une note : c'est un point de depart, que les
  // etapes suivantes doivent faire monter.
  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-space-800/50 rounded-3xl border border-space-600 backdrop-blur-xl animate-in zoom-in duration-500 max-w-2xl mx-auto mt-20">
        <FlaskConical className="w-20 h-20 text-green-400 mb-6" />
        <h2 className="text-4xl font-bold text-white mb-4">Vos premières intuitions</h2>
        <p className="text-xl text-gray-300 mb-4">
          Cas bien jugés : <span className="text-space-accent font-bold">{progress.score} / {LEVEL_5_DATA.length}</span>
        </p>
        <p className="text-gray-400 leading-relaxed mb-8 max-w-lg">
          Ce score n'est pas une note, c'est votre point de départ. Repensez au cas qui vous a le plus surpris :
          les étapes Théorie et Histoire vont vous donner les outils pour le trancher à coup sûr.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={onReset} className="px-8 py-3 bg-space-800 text-gray-200 border border-space-600 font-bold rounded-full hover:bg-space-700 transition-colors flex items-center justify-center gap-2">
            <RotateCcw className="w-5 h-5" /> Recommencer
          </button>
          <button onClick={onComplete} className="px-8 py-3 bg-space-accent text-space-900 font-bold rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2">
            Continuer <ArrowRight className="w-5 h-5" />
          </button>
        </div>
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

      {/* CONSIGNE ET COMPTEUR */}
      <div className="w-full max-w-lg mb-6 space-y-4">
        <div className="bg-space-800/60 border border-space-700 p-4 rounded-2xl backdrop-blur-sm">
          <h3 className="text-space-gold font-bold text-lg mb-1 flex items-center gap-2">
            <FlaskConical className="w-5 h-5" />
            {instructions.title}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">{instructions.text}</p>
        </div>
        <div className="flex justify-between items-center text-sm font-bold text-gray-400 px-4">
          <span>Cas {progress.currentIndex + 1} / {LEVEL_5_DATA.length}</span>
          <span>Bien jugés : {progress.score}</span>
        </div>
      </div>

      {/* CARTE */}
      <div className="relative w-full max-w-lg">
        <div className={`
          relative bg-space-900 text-white rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4
          flex flex-col items-center text-center gap-5 min-h-[360px] justify-center transition-colors duration-500
          ${feedback
            ? (feedback.type === 'success' ? 'border-green-500' : 'border-orange-400')
            : 'border-space-700'
          }
        `}>

          <div className="w-14 h-14 bg-space-800 rounded-full flex items-center justify-center shadow-inner border border-space-600">
            <BrainCircuit className="w-7 h-7 text-space-accent" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-space-gold uppercase tracking-widest">Le concept</p>
            <h3 className="text-3xl font-black text-white">
              {currentItem.term}
            </h3>
            {/* Sans cette phrase, un apprenant qui n'a encore vu aucune
                definition jouerait a pile ou face au lieu de juger. */}
            <p className="text-sm text-blue-100/80 leading-relaxed">
              {LAB_GLOSES[currentItem.concept]}
            </p>
          </div>

          <div className="w-10 h-1 bg-space-700 rounded-full" />

          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
              Cas réel · {currentItem.periode}
            </p>
            <p className="text-lg font-medium text-gray-300 leading-relaxed italic">
              « {currentItem.situation} »
            </p>
          </div>
        </div>
      </div>

      {/* REPONSE, puis EXPLICATION a la place des boutons */}
      {feedback ? (
        <div
          role="status"
          className={`
            w-full max-w-lg mt-6 p-5 rounded-2xl border text-left
            ${feedback.type === 'success' ? 'bg-green-900/40 border-green-500/60 text-green-50' : 'bg-orange-900/30 border-orange-400/60 text-orange-50'}
            ${calmMode ? '' : 'animate-in fade-in slide-in-from-bottom-2 duration-300'}
          `}
        >
          <p className="font-bold text-lg mb-2 flex items-center gap-2">
            {feedback.type === 'success' ? <Check className="w-5 h-5" /> : <Lightbulb className="w-5 h-5" />}
            {feedback.titre}
          </p>
          <p className="leading-relaxed">{currentItem.explanation}</p>
          <div className="flex justify-end mt-4">
            <button
              onClick={passerAuSuivant}
              autoFocus
              className="flex items-center gap-2 px-6 py-3 bg-white text-space-900 font-bold rounded-full hover:bg-space-accent transition-colors"
            >
              {estDernierCas ? "Voir mon bilan" : "Cas suivant"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex gap-6 mt-8 w-full max-w-lg justify-center">
          <button
            onClick={() => handleDecision(false)}
            className="flex-1 py-4 bg-red-900/50 hover:bg-red-600 border border-red-500/50 hover:border-red-500 text-red-200 hover:text-white rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
          >
            <X className="w-6 h-6" /> Faux (piège)
          </button>

          <button
            onClick={() => handleDecision(true)}
            className="flex-1 py-4 bg-green-900/50 hover:bg-green-600 border border-green-500/50 hover:border-green-500 text-green-200 hover:text-white rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
          >
            <Check className="w-6 h-6" /> Vrai (correspond)
          </button>
        </div>
      )}

    </div>
  );
};
