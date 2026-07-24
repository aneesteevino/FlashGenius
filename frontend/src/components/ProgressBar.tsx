interface ProgressBarProps {
  current: number; // 1-indexed
  total: number;
  label: string; // e.g. "Card" or "Question"
}

export default function ProgressBar({ current, total, label }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-baseline justify-between font-mono text-xs text-text-muted">
        <span>
          {label} {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="flex gap-1" role="progressbar" aria-valuenow={current} aria-valuemin={1} aria-valuemax={total}>
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < current ? "bg-accent" : "bg-surface-raised"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
