import { Navigate, useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import ScoreSummary from "../components/ScoreSummary";
import { useStudySet } from "../context/StudySetContext";

export default function ScorePage() {
  const navigate = useNavigate();
  const { studySet, quizAnswers, reset, resetQuiz } = useStudySet();

  if (!studySet || quizAnswers.length < studySet.quiz.length) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8">
        <ScoreSummary
          questions={studySet.quiz}
          answers={quizAnswers}
          onGenerateNew={() => {
            reset();
            navigate("/");
          }}
          onReviewFlashcards={() => {
            resetQuiz();
            navigate("/flashcards");
          }}
        />
      </main>
    </div>
  );
}
