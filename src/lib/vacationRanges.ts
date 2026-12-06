import { addDays } from "../domain/calendar/addDays";
import type { IsoDate } from "../domain/calendar/isoDate";
import { isoWeekday } from "../domain/calendar/isoWeekday";

const WEEKDAY = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;

/**
 * Formats a day short with its weekday, e.g. "Mo 22.3.".
 * @param date - The day.
 * @returns The formatted day.
 */
const shortDay = (date: IsoDate): string =>
  `${WEEKDAY[isoWeekday(date) - 1] ?? ""} ${String(Number(date.slice(8, 10)))}.${String(Number(date.slice(5, 7)))}.`;

/**
 * Writes the vacation days to enter as short ranges a person can type into a leave request: consecutive working
 * days become "Mo 22.3. bis Do 25.3.", a weekend in between starts a new range.
 * @param dates - Vacation dates in order.
 * @returns The ranges, e.g. ["Mo 3.5. bis Mi 5.5.", "Fr 7.5."].
 */
export const vacationRanges = (dates: readonly IsoDate[]): string[] => {
  const ranges: [IsoDate, IsoDate][] = [];
  for (const date of dates) {
    const current = ranges.at(-1);
    if (current !== undefined && addDays(current[1], 1) === date) current[1] = date;
    else ranges.push([date, date]);
  }
  return ranges.map(([from, to]) => (from === to ? shortDay(from) : `${shortDay(from)} bis ${shortDay(to)}`));
};
