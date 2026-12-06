import type { ReactElement } from "react";

import type { IsoDate } from "../../domain/calendar/isoDate";
import { monthGrid } from "../../domain/calendar/monthGrid";
import type { PlannerDay } from "../../domain/planner/types";
import type { Messages } from "../../i18n/types";

type Props = {
  messages: Messages;
  year: number;
  month: number;
  days: ReadonlyMap<IsoDate, PlannerDay>;
  vacation: ReadonlySet<IsoDate>;
  /** Free days that are part of a planned block. */
  inBlock: ReadonlySet<IsoDate>;
};

type DayLook = { className: string; label?: string | undefined };

/**
 * Decides how a day looks and what a screen reader hears for it.
 * @param messages - Texts of the language.
 * @param day - The planner day.
 * @param isVacation - Whether the plan takes vacation on it.
 * @param isInBlock - Whether it is a free day inside a planned block.
 * @returns Classes and an optional spoken label.
 */
const lookOf = (messages: Messages, day: PlannerDay, isVacation: boolean, isInBlock: boolean): DayLook => {
  const holiday = day.holidayId === undefined ? undefined : messages.holidays[day.holidayId];
  if (isVacation) {
    return day.kind === "halfHoliday"
      ? { className: "bg-vacation font-bold text-ink", label: messages.calendar.halfVacationDay(holiday ?? "") }
      : { className: "bg-vacation font-bold text-ink", label: messages.calendar.vacationDay };
  }
  if (day.kind === "holiday") {
    return { className: "bg-holiday-soft text-holiday font-semibold", label: holiday };
  }
  if (day.kind === "halfHoliday") {
    return {
      className: "bg-linear-to-br from-holiday-soft from-50% to-transparent to-50% text-holiday font-semibold",
      label: messages.calendar.halfHoliday(holiday ?? ""),
    };
  }
  if (isInBlock) return { className: "bg-vacation-soft", label: holiday };
  return { className: day.kind === "weekend" ? "bg-weekend text-muted" : "", label: holiday };
};

/**
 * One month as a table, Monday first, with holidays, weekends and planned vacation marked.
 * @param props - Month, its days and the plan.
 * @returns The month table.
 */
export const MonthCalendar = ({ messages, year, month, days, vacation, inBlock }: Props): ReactElement => (
  <table className="w-full table-fixed border-collapse text-center tabular">
    <caption className="pb-2 text-left font-display text-lg font-semibold capitalize sm:text-xl">
      {messages.dates.months[month - 1]}
    </caption>
    <thead>
      <tr>
        {messages.dates.weekdaysMin.map((short, index) => (
          <th key={short} scope="col" className="pb-1 text-[0.6875rem] font-normal text-muted sm:text-xs">
            <abbr title={messages.dates.weekdays[index]} className="no-underline">
              {short}
            </abbr>
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {monthGrid(year, month).map((week) => (
        <tr key={week.find((date) => date !== null) ?? "empty"}>
          {week.map((date, index) => {
            const day = date === null ? undefined : days.get(date);
            if (date === null || day === undefined) return <td key={`pad-${String(index)}`} />;
            const look = lookOf(messages, day, vacation.has(date), inBlock.has(date));
            return (
              <td key={date} className="p-px">
                <span className={`block rounded-sm py-1 leading-tight ${look.className}`}>
                  {Number(date.slice(8))}
                  {look.label !== undefined && <span className="sr-only">, {look.label}</span>}
                </span>
              </td>
            );
          })}
        </tr>
      ))}
    </tbody>
  </table>
);
