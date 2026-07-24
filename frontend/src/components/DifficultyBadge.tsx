import type { Difficulty } from "../types";

const LABEL: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

// Tonal variants of the single accent hue rather than traffic-light colors,
// to stay consistent with the restrained, minimal palette.
const STYLES: Record<Difficulty, string> = {
  easy: "text-success border-success/30 bg-success-bg",
  medium: "text-accent border-accent/30 bg-accent/10",
  hard: "text-error border-error/30 bg-error-bg",
};

export default function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${STYLES[difficulty]}`}
    >
      {LABEL[difficulty]}
    </span>
  );
}
