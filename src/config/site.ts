/** Name of the site, used in titles and the header. */
export const SITE_NAME = "Ferienplaner Schweiz";

/** One-sentence description for search engines and link previews. */
export const SITE_DESCRIPTION =
  "Brückentage und Ferien für alle 26 Kantone planen: welche Tage du eingeben musst, um mit möglichst wenig Ferientagen möglichst lange frei zu haben.";

/** Vacation budget shown before the user enters their own. */
export const DEFAULT_VACATION_DAYS = 20;

/** Highest vacation budget the planner accepts. */
export const MAX_VACATION_DAYS = 60;

/** Canton shown before the user picks one. */
export const DEFAULT_CANTON = "ZH";

/** How many years, starting with the current one, the site covers. */
const YEARS_COVERED = 3;

/** Month (1 to 12) from which the planner opens with the next year. */
const NEXT_YEAR_FROM_MONTH = 10;

/**
 * The years the site covers, relative to a date.
 * @param today - Reference date, the build date for static pages.
 * @returns The covered years in ascending order.
 */
export const coveredYears = (today: Date): number[] =>
  Array.from({ length: YEARS_COVERED }, (_, index) => today.getUTCFullYear() + index);

/**
 * The year the planner opens with: next year once the current one is mostly over.
 * @param today - Reference date.
 * @returns The default planning year.
 */
export const defaultYear = (today: Date): number =>
  today.getUTCMonth() + 1 >= NEXT_YEAR_FROM_MONTH ? today.getUTCFullYear() + 1 : today.getUTCFullYear();
