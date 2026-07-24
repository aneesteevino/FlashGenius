import { useState } from "react";
import type { QuizAnswer, QuizQuestion } from "../types";
import ProgressBar from "./ProgressBar";
import QuizQuestionCard from "./QuizQuestionCard";

interface QuizContainerProps {
  questions: QuizQuestion[];
  onAnswer: (answer: QuizAnswer) => void;
  onFinish: () => void;
}

export default function QuizContainer({ questions, onAnswer, onFinish }: QuizContainerProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const total = questions.length;
  const question = questions[index];
  const isLast = index === total - 1;

  const handleSelect = (option: string) => {
    if (selected !== null) return;
    setSelected(option);
    onAnswer({
      questionIndex: index,
      selectedOption: option,
      isCorrect: option === question.correct_answer,
    });
  };

  const handleNext = () => {
    if (isLast) {
      onFinish();
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <ProgressBar current={index + 1} total={total} label="Question" />

      <QuizQuestionCard question={question} selectedOption={selected} onSelect={handleSelect} />

      <button
        onClick={handleNext}
        disabled={selected === null}
        className="w-full rounded-xl bg-accent py-3 text-center font-medium text-bg transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-30"
      >
        {isLast ? "See results" : "Next question →"}
      </button>
    </div>
  );
}
