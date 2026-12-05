import type { IsoDate } from "./isoDate";
import { isoWeekday } from "./isoWeekday";

/**
 * Tells whether a date falls on a Saturday or Sunday.
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @returns True for Saturday and Sunday.
 */
export const isWeekend = (isoDate: IsoDate): boolean => isoWeekday(isoDate) >= 6;
