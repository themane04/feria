import { describe, expect, it } from "vitest";

import { activeHolidayIds, parsePlannerState, serializePlannerState } from "./plannerState";

const YEARS = [2026, 2027, 2028];

describe("planner state in the URL", () => {
  it("falls back to defaults for missing or invalid values", () => {
    const state = parsePlannerState("?kanton=atlantis&jahr=1999&tage=abc&ohne=nope", YEARS, 2027);
    expect(state.canton.code).toBe("ZH");
    expect(state.year).toBe(2027);
    expect(state.vacationDays).toBe(20);
    expect(state.disabled.size).toBe(0);
  });

  it("clamps the budget to half days in range", () => {
    expect(parsePlannerState("?tage=7.3", YEARS, 2027).vacationDays).toBe(7.5);
    expect(parsePlannerState("?tage=-3", YEARS, 2027).vacationDays).toBe(0);
    expect(parsePlannerState("?tage=500", YEARS, 2027).vacationDays).toBe(60);
  });

  it("round-trips and leaves defaults out", () => {
    const search = "?kanton=neuenburg&jahr=2028&tage=12.5&ohne=bettagsmontag&mit=fronleichnam";
    const state = parsePlannerState(search, YEARS, 2027);
    expect(serializePlannerState(state, 2027)).toBe(search);
    expect(serializePlannerState(parsePlannerState("", YEARS, 2027), 2027)).toBe("");
  });

  it("activates opt-in holidays only when switched on", () => {
    const off = activeHolidayIds(parsePlannerState("?kanton=ne", YEARS, 2027));
    const on = activeHolidayIds(parsePlannerState("?kanton=ne&mit=fronleichnam", YEARS, 2027));
    expect(off.has("fronleichnam")).toBe(false);
    expect(on.has("fronleichnam")).toBe(true);
    expect(off.has("bundesfeier")).toBe(true);
  });
});
