import { dayCost } from "./dayCost";
import type { Block, PlannerDay } from "./types";

/**
 * Builds the block for a range of planner days.
 * @param days - Planner days.
 * @param startIndex - Index of the first day.
 * @param endIndex - Index of the last day.
 * @returns The block with its vacation days and holidays.
 */
export const toBlock = (days: readonly PlannerDay[], startIndex: number, endIndex: number): Block => {
  const range = days.slice(startIndex, endIndex + 1);
  const first = range[0];
  const last = range.at(-1);
  if (first === undefined || last === undefined) throw new Error(`Empty block ${startIndex}-${endIndex}`);

  const vacation = range.filter((day) => dayCost(day.kind) > 0);
  return {
    start: first.date,
    end: last.date,
    vacationDates: vacation.map((day) => day.date),
    vacationDays: vacation.reduce((sum, day) => sum + dayCost(day.kind), 0) / 2,
    freeDays: range.length,
    // Only holidays on working days make the break; one on a weekend would be free anyway.
    holidayNames: range.flatMap((day) =>
      day.holidayName === undefined || day.kind === "weekend" ? [] : [day.holidayName],
    ),
  };
};
