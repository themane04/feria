import type { ReactElement } from "react";

import { addDays } from "../../domain/calendar/addDays";
import type { IsoDate } from "../../domain/calendar/isoDate";
import type { Block, PlannerDay } from "../../domain/planner/types";
import type { Messages } from "../../i18n/types";

import { CalendarLegend } from "./CalendarLegend";
import { MonthCalendar } from "./MonthCalendar";

type Props = {
  messages: Messages;
  year: number;
  days: readonly PlannerDay[];
  /** Planned blocks; leave empty to show holidays only. */
  blocks: readonly Block[];
};

/**
 * Lists every date of a block.
 * @param block - Vacation block.
 * @returns The dates from start to end.
 */
const datesOf = (block: Block): IsoDate[] => {
  const dates: IsoDate[] = [];
  for (let date = block.start; date <= block.end; date = addDays(date, 1)) dates.push(date);
  return dates;
};

/**
 * The whole year at a glance: twelve months with holidays, weekends and the planned vacation.
 * @param props - Year, its planner days and the planned blocks.
 * @returns The year calendar.
 */
export const YearCalendar = ({ messages, year, days, blocks }: Props): ReactElement => {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const vacation = new Set(blocks.flatMap((block) => block.vacationDates));
  const inBlock = new Set(blocks.flatMap(datesOf));

  return (
    <div className="rounded-2xl bg-sheet p-4 ring-1 ring-line sm:p-8">
      <CalendarLegend messages={messages} showVacation={blocks.length > 0} />
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 text-xs sm:gap-x-8 sm:gap-y-8 sm:text-sm lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 12 }, (_, index) => (
          <MonthCalendar
            key={index}
            messages={messages}
            year={year}
            month={index + 1}
            days={byDate}
            vacation={vacation}
            inBlock={inBlock}
          />
        ))}
      </div>
    </div>
  );
};
