
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

import App from "./App";
import { notesApi } from "./services/api";

vi.mock("./services/api", () => ({
  notesApi: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockNote = {
  id: "test-note-1",
  title: "Learning Docker",
  content: "Understanding containers",
  pinned: false,
  archived: false,
  updatedAt: "Today",
};

beforeEach(() => {
  vi.clearAllMocks();

  vi.mocked(notesApi.getAll).mockResolvedValue([
    mockNote,
  ]);
});

describe("NoteFlow Application", () => {
  it("should fetch and display notes from the API", async () => {
    render(<App />);

    expect(
      await screen.findByText("Learning Docker")
    ).toBeInTheDocument();

    expect(notesApi.getAll).toHaveBeenCalledTimes(1);
  });

  it("should display the empty state when there are no notes", async () => {
    vi.mocked(notesApi.getAll).mockResolvedValue([]);

    render(<App />);

    expect(
      await screen.findByText("Your thoughts, organized.")
    ).toBeInTheDocument();
  });

  it("should display an error when the API request fails", async () => {
    vi.mocked(notesApi.getAll).mockRejectedValue(
      new Error("Unable to connect to backend")
    );

    render(<App />);

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent("Unable to connect to backend");
  });
});
