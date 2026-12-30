/**
 * The locale rules of this site: URL prefixes, the cookie and the first language of a visitor.
 *
 * The rules themselves live in `common-library-react/locale`; this file only gives them the
 * languages of LOCALE_REGISTRY.
 *
 * Constraint: must NOT import from features/ or pages/.
 */
import { createLocale } from "common-library-react/locale";
import { FALLBACK_LOCALE, LOCALE_REGISTRY } from "./locale-registry";

export { FALLBACK_LOCALE };

export const {
  localeList,
  localeLabels,
  toSupportedLocale,
  getInitialLocale,
  setLocaleCookie,
  getLocaleHref,
  isLocalePrefix,
  switchLocalePath,
} = createLocale({ registry: LOCALE_REGISTRY, fallback: FALLBACK_LOCALE });
