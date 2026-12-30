import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ContentCard } from "../ContentCard";

describe("ContentCard", () => {
  it("renders the Markdown content", () => {
    render(<ContentCard content={"## Title\n\nText"} isDarkMode={false} locale="en-US" />);

    expect(screen.getByRole("heading", { level: 2, name: "Title" })).toBeInTheDocument();
  });

  it("shows a message or the given placeholder without content", () => {
    const { rerender } = render(<ContentCard isDarkMode locale="en-US" variant="compact" />);
    expect(screen.getByText("Content not available.")).toBeInTheDocument();

    rerender(<ContentCard isDarkMode locale="en-US" placeholder={<p>Coming soon</p>} />);
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(screen.queryByText("Content not available.")).not.toBeInTheDocument();
  });
});
