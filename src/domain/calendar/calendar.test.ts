import { describe, expect, it } from "vitest";

import { addDays } from "./addDays";
import { daysBetween } from "./daysBetween";
import { easterSunday } from "./easterSunday";
import { formatDate } from "./formatDate";
import { isoWeekday } from "./isoWeekday";
import { monthGrid } from "./monthGrid";
import { nthWeekdayOfMonth } from "./nthWeekdayOfMonth";

describe("easterSunday", () => {
  it.each([
    [1818, "1818-03-22"],
    [2000, "2000-04-23"],
    [2019, "2019-04-21"],
    [2024, "2024-03-31"],
    [2025, "2025-04-20"],
    [2026, "2026-04-05"],
    [2027, "2027-03-28"],
    [2028, "2028-04-16"],
    [2038, "2038-04-25"],
  ])("finds Easter %i on %s", (year, expected) => {
    expect(easterSunday(year)).toBe(expected);
  });
});

describe("date helpers", () => {
  it("adds days across months, years and the DST switch", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-03-28", 1)).toBe("2027-03-29");
    expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
  });

  it("counts days between dates", () => {
    expect(daysBetween("2027-01-01", "2027-12-31")).toBe(364);
    expect(daysBetween("2027-01-10", "2027-01-01")).toBe(-9);
  });

  it("returns ISO weekdays", () => {
    expect(isoWeekday("2027-05-06")).toBe(4);
    expect(isoWeekday("2027-08-01")).toBe(7);
  });

  it("finds the n-th weekday of a month", () => {
    expect(nthWeekdayOfMonth(2027, 9, 7, 3)).toBe("2027-09-19");
    expect(nthWeekdayOfMonth(2026, 4, 4, 1)).toBe("2026-04-02");
  });

  it("formats dates in Swiss German", () => {
    expect(formatDate("2027-05-06", "long")).toBe("Donnerstag, 6. Mai 2027");
    expect(formatDate("2027-05-06", "short")).toBe("6.5.");
  });
});

describe("monthGrid", () => {
  it("starts weeks on Monday and pads the edges", () => {
    const february = monthGrid(2027, 2);
    expect(february[0]).toEqual([
      "2027-02-01",
      "2027-02-02",
      "2027-02-03",
      "2027-02-04",
      "2027-02-05",
      "2027-02-06",
      "2027-02-07",
    ]);
    expect(february).toHaveLength(4);

    const may = monthGrid(2027, 5);
    expect(may[0]?.slice(0, 5)).toEqual([null, null, null, null, null]);
    expect(may[0]?.[5]).toBe("2027-05-01");
    expect(may.at(-2)?.at(-1)).toBe("2027-05-30");
    expect(may.at(-1)).toEqual(["2027-05-31", null, null, null, null, null, null]);
    expect(may.flat().filter(Boolean)).toHaveLength(31);
  });
});
