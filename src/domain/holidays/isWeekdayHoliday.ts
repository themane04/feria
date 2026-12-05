import { isWeekend } from "../calendar/isWeekend";

import type { ResolvedHoliday } from "./types";

/**
 * Tells whether a holiday falls on Monday to Friday, where it actually saves a working day.
 * @param holiday - Dated holiday.
 * @returns True on weekdays.
 */
export const isWeekdayHoliday = (holiday: ResolvedHoliday): boolean => !isWeekend(holiday.date);
