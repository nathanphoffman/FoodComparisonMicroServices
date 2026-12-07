// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { NotesSection } from "./FoodNotes";

afterEach(cleanup);

describe("NotesSection", () => {
  it("shows a loading message until the details arrive", () => {
    render(<NotesSection details={null} loadError={null} />);

    expect(screen.getByRole("status").textContent).toContain("Loading notes");
  });

  it("says so when the food has no notes", () => {
    render(<NotesSection details={{ notes: null, sources: [] } as never} loadError={null} />);

    expect(screen.getByText("No notes for this food yet.")).toBeTruthy();
  });
});
