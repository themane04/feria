import { formatDate } from "../domain/calendar/formatDate";
import type { IsoDate } from "../domain/calendar/isoDate";

/**
 * Formats a date range compactly, e.g. "Do, 6. Mai – So, 9. Mai".
 * @param start - First day.
 * @param end - Last day.
 * @returns The formatted range, a single date when both are equal.
 */
export const formatRange = (start: IsoDate, end: IsoDate): string =>
  start === end ? formatDate(start, "medium") : `${formatDate(start, "medium")} – ${formatDate(end, "medium")}`;
