import type { IsoDate } from "../domain/calendar/isoDate";
import { formatDate } from "../i18n/formatDate";
import type { Messages } from "../i18n/types";

/**
 * Formats a date range compactly, e.g. "Do., 6. Mai – So., 9. Mai".
 * @param messages - Texts of the language.
 * @param start - First day.
 * @param end - Last day.
 * @returns The formatted range, a single date when both are equal.
 */
export const formatRange = (messages: Messages, start: IsoDate, end: IsoDate): string =>
  start === end
    ? formatDate(messages, start, "medium")
    : `${formatDate(messages, start, "medium")} – ${formatDate(messages, end, "medium")}`;
