import { DEFAULT_CANTON, DEFAULT_VACATION_DAYS, MAX_VACATION_DAYS } from "../config/site";
import { findCanton } from "../domain/holidays/findCanton";
import { findRegion } from "../domain/holidays/findRegion";
import type { Canton, HolidayId, Region } from "../domain/holidays/types";

/** Everything the planner form controls. */
export type PlannerState = {
  canton: Canton;
  region: Region;
  year: number;
  vacationDays: number;
  /** Holidays active by default that the user switched off. */
  disabled: ReadonlySet<HolidayId>;
  /** Holidays inactive by default that the user switched on. */
  enabled: ReadonlySet<HolidayId>;
};

/**
 * The canton the planner starts with.
 * @returns The default canton.
 */
const defaultCanton = (): Canton => {
  const canton = findCanton(DEFAULT_CANTON);
  if (canton === undefined) throw new Error(`Default canton ${DEFAULT_CANTON} is missing`);
  return canton;
};

/**
 * Reads a list of holiday ids from a URL parameter, ignoring unknown ids.
 * @param value - Comma separated ids.
 * @param region - Region whose holidays are valid.
 * @returns The valid ids.
 */
const parseIds = (value: string | null, region: Region): Set<HolidayId> => {
  const valid = new Set<string>(region.holidays.map((holiday) => holiday.id));
  const ids = (value ?? "").split(",").filter((id): id is HolidayId => valid.has(id));
  return new Set(ids);
};

/**
 * Rounds a vacation budget to half days within the allowed range.
 * @param value - Raw number.
 * @returns The budget.
 */
export const clampVacationDays = (value: number): number =>
  Math.min(MAX_VACATION_DAYS, Math.max(0, Math.round(value * 2) / 2));

/**
 * Reads the planner state from URL search parameters, falling back to defaults for anything missing or invalid.
 * @param search - The query string, e.g. `?kanton=bern&tage=25`.
 * @param years - Years the planner offers.
 * @param fallbackYear - Year to use when none or an unknown one is given.
 * @returns The planner state.
 */
export const parsePlannerState = (search: string, years: readonly number[], fallbackYear: number): PlannerState => {
  const params = new URLSearchParams(search);
  const canton = findCanton(params.get("kanton") ?? "") ?? defaultCanton();
  const region = findRegion(canton, params.get("region") ?? "");
  const year = Number(params.get("jahr"));
  const days = Number.parseFloat(params.get("tage") ?? "");
  return {
    canton,
    region,
    year: years.includes(year) ? year : fallbackYear,
    vacationDays: Number.isFinite(days) ? clampVacationDays(days) : DEFAULT_VACATION_DAYS,
    disabled: parseIds(params.get("ohne"), region),
    enabled: parseIds(params.get("mit"), region),
  };
};

/**
 * Writes the planner state as URL search parameters, leaving out what matches the defaults.
 * @param state - The planner state.
 * @param fallbackYear - The default year, left out of the URL.
 * @returns The query string including `?`, or an empty string.
 */
export const serializePlannerState = (state: PlannerState, fallbackYear: number): string => {
  const params = new URLSearchParams();
  if (state.canton.code !== DEFAULT_CANTON) params.set("kanton", state.canton.slug);
  if (state.region.id !== state.canton.regions[0].id) params.set("region", state.region.id);
  if (state.year !== fallbackYear) params.set("jahr", String(state.year));
  if (state.vacationDays !== DEFAULT_VACATION_DAYS) params.set("tage", String(state.vacationDays));
  if (state.disabled.size > 0) params.set("ohne", [...state.disabled].join(","));
  if (state.enabled.size > 0) params.set("mit", [...state.enabled].join(","));
  const query = params.toString().replaceAll("%2C", ",");
  return query === "" ? "" : `?${query}`;
};

/**
 * The holidays that count as free days for a state.
 * @param state - The planner state.
 * @returns Ids of the active holidays.
 */
export const activeHolidayIds = (state: PlannerState): Set<HolidayId> =>
  new Set(
    state.region.holidays
      .filter((holiday) =>
        holiday.activeByDefault === false ? state.enabled.has(holiday.id) : !state.disabled.has(holiday.id),
      )
      .map((holiday) => holiday.id)
      .concat("bundesfeier"),
  );
