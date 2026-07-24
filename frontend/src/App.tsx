import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudySetProvider } from "./context/StudySetContext";
import LandingPage from "./pages/LandingPage";
import FlashcardsPage from "./pages/FlashcardsPage";
import QuizPage from "./pages/QuizPage";
import ScorePage from "./pages/ScorePage";

export default function App() {
  return (
    <StudySetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/score" element={<ScorePage />} />
        </Routes>
      </BrowserRouter>
    </StudySetProvider>
  );
}
