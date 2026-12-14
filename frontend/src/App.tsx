import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";

import { notesApi } from "./services/api";
import type { Note } from "./types/note";

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [activeFilter, setActiveFilter] =
    useState("All Notes");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load notes from PostgreSQL through FastAPI.
  async function loadNotes() {
    try {
      setLoading(true);
      setError("");

      const data = await notesApi.getAll();

      setNotes(data);

      setSelectedId((current) =>
        data.some((note) => note.id === current)
          ? current
          : data[0]?.id ?? null
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load notes."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNotes();
  }, []);

  const selectedNote = notes.find(
    (note) => note.id === selectedId
  );

  // Create a note in PostgreSQL.
  async function createNote() {
    try {
      setError("");

      const newNote = await notesApi.create({
        title: "Untitled",
        content: "",
        pinned: false,
        archived: false,
      });

      setNotes((previous) => [newNote, ...previous]);
      setSelectedId(newNote.id);
      setActiveFilter("All Notes");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Creation failed."
      );
    }
  }

  // Update local state while the user edits.
  function updateNote(updatedNote: Note) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === updatedNote.id
          ? updatedNote
          : note
      )
    );
  }

  // Explicitly save edited content.
  async function saveNote(note: Note) {
    try {
      setError("");

      const saved = await notesApi.update(note.id, {
        title: note.title,
        content: note.content,
        pinned: note.pinned,
        archived: note.archived,
      });

      setNotes((previous) =>
        previous.map((item) =>
          item.id === saved.id ? saved : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Save failed."
      );
    }
  }

  async function deleteNote(id: string) {
    try {
      setError("");

      await notesApi.delete(id);

      setNotes((previous) =>
        previous.filter((note) => note.id !== id)
      );

      if (selectedId === id) {
        setSelectedId(null);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete failed."
      );
    }
  }

  async function togglePin(id: string) {
    const note = notes.find((item) => item.id === id);
    if (!note) return;

    try {
      const saved = await notesApi.update(id, {
        title: note.title,
        content: note.content,
        pinned: !note.pinned,
        archived: note.archived,
      });

      setNotes((previous) =>
        previous.map((item) =>
          item.id === id ? saved : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Update failed."
      );
    }
  }

  async function toggleArchive(id: string) {
    const note = notes.find((item) => item.id === id);
    if (!note) return;

    try {
      const saved = await notesApi.update(id, {
        title: note.title,
        content: note.content,
        pinned: note.pinned,
        archived: !note.archived,
      });

      setNotes((previous) =>
        previous.map((item) =>
          item.id === id ? saved : item
        )
      );

      setSelectedId(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Update failed."
      );
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#0d0d0f]">

      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onCreateNote={createNote}
      />

      {loading ? (
        <main className="flex flex-1 items-center justify-center text-[#92929b]">
          Loading your notes...
        </main>
      ) : (
        <>
          <NotesList
            notes={notes}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onCreate={createNote}
            activeFilter={activeFilter}
          />

          <NoteEditor
            note={selectedNote}
            onChange={updateNote}
            onSave={saveNote}
            onDelete={deleteNote}
            onTogglePin={togglePin}
            onToggleArchive={toggleArchive}
          />
        </>
      )}

      {error && (
        <div
          role="alert"
          className="fixed bottom-5 right-5 max-w-sm rounded-lg border border-red-900 bg-[#241416] px-4 py-3 text-sm text-red-300"
        >
          {error}
          <button
            onClick={() => setError("")}
            className="ml-3 underline"
          >
            Dismiss
          </button>
        </div>
      )}

    </div>
  );
}