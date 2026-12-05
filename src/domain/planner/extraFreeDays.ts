/** Days off an ordinary weekend gives anyway, without any vacation. */
const ORDINARY_WEEKEND = 2;

/**
 * What a stretch of free days is worth to the planner: the days beyond an ordinary weekend. A lone Friday off is worth
 * exactly the one vacation day it costs, while Maundy Thursday turns one vacation day into three extra days off. This
 * makes the planner prefer real breaks around holidays over many long weekends.
 * @param freeDays - Length of the stretch in days.
 * @returns The extra free days, zero or more.
 */
export const extraFreeDays = (freeDays: number): number => Math.max(0, freeDays - ORDINARY_WEEKEND);
