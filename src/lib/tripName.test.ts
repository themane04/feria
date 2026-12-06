import { describe, expect, it } from "vitest";

import type { HolidayId } from "../domain/holidays/types";
import type { Block } from "../domain/planner/types";
import { getMessages } from "../i18n/getMessages";

import { tripName } from "./tripName";

const de = getMessages("de");

/**
 * A break with the given holidays, starting on a date.
 * @param holidayIds - Holidays inside.
 * @param start - First day.
 * @returns The block.
 */
const block = (holidayIds: HolidayId[], start = "2027-03-20"): Block => ({
  start: start as Block["start"],
  end: start as Block["end"],
  vacationDates: [],
  vacationDays: 1,
  freeDays: 4,
  holidayIds,
});

describe("tripName", () => {
  it("names breaks after their holidays", () => {
    expect(tripName(de, block(["karfreitag", "ostermontag"]))).toBe("Ostern");
    expect(tripName(de, block(["auffahrt", "pfingstmontag"]))).toBe("Auffahrt und Pfingsten");
    expect(tripName(de, block(["neujahr", "dreikoenigstag", "josefstag"]))).toBe("Neujahr, Dreikönig und Josefstag");
    expect(tripName(getMessages("fr"), block(["auffahrt", "pfingstmontag"]))).toBe("Ascension et Pentecôte");
  });

  it("names breaks without holidays by season", () => {
    expect(tripName(de, block([], "2027-07-12"))).toBe("Sommerferien");
    expect(tripName(de, block([], "2027-10-04"))).toBe("Herbstferien");
    expect(tripName(getMessages("it"), block([], "2027-07-12"))).toBe("Vacanze estive");
  });
});
