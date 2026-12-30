import { describe, it, expect } from "vitest";
import { LOCALE_REGISTRY, FALLBACK_LOCALE } from "../locale-registry";

describe("LOCALE_REGISTRY", () => {
  it("FALLBACK_LOCALE is a key of LOCALE_REGISTRY", () => {
    expect(LOCALE_REGISTRY[FALLBACK_LOCALE]).toBeDefined();
  });

  it("zh-Hans urlPrefix is zh", () => {
    expect(LOCALE_REGISTRY["zh-Hans"].urlPrefix).toBe("zh");
  });

  it("en-US urlPrefix is en", () => {
    expect(LOCALE_REGISTRY["en-US"].urlPrefix).toBe("en");
  });
});
