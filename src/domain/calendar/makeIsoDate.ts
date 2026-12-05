import type { IsoDate } from "./isoDate";
import { toIsoDate } from "./toIsoDate";

/**
 * Builds an ISO date from its parts.
 * @param year - Full year, e.g. 2027.
 * @param month - Month from 1 (January) to 12 (December).
 * @param day - Day of the month.
 * @returns The date as `YYYY-MM-DD`.
 */
export const makeIsoDate = (year: number, month: number, day: number): IsoDate =>
  toIsoDate(new Date(Date.UTC(year, month - 1, day)));
