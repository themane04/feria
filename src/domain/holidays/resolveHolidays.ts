import { isoWeekday } from "../calendar/isoWeekday";
import { makeIsoDate } from "../calendar/makeIsoDate";

import { HOLIDAY_DEFINITIONS } from "./holidayDefinitions";
import type { CantonHoliday, HolidayCondition, Region, ResolvedHoliday } from "./types";

/** 1 August is federal: equal to Sunday in every canton (Art. 110 para. 3 of the Federal Constitution). */
const BUNDESFEIER: CantonHoliday = { id: "bundesfeier", tier: "legal" };

/**
 * Checks whether a holiday's condition lets it take place in a given year.
 * @param condition - The condition, if any.
 * @param year - Full year.
 * @returns True when the holiday is observed that year.
 */
const isObserved = (condition: HolidayCondition | undefined, year: number): boolean => {
  if (condition === "notWhenChristmasIsMondayOrFriday") {
    const christmas = isoWeekday(makeIsoDate(year, 12, 25));
    return christmas !== 1 && christmas !== 5;
  }
  return true;
};

/**
 * Turns a canton holiday into a dated holiday for one year.
 * @param holiday - The canton's holiday.
 * @param year - Full year.
 * @returns The holiday with its date and display data.
 */
const resolve = (holiday: CantonHoliday, year: number): ResolvedHoliday => {
  const definition = HOLIDAY_DEFINITIONS[holiday.id];
  return {
    id: holiday.id,
    name: definition.name,
    date: definition.dateIn(year),
    tier: holiday.tier,
    halfDay: holiday.halfDay === true,
    ...(holiday.note === undefined ? {} : { note: holiday.note }),
    activeByDefault: holiday.activeByDefault !== false,
  };
};

/**
 * Lists the holidays of a canton region in one year, sorted by date.
 * Holidays whose condition rules them out that year are left out.
 * @param region - The canton region.
 * @param year - Full year.
 * @returns The dated holidays, including Bundesfeier.
 */
export const resolveHolidays = (region: Region, year: number): ResolvedHoliday[] =>
  [...region.holidays, BUNDESFEIER]
    .filter((holiday) => isObserved(holiday.condition, year))
    .map((holiday) => resolve(holiday, year))
    .sort((a, b) => a.date.localeCompare(b.date));
