import { extraFreeDays } from "./extraFreeDays";
import { findCandidateBlocks, type CandidateBlock } from "./findCandidateBlocks";
import { spreadBlocks } from "./spreadBlocks";
import { toBlock } from "./toBlock";
import type { Block, Plan, PlannerDay } from "./types";

/** A block may use at most two working weeks of vacation, the usual length of a vacation in Switzerland. */
export const MAX_BLOCK_VACATION_DAYS = 10;

/** Extra free days weigh more than any possible vacation cost, so the cheaper plan only wins a tie. */
const FREE_DAY_WEIGHT = 1000;

/**
 * For each candidate (sorted by end), the number of candidates that end before it starts.
 * @param sorted - Candidates sorted by end index.
 * @returns How many candidates are compatible with each one, by position.
 */
const compatibleCounts = (sorted: readonly CandidateBlock[]): number[] =>
  sorted.map((candidate) => {
    let low = 0;
    let high = sorted.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if ((sorted[middle]?.endIndex ?? Infinity) < candidate.startIndex) low = middle + 1;
      else high = middle;
    }
    return low;
  });

/**
 * Joins blocks that touch, so two halves of one free stretch show up as one block.
 * @param days - Planner days.
 * @param chosen - Chosen candidates sorted by start.
 * @returns The final blocks.
 */
const mergeTouching = (days: readonly PlannerDay[], chosen: readonly CandidateBlock[]): Block[] => {
  const ranges: { startIndex: number; endIndex: number }[] = [];
  for (const candidate of chosen) {
    const previous = ranges.at(-1);
    if (previous !== undefined && previous.endIndex + 1 === candidate.startIndex)
      previous.endIndex = candidate.endIndex;
    else ranges.push({ startIndex: candidate.startIndex, endIndex: candidate.endIndex });
  }
  return ranges.map((range) => toBlock(days, range.startIndex, range.endIndex));
};

/**
 * Finds the best vacation plan for a budget: the blocks with the most free days beyond ordinary weekends (see
 * `extraFreeDays`), cheapest on a tie. Weighted interval scheduling with a budget (knapsack), solved exactly with
 * dynamic programming in half-day units. Blocks that could just as well sit elsewhere are then spread over the year
 * (`spreadBlocks`), which leaves the free days and the vacation used unchanged.
 * @param days - Planner days from `buildPlannerDays`.
 * @param year - The planning year; vacation is only taken in this year.
 * @param vacationDays - Vacation budget in days, half days allowed.
 * @returns The best plan.
 */
export const optimizePlan = (days: readonly PlannerDay[], year: number, vacationDays: number): Plan => {
  const budget = Math.max(0, Math.floor(vacationDays * 2));
  const sorted = findCandidateBlocks(days, year, MAX_BLOCK_VACATION_DAYS * 2)
    .filter((candidate) => extraFreeDays(candidate.freeDays) > 0)
    .sort((a, b) => a.endIndex - b.endIndex);
  const compatible = compatibleCounts(sorted);
  const width = budget + 1;
  const best = new Float64Array((sorted.length + 1) * width);
  const taken = new Uint8Array((sorted.length + 1) * width);

  sorted.forEach((candidate, index) => {
    const row = (index + 1) * width;
    const previousRow = index * width;
    const compatibleRow = (compatible[index] ?? 0) * width;
    const value = extraFreeDays(candidate.freeDays) * FREE_DAY_WEIGHT - candidate.cost;
    for (let spend = 0; spend <= budget; spend++) {
      const skip = best[previousRow + spend] ?? 0;
      const take = spend >= candidate.cost ? (best[compatibleRow + spend - candidate.cost] ?? 0) + value : -Infinity;
      if (take > skip) {
        best[row + spend] = take;
        taken[row + spend] = 1;
      } else {
        best[row + spend] = skip;
      }
    }
  });

  const chosen: CandidateBlock[] = [];
  let index = sorted.length;
  let spend = budget;
  while (index > 0) {
    const candidate = sorted[index - 1];
    if (candidate !== undefined && taken[index * width + spend] === 1) {
      chosen.push(candidate);
      spend -= candidate.cost;
      index = compatible[index - 1] ?? 0;
    } else {
      index -= 1;
    }
  }

  const blocks = mergeTouching(days, spreadBlocks(days, sorted, chosen));
  return {
    blocks,
    vacationDaysUsed: blocks.reduce((sum, block) => sum + block.vacationDays, 0),
    freeDays: blocks.reduce((sum, block) => sum + block.freeDays, 0),
  };
};
