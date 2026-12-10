import * as React from 'react';
import { X, BookOpen, ScrollText, ExternalLink } from 'lucide-react';
import { LEVEL_3_PAGES } from '../constants';

interface OeuvreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Aucune page web ne publie le texte francais : il ne se lit que dans le
// livre de Jean-Marc Levy-Leblond. La fenetre l'affiche donc dans le jeu,
// avec un second onglet pour la reference du livre.
//
// Le poeme est reconstitue a partir des strophes du niveau 3, en retirant
// les marqueurs {{n|...}} : une seule copie du texte dans tout le code.
const STROPHES = LEVEL_3_PAGES.map(page => page.replace(/\{\{\d+\|([^}]+)\}\}/g, '$1'));

// Notice du catalogue general de la BnF, edition Bayard 2000 (189 p.).
const NOTICE_BNF = 'https://catalogue.bnf.fr/ark:/12148/cb375676641';

type Onglet = 'poeme' | 'fiche';

export const OeuvreModal: React.FC<OeuvreModalProps> = ({ isOpen, onClose }) => {
  const [onglet, setOnglet] = React.useState<Onglet>('poeme');
  const fermerRef = React.useRef<HTMLButtonElement>(null);

  // A l'ouverture : focus sur le bouton fermer, Echap pour sortir. A la
  // fermeture, le focus revient de lui-meme au bouton qui a ouvert la
  // fenetre, car c'est le dernier element actif avant elle.
  React.useEffect(() => {
    if (!isOpen) return;
    const avant = document.activeElement as HTMLElement | null;
    fermerRef.current?.focus();
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', touche);
    return () => {
      window.removeEventListener('keydown', touche);
      avant?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const classeOnglet = (actif: boolean) =>
    `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors border ${
      actif
        ? 'bg-space-accent/15 text-white border-space-accent/50'
        : 'text-gray-400 border-transparent hover:text-white hover:bg-white/5'
    }`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="oeuvre-titre"
        className="bg-space-800 border border-space-600 rounded-3xl shadow-2xl w-full max-w-2xl p-6 md:p-8 relative flex flex-col max-h-[88vh]"
        onClick={e => e.stopPropagation()}
      >
        <button
          ref={fermerRef}
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-5 pr-10 shrink-0">
          <h2 id="oeuvre-titre" className="titre-serif text-2xl md:text-3xl text-white">La Théorie que Pierre a bâtie</h2>
          <p className="text-space-gold text-sm font-medium mt-1">Jean-Marc Lévy-Leblond, Impasciences (2000)</p>
        </div>

        <div role="tablist" aria-label="L'œuvre" className="flex gap-2 mb-5 shrink-0">
          <button
            role="tab"
            id="onglet-poeme"
            aria-selected={onglet === 'poeme'}
            aria-controls="panneau-oeuvre"
            onClick={() => setOnglet('poeme')}
            className={classeOnglet(onglet === 'poeme')}
          >
            <ScrollText className="w-4 h-4" /> Le poème
          </button>
          <button
            role="tab"
            id="onglet-fiche"
            aria-selected={onglet === 'fiche'}
            aria-controls="panneau-oeuvre"
            onClick={() => setOnglet('fiche')}
            className={classeOnglet(onglet === 'fiche')}
          >
            <BookOpen className="w-4 h-4" /> La fiche du livre
          </button>
        </div>

        <div
          id="panneau-oeuvre"
          role="tabpanel"
          aria-labelledby={onglet === 'poeme' ? 'onglet-poeme' : 'onglet-fiche'}
          tabIndex={0}
          className="overflow-y-auto custom-scrollbar pr-2"
        >
          {onglet === 'poeme' ? (
            <div className="space-y-5 text-gray-200 leading-relaxed">
              {STROPHES.map((strophe, i) => (
                <p key={i} className="whitespace-pre-line">{strophe}</p>
              ))}
              <p className="pt-4 border-t border-white/10 text-sm text-gray-400">
                Jean-Marc Lévy-Leblond, <em>Impasciences</em>, Bayard, 2000, p. 35-36.
                D'après Frederick Winsor, <em>The Space Child's Mother Goose</em>, Simon &amp; Schuster, 1958.
              </p>
            </div>
          ) : (
            <div className="space-y-5 text-gray-300">
              <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-sm">
                <dt className="text-gray-500 uppercase tracking-wider text-xs pt-0.5">Auteur</dt>
                <dd className="text-white">Jean-Marc Lévy-Leblond, physicien et essayiste</dd>
                <dt className="text-gray-500 uppercase tracking-wider text-xs pt-0.5">Livre</dt>
                <dd className="text-white"><em>Impasciences</em> : chroniques, réflexions impertinentes et comptines mordantes</dd>
                <dt className="text-gray-500 uppercase tracking-wider text-xs pt-0.5">Édition</dt>
                <dd>Paris, Bayard, 2000, 189 p.</dd>
                <dt className="text-gray-500 uppercase tracking-wider text-xs pt-0.5">Pages</dt>
                <dd>35-36, section « Ouvrages »</dd>
                <dt className="text-gray-500 uppercase tracking-wider text-xs pt-0.5">ISBN</dt>
                <dd>2-227-13913-7</dd>
                <dt className="text-gray-500 uppercase tracking-wider text-xs pt-0.5">D'après</dt>
                <dd>Frederick Winsor, « This is the theory Jack built », <em>The Space Child's Mother Goose</em>, Simon &amp; Schuster, 1958</dd>
              </dl>
              <a
                href={NOTICE_BNF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-space-900 hover:bg-space-700 text-white text-sm font-bold rounded-lg border border-space-600 hover:border-space-accent transition-all"
              >
                Notice de la BnF
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
