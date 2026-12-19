import type { CandidateBlock } from "./findCandidateBlocks";
import type { PlannerDay } from "./types";

/** Months of the summer break, the time most people want one longer block in. */
const SUMMER_MONTHS = new Set(["07", "08"]);

/** Days in a year, so the distance between two blocks can wrap from December into January. */
const DAYS_IN_YEAR = 365;

/** How many times the blocks get another chance to move, enough for every plan the budget allows. */
const MAX_PASSES = 10;

type Spread = {
  /** Days of the block in July and August, counted only while no other block is in the summer yet. */
  summerDays: number;
  /** Days to the nearest other block, measured around the year. */
  nearestGap: number;
};

/**
 * Whether two candidates overlap or touch, which would merge them into one block of a different value.
 * @param first - One candidate.
 * @param second - The other candidate.
 * @returns True if they share a day or one starts the day after the other ends.
 */
const collides = (first: CandidateBlock, second: CandidateBlock): boolean =>
  first.startIndex <= second.endIndex + 1 && second.startIndex <= first.endIndex + 1;

/**
 * How many days of a candidate fall in July or August.
 * @param days - Planner days.
 * @param candidate - The candidate.
 * @returns The number of summer days.
 */
const countSummerDays = (days: readonly PlannerDay[], candidate: CandidateBlock): number =>
  days.slice(candidate.startIndex, candidate.endIndex + 1).filter((day) => SUMMER_MONTHS.has(day.date.slice(5, 7)))
    .length;

/**
 * The distance between the middles of two candidates, around the year (late December is close to early January).
 * @param first - One candidate.
 * @param second - The other candidate.
 * @returns The distance in days.
 */
const distanceAround = (first: CandidateBlock, second: CandidateBlock): number => {
  const straight = Math.abs(first.startIndex + first.endIndex - second.startIndex - second.endIndex) / 2;
  return Math.min(straight, DAYS_IN_YEAR - straight);
};

/**
 * How well a candidate spreads the plan, given the other blocks.
 * @param days - Planner days.
 * @param candidate - The candidate.
 * @param others - The other blocks of the plan.
 * @returns Its spread.
 */
const spreadOf = (
  days: readonly PlannerDay[],
  candidate: CandidateBlock,
  others: readonly CandidateBlock[],
): Spread => ({
  summerDays: others.some((other) => countSummerDays(days, other) > 0) ? 0 : countSummerDays(days, candidate),
  nearestGap: Math.min(Infinity, ...others.map((other) => distanceAround(candidate, other))),
});

/**
 * Whether one spread is better than another: more days of a first summer break beat everything, then the larger
 * distance to the other blocks.
 * @param first - The spread that might be better.
 * @param second - The spread to beat.
 * @returns True if `first` is strictly better.
 */
const spreadsBetter = (first: Spread, second: Spread): boolean => {
  if (first.summerDays !== second.summerDays) return first.summerDays > second.summerDays;
  return first.nearestGap > second.nearestGap;
};

/**
 * The best place for one block: the candidate of the same length and cost that spreads the plan most.
 * @param days - Planner days.
 * @param candidates - Every candidate the plan could use.
 * @param block - The block to place.
 * @param others - The other blocks of the plan.
 * @returns The block itself if nothing spreads the plan better.
 */
const bestPlace = (
  days: readonly PlannerDay[],
  candidates: readonly CandidateBlock[],
  block: CandidateBlock,
  others: readonly CandidateBlock[],
): CandidateBlock => {
  let best = block;
  let bestSpread = spreadOf(days, block, others);
  for (const candidate of candidates) {
    if (candidate.cost !== block.cost || candidate.freeDays !== block.freeDays) continue;
    if (others.some((other) => collides(candidate, other))) continue;
    const spread = spreadOf(days, candidate, others);
    if (spreadsBetter(spread, bestSpread)) {
      best = candidate;
      bestSpread = spread;
    }
  }
  return best;
};

/**
 * Moves blocks to where they spread the plan over the year, without changing what the plan is worth. A block only
 * moves to a candidate with the same length and the same vacation cost, so the free days and the vacation used stay
 * exactly the same. Without this, a big budget puts every block that doesn't depend on a holiday next to the
 * first possible one, all between January and May. Longer blocks move first, so the longest one gets the summer.
 * @param days - Planner days.
 * @param candidates - Every candidate the plan could use.
 * @param chosen - The blocks of the optimal plan.
 * @returns The same number of blocks, worth the same, spread over the year.
 */
export const spreadBlocks = (
  days: readonly PlannerDay[],
  candidates: readonly CandidateBlock[],
  chosen: readonly CandidateBlock[],
): CandidateBlock[] => {
  const plan = chosen.toSorted((a, b) => b.cost - a.cost || a.startIndex - b.startIndex);

  for (let pass = 0; pass < MAX_PASSES; pass++) {
    let moved = false;
    for (const [position, block] of plan.entries()) {
      const others = plan.filter((_, otherPosition) => otherPosition !== position);
      if (others.some((other) => collides(block, other))) continue;
      const place = bestPlace(days, candidates, block, others);
      if (place !== block) {
        plan[position] = place;
        moved = true;
      }
    }
    if (!moved) break;
  }

  return plan.toSorted((a, b) => a.startIndex - b.startIndex);
};
