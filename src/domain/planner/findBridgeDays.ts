import { findCandidateBlocks, type CandidateBlock } from "./findCandidateBlocks";
import { toBlock } from "./toBlock";
import type { Block, PlannerDay } from "./types";

/** Bridge days are short: at most four vacation days. */
const MAX_BRIDGE_COST = 8;

/** A bridge-day opportunity: few vacation days around a holiday for a long stretch off. */
export type BridgeOpportunity = Block & {
  /** Free days per vacation day. */
  efficiency: number;
};

/**
 * Tells whether a candidate contains a holiday on a working day, so it is a real bridge and not a plain week.
 * @param days - Planner days.
 * @param candidate - Candidate block.
 * @returns True when a weekday holiday is inside.
 */
const containsWeekdayHoliday = (days: readonly PlannerDay[], candidate: CandidateBlock): boolean =>
  days
    .slice(candidate.startIndex, candidate.endIndex + 1)
    .some((day) => day.kind === "holiday" || day.kind === "halfHoliday");

/**
 * Finds the best bridge days of a year: around each weekday holiday the block with the most free days per vacation
 * day. Opportunities never overlap and are returned in date order.
 * @param days - Planner days from `buildPlannerDays`.
 * @param year - The planning year.
 * @returns The opportunities, earliest first.
 */
export const findBridgeDays = (days: readonly PlannerDay[], year: number): BridgeOpportunity[] => {
  const ranked = findCandidateBlocks(days, year, MAX_BRIDGE_COST)
    .filter((candidate) => containsWeekdayHoliday(days, candidate))
    .map((candidate) => ({ candidate, efficiency: candidate.freeDays / (candidate.cost / 2) }))
    .sort(
      (a, b) =>
        b.efficiency - a.efficiency ||
        b.candidate.freeDays - a.candidate.freeDays ||
        a.candidate.startIndex - b.candidate.startIndex,
    );

  const picked: typeof ranked = [];
  for (const entry of ranked) {
    const overlaps = picked.some(
      ({ candidate }) =>
        entry.candidate.startIndex <= candidate.endIndex + 1 && candidate.startIndex <= entry.candidate.endIndex + 1,
    );
    if (!overlaps) picked.push(entry);
  }

  return picked
    .toSorted((a, b) => a.candidate.startIndex - b.candidate.startIndex)
    .map(({ candidate, efficiency }) => ({
      ...toBlock(days, candidate.startIndex, candidate.endIndex),
      efficiency,
    }));
};
