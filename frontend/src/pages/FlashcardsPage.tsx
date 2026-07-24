import { Navigate, useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import FlashcardDeck from "../components/FlashcardDeck";
import SegmentedNav from "../components/SegmentedNav";
import { useStudySet } from "../context/StudySetContext";

export default function FlashcardsPage() {
  const navigate = useNavigate();
  const { studySet } = useStudySet();

  if (!studySet) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col px-5 py-6 sm:px-8">
        <SegmentedNav />
        <FlashcardDeck cards={studySet.flashcards} onStartQuiz={() => navigate("/quiz")} />
      </main>
    </div>
  );
}
