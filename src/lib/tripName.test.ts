import { describe, expect, it } from "vitest";

import { HOLIDAY_DEFINITIONS } from "../domain/holidays/holidayDefinitions";
import type { Block } from "../domain/planner/types";

import { TRIP_NAME_LENGTH, tripName } from "./tripName";

/**
 * A break with the given holidays, starting on a date.
 * @param holidayNames - Holidays inside.
 * @param start - First day.
 * @returns The block.
 */
const block = (holidayNames: string[], start = "2027-03-20"): Block => ({
  start: start as Block["start"],
  end: start as Block["end"],
  vacationDates: [],
  vacationDays: 1,
  freeDays: 4,
  holidayNames,
});

describe("tripName", () => {
  it("names breaks after their holidays", () => {
    expect(tripName(block(["Karfreitag", "Ostermontag"]))).toBe("Ostern");
    expect(tripName(block(["Tag der Arbeit", "Auffahrt"]))).toBe("1. Mai + Auffahrt");
  });

  it("tightens or shortens names that don't fit", () => {
    expect(tripName(block(["Auffahrt", "Pfingstmontag"]))).toBe("Auffahrt+Pfingsten");
    expect(tripName(block(["Allerheiligen", "Mariä Empfängnis"]))).toBe("Allerheiligen");
  });

  it("names breaks without holidays by season", () => {
    expect(tripName(block([], "2027-07-12"))).toBe("Sommerferien");
    expect(tripName(block([], "2027-10-04"))).toBe("Herbstferien");
  });

  it("fits every holiday into the board", () => {
    for (const { name } of Object.values(HOLIDAY_DEFINITIONS)) {
      expect(tripName(block([name])).length, name).toBeLessThanOrEqual(TRIP_NAME_LENGTH);
    }
  });
});
