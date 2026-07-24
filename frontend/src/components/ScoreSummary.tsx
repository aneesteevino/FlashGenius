import { useState } from "react";
import type { Difficulty, QuizAnswer, QuizQuestion } from "../types";
import DifficultyBadge from "./DifficultyBadge";

interface ScoreSummaryProps {
  questions: QuizQuestion[];
  answers: QuizAnswer[];
  onGenerateNew: () => void;
  onReviewFlashcards: () => void;
}

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export default function ScoreSummary({
  questions,
  answers,
  onGenerateNew,
  onReviewFlashcards,
}: ScoreSummaryProps) {
  const [showReview, setShowReview] = useState(false);

  const total = questions.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const percentage = Math.round((correctCount / total) * 100);

  const breakdown = DIFFICULTIES.map((level) => {
    const indices = questions
      .map((q, i) => ({ q, i }))
      .filter(({ q }) => q.difficulty === level)
      .map(({ i }) => i);
    const correctInLevel = indices.filter(
      (i) => answers.find((a) => a.questionIndex === i)?.isCorrect
    ).length;
    return { level, correct: correctInLevel, total: indices.length };
  }).filter((b) => b.total > 0);

  const missed = answers
    .filter((a) => !a.isCorrect)
    .map((a) => ({ answer: a, question: questions[a.questionIndex] }));

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8">
      <div className="rounded-2xl border border-border bg-surface px-6 py-10 text-center">
        <p className="mb-1 font-mono text-xs uppercase tracking-widest text-text-muted">
          Your score
        </p>
        <p className="font-display text-5xl font-semibold text-text">
          {correctCount}
          <span className="text-text-muted">/{total}</span>
        </p>
        <p className="mt-1 font-mono text-sm text-accent">{percentage}%</p>
      </div>

      {breakdown.length > 1 && (
        <div className="flex flex-col gap-2.5 rounded-2xl border border-border bg-surface p-5">
          {breakdown.map(({ level, correct, total: levelTotal }) => (
            <div key={level} className="flex items-center justify-between">
              <DifficultyBadge difficulty={level} />
              <span className="font-mono text-sm text-text-muted">
                {correct}/{levelTotal}
              </span>
            </div>
          ))}
        </div>
      )}

      {missed.length > 0 && (
        <div>
          <button
            onClick={() => setShowReview((s) => !s)}
            className="w-full rounded-xl border border-border py-2.5 text-sm text-text-muted transition-colors hover:border-accent/40 hover:text-text"
          >
            {showReview ? "Hide" : "Review"} incorrect answers ({missed.length})
          </button>

          {showReview && (
            <div className="mt-3 flex flex-col gap-3">
              {missed.map(({ answer, question }) => (
                <div key={answer.questionIndex} className="rounded-xl border border-border bg-surface p-4">
                  <p className="mb-2 text-sm text-text">{question.question}</p>
                  <p className="text-xs text-error">Your answer: {answer.selectedOption}</p>
                  <p className="text-xs text-success">Correct answer: {question.correct_answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <button
          onClick={onGenerateNew}
          className="w-full rounded-xl bg-accent py-3 text-center font-medium text-bg transition-colors hover:bg-accent-dim"
        >
          Generate new set
        </button>
        <button
          onClick={onReviewFlashcards}
          className="w-full rounded-xl border border-border py-3 text-center font-medium text-text-muted transition-colors hover:border-accent/40 hover:text-text"
        >
          Review flashcards
        </button>
      </div>
    </div>
  );
}
