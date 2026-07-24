"""
AIService is the single place that knows how to talk to the AI model.
It owns the exact prompt template from the FlashGenius blueprint (Step 1),
sends the user's notes to the model, and hands back a validated StudySet.
"""

import json
import re

from google import genai
from google.genai import types
from google.genai.errors import APIError
from pydantic import ValidationError

from app.config import get_settings
from app.schemas import StudySet

# ---------------------------------------------------------------------------
# This is the exact prompt from the FlashGenius technical blueprint (Step 1).
# [STUDY_NOTES] is substituted at request time with the user's pasted notes.
# ---------------------------------------------------------------------------
PROMPT_TEMPLATE = """You are an expert study-material generator. Your task is to read the study notes provided below and generate exam-preparation content strictly based on their content.

STUDY NOTES:
\"\"\"
{study_notes}
\"\"\"

Generate the following:

1. FLASHCARDS: Create exactly 10 flashcards. Each flashcard must have a clear, concise "question" and a corresponding accurate "answer" derived directly from the study notes.

2. QUIZ: Create exactly 5 multiple-choice questions (MCQs) based on the study notes. Each question must have exactly 4 answer options, with only one correct answer. The 5 questions must be distributed across three difficulty levels as follows:
   - 2 questions at "easy" difficulty (direct recall of facts)
   - 2 questions at "medium" difficulty (requires some understanding/application)
   - 1 question at "hard" difficulty (requires synthesis, comparison, or deeper reasoning)

Rules:
- Base all content strictly on the provided study notes. Do not introduce outside information.
- Do not repeat the same fact across multiple flashcards or quiz questions.
- Ensure the "correct_answer" value exactly matches one of the strings in "options".
- Ensure difficulty labels are lowercase and exactly one of: "easy", "medium", "hard".
- Output ONLY valid JSON. Do not include any explanatory text, markdown formatting, code fences, or commentary before or after the JSON.
- The JSON must strictly follow the schema below with no additional or missing keys.

Return the result in this exact JSON format:
{{
  "flashcards": [
    {{ "question": "string", "answer": "string" }}
  ],
  "quiz": [
    {{
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correct_answer": "string",
      "difficulty": "easy | medium | hard"
    }}
  ]
}}"""


class AIGenerationError(Exception):
    """Raised when the AI model fails to produce a valid StudySet after retries."""


def _strip_code_fences(text: str) -> str:
    """Defensive cleanup in case the model wraps JSON in ```json fences anyway."""
    cleaned = text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return cleaned.strip()


class AIService:
    def __init__(self) -> None:
        settings = get_settings()
        self._client = genai.Client(api_key=settings.gemini_api_key)
        self._model = settings.gemini_model
        self._max_retries = settings.max_ai_retries

    def build_prompt(self, study_notes: str) -> str:
        return PROMPT_TEMPLATE.format(study_notes=study_notes)

    def generate_study_set(self, study_notes: str) -> StudySet:
        prompt = self.build_prompt(study_notes)
        last_error: Exception | None = None

        for attempt in range(self._max_retries + 1):
            try:
                response = self._client.models.generate_content(
                    model=self._model,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json",
                        response_schema=StudySet,
                    ),
                )
                
                # google-genai automatically parses the schema into the Pydantic model
                if response.parsed:
                    return response.parsed
                
                if response.text:
                    cleaned = _strip_code_fences(response.text)
                    parsed = json.loads(cleaned)
                    return StudySet.model_validate(parsed)
                
                raise AIGenerationError("Empty response from AI model")

            except (json.JSONDecodeError, ValidationError) as exc:
                last_error = exc
                continue
            except APIError as exc:
                last_error = exc
                continue
            except Exception as exc:
                last_error = exc
                continue

        raise AIGenerationError(
            f"AI model failed to produce a valid study set after "
            f"{self._max_retries + 1} attempt(s): {last_error}"
        )


def get_ai_service() -> AIService:
    return AIService()
