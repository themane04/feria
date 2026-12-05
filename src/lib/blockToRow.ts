import { formatDate } from "../domain/calendar/formatDate";
import type { Block } from "../domain/planner/types";

import { boardDate } from "./boardDate";
import type { BoardRow } from "./boardRow";
import { formatDays } from "./formatDays";
import { formatRange } from "./formatRange";
import { tripName } from "./tripName";

/**
 * Turns a break into a departure on the board.
 * @param block - The break.
 * @returns The board row.
 */
export const blockToRow = (block: Block): BoardRow => {
  const name = tripName(block);
  const range = formatRange(block.start, block.end);
  const dates = block.vacationDates.map((date) => formatDate(date, "short")).join(", ");
  const vacation = formatDays(block.vacationDays, "Ferientag", "Ferientage");
  return {
    key: block.start,
    date: boardDate(block.start),
    name,
    vacationDays: block.vacationDays,
    freeDays: block.freeDays,
    details: [range, `Ferien eingeben: ${dates}`],
    spoken: `${name}, ${range}: ${vacation} eingeben am ${dates}, ${formatDays(block.freeDays, "Tag", "Tage")} frei.`,
  };
};
