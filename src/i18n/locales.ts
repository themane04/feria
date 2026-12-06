/** The four national languages, German first as the default. */
export const LOCALES = ["de", "fr", "it", "rm"] as const;

export type Locale = (typeof LOCALES)[number];

/** Language of the pages without a prefix in the URL. */
export const DEFAULT_LOCALE: Locale = "de";

/** BCP 47 tags for `lang` and `hreflang`. */
export const LOCALE_TAGS: Readonly<Record<Locale, string>> = { de: "de-CH", fr: "fr-CH", it: "it-CH", rm: "rm-CH" };

/** Open Graph locale values. */
export const OG_LOCALES: Readonly<Record<Locale, string>> = { de: "de_CH", fr: "fr_CH", it: "it_CH", rm: "rm_CH" };

/** Each language named in itself, for the language switch. */
export const LANGUAGE_NAMES: Readonly<Record<Locale, string>> = {
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  rm: "Rumantsch",
};

/** Key under which the browser remembers a language the visitor picked. */
export const LANGUAGE_STORAGE_KEY = "ferienplaner.language";

/**
 * Checks whether a string is one of the supported languages.
 * @param value - Any string, e.g. a URL segment.
 * @returns Whether it is a locale.
 */
export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** Languages whose pages live under a prefix such as `/fr/`. */
export const PREFIXED_LOCALES = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);
