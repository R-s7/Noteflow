from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes import notes, health


app = FastAPI(
    title=settings.app_name,
    description="NoteFlow Notes Management API",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    notes.router,
    prefix="/api/v1",
)

app.include_router(
    health.router,
    prefix="/api/v1",
)


@app.get("/")
def root():
    return {
        "application": "NoteFlow",
        "message": "NoteFlow API is running",
    }