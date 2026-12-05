import { addDays } from "./addDays";
import type { IsoDate } from "./isoDate";
import { isoWeekday } from "./isoWeekday";
import { makeIsoDate } from "./makeIsoDate";

/** One week of a month, Monday first. Days outside the month are null. */
export type CalendarWeek = (IsoDate | null)[];

/**
 * Lays out a month as weeks from Monday to Sunday, for a calendar view.
 * @param year - Full year.
 * @param month - Month from 1 to 12.
 * @returns The weeks of the month.
 */
export const monthGrid = (year: number, month: number): CalendarWeek[] => {
  const first = makeIsoDate(year, month, 1);
  const weeks: CalendarWeek[] = [];
  let week: CalendarWeek = Array.from({ length: isoWeekday(first) - 1 }, () => null);

  for (let date = first; date.slice(5, 7) === first.slice(5, 7); date = addDays(date, 1)) {
    week.push(date);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) weeks.push([...week, ...Array.from({ length: 7 - week.length }, () => null)]);
  return weeks;
};
