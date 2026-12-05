import type { HolidayId, ResolvedHoliday } from "../holidays/types";

/**
 * The holidays the planner counts as free until the user changes it.
 * @param holidays - Holidays of the region.
 * @returns Ids of the holidays that are active by default.
 */
export const defaultActiveIds = (holidays: readonly ResolvedHoliday[]): Set<HolidayId> =>
  new Set(holidays.filter((holiday) => holiday.activeByDefault).map((holiday) => holiday.id));
