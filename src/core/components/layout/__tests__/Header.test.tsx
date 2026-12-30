import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { Header } from "../Header";

function Location() {
  const { pathname, search, hash } = useLocation();
  return <output>{pathname + search + hash}</output>;
}

describe("Header", () => {
  it("exposes accessible theme and locale controls", () => {
    render(
      <MemoryRouter>
        <Header
          activeLocale="en-US"
          isDarkMode={false}
          setIsDarkMode={() => {}}
          currentPage="home"
        />
      </MemoryRouter>
    );

    expect(screen.getByRole("button", { name: "Dark mode" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "Language" })).toHaveTextContent("English");
  });

  it("toggles the theme and keeps the page when the locale changes", () => {
    const setIsDarkMode = vi.fn();
    render(
      <MemoryRouter initialEntries={["/en/terms?a=1#top"]}>
        <Header activeLocale="en-US" isDarkMode={false} setIsDarkMode={setIsDarkMode} />
        <Location />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: "Dark mode" }));
    expect(setIsDarkMode).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByRole("button", { name: "Language" }));
    fireEvent.click(screen.getByRole("menuitemradio", { name: "简体中文" }));
    expect(screen.getByRole("status")).toHaveTextContent("/zh/terms?a=1#top");
  });
});
