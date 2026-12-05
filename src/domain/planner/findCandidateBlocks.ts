import { dayCost } from "./dayCost";
import type { PlannerDay } from "./types";

/** A possible block, as day indexes into the planner days. */
export type CandidateBlock = {
  startIndex: number;
  endIndex: number;
  /** Vacation needed, in half days. */
  cost: number;
  freeDays: number;
};

/**
 * Lists the candidates that start at one day, growing the block one day at a time.
 * @param days - Planner days.
 * @param start - Index of the first day of the block.
 * @param yearPrefix - `YYYY-` of the planning year, vacation outside it is not allowed.
 * @param maxCost - Most vacation the block may use, in half days.
 * @returns The candidates starting at `start`.
 */
const candidatesFrom = (
  days: readonly PlannerDay[],
  start: number,
  yearPrefix: string,
  maxCost: number,
): CandidateBlock[] => {
  const candidates: CandidateBlock[] = [];
  let cost = 0;
  let hasFreeDay = false;

  for (let end = start; end < days.length - 1; end++) {
    const day = days[end];
    const after = days[end + 1];
    if (day === undefined || after === undefined) break;

    const dayVacation = dayCost(day.kind);
    if (dayVacation > 0 && !day.date.startsWith(yearPrefix)) break;
    cost += dayVacation;
    if (cost > maxCost) break;
    if (dayVacation === 0) hasFreeDay = true;

    if (cost > 0 && hasFreeDay && dayCost(after.kind) > 0) {
      candidates.push({ startIndex: start, endIndex: end, cost, freeDays: end - start + 1 });
    }
  }
  return candidates;
};

/**
 * Lists every block worth considering. A block starts right after and ends right before a day that needs
 * vacation (otherwise it could grow for free), contains at least one free day and at least one vacation day,
 * and takes its vacation only in the planning year.
 * @param days - Planner days from `buildPlannerDays`.
 * @param year - The planning year.
 * @param maxCost - Most vacation one block may use, in half days.
 * @returns The candidate blocks, ordered by start.
 */
export const findCandidateBlocks = (days: readonly PlannerDay[], year: number, maxCost: number): CandidateBlock[] =>
  days.flatMap((_, start) => {
    const before = days[start - 1];
    if (start === 0 || start === days.length - 1 || before === undefined || dayCost(before.kind) === 0) return [];
    return candidatesFrom(days, start, `${year}-`, maxCost);
  });
