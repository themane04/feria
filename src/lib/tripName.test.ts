import { describe, expect, it } from "vitest";

import type { Block } from "../domain/planner/types";

import { tripName } from "./tripName";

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
    expect(tripName(block(["Auffahrt", "Pfingstmontag"]))).toBe("Auffahrt und Pfingsten");
    expect(tripName(block(["Neujahr", "Dreikönigstag", "Josefstag"]))).toBe("Neujahr, Dreikönig und Josefstag");
  });

  it("names breaks without holidays by season", () => {
    expect(tripName(block([], "2027-07-12"))).toBe("Sommerferien");
    expect(tripName(block([], "2027-10-04"))).toBe("Herbstferien");
  });
});
