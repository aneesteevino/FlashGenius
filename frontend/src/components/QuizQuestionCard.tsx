import type { QuizQuestion } from "../types";
import DifficultyBadge from "./DifficultyBadge";

interface QuizQuestionCardProps {
  question: QuizQuestion;
  selectedOption: string | null;
  onSelect: (option: string) => void;
}

export default function QuizQuestionCard({ question, selectedOption, onSelect }: QuizQuestionCardProps) {
  const hasAnswered = selectedOption !== null;

  const optionState = (option: string) => {
    if (!hasAnswered) return "idle";
    if (option === question.correct_answer) return "correct";
    if (option === selectedOption) return "incorrect";
    return "muted";
  };

  const optionClasses: Record<string, string> = {
    idle: "border-border bg-surface hover:border-accent/40 hover:bg-surface-raised",
    correct: "border-success/50 bg-success-bg text-success",
    incorrect: "border-error/50 bg-error-bg text-error",
    muted: "border-border bg-surface opacity-50",
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center justify-between">
        <DifficultyBadge difficulty={question.difficulty} />
      </div>

      <p className="mb-6 font-display text-lg font-medium leading-snug text-text sm:text-xl">
        {question.question}
      </p>

      <div className="flex flex-col gap-2.5" role="radiogroup" aria-label={question.question}>
        {question.options.map((option) => {
          const state = optionState(option);
          return (
            <button
              key={option}
              role="radio"
              aria-checked={selectedOption === option}
              disabled={hasAnswered}
              onClick={() => onSelect(option)}
              className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${optionClasses[state]}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <p className={`mt-4 text-sm ${selectedOption === question.correct_answer ? "text-success" : "text-error"}`}>
          {selectedOption === question.correct_answer
            ? "Correct."
            : `Not quite — the correct answer is "${question.correct_answer}".`}
        </p>
      )}
    </div>
  );
}
