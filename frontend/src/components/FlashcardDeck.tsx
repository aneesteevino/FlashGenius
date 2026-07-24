import { useRef, useState } from "react";
import type { Flashcard as FlashcardType } from "../types";
import Flashcard from "./Flashcard";
import ProgressBar from "./ProgressBar";

interface FlashcardDeckProps {
  cards: FlashcardType[];
  onStartQuiz: () => void;
}

const SWIPE_THRESHOLD = 50;

export default function FlashcardDeck({ cards, onStartQuiz }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [viewedAll, setViewedAll] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = cards.length;
  const current = cards[index];

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    setIndex(clamped);
    if (clamped === total - 1) setViewedAll(true);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > SWIPE_THRESHOLD) {
      if (delta < 0) goTo(index + 1);
      else goTo(index - 1);
    }
    touchStartX.current = null;
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <ProgressBar current={index + 1} total={total} label="Card" />

      <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <Flashcard
          key={index}
          question={current.question}
          answer={current.answer}
          index={index + 1}
          total={total}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="rounded-lg border border-border px-4 py-2 text-sm text-text-muted transition-colors hover:border-accent/40 hover:text-text disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Prev
        </button>
        <button
          onClick={() => goTo(index + 1)}
          disabled={index === total - 1}
          className="rounded-lg border border-border px-4 py-2 text-sm text-text-muted transition-colors hover:border-accent/40 hover:text-text disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next →
        </button>
      </div>

      <button
        onClick={onStartQuiz}
        className={`w-full rounded-xl py-3 text-center font-medium transition-all ${
          viewedAll
            ? "bg-accent text-bg hover:bg-accent-dim"
            : "border border-border text-text-muted hover:border-accent/40 hover:text-text"
        }`}
      >
        Start quiz
      </button>
    </div>
  );
}
