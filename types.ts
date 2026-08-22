
export interface GameItem {
  id: string;
  term: string;
  example: string;
  description: string; // The specific example text
  clue?: string; // Hard hint
}

export interface Match {
  termId: string;
  exampleId: string;
}

export interface Point {
  x: number;
  y: number;
}

export enum GameState {
  INTRO = 'INTRO',
  PLAYING = 'PLAYING',
  TRANSITION = 'TRANSITION', // Between Level 1 and 2
  VICTORY = 'VICTORY'
}

export interface GeminiResponse {
  text: string;
}

export interface Level1Progress {
  matches: Match[];
  shuffledOrder: GameItem[] | null;
  shuffledExamples: GameItem[] | null;
}

export interface Level2Progress {
  matches: Match[];
  shuffledOrder: GameItem[] | null;
  shuffledExamples: GameItem[] | null;
}

export interface Level3Progress {
  pageIndex: number;
  foundIds: Set<string>;
  shuffledItemOrder: GameItem[] | null;
}

// --- NEW QUIZ TYPES ---
export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TransitionQuiz {
  level: number; // Transition from Level X
  questions: QuizQuestion[];
}

// --- LEVEL 5 TYPES (LABORATORY) ---
export interface LabItem {
  id: string;
  term: string; // The Concept being tested
  situation: string; // CHANGED from proposedDefinition to situation
  isMatch: boolean; // True if the situation matches the term
  explanation: string; // Why it is true or false
}

export interface Level5Progress {
  currentIndex: number;
  score: number;
  judgedIds: string[]; // List of IDs already processed
}
