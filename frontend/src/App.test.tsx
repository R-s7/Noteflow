import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("NoteFlow Application", () => {
  it("should display the initial notes", () => {
    render(<App />);

    expect(
      screen.getByText("Welcome to NoteFlow")
    ).toBeInTheDocument();
  });

  it("should allow users to create a new note", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /new note/i })
    );

    expect(
      screen.getByPlaceholderText("Untitled")
    ).toBeInTheDocument();
  });

  it("should allow users to edit a note title", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /new note/i })
    );

    const titleInput = screen.getByPlaceholderText("Untitled");

    await user.type(titleInput, "My First Test Note");

    expect(titleInput).toHaveValue("My First Test Note");
  });
});