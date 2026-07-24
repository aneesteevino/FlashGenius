import type { StudySet } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.DEV ? "http://localhost:8000" : "");

export class GenerationError extends Error {}

/**
 * Sends the user's pasted notes to the backend, which fills the
 * [STUDY_NOTES] placeholder in the AI prompt and returns a validated
 * StudySet (10 flashcards + 5-question difficulty-tiered quiz).
 */
export async function generateStudySet(notes: string): Promise<StudySet> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes }),
    });
  } catch {
    throw new GenerationError("Can't reach the server. Check your connection and try again.");
  }

  if (!response.ok) {
    if (response.status === 422) {
      throw new GenerationError("Add a bit more detail to your notes before generating.");
    }
    throw new GenerationError("Couldn't generate a study set from these notes. Please try again.");
  }

  return (await response.json()) as StudySet;
}
