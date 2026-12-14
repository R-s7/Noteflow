import type { Note } from "../types/note";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "http://localhost:8000/api/v1";

interface ApiNote {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface NotePayload {
  title: string;
  content: string;
  pinned: boolean;
  archived: boolean;
}

function mapNote(data: ApiNote): Note {
  return {
    id: data.id,
    title: data.title,
    content: data.content,
    pinned: data.pinned,
    archived: data.archived,
    updatedAt: new Date(data.updated_at).toLocaleString(),
  };
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.detail ?? `Request failed: ${response.status}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const notesApi = {
  async getAll(): Promise<Note[]> {
    const data = await request<ApiNote[]>("/notes/");
    return data.map(mapNote);
  },

  async create(payload: NotePayload): Promise<Note> {
    const data = await request<ApiNote>("/notes/", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    return mapNote(data);
  },

  async update(
    id: string,
    payload: NotePayload
  ): Promise<Note> {
    const data = await request<ApiNote>(`/notes/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    return mapNote(data);
  },

  async delete(id: string): Promise<void> {
    await request<void>(`/notes/${id}`, {
      method: "DELETE",
    });
  },
};