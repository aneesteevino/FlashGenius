import { Navigate, useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import QuizContainer from "../components/QuizContainer";
import SegmentedNav from "../components/SegmentedNav";
import { useStudySet } from "../context/StudySetContext";

export default function QuizPage() {
  const navigate = useNavigate();
  const { studySet, quizAnswers, recordAnswer } = useStudySet();

  if (!studySet) return <Navigate to="/" replace />;

  const quizInProgress = quizAnswers.length > 0 && quizAnswers.length < studySet.quiz.length;

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col px-5 py-6 sm:px-8">
        <SegmentedNav
          confirmLeaveMessage={
            quizInProgress ? "Leave quiz? Your progress won't be saved." : undefined
          }
        />
        <QuizContainer
          questions={studySet.quiz}
          onAnswer={recordAnswer}
          onFinish={() => navigate("/score")}
        />
      </main>
    </div>
  );
}
