import {
  Archive,
  FileText,
  Plus,
  Settings,
  Star,
  Tag,
} from "lucide-react";

interface SidebarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onCreateNote: () => void;
}

export default function Sidebar({
  activeFilter,
  onFilterChange,
  onCreateNote,
}: SidebarProps) {
  const items = [
    { label: "All Notes", icon: FileText },
    { label: "Favorites", icon: Star },
    { label: "Archived", icon: Archive },
    { label: "Tags", icon: Tag },
  ];

  return (
    <aside className="w-60 shrink-0 border-r border-[#29292f] bg-[#111114] p-5 flex flex-col">
      <h1 className="text-xl font-semibold tracking-tight text-white">
        <span className="text-[#9b8cff]">N</span>oteFlow
      </h1>

      <p className="mt-1 text-xs text-[#777780]">
        Your personal knowledge space
      </p>

      <button
        onClick={onCreateNote}
        className="mt-9 flex items-center justify-center gap-2 rounded-lg bg-[#8b7cff] px-3 py-2.5 text-sm font-medium text-white hover:bg-[#7969ed] transition"
      >
        <Plus size={17} />
        New Note
      </button>

      <p className="mt-9 mb-3 text-[11px] font-semibold uppercase tracking-widest text-[#696972]">
        Workspace
      </p>

      <nav className="space-y-1">
        {items.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => onFilterChange(label)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
              activeFilter === label
                ? "bg-[#24232d] text-[#b5aaff]"
                : "text-[#92929b] hover:bg-[#1c1c20] hover:text-white"
            }`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto border-t border-[#29292f] pt-4">
        <button className="flex items-center gap-3 px-3 py-2 text-sm text-[#92929b] hover:text-white">
          <Settings size={17} />
          Settings
        </button>
      </div>
    </aside>
  );
}