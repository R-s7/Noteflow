import uuid

from sqlalchemy.orm import Session

from app.models.note import Note
from app.schemas.note import NoteCreate, NoteUpdate


def get_notes(db: Session):
    return (
        db.query(Note)
        .order_by(Note.updated_at.desc())
        .all()
    )


def get_note(db: Session, note_id: uuid.UUID):
    return db.query(Note).filter(
        Note.id == note_id
    ).first()


def create_note(db: Session, data: NoteCreate):
    note = Note(**data.model_dump())

    db.add(note)
    db.commit()
    db.refresh(note)

    return note


def update_note(
    db: Session,
    note_id: uuid.UUID,
    data: NoteUpdate,
):
    note = get_note(db, note_id)

    if not note:
        return None

    for field, value in data.model_dump().items():
        setattr(note, field, value)

    db.commit()
    db.refresh(note)

    return note


def delete_note(db: Session, note_id: uuid.UUID):
    note = get_note(db, note_id)

    if not note:
        return False

    db.delete(note)
    db.commit()

    return True