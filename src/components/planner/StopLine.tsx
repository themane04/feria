import type { ReactElement } from "react";

import { formatDate } from "../../domain/calendar/formatDate";
import { isWeekend } from "../../domain/calendar/isWeekend";
import type { HolidayId, ResolvedHoliday } from "../../domain/holidays/types";

type Props = {
  holidays: readonly ResolvedHoliday[];
  active: ReadonlySet<HolidayId>;
  onToggle: (id: HolidayId, isActive: boolean) => void;
};

/**
 * Explains how a holiday is regulated, in a few words.
 * @param holiday - The holiday.
 * @returns The short explanation.
 */
const describe = (holiday: ResolvedHoliday): string => {
  if (holiday.id === "bundesfeier") return "Bundesfeiertag. Überall frei.";
  const parts = [holiday.tier === "legal" ? "Gesetzlicher Feiertag" : "Kantonaler Ruhetag"];
  if (holiday.note !== undefined) parts.push(holiday.note);
  else if (holiday.halfDay) parts.push("Frei ab Mittag");
  if (isWeekend(holiday.date)) parts.push("Fällt aufs Wochenende");
  return `${parts.join(". ")}.`;
};

/**
 * The year as a train line: every holiday is a stop. A stop you work on is skipped and no longer counts as free.
 * @param props - Holidays of the year, which are active and the change handler.
 * @returns The line, one checkbox per stop.
 */
export const StopLine = ({ holidays, active, onToggle }: Props): ReactElement => (
  <ol className="relative">
    <span
      aria-hidden="true"
      className="absolute top-5 bottom-5 left-[0.6875rem] w-1.5 -translate-x-1/2 rounded-full bg-ink"
    />
    {holidays.map((holiday) => {
      const isFixed = holiday.id === "bundesfeier";
      const isActive = active.has(holiday.id);
      return (
        <li key={holiday.id}>
          <label className={`group relative flex gap-5 py-3 ${isFixed ? "" : "cursor-pointer"}`}>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={isActive}
              disabled={isFixed}
              onChange={(event) => {
                onToggle(holiday.id, event.currentTarget.checked);
              }}
            />
            <span
              aria-hidden="true"
              className="relative z-10 mt-1 grid size-[1.375rem] shrink-0 place-items-center rounded-full border-4 border-ink bg-sheet transition-transform group-hover:scale-110 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-[:not(:checked)]:border-dashed peer-[:not(:checked)]:border-muted"
            >
              {isActive && <span className="size-2 rounded-full bg-holiday" />}
            </span>
            <span className={isActive ? "" : "text-muted"}>
              <span className="font-display text-xl leading-tight font-semibold sm:text-2xl">{holiday.name}</span>{" "}
              <span className="font-display text-lg text-muted tabular">{formatDate(holiday.date, "medium")}</span>
              <span className="block text-sm text-muted">
                {isActive ? describe(holiday) : "Kein Halt: du arbeitest an diesem Tag."}
              </span>
            </span>
          </label>
        </li>
      );
    })}
  </ol>
);
