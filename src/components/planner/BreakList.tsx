import type { ReactElement } from "react";

import type { IsoDate } from "../../domain/calendar/isoDate";
import type { Block, PlannerDay } from "../../domain/planner/types";
import type { Messages } from "../../i18n/types";
import { formatRange } from "../../lib/formatRange";
import { tripName } from "../../lib/tripName";
import { vacationRanges } from "../../lib/vacationRanges";

import { DayStrip } from "./DayStrip";

type Props = {
  messages: Messages;
  blocks: readonly Block[];
  days: readonly PlannerDay[];
  /** Shown when there are no breaks. */
  emptyText: string;
};

/**
 * The breaks as cards: name, how many days off, the days of the break, and which days to take off.
 * @param props - The breaks and the planner days.
 * @returns The list.
 */
export const BreakList = ({ messages, blocks, days, emptyText }: Props): ReactElement => {
  if (blocks.length === 0) {
    return <p className="rounded-2xl bg-sheet p-5 text-muted ring-1 ring-line">{emptyText}</p>;
  }
  const byDate = new Map<IsoDate, PlannerDay>(days.map((day) => [day.date, day]));
  return (
    <ol className="grid gap-3">
      {blocks.map((block) => (
        <li key={block.start} className="rounded-2xl bg-sheet p-4 ring-1 ring-line sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">{tripName(messages, block)}</h3>
            <p className="font-display text-2xl leading-tight font-bold tabular sm:text-3xl">
              {messages.planner.freeDays(block.freeDays)}
            </p>
          </div>
          <p className="text-muted">{formatRange(messages, block.start, block.end)}</p>
          <div className="mt-4">
            <DayStrip messages={messages} block={block} days={byDate} />
          </div>
          <p className="mt-4">
            <span className="mr-2 rounded bg-vacation px-1.5 py-0.5 font-semibold">{messages.planner.take}</span>
            {vacationRanges(messages, block.vacationDates).join(", ")}{" "}
            <span className="whitespace-nowrap text-muted">({messages.planner.vacationDays(block.vacationDays)})</span>
          </p>
        </li>
      ))}
    </ol>
  );
};
