import type { ReactElement } from "react";

import { formatDate } from "../../domain/calendar/formatDate";
import type { Block } from "../../domain/planner/types";
import { formatDays } from "../../lib/formatDays";
import { formatRange } from "../../lib/formatRange";

type Props = {
  blocks: readonly Block[];
  /** Shown when there are no blocks. */
  emptyText: string;
};

/**
 * Lists vacation blocks in date order: when you are off, which days to enter and what it gets you.
 * @param props - The blocks.
 * @returns The list.
 */
export const BlockList = ({ blocks, emptyText }: Props): ReactElement => {
  if (blocks.length === 0) return <p className="border-t border-line py-4 text-muted">{emptyText}</p>;
  return (
    <ol className="border-b border-line">
      {blocks.map((block) => (
        <li
          key={block.start}
          className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-4"
        >
          <p className="font-semibold">{formatRange(block.start, block.end)}</p>
          <p className="text-right font-semibold whitespace-nowrap tabular">
            {formatDays(block.freeDays, "Tag", "Tage")} frei
          </p>
          <p className="text-muted">
            {formatDays(block.vacationDays, "Ferientag", "Ferientage")} eingeben:{" "}
            {block.vacationDates.map((date) => formatDate(date, "short")).join(", ")}
          </p>
          {block.holidayNames.length > 0 && (
            <p className="col-span-2 text-sm text-holiday sm:col-span-1 sm:col-start-1">
              {block.holidayNames.join(", ")}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
};
