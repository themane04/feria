import type { Locale } from "./locales";
import { dePages } from "./messages/de";
import { frPages } from "./messages/fr";
import { itPages } from "./messages/it";
import { rmPages } from "./messages/rm";
import type { PageTexts } from "./types";

const PAGE_TEXTS: Readonly<Record<Locale, PageTexts>> = { de: dePages, fr: frPages, it: itPages, rm: rmPages };

/**
 * The page texts of a language. Server only: keeps long texts out of the planner's script.
 * @param locale - The language.
 * @returns Its page texts.
 */
export const getPageTexts = (locale: Locale): PageTexts => PAGE_TEXTS[locale];
