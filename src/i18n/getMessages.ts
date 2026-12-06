import type { Locale } from "./locales";
import { de } from "./messages/de";
import { fr } from "./messages/fr";
import { it } from "./messages/it";
import { rm } from "./messages/rm";
import type { Messages } from "./types";

const MESSAGES: Readonly<Record<Locale, Messages>> = { de, fr, it, rm };

/**
 * The planner texts of a language.
 * @param locale - The language.
 * @returns Its messages.
 */
export const getMessages = (locale: Locale): Messages => MESSAGES[locale];
