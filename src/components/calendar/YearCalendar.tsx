import type { ReactElement } from "react";

import { addDays } from "../../domain/calendar/addDays";
import type { IsoDate } from "../../domain/calendar/isoDate";
import type { Block, PlannerDay } from "../../domain/planner/types";

import { CalendarLegend } from "./CalendarLegend";
import { MonthCalendar } from "./MonthCalendar";

type Props = {
  year: number;
  /** Where the timetable applies, printed on the poster's band, e.g. "Kanton Zürich". */
  place: string;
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
 * The whole year as a printed timetable poster: twelve months with holidays, weekends and the planned vacation.
 * @param props - Year, place, its planner days and the planned blocks.
 * @returns The year calendar.
 */
export const YearCalendar = ({ year, place, days, blocks }: Props): ReactElement => {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const vacation = new Set(blocks.flatMap((block) => block.vacationDates));
  const inBlock = new Set(blocks.flatMap(datesOf));

  return (
    <div className="overflow-hidden rounded-2xl bg-sheet shadow-sm ring-1 ring-line">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 bg-abfahrt px-5 py-3 sm:px-8 sm:py-4">
        <p className="font-display text-2xl font-bold sm:text-3xl">Jahresfahrplan {year}</p>
        <p className="font-display text-lg font-semibold">{place}</p>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 p-4 text-xs sm:gap-x-8 sm:gap-y-8 sm:p-8 sm:text-sm lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 12 }, (_, index) => (
          <MonthCalendar
            key={index}
            year={year}
            month={index + 1}
            days={byDate}
            vacation={vacation}
            inBlock={inBlock}
          />
        ))}
      </div>
      <div className="border-t border-line px-5 py-4 sm:px-8">
        <CalendarLegend showVacation={blocks.length > 0} />
      </div>
    </div>
  );
};
