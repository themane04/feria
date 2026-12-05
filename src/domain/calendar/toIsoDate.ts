import type { IsoDate } from "./isoDate";

/**
 * Formats the UTC calendar date of a `Date` as an ISO date.
 * @param date - Date whose UTC year, month and day are used.
 * @returns The date as `YYYY-MM-DD`.
 */
// `toISOString` always starts with `YYYY-MM-DD` for years 0 to 9999.
export const toIsoDate = (date: Date): IsoDate => date.toISOString().slice(0, 10) as IsoDate;
