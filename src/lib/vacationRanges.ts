import { addDays } from "../domain/calendar/addDays";
import type { IsoDate } from "../domain/calendar/isoDate";
import { formatDate } from "../i18n/formatDate";
import type { Messages } from "../i18n/types";

/**
 * Writes the vacation days to enter as short ranges a person can type into a leave request: consecutive working
 * days become "Mo 22.3. bis Do 25.3.", a weekend in between starts a new range.
 * @param messages - Texts of the language.
 * @param dates - Vacation dates in order.
 * @returns The ranges, e.g. ["Mo 3.5. bis Mi 5.5.", "Fr 7.5."].
 */
export const vacationRanges = (messages: Messages, dates: readonly IsoDate[]): string[] => {
  const ranges: [IsoDate, IsoDate][] = [];
  for (const date of dates) {
    const current = ranges.at(-1);
    if (current !== undefined && addDays(current[1], 1) === date) current[1] = date;
    else ranges.push([date, date]);
  }
  return ranges.map(([from, to]) =>
    from === to
      ? formatDate(messages, from, "compact")
      : messages.dates.range(formatDate(messages, from, "compact"), formatDate(messages, to, "compact")),
  );
};
