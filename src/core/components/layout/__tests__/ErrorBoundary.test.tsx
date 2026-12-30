import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ErrorBoundary } from "../ErrorBoundary";

function Broken(): never {
  throw new Error("render failed");
}

describe("ErrorBoundary", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders its children when nothing fails", () => {
    render(<ErrorBoundary><p>Page</p></ErrorBoundary>);

    expect(screen.getByText("Page")).toBeInTheDocument();
  });

  it("replaces a failed page with a refresh screen and logs the error", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<ErrorBoundary><Broken /></ErrorBoundary>);

    expect(screen.getByRole("heading", { name: "Something went wrong" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Refresh Page" })).toBeInTheDocument();
    expect(log).toHaveBeenCalledWith("Routing error:", expect.any(Error), expect.anything());
  });
});
