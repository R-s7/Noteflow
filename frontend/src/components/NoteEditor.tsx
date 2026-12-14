import { Archive, Pin, Trash2, Save } from "lucide-react";
import type { Note } from "../types/note.ts";

interface NoteEditorProps {
  note: Note | undefined;
  onChange: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onToggleArchive: (id: string) => void;
  onSave: (note: Note) => void;
}

export default function NoteEditor({
  note,
  onChange,
  onDelete,
  onTogglePin,
  onToggleArchive,
  onSave,
}: NoteEditorProps) {
  if (!note) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#0d0d0f]">
        <div className="text-center">
          <h2 className="text-lg text-[#d7d7dc]">
            Your thoughts, organized.
          </h2>
          <p className="mt-2 text-sm text-[#777780]">
            Select a note or create a new one.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-[#0d0d0f]">
      <header className="flex h-16 items-center justify-between border-b border-[#29292f] px-8">
        <span className="text-xs text-[#777780]">
          Last edited {note.updatedAt}
        </span>

        <button
          onClick={() => onSave(note)}
          className="flex items-center gap-2 rounded-lg bg-[#8b7cff] px-3 py-2 text-sm text-white hover:bg-[#7969ed]"
        >
          <Save size={15} />
          Save
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onTogglePin(note.id)}
            title="Toggle favorite"
            className="rounded-lg p-2 text-[#92929b] hover:bg-[#24232d] hover:text-[#b5aaff]"
          >
            <Pin size={17} />
          </button>

          <button
            onClick={() => onDelete(note.id)}
            title="Delete note"
            className="rounded-lg p-2 text-[#92929b] hover:bg-red-950 hover:text-red-400"
          >
            <Trash2 size={17} />
          </button>
        </div>
        <button
            onClick={() => onToggleArchive(note.id)}
            title="Archive note"
            className="rounded-lg p-2 text-[#92929b] hover:bg-[#24232d] hover:text-white"
          >
            <Archive size={17} />
          </button>
      </header>

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-8 py-12">
        <input
          value={note.title}
          onChange={(e) =>
            onChange({ ...note, title: e.target.value })
          }
          placeholder="Untitled"
          className="mb-6 w-full bg-transparent text-4xl font-semibold tracking-tight text-white outline-none placeholder:text-[#414149]"
        />

        <textarea
          value={note.content}
          onChange={(e) =>
            onChange({ ...note, content: e.target.value })
          }
          placeholder="Start writing your thoughts..."
          className="min-h-[450px] flex-1 resize-none bg-transparent text-[15px] leading-8 text-[#b8b8c0] outline-none placeholder:text-[#55555e]"
        />
      </div>
    </main>
  );
}