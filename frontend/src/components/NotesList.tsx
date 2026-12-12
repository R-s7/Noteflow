import { Search, Pin, Plus } from "lucide-react";
import { useState } from "react";
import type { Note } from "../types/note.ts";

interface NotesListProps {
  notes: Note[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  activeFilter: string;
}

export default function NotesList({
  notes,
  selectedId,
  onSelect,
  onCreate,
  activeFilter,
}: NotesListProps) {
  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "Favorites"
        ? note.pinned && !note.archived
        : activeFilter === "Archived"
          ? note.archived
          : activeFilter === "All Notes" || activeFilter === "Tags"
            ? !note.archived
            : false;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="flex w-80 shrink-0 flex-col border-r border-[#29292f] bg-[#141417]">
      <div className="border-b border-[#29292f] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            {activeFilter}
          </h2>

          <button
            onClick={onCreate}
            className="rounded-md p-2 text-[#92929b] hover:bg-[#29292f] hover:text-white"
            aria-label="Create note"
          >
            <Plus size={18} />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#29292f] bg-[#1c1c20] px-3 py-2.5">
          <Search size={16} className="text-[#777780]" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#696972]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {filteredNotes.map((note) => (
          <button
            key={note.id}
            onClick={() => onSelect(note.id)}
            className={`mb-2 w-full rounded-lg border p-4 text-left transition ${
              selectedId === note.id
                ? "border-[#554b88] bg-[#24232d]"
                : "border-transparent hover:bg-[#1c1c20]"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="truncate text-sm font-medium text-[#e8e8ea]">
                {note.title || "Untitled"}
              </h3>

              {note.pinned && (
                <Pin size={13} className="shrink-0 text-[#a99bff]" />
              )}
            </div>

            <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#85858e]">
              {note.content || "No content yet"}
            </p>

            <p className="mt-3 text-[10px] text-[#65656e]">
              {note.updatedAt}
            </p>
          </button>
        ))}

        {filteredNotes.length === 0 && (
          <p className="py-10 text-center text-sm text-[#777780]">
            No notes found.
          </p>
        )}
      </div>
    </section>
  );
}