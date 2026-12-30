/**
 * i18n public API: the translations and the locale registry (locale list,
 * display labels).
 *
 * Layer: core/i18n.
 *
 * Components read their texts from `messages[locale]`: typed, and the same in
 * the browser and in SSR. No i18n library is needed, because the active locale
 * is known to the component (from the URL or a context).
 *
 * Constraint: must NOT import from features/ or pages/.
 */
import { enUS } from "./en-us";
import { zhHans } from "./zh-hans";
import type { Locale, MessageSchema } from "./types";

// Re-export from locale.ts so consumers can import from either place
export { FALLBACK_LOCALE, localeLabels, localeList, toSupportedLocale } from "../lib/locale";

/**
 * Static map of locale → full translation object.
 *
 * When adding a new locale, add an entry here: it cannot be derived from
 * LOCALE_REGISTRY because each value is a statically-imported ES module.
 */
export const messages: Record<Locale, MessageSchema> = {
  "zh-Hans": zhHans,
  "en-US": enUS
};

export type { Locale };
