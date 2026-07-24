import { useNavigate, useLocation } from "react-router-dom";

const TABS = [
  { path: "/flashcards", label: "Flashcards" },
  { path: "/quiz", label: "Quiz" },
];

interface SegmentedNavProps {
  /** If set, shown as a confirm() prompt before navigating away from the current tab. */
  confirmLeaveMessage?: string;
}

export default function SegmentedNav({ confirmLeaveMessage }: SegmentedNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path: string) => {
    if (path === location.pathname) return;
    if (confirmLeaveMessage && !window.confirm(confirmLeaveMessage)) return;
    navigate(path);
  };

  return (
    <div className="mx-auto mb-6 flex w-full max-w-md rounded-full border border-border bg-surface p-1">
      {TABS.map((tab) => {
        const active = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => handleNavigate(tab.path)}
            className={`flex-1 rounded-full py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
              active ? "bg-accent text-bg" : "text-text-muted hover:text-text"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
