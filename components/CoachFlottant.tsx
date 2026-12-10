import * as React from 'react';
import { useState, useEffect, useRef } from 'react';

/* =============================================================================
   LE COACH FLOTTANT

   Remplace l'encart creme « Coach contextuel » qui occupait le haut de la
   colonne dans GameLevel, Level3 et Level5. Le contenu ne change pas, sa place
   change : il devient une bulle en bas a droite, repliee derriere un avatar.

   Recette rendue par atelier-coach-flottant.html le 2026-08-22, appliquee telle
   quelle. Ce qui n'apparait pas ici garde la valeur de depart de l'atelier.

     avatar          casque d'astronaute, genere par le skill design
     diametre        84 px
     teinte          or #fbbf24
     socle           verre depoli
     arrivee         « signal qui accroche », apres 600 ms, rejouee a chaque etape
     animation       flottement + halo qui respire + respiration du dessin
     pastille        compteur « 1 », rouge #f87171
     bulle           parchemin creme, 420 px, depliage, pointe, bandeau, repere
     repli           8 s apres l'ouverture automatique
     distance        42 px du bord
     reouverture     non, au choix d'un concept

   Un point que la recette ne pouvait pas trancher : « pas de reouverture » plus
   « une question differente par concept » se contrediraient si rien ne signalait
   le changement. La pastille de non-lu revient donc quand la question change et
   que la bulle est fermee. Le coach ne s'impose pas, il previent.
   ========================================================================== */

interface CoachFlottantProps {
  /** La question rhetorique du bloc en cours. */
  question: string;
  /** La consigne de methode, LEVEL_PEDAGOGY[n].coach */
  consigne: string;
  /** Le repere critique affiche en pied de bulle, LEVEL_PEDAGOGY[n].source */
  source: string;
  /** Change quand on passe a une autre etape, ce qui rejoue l'apparition. */
  cleRejeu: string | number;
  /** Le mode calme du jeu coupe les animations sans retirer le coach. */
  calmMode?: boolean;
}

const DELAI_ARRIVEE = 600;    // ms avant que le coach n'apparaisse
const DUREE_SIGNAL  = 1150;   // duree de l'animation d'arrivee
const DELAI_REPLI   = 8000;   // ms avant que la bulle ne se replie seule

/* Petit ecran : la bulle ne s'ouvre plus toute seule. A 390 px elle couvrait
   les cartes de l'etape Histoire a chaque concept choisi, puisque la question
   change avec lui. Le coach signale le message par sa pastille, l'apprenant
   le touche pour lire. Choix de Liam du 2026-12-10. */
const petitEcran = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches;

