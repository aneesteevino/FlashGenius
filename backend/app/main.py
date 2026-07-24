from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import generate

settings = get_settings()

app = FastAPI(
    title="FlashGenius API",
    description="Turns pasted study notes into flashcards and a difficulty-tiered quiz.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(generate.router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
