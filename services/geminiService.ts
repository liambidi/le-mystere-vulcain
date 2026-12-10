// --- VOIX (lecture du poème) ---
// Deux sources, dans cet ordre :
// 1. Des fichiers MP3 enregistrés à l'avance (voix ElevenLabs), rangés dans
//    public/audio/poeme/page-01.mp3 ... page-11.mp3. Voix réaliste, et la
//    vitesse peut changer en pleine lecture.
// 2. Si le fichier manque ou ne se lit pas : la synthèse vocale du navigateur
//    (Web Speech API), gratuite et sans réseau, mais plus robotique.

// Le lecteur audio en cours (null quand on ne lit pas de MP3).
let currentAudio: HTMLAudioElement | null = null;

// Chemin du fichier MP3 d'une page : 1 -> /audio/poeme/page-01.mp3
const poemAudioUrl = (pageNumber: number) =>
  `/audio/poeme/page-${String(pageNumber).padStart(2, "0")}.mp3`;

// Arrête le MP3 en cours, s'il y en a un.
const stopMp3 = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
};

// On mémorise le texte et la vitesse en cours pour pouvoir relancer
// la lecture si l'utilisateur change la vitesse pendant qu'on parle.
let currentText: string | null = null;
let currentSpeed = 1.0;

// Petit utilitaire : renvoie true si le navigateur sait parler.
const canSpeak = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;

// On essaie de choisir une voix française parmi celles du navigateur.
const pickFrenchVoice = (): SpeechSynthesisVoice | null => {
  if (!canSpeak()) return null;
  const voices = window.speechSynthesis.getVoices();
  // On préfère une voix "fr-FR", sinon n'importe quelle voix commençant par "fr".
  return (
    voices.find((v) => v.lang?.toLowerCase() === "fr-fr") ||
    voices.find((v) => v.lang?.toLowerCase().startsWith("fr")) ||
    null
  );
};

// Fonction interne qui lance réellement la lecture d'un texte.
const speak = (text: string, speed: number) => {
  if (!canSpeak()) return;
  // On coupe toute lecture précédente avant d'en démarrer une nouvelle.
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = speed; // 1.0 = normal, 1.5 et 2.0 = plus rapide
  const voice = pickFrenchVoice();
  if (voice) utterance.voice = voice;

  currentText = text;
  currentSpeed = speed;
  window.speechSynthesis.speak(utterance);
};

// Arrête toute lecture en cours (MP3 et voix du navigateur).
export const stopAudio = () => {
  stopMp3();
  currentText = null;
  if (canSpeak()) window.speechSynthesis.cancel();
};

// Change la vitesse.
// - MP3 : la vitesse change tout de suite, sans repartir du début.
// - Voix du navigateur : impossible en pleine phrase, donc on relance
//   le même texte depuis le début à la nouvelle vitesse.
export const setPlaybackRate = (speed: number) => {
  currentSpeed = speed;
  if (currentAudio) {
    currentAudio.playbackRate = speed;
    return;
  }
  if (currentText && canSpeak() && window.speechSynthesis.speaking) {
    speak(currentText, speed);
  }
};

// Plus besoin de précharger quoi que ce soit : la voix du navigateur est
// instantanée. On garde la fonction (vide) pour ne pas casser les imports.
export const preloadPoemAudio = (_text: string) => {
  /* no-op */
};

// Lit une page du poème à voix haute (appelée par le jeu).
// pageNumber (1 à 11) permet de trouver le MP3 ; sans lui, voix du navigateur.
export const playPoemAudio = async (text: string, speed: number = 1.0, pageNumber?: number) => {
  stopAudio();
  if (!pageNumber) {
    speak(text, speed);
    return;
  }

  const audio = new Audio(poemAudioUrl(pageNumber));
  audio.playbackRate = speed;
  audio.preservesPitch = true; // en accéléré, la voix garde son timbre
  currentAudio = audio;
  currentSpeed = speed;

  // Si le MP3 est absent ou illisible, on passe à la voix du navigateur.
  // Le drapeau évite de lancer la voix de secours deux fois.
  let fallbackDone = false;
  const fallback = () => {
    if (fallbackDone || currentAudio !== audio) return;
    fallbackDone = true;
    currentAudio = null;
    speak(text, currentSpeed);
  };
  audio.addEventListener("error", fallback);
  audio.addEventListener("ended", () => {
    if (currentAudio === audio) currentAudio = null;
  });

  try {
    await audio.play();
  } catch {
    fallback();
  }
};

// --- HISTORIEN IA ---
// Cette partie appelle toujours notre fonction serverless (le proxy),
// qui garde la clé Gemini secrète côté serveur.
export const fetchHistoricalInsight = async (topic: string, context: string): Promise<string> => {
  try {
    const res = await fetch("/.netlify/functions/insight", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, context }),
    });

    if (!res.ok) {
      return "Une erreur est survenue lors de la consultation des archives.";
    }

    const { text } = await res.json();
    return text || "Désolé, je n'ai pas pu récupérer l'information.";
  } catch (error) {
    console.error("Erreur proxy (insight):", error);
    return "Une erreur est survenue lors de la consultation des archives.";
  }
};
