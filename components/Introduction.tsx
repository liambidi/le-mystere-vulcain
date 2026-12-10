import * as React from 'react';
import { Rocket, BrainCircuit, Star, Lightbulb, Users, Trophy, BookOpen, Route, PenLine, Telescope, ChevronDown } from 'lucide-react';
import { PEDAGOGICAL_FRAME } from '../constants';
import { OeuvreModal } from './OeuvreModal';

interface IntroductionProps {
  onStart: () => void;
}

// Les cinq etapes de l'accueil reprennent les libelles exacts de la frise de
// navigation en jeu, definie dans App.tsx sous PHASES : le visiteur doit
// reconnaitre le meme objet une fois l'aventure commencee.
const ETAPES = [
  { verbe: "Découvrir", titre: "Vidéo", desc: "Voir le cycle de la science en entier, avant de le reconstruire soi-même." },
  { verbe: "Recomposer", titre: "Poème", desc: "Reconstituer la chaîne de l'œuvre, avec les liens Vulcain en mode facile." },
  { verbe: "Pressentir", titre: "Laboratoire", desc: "Juger dix-neuf cas réels de l'histoire des sciences à l'intuition, avant toute définition." },
  { verbe: "Définir", titre: "Théorie", desc: "Stabiliser le vocabulaire scientifique et les définitions." },
  { verbe: "Relier", titre: "Histoire", desc: "Relier les concepts à Mercure, Le Verrier, Vulcain, la controverse et Einstein." }
];

