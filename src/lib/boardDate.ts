import type { IsoDate } from "../domain/calendar/isoDate";

/**
 * Formats a date the way a departure board shows it, e.g. "25.03.".
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @returns Day and month with two digits each.
 */
export const boardDate = (isoDate: IsoDate): string => `${isoDate.slice(8, 10)}.${isoDate.slice(5, 7)}.`;
