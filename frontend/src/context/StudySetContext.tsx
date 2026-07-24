import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { QuizAnswer, StudySet } from "../types";

interface StudySetContextValue {
  studySet: StudySet | null;
  setStudySet: (set: StudySet | null) => void;

  quizAnswers: QuizAnswer[];
  recordAnswer: (answer: QuizAnswer) => void;
  resetQuiz: () => void;

  reset: () => void;
}

const StudySetContext = createContext<StudySetContextValue | null>(null);

export function StudySetProvider({ children }: { children: ReactNode }) {
  const [studySet, setStudySetState] = useState<StudySet | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);

  const setStudySet = (set: StudySet | null) => {
    setStudySetState(set);
    setQuizAnswers([]);
  };

  const recordAnswer = (answer: QuizAnswer) => {
    setQuizAnswers((prev) => {
      const withoutExisting = prev.filter((a) => a.questionIndex !== answer.questionIndex);
      return [...withoutExisting, answer].sort((a, b) => a.questionIndex - b.questionIndex);
    });
  };

  const resetQuiz = () => setQuizAnswers([]);

  const reset = () => {
    setStudySetState(null);
    setQuizAnswers([]);
  };

  const value = useMemo(
    () => ({ studySet, setStudySet, quizAnswers, recordAnswer, resetQuiz, reset }),
    [studySet, quizAnswers]
  );

  return <StudySetContext.Provider value={value}>{children}</StudySetContext.Provider>;
}

export function useStudySet() {
  const ctx = useContext(StudySetContext);
  if (!ctx) throw new Error("useStudySet must be used within a StudySetProvider");
  return ctx;
}
