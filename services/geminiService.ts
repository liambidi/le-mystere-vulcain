// --- VOIX (synthèse vocale) ---
// On utilise la synthèse vocale intégrée au navigateur (Web Speech API) :
// gratuite, sans clé, sans serveur, avec une voix française native.
// Aucun appel réseau, donc rien à protéger ici.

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

// Arrête toute lecture en cours.
export const stopAudio = () => {
  currentText = null;
  if (canSpeak()) window.speechSynthesis.cancel();
};

// Change la vitesse. La Web Speech API ne permet pas de changer la vitesse
// en plein milieu d'une phrase : si on est en train de lire, on relance
// le même texte depuis le début à la nouvelle vitesse.
export const setPlaybackRate = (speed: number) => {
  currentSpeed = speed;
  if (currentText && canSpeak() && window.speechSynthesis.speaking) {
    speak(currentText, speed);
  }
};

// Plus besoin de précharger quoi que ce soit : la voix du navigateur est
// instantanée. On garde la fonction (vide) pour ne pas casser les imports.
export const preloadPoemAudio = (_text: string) => {
  /* no-op */
};

// Lit un texte à voix haute (appelée par le jeu).
export const playPoemAudio = async (text: string, speed: number = 1.0) => {
  speak(text, speed);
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
