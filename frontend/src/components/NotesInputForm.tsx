import { useState } from "react";

const MIN_LENGTH = 40;

interface NotesInputFormProps {
  onSubmit: (notes: string) => void;
  isGenerating: boolean;
}

export default function NotesInputForm({ onSubmit, isGenerating }: NotesInputFormProps) {
  const [notes, setNotes] = useState("");
  const canGenerate = notes.trim().length >= MIN_LENGTH && !isGenerating;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your notes here..."
          rows={10}
          disabled={isGenerating}
          className="w-full resize-none rounded-2xl border border-border bg-surface p-5 text-base leading-relaxed text-text placeholder:text-text-muted/60 focus:border-accent/50 disabled:opacity-60"
        />
        <span className="absolute bottom-4 right-5 font-mono text-xs text-text-muted">
          {notes.trim().length < MIN_LENGTH
            ? `${notes.trim().length}/${MIN_LENGTH}`
            : `${notes.trim().length} chars`}
        </span>
      </div>

      <button
        onClick={() => onSubmit(notes.trim())}
        disabled={!canGenerate}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 font-medium text-bg transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-30"
      >
        {isGenerating ? (
          <>
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg"
              aria-hidden
            />
            Generating…
          </>
        ) : (
          "Generate"
        )}
      </button>
    </div>
  );
}
