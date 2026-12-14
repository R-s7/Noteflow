import uuid

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class NoteCreate(BaseModel):
    title: str = Field(default="Untitled", max_length=255)
    content: str = ""
    pinned: bool = False
    archived: bool = False


class NoteUpdate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    content: str
    pinned: bool
    archived: bool


class NoteResponse(BaseModel):
    id: uuid.UUID
    title: str
    content: str
    pinned: bool
    archived: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)