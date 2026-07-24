export type Difficulty = "easy" | "medium" | "hard";

export interface Flashcard {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct_answer: string;
  difficulty: Difficulty;
}

export interface StudySet {
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

/** One user answer captured during the quiz, used to build the score summary. */
export interface QuizAnswer {
  questionIndex: number;
  selectedOption: string;
  isCorrect: boolean;
}
