import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateStudySet, GenerationError } from "../api/client";
import AppHeader from "../components/AppHeader";
import ErrorBanner from "../components/ErrorBanner";
import NotesInputForm from "../components/NotesInputForm";
import { useStudySet } from "../context/StudySetContext";

export default function LandingPage() {
  const navigate = useNavigate();
  const { setStudySet } = useStudySet();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (notes: string) => {
    setError(null);
    setIsGenerating(true);
    try {
      const studySet = await generateStudySet(notes);
      setStudySet(studySet);
      navigate("/flashcards");
    } catch (err) {
      const message = err instanceof GenerationError ? err.message : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-semibold leading-tight text-text sm:text-4xl">
              Turn your notes into a study set
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Paste your notes below. Get 10 flashcards and a 5-question quiz, generated in
              seconds.
            </p>
          </div>

          {error && (
            <div className="mb-4">
              <ErrorBanner message={error} onDismiss={() => setError(null)} />
            </div>
          )}

          <NotesInputForm onSubmit={handleSubmit} isGenerating={isGenerating} />
        </div>
      </main>
    </div>
  );
}
