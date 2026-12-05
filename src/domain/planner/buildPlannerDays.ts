import { addDays } from "../calendar/addDays";
import { isWeekend } from "../calendar/isWeekend";
import type { IsoDate } from "../calendar/isoDate";
import { makeIsoDate } from "../calendar/makeIsoDate";
import type { ResolvedHoliday } from "../holidays/types";

import type { DayKind, PlannerDay } from "./types";

/**
 * Builds the days the planner works on: the whole year plus December before and January after,
 * so blocks around New Year see the holidays on both sides.
 * @param year - The planning year.
 * @param holidays - Active holidays of the year before, the year and the year after.
 * @returns One entry per day, in order.
 */
export const buildPlannerDays = (year: number, holidays: readonly ResolvedHoliday[]): PlannerDay[] => {
  const byDate = new Map(holidays.map((holiday) => [holiday.date, holiday]));
  const first = makeIsoDate(year - 1, 12, 1);
  const last = makeIsoDate(year + 1, 1, 31);
  const days: PlannerDay[] = [];

  for (let date: IsoDate = first; date <= last; date = addDays(date, 1)) {
    const holiday = byDate.get(date);
    let kind: DayKind = "workday";
    if (isWeekend(date)) kind = "weekend";
    else if (holiday !== undefined) kind = holiday.halfDay ? "halfHoliday" : "holiday";
    days.push(holiday === undefined ? { date, kind } : { date, kind, holidayName: holiday.name });
  }
  return days;
};
