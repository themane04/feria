import { fromIsoDate } from "./fromIsoDate";
import type { IsoDate } from "./isoDate";

const FORMATS = {
  long: { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  medium: { weekday: "short", day: "numeric", month: "long" },
  short: { day: "numeric", month: "numeric" },
  dayMonth: { day: "numeric", month: "long" },
  date: { day: "numeric", month: "long", year: "numeric" },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

/** The date formats used on the site. */
export type DateFormat = keyof typeof FORMATS;

/**
 * Formats a date in Swiss German.
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @param format - One of the site's date formats.
 * @returns The formatted date, e.g. "Donnerstag, 6. Mai 2027".
 */
export const formatDate = (isoDate: IsoDate, format: DateFormat): string =>
  new Intl.DateTimeFormat("de-CH", { ...FORMATS[format], timeZone: "UTC" }).format(fromIsoDate(isoDate));
