import { describe, expect, it } from "vitest";

import { CANTONS } from "./cantons";
import { findCanton } from "./findCanton";
import { findRegion } from "./findRegion";
import { HOLIDAY_DEFINITIONS } from "./holidayDefinitions";
import { resolveHolidays } from "./resolveHolidays";
import type { Canton } from "./types";

/**
 * Looks up a canton that must exist.
 * @param code - Canton abbreviation.
 * @returns The canton.
 */
const canton = (code: string): Canton => {
  const found = findCanton(code);
  if (found === undefined) throw new Error(`Unknown canton ${code}`);
  return found;
};

describe("holiday definitions", () => {
  it("moves the Easter holidays with Easter", () => {
    expect(HOLIDAY_DEFINITIONS.karfreitag.dateIn(2026)).toBe("2026-04-03");
    expect(HOLIDAY_DEFINITIONS.ostermontag.dateIn(2026)).toBe("2026-04-06");
    expect(HOLIDAY_DEFINITIONS.auffahrt.dateIn(2026)).toBe("2026-05-14");
    expect(HOLIDAY_DEFINITIONS.pfingstmontag.dateIn(2026)).toBe("2026-05-25");
    expect(HOLIDAY_DEFINITIONS.fronleichnam.dateIn(2026)).toBe("2026-06-04");
  });

  it.each([
    [2022, "2022-04-07"],
    [2023, "2023-04-13"],
    [2024, "2024-04-04"],
    [2025, "2025-04-03"],
    [2026, "2026-04-09"],
    [2027, "2027-04-01"],
  ])("puts the Näfelser Fahrt %i on %s, a week later in Holy Week", (year, expected) => {
    expect(HOLIDAY_DEFINITIONS.naefelserFahrt.dateIn(year)).toBe(expected);
  });

  it("finds the Genfer Bettag and the Bettagsmontag", () => {
    expect(HOLIDAY_DEFINITIONS.jeuneGenevois.dateIn(2027)).toBe("2027-09-09");
    expect(HOLIDAY_DEFINITIONS.jeuneGenevois.dateIn(2026)).toBe("2026-09-10");
    expect(HOLIDAY_DEFINITIONS.bettagsmontag.dateIn(2027)).toBe("2027-09-20");
    expect(HOLIDAY_DEFINITIONS.bettagsmontag.dateIn(2026)).toBe("2026-09-21");
  });
});

describe("canton data", () => {
  it("has all 26 cantons with unique codes and slugs", () => {
    expect(CANTONS).toHaveLength(26);
    expect(new Set(CANTONS.map((each) => each.code)).size).toBe(26);
    expect(new Set(CANTONS.map((each) => each.slug)).size).toBe(26);
  });

  it("never lists a holiday twice in a region", () => {
    for (const each of CANTONS) {
      for (const region of each.regions) {
        const ids = region.holidays.map((holiday) => holiday.id);
        expect(new Set(ids).size, `${each.code}/${region.id}`).toBe(ids.length);
      }
    }
  });

  it("keeps at most eight legal holidays per region besides 1 August (Art. 20a ArG)", () => {
    for (const each of CANTONS) {
      for (const region of each.regions) {
        const legal = region.holidays.filter((holiday) => holiday.tier === "legal");
        expect(legal.length, `${each.code}/${region.id}`).toBeLessThanOrEqual(8);
      }
    }
  });

  it("has New Year, Ascension and Christmas everywhere, the only holidays all cantons share", () => {
    for (const each of CANTONS) {
      for (const region of each.regions) {
        const ids = region.holidays.map((holiday) => holiday.id);
        expect(ids, `${each.code}/${region.id}`).toEqual(
          expect.arrayContaining(["neujahr", "auffahrt", "weihnachten"]),
        );
      }
    }
  });

  it("gives every region of a split canton a short name for the form", () => {
    for (const each of CANTONS.filter((canton) => canton.regions.length > 1)) {
      for (const region of each.regions) expect(region.shortName, `${each.code}/${region.id}`).toBeDefined();
    }
  });

  it("finds cantons by code or slug", () => {
    expect(findCanton("be")?.name).toBe("Bern");
    expect(findCanton("st-gallen")?.code).toBe("SG");
    expect(findCanton("xx")).toBeUndefined();
  });

  it("falls back to the default region", () => {
    expect(findRegion(canton("AG"), "bremgarten").id).toBe("bremgarten");
    expect(findRegion(canton("AG"), "nope").id).toBe("aarau-brugg-kulm-lenzburg-zofingen");
  });
});

describe("resolveHolidays", () => {
  it("matches the official 2026 list of canton Zurich", () => {
    const holidays = resolveHolidays(canton("ZH").regions[0], 2026).filter((holiday) => holiday.tier === "legal");
    expect(holidays.map((holiday) => holiday.date)).toEqual([
      "2026-01-01",
      "2026-04-03",
      "2026-04-06",
      "2026-05-01",
      "2026-05-14",
      "2026-05-25",
      "2026-08-01",
      "2026-12-25",
      "2026-12-26",
    ]);
  });

  it("drops Stephanstag in Appenzell when Christmas is on a Monday or Friday", () => {
    const region = canton("AR").regions[0];
    const has = (year: number): boolean =>
      resolveHolidays(region, year).some((holiday) => holiday.id === "stephanstag");
    expect(has(2027)).toBe(true);
    expect(has(2028)).toBe(false);
    expect(has(2026)).toBe(false);
  });

  it("marks the half day on 1 May in Solothurn", () => {
    const labourDay = resolveHolidays(canton("SO").regions[0], 2026).find((holiday) => holiday.id === "tagDerArbeit");
    expect(labourDay).toMatchObject({ date: "2026-05-01", halfDay: true, tier: "legal" });
  });

  it("keeps the Le Landeron holiday off by default in Neuchâtel", () => {
    const corpusChristi = resolveHolidays(canton("NE").regions[0], 2027).find(
      (holiday) => holiday.id === "fronleichnam",
    );
    expect(corpusChristi?.activeByDefault).toBe(false);
  });

  it("sorts by date and always adds Bundesfeier", () => {
    for (const each of CANTONS) {
      const holidays = resolveHolidays(each.regions[0], 2027);
      const dates = holidays.map((holiday) => holiday.date);
      expect(dates).toEqual(dates.toSorted((a, b) => a.localeCompare(b)));
      expect(
        holidays.some((holiday) => holiday.id === "bundesfeier"),
        each.code,
      ).toBe(true);
    }
  });
});