export const CoachFlottant: React.FC<CoachFlottantProps> = ({
  question, consigne, source, cleRejeu, calmMode = false
}) => {
  const [present, setPresent] = useState(false);
  const [entre, setEntre]     = useState(false);
  const [ouvert, setOuvert]   = useState(false);
  const [nonLu, setNonLu]     = useState(false);
  /* Vrai tant que la bulle est celle qui s'est ouverte toute seule, faux des
     que l'apprenant l'ouvre lui-meme. Voir plus bas pourquoi la difference
     compte. */
  const [ouvertureAuto, setOuvertureAuto] = useState(false);

  const minuteries = useRef<number[]>([]);
  const questionPrecedente = useRef(question);

  const viderMinuteries = () => {
    minuteries.current.forEach(id => window.clearTimeout(id));
    minuteries.current = [];
  };

  /* L'arrivee. Elle se rejoue a chaque changement d'etape, ce qui est le
     comportement demande : la rupture entre deux etapes doit se voir. */
  useEffect(() => {
    viderMinuteries();
    setPresent(false);
    setEntre(false);
    setOuvert(false);
    setNonLu(false);
    questionPrecedente.current = question;

    const poser = (fn: () => void, delai: number) => {
      minuteries.current.push(window.setTimeout(fn, delai));
    };

    poser(() => { setPresent(true); setEntre(true); }, DELAI_ARRIVEE);
    poser(() => setEntre(false), DELAI_ARRIVEE + DUREE_SIGNAL);
    if (petitEcran()) {
      poser(() => setNonLu(true), DELAI_ARRIVEE + DUREE_SIGNAL);
    } else {
      poser(() => { setOuvert(true); setOuvertureAuto(true); }, DELAI_ARRIVEE + DUREE_SIGNAL);
      poser(() => { setOuvert(false); setOuvertureAuto(false); }, DELAI_ARRIVEE + DUREE_SIGNAL + DELAI_REPLI);
    }

    return viderMinuteries;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cleRejeu]);

  /* Une bulle que personne n'a demandee ne doit jamais intercepter un clic.
     Mesure du 2026-08-22 : ouverte a 420 px, elle recouvre trois cartes de
     concept a l'etape Histoire et une a l'etape Theorie. Pendant l'ouverture
     automatique elle laisse donc passer les clics, et le premier clic la
     replie. Des que l'apprenant l'ouvre lui-meme, elle redevient normale. */
  useEffect(() => {
    if (!ouvertureAuto) return;
    const auPremierClic = () => { setOuvert(false); setOuvertureAuto(false); };
    document.addEventListener('pointerdown', auPremierClic, { capture: true, once: true });
    return () => document.removeEventListener('pointerdown', auPremierClic, { capture: true });
  }, [ouvertureAuto]);

  /* La question change a chaque bloc : concept selectionne, page du poeme, cas
     de laboratoire. Elle doit alors se REVOIR, sinon l'effet de generation
     n'existe pas : l'apprenant ne lisait qu'une question par etape, celle de
     l'arrivee, et toutes les suivantes changeaient derriere une bulle fermee.
     Constate le 2026-08-23. La bulle se rouvre donc, en mode automatique, donc
     sans voler le clic et repliee au bout de huit secondes. */
  useEffect(() => {
    if (question === questionPrecedente.current) return;
    questionPrecedente.current = question;
    if (!present) { setNonLu(true); return; }   // l'arrivee ouvrira d'elle-meme
    if (petitEcran()) { if (!ouvert) setNonLu(true); return; }
    viderMinuteries();
    setOuvert(true);
    setOuvertureAuto(true);
    setNonLu(false);
    minuteries.current.push(window.setTimeout(() => {
      setOuvert(false);
      setOuvertureAuto(false);
    }, DELAI_REPLI));
  }, [question, present]);

  const basculer = () => {
    viderMinuteries();
    setOuvert(o => !o);
    setOuvertureAuto(false);
    setNonLu(false);
  };

  const fermer = (e: React.MouseEvent) => {
    e.stopPropagation();
    viderMinuteries();
    setOuvert(false);
    setOuvertureAuto(false);
  };

  return (
    <div
      className={`coach-flottant${calmMode ? ' coach-calme' : ''}`}
      hidden={!present}
    >
      {ouvert && (
        <div
          className={`coach-bulle${ouvertureAuto ? ' coach-bulle-auto' : ''}`}
          role="status"
          aria-live="polite"
        >
          <button className="fermer" onClick={fermer} aria-label="Replier le coach">&times;</button>
          <div className="surtitre">Coach contextuel</div>
          {/* Echange demande le 2026-08-23 : la consigne occupe la place forte
              et la grosse police, la question passe dessous en petit. Les noms
              de classe suivent le contenu, c'est le CSS qui porte l'echange. */}
          <p className="consigne">{consigne}</p>
          <p className="question">{question}</p>
          <p className="repere">{source}</p>
          <div className="pointe" />
        </div>
      )}

      <div className={entre ? 'coach-entre' : undefined}>
        <button
          type="button"
          className="coach-pastille coach-flotte"
          onClick={basculer}
          aria-expanded={ouvert}
          aria-label={ouvert ? 'Replier le coach' : 'Ouvrir le coach contextuel'}
        >
          <span className="coach-halo" aria-hidden="true" />
          <span className="coach-socle" aria-hidden="true" />
          <span className="coach-dessin coach-respire" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
              {/* Aplats secondaires */}
              <g opacity="0.3" fill="currentColor">
                <path d="M 26 40 L 18 40 A 8 8 0 0 0 18 56 L 26 56 Z" />
                <path d="M 94 40 L 102 40 A 8 8 0 0 1 102 56 L 94 56 Z" />
                <path d="M 30 68 C 15 85, 20 105, 35 110 Q 60 116 85 110 C 100 105, 105 85, 90 68 Q 60 88 30 68 Z" />
                <path d="M 30 68 A 36 36 0 1 1 90 68 Q 60 88 30 68 Z" />
                <path d="M 32 52 C 32 30, 88 30, 88 52 C 88 74, 32 74, 32 52 Z" />
              </g>
              {/* Billes d'antenne, crateres et etoiles refletees */}
              <g fill="currentColor">
                <circle cx="18" cy="24" r="4" />
                <circle cx="102" cy="32" r="4" />
                <circle cx="72" cy="42" r="1.5" />
                <circle cx="76" cy="46" r="1" />
                <path d="M 44 38 Q 44 42 40 42 Q 44 42 44 46 Q 44 42 48 42 Q 44 42 44 38 Z" />
                <path d="M 54 58 Q 54 60 52 60 Q 54 60 54 62 Q 54 60 56 60 Q 54 60 54 58 Z" />
                <circle cx="48" cy="56" r="1.5" />
                <circle cx="64" cy="64" r="1.5" />
              </g>
              {/* Traits */}
              <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 25 40 L 18 40 A 8 8 0 0 0 18 56 L 25 56" />
                <path d="M 18 40 L 18 24" />
                <path d="M 95 40 L 102 40 A 8 8 0 0 1 102 56 L 95 56" />
                <path d="M 102 40 L 102 32" />
                <path d="M 30 68 C 15 85, 20 105, 35 110 Q 60 116 85 110 C 100 105, 105 85, 90 68" />
                <path d="M 30 68 A 36 36 0 1 1 90 68 Q 60 88 30 68 Z" />
                <path d="M 32 52 C 32 30, 88 30, 88 52 C 88 74, 32 74, 32 52 Z" />
                <path d="M 38 76 Q 60 94 82 76" />
                <path d="M 60 88 L 60 113" />
                <rect x="36" y="90" width="10" height="12" rx="3" />
                <path d="M 74 94 L 84 94 M 74 102 L 84 102" />
                <circle cx="74" cy="44" r="7" />
                <path d="M 38 52 C 38 42, 44 36, 54 34 M 40 58 C 40 52, 44 48, 50 46" strokeWidth="3" />
              </g>
            </svg>
          </span>
          {nonLu && <span className="coach-badge">1</span>}
        </button>
      </div>
    </div>
  );
};
