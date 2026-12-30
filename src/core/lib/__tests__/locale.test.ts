import { describe, expect, it } from "vitest";
import { getInitialLocale, getLocaleHref, localeList, setLocaleCookie, switchLocalePath, toSupportedLocale } from "../locale";

// The rules are tested in common-library-react; these tests check the settings of this site.
describe("locale settings", () => {
  it("uses the languages and URLs of the registry", () => {
    expect(localeList).toEqual(["en-US", "zh-Hans"]);
    expect(getLocaleHref("zh-Hans")).toBe("/zh/");
    expect(switchLocalePath("/en/terms", "zh-Hans")).toBe("/zh/terms");
    expect(toSupportedLocale("fr")).toBe("en-US");
  });

  it("remembers the locale in the app_locale cookie", () => {
    setLocaleCookie("zh-Hans");

    expect(document.cookie).toContain("app_locale=zh-Hans");
    expect(getInitialLocale()).toBe("zh-Hans");
  });
});
