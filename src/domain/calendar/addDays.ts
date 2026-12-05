import { fromIsoDate } from "./fromIsoDate";
import type { IsoDate } from "./isoDate";
import { toIsoDate } from "./toIsoDate";

const MS_PER_DAY = 86_400_000;

/**
 * Moves an ISO date by a number of days.
 * @param isoDate - Start date.
 * @param days - Days to add, negative to go back.
 * @returns The shifted date.
 */
export const addDays = (isoDate: IsoDate, days: number): IsoDate =>
  toIsoDate(new Date(fromIsoDate(isoDate).getTime() + days * MS_PER_DAY));
