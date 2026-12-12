import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";
import type { Note } from "./types/note";

const initialNotes: Note[] = [
  {
    id: "1",
    title: "Welcome to NoteFlow",
    content:
      "Welcome to your personal knowledge space.\n\nStart capturing your thoughts, ideas and knowledge here.\n\nThis is where your learning journey begins.",
    updatedAt: "Today",
    pinned: true,
    archived: false,
  },
  {
    id: "2",
    title: "Learning Full Stack",
    content:
      "Frontend:\n- React\n- TypeScript\n- Tailwind CSS\n\nBackend:\n- FastAPI\n- Python\n\nInfrastructure:\n- Docker\n- GitHub Actions",
    updatedAt: "Yesterday",
    pinned: false,
    archived: false,
  },
  {
    id: "3",
    title: "Project Ideas",
    content:
      "Build useful software.\nUnderstand system architecture.\nExplore AI integrations.",
    updatedAt: "Yesterday",
    pinned: false,
    archived: false,
  },
];

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const savedNotes = localStorage.getItem("noteflow:notes");

      return savedNotes
        ? (JSON.parse(savedNotes) as Note[])
        : initialNotes;
    } catch {
      return initialNotes;
    }
  });

  const [selectedId, setSelectedId] = useState<string | null>(
    () => notes[0]?.id ?? null
  );

  const [activeFilter, setActiveFilter] = useState("All Notes");

  const selectedNote = notes.find(
    (note) => note.id === selectedId
  );

  useEffect(() => {
    localStorage.setItem(
      "noteflow:notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  function createNote() {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "",
      content: "",
      updatedAt: "Just now",
      pinned: false,
      archived: false,
    };

    setNotes((previous) => [newNote, ...previous]);
    setSelectedId(newNote.id);
    setActiveFilter("All Notes");
  }

  function updateNote(updatedNote: Note) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === updatedNote.id
          ? { ...updatedNote, updatedAt: "Just now" }
          : note
      )
    );
  }

  function deleteNote(id: string) {
    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );

    if (selectedId === id) {
      setSelectedId(null);
    }
  }

  function togglePin(id: string) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === id
          ? { ...note, pinned: !note.pinned }
          : note
      )
    );
  }

  function toggleArchive(id: string) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === id
          ? { ...note, archived: !note.archived }
          : note
      )
    );

    setActiveFilter("All Notes");
    setSelectedId(null);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#0d0d0f]">
      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onCreateNote={createNote}
      />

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
        onDelete={deleteNote}
        onTogglePin={togglePin}
        onToggleArchive={toggleArchive}
      />
    </div>
  );
}