export const Introduction: React.FC<IntroductionProps> = ({ onStart }) => {
  // Tout ce qui suivait le bouton COMMENCER L'AVENTURE occupait quatre ecrans
  // de defilement avant la signature. Ces trois blocs sont maintenant replies
  // derriere un seul declencheur, ferme au chargement.
  const [enSavoirPlus, setEnSavoirPlus] = React.useState(false);
  const declencheurRef = React.useRef<HTMLButtonElement>(null);
  const contenuRef = React.useRef<HTMLDivElement>(null);

  // Fenetre de l'oeuvre (poeme et fiche du livre). Fonctions stables, pour
  // que la fenetre ne relance pas sa gestion du focus a chaque rendu.
  const [oeuvreOuverte, setOeuvreOuverte] = React.useState(false);
  const ouvrirOeuvre = React.useCallback(() => setOeuvreOuverte(true), []);
  const fermerOeuvre = React.useCallback(() => setOeuvreOuverte(false), []);

  // Un panneau replie garde ses liens et ses boutons dans le document. Sans
  // inert, la tabulation part se perdre dans un contenu que personne ne voit,
  // ce qui est precisement le defaut d'accessibilite qu'on cherche a eviter.
  React.useEffect(() => {
    const zone = contenuRef.current;
    if (!zone) return;
    if (enSavoirPlus) {
      zone.removeAttribute('inert');
    } else {
      zone.setAttribute('inert', '');
    }
  }, [enSavoirPlus]);

  // Replier depuis le bas de la page laisserait le visiteur devant un contenu
  // qui vient de disparaitre : on le ramene au declencheur, focus compris.
  const replier = () => {
    setEnSavoirPlus(false);
    const cible = declencheurRef.current;
    if (!cible) return;
    cible.focus({ preventScroll: true });
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cible.scrollIntoView({ block: 'center', behavior: calme ? 'auto' : 'smooth' });
  };

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-140px)] w-full max-w-6xl mx-auto p-4 animate-in fade-in duration-700 space-y-12 pb-12">
      <div className="text-center space-y-8 mt-10">
        <div className="inline-flex items-center justify-center px-4 py-1.5 bg-space-800/60 backdrop-blur-sm rounded-full border border-space-gold/30 shadow-[0_0_20px_rgba(251,191,36,0.1)] mb-4 hover:border-space-gold/60 transition-colors cursor-default">
          <Star className="w-4 h-4 text-space-gold fill-space-gold animate-pulse mr-2" />
          <span className="text-space-gold font-bold uppercase tracking-[0.2em] text-xs">Vulgariser une œuvre par l'enquête</span>
        </div>

        {/* La question passe devant : elle donne une raison de rester avant
            d'annoncer le titre de l'oeuvre, qui devient le sous-titre. */}
        <h2
          className="titre-serif text-4xl md:text-6xl font-normal text-white leading-[1.06] max-w-[26ch] mx-auto"
          style={{ textWrap: 'balance' }}
        >
          Pourquoi a-t-on cherché pendant cinquante&nbsp;ans une planète qui n'existait pas ?
        </h2>
        <p className="text-lg md:text-2xl font-medium text-blue-300/90 tracking-wide">
          La Théorie <span className="text-space-accent">que Pierre a bâtie</span>
        </p>

        <p className="text-xl md:text-2xl text-blue-200/85 max-w-4xl mx-auto leading-relaxed font-light">
          {PEDAGOGICAL_FRAME.thesis}
        </p>

        <div className="pt-4">
          <button
            onClick={onStart}
            className="group relative inline-flex items-center gap-4 px-12 py-5 bg-white text-space-900 font-black text-xl rounded-full transition-all transform hover:scale-105 shadow-[0_0_50px_rgba(255,255,255,0.3)] hover:shadow-[0_0_70px_rgba(56,189,248,0.5)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-space-accent via-white to-space-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            <Rocket className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
            <span>COMMENCER L'AVENTURE</span>
          </button>
        </div>
      </div>

      {/* Le declencheur et son panneau forment un seul enfant du conteneur :
          replie, le panneau ne doit pas laisser derriere lui l'espacement
          vertical qui separe les grandes sections. */}
      <div className="w-full">
        <div className="depliant-barre">
          <button
            ref={declencheurRef}
            type="button"
            onClick={() => setEnSavoirPlus(ouvert => !ouvert)}
            aria-expanded={enSavoirPlus}
            aria-controls="panneau-en-savoir-plus"
            className="depliant-declencheur"
          >
            <span className="libelle">{enSavoirPlus ? 'Replier' : 'En savoir plus'}</span>
            {!enSavoirPlus && (
              <span className="sommaire">l'œuvre &middot; le parcours &middot; la démarche</span>
            )}
            <ChevronDown className="depliant-chevron w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div
          id="panneau-en-savoir-plus"
          className="depliant-panneau"
          data-ouvert={enSavoirPlus ? 'oui' : 'non'}
        >
          <div className="depliant-voile">
            <div ref={contenuRef} className="space-y-12 pt-12">

              {/* Bloc unique : ce que l'on etudie, puis comment on l'etudie.
                  L'oeuvre, l'exemple historique et le mode d'emploi occupaient trois
                  cadres separes alors qu'ils repondent a une seule question, de quoi
                  parle ce site et par quel chemin on y entre. */}
              <div className="w-full bg-space-900/65 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-sm shadow-2xl text-left">
                <div className="flex items-center gap-3 mb-5">
                  <BookOpen className="w-6 h-6 text-space-accent shrink-0" />
                  <h3 className="text-space-accent font-bold uppercase tracking-[0.18em] text-xs">Ce que vous allez comprendre</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-space-800/55 border border-space-accent/25 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-space-accent font-bold uppercase tracking-wider text-xs mb-3">
                      <BookOpen className="w-4 h-4" />
                      L'œuvre à comprendre
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{PEDAGOGICAL_FRAME.workTitle}</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Une chaîne de concepts pour comprendre comment une théorie scientifique se construit, se fragilise, puis peut être remplacée.
                    </p>
                  </div>

                  <div className="bg-space-800/55 border border-space-gold/25 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-space-gold font-bold uppercase tracking-wider text-xs mb-3">
                      <Telescope className="w-4 h-4" />
                      L'exemple historique
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">La planète Vulcain</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Le cas concret qui rend l'œuvre visible : Mercure résiste aux calculs, Le Verrier propose Vulcain, Einstein change le cadre.
                    </p>
                  </div>
                </div>

                <div className="my-8 h-px bg-white/10" />

                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="md:w-1/3">
                    <div className="flex items-center gap-3 mb-3">
                      <Route className="w-6 h-6 text-space-gold shrink-0" />
                      <h3 className="text-space-gold font-bold uppercase tracking-[0.18em] text-xs">Comment on procède</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Chaque niveau transforme l'œuvre en expérience : on découvre le cycle en vidéo, on tente le poème et des cas réels à l'intuition, on pose les concepts, puis on les voit dans Vulcain.
                    </p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PEDAGOGICAL_FRAME.journey.map((step, index) => (
                      <div key={step.title} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                        <div className="text-space-gold text-xs font-black uppercase tracking-widest mb-2">Étape {index + 1}</div>
                        <h4 className="font-bold text-white mb-2">{step.title}</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">{step.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Les cinq etapes reprennent la frise de navigation du jeu : trait
                  continu, pastille ronde numerotee, libelle court. Les cartes a icone
                  precedentes n'annoncaient pas la barre que le visiteur retrouve en
                  haut de chaque niveau. Le verbe reste devant le nom du support,
                  cinq noms de supports ne disaient pas ce qu'il allait faire. */}
              <div className="w-full">
                <h3 className="text-center text-space-accent font-bold uppercase tracking-[0.3em] mb-10 opacity-70 text-sm">Votre parcours</h3>
                <ol className="frise-parcours grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-8 w-full px-4">
                  {ETAPES.map((etape, index) => (
                    <li key={etape.titre} className="relative z-10 flex flex-col items-center text-center px-2">
                      <span className="grid place-items-center w-9 h-9 rounded-full border bg-space-800 border-space-gold/60 text-space-gold font-mono text-sm mb-4">
                        {index + 1}
                      </span>
                      <span className="block text-[0.68rem] font-mono uppercase tracking-[0.14em] text-space-gold mb-1">
                        {etape.verbe}
                      </span>
                      <h4 className="font-bold text-white text-lg mb-3">{etape.titre}</h4>
                      <p className="text-sm text-gray-400 leading-relaxed font-light">{etape.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="w-full bg-gradient-to-br from-space-800/50 to-space-900/50 backdrop-blur rounded-3xl p-8 md:p-12 border border-space-700/50 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                  <div className="md:w-1/3 space-y-4">
                    <h3 className="text-3xl font-bold text-white flex items-center gap-3">
                      <Lightbulb className="w-8 h-8 text-yellow-400 fill-yellow-400/20" />
                      Notre démarche
                    </h3>
                    <div className="h-1 w-20 bg-yellow-500 rounded-full" />
                    <p className="text-gray-300 leading-relaxed text-lg">
                      L'objectif est de faire comprendre une démarche épistémologique : comment un savoir est fabriqué, testé, contesté et reformulé.
                    </p>
                  </div>

                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-8">
                    <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="text-space-accent font-bold flex items-center gap-2 uppercase text-xs tracking-wider">
                        <Users className="w-4 h-4" /> Maïeutique
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">Vous êtes guidé pour trouver le lien entre l'œuvre et l'histoire par vous-même.</p>
                    </div>
                    <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="text-green-400 font-bold flex items-center gap-2 uppercase text-xs tracking-wider">
                        <BrainCircuit className="w-4 h-4" /> Génération active
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">Associer, compléter, justifier et reformuler aide à retenir l'œuvre.</p>
                    </div>
                    <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="text-orange-400 font-bold flex items-center gap-2 uppercase text-xs tracking-wider">
                        <Trophy className="w-4 h-4" /> Gamification
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">Le jeu donne un rythme, mais chaque action doit servir une compréhension précise.</p>
                    </div>
                    <div className="sm:col-span-3 space-y-3 p-4 rounded-xl bg-space-accent/10 border border-space-accent/20">
                      <div className="text-space-accent font-bold flex items-center gap-2 uppercase text-xs tracking-wider">
                        <PenLine className="w-4 h-4" /> Trace active
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        Le carnet sert à préparer une phrase de restitution : comment Vulcain aide-t-elle à comprendre La Théorie que Pierre a bâtie ?
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Une sortie au bas du panneau : arrive ici, le declencheur est
                  a quatre ecrans au-dessus. */}
              <div className="w-full flex justify-center">
                <button type="button" onClick={replier} className="depliant-repli">
                  <ChevronDown className="w-4 h-4 shrink-0 rotate-180" aria-hidden="true" />
                  Replier
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* mt-auto tient la signature en bas de la fenetre quand le panneau est
          replie, au lieu de la laisser flotter au milieu du vide. */}
      <div className="w-full mt-auto pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-bold text-gray-400 uppercase tracking-wider text-xs">Source & inspiration</span>
          {/* Le texte francais n'est publie sur aucune page web : il vient de
              Jean-Marc Levy-Leblond, Impasciences (Bayard, 2000, p. 35-36).
              Le bouton ouvre donc l'oeuvre dans le jeu, poeme et fiche du livre. */}
          <button type="button" onClick={ouvrirOeuvre} className="flex items-center gap-2 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:border-white/20">
            <BookOpen className="w-4 h-4" />
            Voir l'œuvre : La Théorie que Pierre a bâtie, J.-M. Lévy-Leblond (2000)
          </button>
          <OeuvreModal isOpen={oeuvreOuverte} onClose={fermerOeuvre} />
        </div>

        <div className="text-center md:text-right">
          <p className="font-bold text-space-gold uppercase tracking-widest text-xs">Un jeu par Liam BIDI</p>
        </div>
      </div>
    </div>
  );
};
