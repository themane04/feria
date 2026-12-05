import { fromIsoDate } from "./fromIsoDate";
import type { IsoDate } from "./isoDate";

/** ISO weekday: 1 is Monday, 7 is Sunday. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/**
 * Returns the ISO weekday of a date.
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @returns 1 for Monday up to 7 for Sunday.
 */
export const isoWeekday = (isoDate: IsoDate): Weekday => {
  const day = fromIsoDate(isoDate).getUTCDay();
  return (day === 0 ? 7 : day) as Weekday;
};
