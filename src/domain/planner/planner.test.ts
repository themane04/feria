import { describe, expect, it } from "vitest";

import { addDays } from "../calendar/addDays";
import { isWeekend } from "../calendar/isWeekend";
import type { IsoDate } from "../calendar/isoDate";
import { findCanton } from "../holidays/findCanton";
import { resolveHolidays } from "../holidays/resolveHolidays";
import type { Region } from "../holidays/types";

import { buildPlannerDays } from "./buildPlannerDays";
import { defaultActiveIds } from "./defaultActiveIds";
import { extraFreeDays } from "./extraFreeDays";
import { findCandidateBlocks, type CandidateBlock } from "./findCandidateBlocks";
import { optimizePlan } from "./optimizePlan";
import { planYear } from "./planYear";
import type { DayKind, PlannerDay } from "./types";

/**
 * The default region of a canton that must exist.
 * @param code - Canton abbreviation.
 * @returns The region.
 */
const regionOf = (code: string): Region => {
  const canton = findCanton(code);
  if (canton === undefined) throw new Error(`Unknown canton ${code}`);
  return canton.regions[0];
};

/**
 * Plans a year with the default holidays.
 * @param code - Canton abbreviation.
 * @param year - Planning year.
 * @param vacationDays - Budget.
 * @returns The year plan.
 */
const plan = (code: string, year: number, vacationDays: number): ReturnType<typeof planYear> => {
  const region = regionOf(code);
  return planYear(region, year, defaultActiveIds(resolveHolidays(region, year)), vacationDays);
};

/**
 * The planner's objective for a set of blocks.
 * @param blocks - Blocks or candidates with a length.
 * @returns The extra free days beyond ordinary weekends.
 */
const scoreOf = (blocks: readonly { freeDays: number }[]): number =>
  blocks.reduce((sum, block) => sum + extraFreeDays(block.freeDays), 0);

describe("buildPlannerDays", () => {
  it("covers December before to January after and classifies days", () => {
    const region = regionOf("BE");
    const days = buildPlannerDays(2027, resolveHolidays(region, 2027));
    expect(days[0]?.date).toBe("2026-12-01");
    expect(days.at(-1)?.date).toBe("2028-01-31");
    expect(days.find((day) => day.date === "2027-05-06")).toMatchObject({ kind: "holiday", holidayName: "Auffahrt" });
    expect(days.find((day) => day.date === "2027-08-01")).toMatchObject({
      kind: "weekend",
      holidayName: "Bundesfeier",
    });
    expect(days.find((day) => day.date === "2027-05-07")?.kind).toBe("workday");
  });
});

describe("optimizePlan", () => {
  it("spends one day on Maundy Thursday for five days off over Easter", () => {
    const { plan: result } = plan("ZH", 2027, 1);
    expect(result.blocks).toHaveLength(1);
    expect(result.blocks[0]).toMatchObject({
      start: "2027-03-25",
      end: "2027-03-29",
      vacationDates: ["2027-03-25"],
      freeDays: 5,
      holidayNames: ["Karfreitag", "Ostermontag"],
    });
  });

  it("plans nothing without vacation days", () => {
    expect(plan("BE", 2027, 0).plan).toEqual({ blocks: [], vacationDaysUsed: 0, freeDays: 0 });
  });

  it("uses Solothurn's half day on 1 May", () => {
    const { plan: result } = plan("SO", 2026, 0.5);
    expect(result.vacationDaysUsed).toBe(0.5);
    expect(result.blocks[0]).toMatchObject({ start: "2026-05-01", end: "2026-05-03", freeDays: 3 });
  });

  it.each(["ZH", "GE", "TI", "SO", "AG", "NE"])("keeps every plan valid in %s", (code) => {
    for (const budget of [3, 10, 25]) {
      const { plan: result } = plan(code, 2027, budget);
      expect(result.vacationDaysUsed).toBeLessThanOrEqual(budget);
      for (const block of result.blocks) {
        expect(block.vacationDates.every((date) => date.startsWith("2027-"))).toBe(true);
        expect(block.vacationDates.every((date) => !isWeekend(date))).toBe(true);
      }
      const sorted = result.blocks.toSorted((a, b) => a.start.localeCompare(b.start));
      sorted.slice(1).forEach((block, index) => {
        const previous = sorted[index];
        expect(previous !== undefined && block.start > addDays(previous.end, 1)).toBe(true);
      });
    }
  });

  it("never gets worse with a bigger budget", () => {
    let previous = 0;
    for (let budget = 0; budget <= 30; budget++) {
      const score = scoreOf(plan("LU", 2027, budget).plan.blocks);
      expect(score).toBeGreaterThanOrEqual(previous);
      previous = score;
    }
  });

  it("prefers real breaks over long weekends", () => {
    const { blocks } = plan("ZH", 2027, 20).plan;
    expect(blocks.every((block) => block.freeDays >= 4)).toBe(true);
    expect(blocks.find((block) => block.holidayNames.includes("Karfreitag"))?.freeDays).toBeGreaterThanOrEqual(10);
  });

  it("finds the true optimum on a small calendar (checked by brute force)", () => {
    const holidays = new Set<IsoDate>(["2027-05-06", "2027-05-17"]);
    /**
     * Classifies a test day.
     * @param date - The day.
     * @returns Its kind.
     */
    const kindOf = (date: IsoDate): DayKind => {
      if (isWeekend(date)) return "weekend";
      return holidays.has(date) ? "holiday" : "workday";
    };
    const days: PlannerDay[] = Array.from({ length: 28 }, (_, index) => {
      const date = addDays("2027-04-26", index);
      return { date, kind: kindOf(date) };
    });
    const candidates = findCandidateBlocks(days, 2027, 30);

    /**
     * Best total free days of non-overlapping candidates within a budget, by exhaustive search.
     * @param from - First candidate index to consider.
     * @param budget - Remaining budget in half days.
     * @param chosen - Candidates chosen so far.
     * @returns The best total.
     */
    const bruteForce = (from: number, budget: number, chosen: CandidateBlock[]): number => {
      let best = scoreOf(chosen);
      for (let index = from; index < candidates.length; index++) {
        const candidate = candidates[index];
        if (candidate === undefined || candidate.cost > budget) continue;
        const overlaps = chosen.some(
          (other) => candidate.startIndex <= other.endIndex && other.startIndex <= candidate.endIndex,
        );
        if (!overlaps) best = Math.max(best, bruteForce(index + 1, budget - candidate.cost, [...chosen, candidate]));
      }
      return best;
    };

    for (const budget of [1, 2, 3, 4, 6]) {
      expect(scoreOf(optimizePlan(days, 2027, budget).blocks), `budget ${budget}`).toBe(bruteForce(0, budget * 2, []));
    }
  });
});

describe("findBridgeDays", () => {
  it("lists the classic bridges of Zurich 2027 in date order", () => {
    const { bridges } = plan("ZH", 2027, 0);
    const ascension = bridges.find((bridge) => bridge.holidayNames.includes("Auffahrt"));
    expect(ascension).toMatchObject({ vacationDates: ["2027-05-07"], freeDays: 4, efficiency: 4 });
    const starts = bridges.map((bridge) => bridge.start);
    expect(starts).toEqual(starts.toSorted((a, b) => a.localeCompare(b)));
    expect(bridges.every((bridge) => bridge.vacationDays <= 4)).toBe(true);
  });
});
