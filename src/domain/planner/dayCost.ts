import type { DayKind } from "./types";

/**
 * Vacation needed for a day, in half-day units: a working day costs 2, a half holiday 1, a free day 0.
 * @param kind - Kind of day.
 * @returns The cost in half days.
 */
export const dayCost = (kind: DayKind): number => {
  if (kind === "workday") return 2;
  if (kind === "halfHoliday") return 1;
  return 0;
};
