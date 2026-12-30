import { describe, expect, it } from "vitest";
import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { messages } from "../../../i18n";
import { Footer } from "../Footer";

function Path() {
  return <output>{useLocation().pathname}</output>;
}

describe("Footer", () => {
  it("opens the legal pages of the active locale inside the app", () => {
    const footerText = messages["zh-Hans"].footer;
    render(
      <MemoryRouter initialEntries={["/zh"]}>
        <Footer footerText={footerText} activeLocale="zh-Hans" />
        <Path />
      </MemoryRouter>
    );
    const terms = screen.getByRole("link", { name: footerText.termsOfService });
    expect(terms).toHaveAttribute("href", "/zh/terms");

    // Ctrl+click stays with the browser (new tab).
    const ctrlClick = createEvent.click(terms, { ctrlKey: true });
    fireEvent(terms, ctrlClick);
    expect(ctrlClick.defaultPrevented).toBe(false);
    expect(screen.getByRole("status")).toHaveTextContent("/zh");

    fireEvent.click(terms);
    expect(screen.getByRole("status")).toHaveTextContent("/zh/terms");
  });
});
