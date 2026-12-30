import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { MainApp } from "./router";

afterEach(() => {
  cleanup();
});

beforeEach(() => {
  window.history.pushState({}, "", "/zh/");
  document.cookie = "app_locale=en-US; path=/";
});

describe("MainApp locale routing", () => {
  it("remembers the locale of a directly opened route and sets <html lang>", async () => {
    render(<MainApp />);

    await waitFor(() => {
      expect(document.cookie).toContain("app_locale=zh-Hans");
      expect(document.documentElement.lang).toBe("zh-Hans");
    });
  });

  it.each([
    ["/", /^\/(en|zh)\/?$/],
    ["/fr/terms?a=1", /^\/(en|zh)\/terms$/],
  ])("redirects %s to a supported locale", async (path, target) => {
    window.history.pushState({}, "", path);
    render(<MainApp />);

    await waitFor(() => {
      expect(window.location.pathname).toMatch(target);
    });
  });

  it("renders the lazy-loaded legal route on direct navigation", async () => {
    window.history.pushState({}, "", "/en/terms");
    const { findByText } = render(<MainApp />);

    // The legal page (and its react-markdown/rehype-sanitize dependencies)
    // is code-split via React.lazy; this proves the Suspense boundary
    // resolves to real content rather than hanging on the loading fallback.
    expect(await findByText("Go to Homepage")).toBeInTheDocument();
  });
});
