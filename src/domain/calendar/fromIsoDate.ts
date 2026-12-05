import type { IsoDate } from "./isoDate";

/**
 * Parses an ISO date into a `Date` at midnight UTC, so date math never crosses a time zone.
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @returns The matching `Date` at 00:00 UTC.
 */
export const fromIsoDate = (isoDate: IsoDate): Date => new Date(`${isoDate}T00:00:00Z`);
