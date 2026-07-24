from fastapi import APIRouter, HTTPException

from app.schemas import NotesRequest, StudySet
from app.services.ai_service import AIGenerationError, get_ai_service

router = APIRouter(prefix="/api", tags=["generate"])


@router.post("/generate", response_model=StudySet)
def generate_study_set(payload: NotesRequest) -> StudySet:
    """
    Receives raw study notes from the Landing Page, sends them to the AI
    model via AIService, and returns a validated set of 10 flashcards +
    a 5-question difficulty-tiered quiz.
    """
    ai_service = get_ai_service()
    try:
        return ai_service.generate_study_set(payload.notes)
    except AIGenerationError as exc:
        raise HTTPException(
            status_code=502,
            detail="Couldn't generate a study set from these notes. Please try again.",
        ) from exc
