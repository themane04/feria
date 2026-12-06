import type { ReactElement } from "react";

import { addDays } from "../../domain/calendar/addDays";
import type { IsoDate } from "../../domain/calendar/isoDate";
import { isoWeekday } from "../../domain/calendar/isoWeekday";
import type { Block, PlannerDay } from "../../domain/planner/types";
import type { Messages } from "../../i18n/types";

type Props = {
  messages: Messages;
  block: Block;
  days: ReadonlyMap<IsoDate, PlannerDay>;
};

/**
 * Picks the colors of one day in the strip.
 * @param day - The day, if known.
 * @param isVacation - Whether it is a vacation day of the block.
 * @returns Tailwind classes.
 */
const colorsOf = (day: PlannerDay | undefined, isVacation: boolean): string => {
  if (isVacation) return "bg-vacation text-ink";
  if (day?.kind === "holiday") return "bg-holiday-soft text-holiday";
  if (day?.kind === "halfHoliday") return "bg-linear-to-br from-holiday-soft from-50% to-vacation to-50% text-holiday";
  return "bg-weekend text-muted";
};

/**
 * Every day of a break as a small tile, so the break shows how it is built: yellow days are taken off, red ones are
 * holidays, grey ones weekends. Visual only; the card states the same in words.
 * @param props - The break and the planner days.
 * @returns The strip.
 */
export const DayStrip = ({ messages, block, days }: Props): ReactElement => {
  const vacation = new Set(block.vacationDates);
  const dates: IsoDate[] = [];
  for (let date = block.start; date <= block.end; date = addDays(date, 1)) dates.push(date);

  return (
    <ol aria-hidden="true" className="flex flex-wrap gap-1">
      {dates.map((date) => (
        <li
          key={date}
          className={`flex w-9 flex-col items-center rounded-md py-1 leading-tight ${colorsOf(days.get(date), vacation.has(date))}`}
        >
          <span className="text-[0.6875rem]">{messages.dates.weekdaysMin[isoWeekday(date) - 1]}</span>
          <span className="font-display text-base font-bold tabular">{Number(date.slice(8, 10))}</span>
        </li>
      ))}
    </ol>
  );
};
