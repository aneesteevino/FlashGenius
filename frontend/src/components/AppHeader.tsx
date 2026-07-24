import { Link } from "react-router-dom";

export default function AppHeader() {
  return (
    <header className="flex items-center justify-between px-5 py-4 sm:px-8">
      <Link to="/" className="flex items-baseline gap-1.5 select-none">
        <span className="font-display text-xl font-semibold tracking-tight text-text">
          Flash<span className="text-accent">Genius</span>
        </span>
      </Link>
    </header>
  );
}
