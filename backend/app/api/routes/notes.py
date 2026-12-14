import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.note import NoteCreate, NoteUpdate, NoteResponse
from app.services import note_service


router = APIRouter(
    prefix="/notes",
    tags=["Notes"],
)


@router.get("/", response_model=list[NoteResponse])
def list_notes(db: Session = Depends(get_db)):
    return note_service.get_notes(db)


@router.get("/{note_id}", response_model=NoteResponse)
def retrieve_note(
    note_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    note = note_service.get_note(db, note_id)

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found",
        )

    return note


@router.post(
    "/",
    response_model=NoteResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_note(
    data: NoteCreate,
    db: Session = Depends(get_db),
):
    return note_service.create_note(db, data)


@router.put("/{note_id}", response_model=NoteResponse)
def update_note(
    note_id: uuid.UUID,
    data: NoteUpdate,
    db: Session = Depends(get_db),
):
    note = note_service.update_note(db, note_id, data)

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found",
        )

    return note


@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(
    note_id: uuid.UUID,
    db: Session = Depends(get_db),
):
    deleted = note_service.delete_note(db, note_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Note not found",
        )