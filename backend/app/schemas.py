"""
Pydantic models that mirror the AI response JSON contract defined in the
FlashGenius technical blueprint. These are used both to validate what comes
back from the AI model and to define the API's response shape to the frontend.
"""

from typing import List, Literal
from pydantic import BaseModel, Field, field_validator


class NotesRequest(BaseModel):
    """Payload the frontend sends when the user taps Generate."""

    notes: str = Field(..., min_length=40, description="Raw study notes pasted by the user")

    @field_validator("notes")
    @classmethod
    def notes_must_have_content(cls, value: str) -> str:
        stripped = value.strip()
        if len(stripped) < 40:
            raise ValueError("Notes are too short to generate meaningful flashcards.")
        return stripped


class Flashcard(BaseModel):
    question: str
    answer: str


class QuizQuestion(BaseModel):
    question: str
    options: List[str] = Field(..., min_length=4, max_length=4)
    correct_answer: str
    difficulty: Literal["easy", "medium", "hard"]

    @field_validator("correct_answer")
    @classmethod
    def correct_answer_in_options(cls, value: str, info) -> str:
        options = info.data.get("options")
        if options is not None and value not in options:
            raise ValueError("correct_answer must exactly match one of the options.")
        return value


class StudySet(BaseModel):
    """The full generated set: exactly 10 flashcards + a 5-question quiz."""

    flashcards: List[Flashcard] = Field(..., min_length=10, max_length=10)
    quiz: List[QuizQuestion] = Field(..., min_length=5, max_length=5)
