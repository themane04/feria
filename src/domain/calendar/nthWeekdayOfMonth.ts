import { addDays } from "./addDays";
import type { IsoDate } from "./isoDate";
import { isoWeekday, type Weekday } from "./isoWeekday";
import { makeIsoDate } from "./makeIsoDate";

/**
 * Finds the n-th occurrence of a weekday in a month, e.g. the third Sunday of September.
 * @param year - Full year.
 * @param month - Month from 1 to 12.
 * @param weekday - ISO weekday, 1 (Monday) to 7 (Sunday).
 * @param occurrence - 1 for the first occurrence, 2 for the second, and so on.
 * @returns The matching date.
 */
export const nthWeekdayOfMonth = (year: number, month: number, weekday: Weekday, occurrence: number): IsoDate => {
  const first = makeIsoDate(year, month, 1);
  const offset = (weekday - isoWeekday(first) + 7) % 7;
  return addDays(first, offset + (occurrence - 1) * 7);
};
