import { useState } from "react";

interface FlashcardProps {
  question: string;
  answer: string;
  index: number;
  total: number;
}

export default function Flashcard({ question, answer, index, total }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-scene mx-auto aspect-[4/3] w-full max-w-md">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Show question" : "Show answer"}
        className={`flip-card relative h-full w-full text-left ${flipped ? "is-flipped" : ""}`}
      >
        {/* Front: question */}
        <div className="flip-face absolute inset-0 flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-black/20">
          <span className="h-1 w-10 rounded-full bg-accent" aria-hidden />
          <div className="flex flex-1 items-center justify-center px-2 text-center">
            <p className="font-display text-xl font-medium leading-snug text-text sm:text-2xl">
              {question}
            </p>
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
            <span>QUESTION</span>
            <span>
              {String(index).padStart(2, "0")}/{String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Back: answer */}
        <div className="flip-face flip-face-back absolute inset-0 flex flex-col rounded-2xl border border-accent/40 bg-surface-raised p-6 shadow-lg shadow-black/20">
          <span className="h-1 w-10 rounded-full bg-accent" aria-hidden />
          <div className="flex flex-1 items-center justify-center px-2 text-center">
            <p className="font-body text-lg leading-relaxed text-text">{answer}</p>
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
            <span>ANSWER</span>
            <span>
              {String(index).padStart(2, "0")}/{String(total).padStart(2, "0")}
            </span>
          </div>
        </div>
      </button>
      <p className="mt-3 text-center text-xs text-text-muted">Tap the card to flip it</p>
    </div>
  );
}
