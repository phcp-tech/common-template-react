import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LocaleMenu } from "../LocaleMenu";

describe("LocaleMenu", () => {
  const onChange = vi.fn();

  beforeEach(() => {
    onChange.mockClear();
    render(<LocaleMenu activeLocale="en-US" label="Language" onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Language" }));
  });

  it("marks the active locale and reports the chosen one", () => {
    expect(screen.getByRole("menuitemradio", { name: "English" })).toHaveAttribute("aria-checked", "true");

    fireEvent.click(screen.getByRole("menuitemradio", { name: "简体中文" }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith("zh-Hans");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes on Escape and on a press outside, but not on a press inside", () => {
    fireEvent.pointerDown(screen.getByRole("menu"));
    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Language" }));
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });
});
