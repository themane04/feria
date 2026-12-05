import { resolveHolidays } from "../holidays/resolveHolidays";
import type { HolidayId, Region, ResolvedHoliday } from "../holidays/types";

import { buildPlannerDays } from "./buildPlannerDays";
import { findBridgeDays, type BridgeOpportunity } from "./findBridgeDays";
import { optimizePlan } from "./optimizePlan";
import type { Plan, PlannerDay } from "./types";

export type YearPlan = {
  /** All holidays of the year, active or not, for display. */
  holidays: ResolvedHoliday[];
  days: PlannerDay[];
  plan: Plan;
  bridges: BridgeOpportunity[];
};

/**
 * Plans a year for one canton region: the holidays, the best vacation plan for a budget and the bridge days.
 * @param region - Canton region.
 * @param year - Planning year.
 * @param activeIds - Holidays that count as free days.
 * @param vacationDays - Vacation budget in days.
 * @returns Everything the planner shows.
 */
export const planYear = (
  region: Region,
  year: number,
  activeIds: ReadonlySet<HolidayId>,
  vacationDays: number,
): YearPlan => {
  const holidays = resolveHolidays(region, year);
  const surrounding = [year - 1, year, year + 1].flatMap((each) => resolveHolidays(region, each));
  const days = buildPlannerDays(
    year,
    surrounding.filter((holiday) => activeIds.has(holiday.id)),
  );
  return { holidays, days, plan: optimizePlan(days, year, vacationDays), bridges: findBridgeDays(days, year) };
};
