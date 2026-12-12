import * as React from 'react';
import { useId, useState } from 'react';
import { ArrowRight, Info, Play, ScrollText, Sparkles } from 'lucide-react';
import { LEVEL_4_VIDEO_URL, LEVEL_4_TRANSCRIPT, LEVEL_INSTRUCTIONS, LEVEL_PEDAGOGY } from '../constants';
import './Level4.css';

interface Level4Props {
  onComplete: () => void;
}

const instructions = LEVEL_INSTRUCTIONS[4];
const pedagogy = LEVEL_PEDAGOGY[4];
const transcriptParagraphs = LEVEL_4_TRANSCRIPT.split('\n').filter(paragraph => paragraph.trim());
const videoTitle = 'Pour commencer : le cycle de la science';
const videoId = new URL(LEVEL_4_VIDEO_URL).searchParams.get('v');
const poster = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
const player = `https://www.youtube-nocookie.com/embed/${videoId}`
  + '?autoplay=1&rel=0&modestbranding=1&hl=fr&cc_lang_pref=fr';

export const Level4: React.FC<Level4Props> = ({ onComplete }) => {
  const [showTranscript, setShowTranscript] = useState(false);
  const [playerStarted, setPlayerStarted] = useState(false);
  const transcriptId = useId();

  return (
    <div className="video-stage">
      <div className="video-stage__screen">
        {playerStarted ? (
          <iframe
            src={player}
            title={videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-stage__launch"
            onClick={() => setPlayerStarted(true)}
            aria-label="Lancer la vidéo d'ouverture"
          >
            <img
              className="video-stage__poster"
              src={poster}
              alt=""
              onError={event => { event.currentTarget.hidden = true; }}
            />
            <span className="video-stage__launch-content">
              <span className="video-stage__play-icon">
                <Play aria-hidden="true" size={30} fill="currentColor" />
              </span>
              <span className="video-stage__video-title titre-serif">{videoTitle}</span>
              <span className="video-stage__video-help">La vidéo se lance ici même, sans quitter la page.</span>
            </span>
          </button>
        )}
      </div>

      <p className="video-stage__notice">
        <Info aria-hidden="true" size={15} />
        <span>Cette vidéo a été générée par une intelligence artificielle.</span>
      </p>

      <section className="video-stage__notes">
        <div>
          <h2 className="titre-serif">{instructions.title}</h2>
          <p>{instructions.text}</p>
          <p className="video-stage__tip titre-serif">{instructions.tip}</p>
        </div>
        <div className="video-stage__comparison">
          <h3>Comparaison abstrait / concret</h3>
          <p>{pedagogy.comparison}</p>
        </div>
      </section>

      <div className="video-stage__actions">
        <button
          type="button"
          aria-expanded={showTranscript}
          aria-controls={transcriptId}
          onClick={() => setShowTranscript(open => !open)}
        >
          <ScrollText aria-hidden="true" size={18} />
          {showTranscript ? "Masquer la transcription" : "Lire la transcription"}
        </button>
        <button type="button" className="video-stage__next" onClick={onComplete}>
          Passer au poème
          <ArrowRight aria-hidden="true" size={18} />
        </button>
      </div>

      <section
        id={transcriptId}
        aria-labelledby={`${transcriptId}-titre`}
        hidden={!showTranscript}
        tabIndex={0}
        className="video-stage__transcript"
      >
        <h3 id={`${transcriptId}-titre`}>
          <Sparkles aria-hidden="true" size={18} />
          La Synthèse (NotebookLM)
        </h3>
        {transcriptParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>
    </div>
  );
};
