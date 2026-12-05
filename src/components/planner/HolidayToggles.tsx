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
  const parts = [holiday.tier === "legal" ? "Gesetzlicher Feiertag" : "Kantonaler Ruhetag"];
  if (holiday.note !== undefined) parts.push(holiday.note);
  else if (holiday.halfDay) parts.push("Frei ab Mittag");
  if (isWeekend(holiday.date)) parts.push("Fällt aufs Wochenende");
  return `${parts.join(". ")}.`;
};

/**
 * Lets the user choose which holidays count as free, since employers handle the cantonal rest days differently.
 * @param props - Holidays of the year and which are active.
 * @returns The checkbox list.
 */
export const HolidayToggles = ({ holidays, active, onToggle }: Props): ReactElement => (
  <fieldset>
    <legend className="text-xl font-semibold">Welche Feiertage hast du frei?</legend>
    <p className="mt-1 max-w-prose text-muted">
      Vorausgewählt ist, was im Kanton gilt. Entferne den Haken bei Tagen, an denen du arbeiten musst.
    </p>
    <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
      {holidays.map((holiday) => {
        const isFixed = holiday.id === "bundesfeier";
        return (
          <li key={holiday.id} className="border-t border-line">
            <label className="flex cursor-pointer gap-3 py-3">
              <input
                type="checkbox"
                className="mt-1.5 size-4 shrink-0 accent-vacation"
                checked={active.has(holiday.id)}
                disabled={isFixed}
                onChange={(event) => {
                  onToggle(holiday.id, event.currentTarget.checked);
                }}
              />
              <span>
                <span className="font-semibold">{holiday.name}</span>{" "}
                <span className="tabular">{formatDate(holiday.date, "medium")}</span>
                <span className="block text-sm text-muted">
                  {isFixed ? "Bundesfeiertag. Überall frei." : describe(holiday)}
                </span>
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  </fieldset>
);
