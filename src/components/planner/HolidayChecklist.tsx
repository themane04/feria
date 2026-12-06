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
  if (holiday.id === "bundesfeier") return "Bundesfeiertag, überall frei.";
  const parts = [holiday.tier === "legal" ? "Gesetzlicher Feiertag" : "Kantonaler Ruhetag"];
  if (holiday.note !== undefined) parts.push(holiday.note);
  else if (holiday.halfDay) parts.push("Frei ab Mittag");
  if (isWeekend(holiday.date)) parts.push("Fällt aufs Wochenende");
  return `${parts.join(". ")}.`;
};

/**
 * The holidays of the canton as a checklist. Unchecked days count as working days.
 * @param props - Holidays of the year, which are active and the change handler.
 * @returns The checklist.
 */
export const HolidayChecklist = ({ holidays, active, onToggle }: Props): ReactElement => (
  <ul className="grid gap-x-8 rounded-2xl bg-sheet px-4 ring-1 ring-line sm:grid-cols-2 sm:px-6">
    {holidays.map((holiday) => {
      const isFixed = holiday.id === "bundesfeier";
      return (
        <li
          key={holiday.id}
          className="border-b border-line last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0"
        >
          <label className={`flex gap-3 py-3.5 ${isFixed ? "" : "cursor-pointer"}`}>
            <input
              type="checkbox"
              className="mt-1 size-5 shrink-0 accent-ink"
              checked={active.has(holiday.id)}
              disabled={isFixed}
              onChange={(event) => {
                onToggle(holiday.id, event.currentTarget.checked);
              }}
            />
            <span>
              <span className="font-semibold">{holiday.name}</span>{" "}
              <span className="text-muted tabular">{formatDate(holiday.date, "medium")}</span>
              <span className="block text-sm text-muted">{describe(holiday)}</span>
            </span>
          </label>
        </li>
      );
    })}
  </ul>
);
