# FlashGenius

Paste your notes → get 10 flashcards and a 5-question, difficulty-tiered quiz. Dark mode, mobile-first, minimal.

## Structure

```
flashgenius/
├── backend/          FastAPI service — owns the AI prompt + response validation
│   └── app/
│       ├── main.py            App entrypoint, CORS
│       ├── config.py          Env-based settings
│       ├── schemas.py         Pydantic models (mirrors the JSON contract)
│       ├── routers/generate.py    POST /api/generate
│       └── services/ai_service.py  Prompt template + Anthropic API call + validation/retry
└── frontend/          React + TypeScript + Tailwind v4 (Vite)
    └── src/
        ├── pages/          LandingPage, FlashcardsPage, QuizPage, ScorePage
        ├── components/     AppHeader, NotesInputForm, FlashcardDeck, Flashcard,
        │                   QuizContainer, QuizQuestionCard, DifficultyBadge,
        │                   ProgressBar, ScoreSummary, ErrorBanner, SegmentedNav
        ├── context/        StudySetContext — shares the generated set + quiz answers
        │                   across pages
        ├── api/client.ts   Calls the backend's /api/generate endpoint
        └── types.ts        TypeScript types mirroring the AI JSON contract
```

## Running it locally

### 1. Backend

```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # then paste your ANTHROPIC_API_KEY into .env
uvicorn app.main:app --reload --port 8000
```

Health check: `GET http://localhost:8000/health`

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env        # defaults to http://localhost:8000, adjust if needed
npm run dev
```

Open `http://localhost:5173`.

## How a request flows

1. User pastes notes on the **Landing Page** and taps **Generate**.
2. Frontend POSTs `{ notes }` to `POST /api/generate`.
3. `AIService` substitutes the notes into the fixed prompt template and calls the Anthropic API.
4. The response is parsed as JSON and validated against the `StudySet` schema (exactly 10 flashcards, exactly 5 quiz questions, `correct_answer` must be one of `options`, `difficulty` must be `easy | medium | hard`). Invalid responses are retried up to `MAX_AI_RETRIES` times.
5. The validated `StudySet` is returned to the frontend and stored in `StudySetContext`, then the user is routed to the **Flashcards Screen**.
6. From there the user can move freely between **Flashcards** and **Quiz** via the segmented tab control, finish the quiz to reach the **Score Page**, and either generate a new set or go back to review the flashcards.

## Design tokens (for reference)

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#14161C` | Page background |
| `--color-surface` | `#1D2029` | Cards |
| `--color-accent` | `#E8B94B` | CTAs, active states, progress |
| `--font-display` | Fraunces | Headlines, flashcard text |
| `--font-body` | Inter | Body copy |
| `--font-mono` | IBM Plex Mono | Counters, difficulty tags, corner index numbers |

Signature interaction: flashcards are styled like physical index cards (accent tab, monospace corner numbering) and flip on tap via a CSS 3D transform.

## Notes for extending this

- No persistence yet — refreshing mid-session loses the current set (matches the blueprint's scope; `History / Saved Sets` page was listed as a future page in the technical blueprint but out of scope here).
- `MAX_AI_RETRIES` in `backend/.env` controls how many times a malformed AI response is retried before the API returns a 502 to the frontend.
- All copy in empty/error states lives inline in the relevant component — search for `ErrorBanner` usage to adjust tone.
