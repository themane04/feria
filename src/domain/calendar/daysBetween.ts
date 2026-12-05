import { fromIsoDate } from "./fromIsoDate";
import type { IsoDate } from "./isoDate";

const MS_PER_DAY = 86_400_000;

/**
 * Counts the days from one date to another.
 * @param from - Start date.
 * @param to - End date.
 * @returns The number of days, negative when `to` is before `from`.
 */
export const daysBetween = (from: IsoDate, to: IsoDate): number =>
  Math.round((fromIsoDate(to).getTime() - fromIsoDate(from).getTime()) / MS_PER_DAY);
