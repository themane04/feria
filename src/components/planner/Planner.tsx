import type { ReactElement } from "react";

import { MAX_VACATION_DAYS } from "../../config/site";
import type { HolidayId } from "../../domain/holidays/types";
import { createIcs } from "../../domain/ics/createIcs";
import { planYear } from "../../domain/planner/planYear";
import { downloadFile } from "../../lib/downloadFile";
import { formatDays } from "../../lib/formatDays";
import {
  activeHolidayIds,
  clampVacationDays,
  parsePlannerState,
  serializePlannerState,
  type PlannerState,
} from "../../lib/plannerState";
import { replaceSearch, useSearch } from "../../lib/useSearch";
import { YearCalendar } from "../calendar/YearCalendar";
import { IconCalendarDownload } from "../icons";

import { BlockList } from "./BlockList";
import { HolidayToggles } from "./HolidayToggles";
import { SentenceForm } from "./SentenceForm";

type Props = {
  years: readonly number[];
  /** Year shown when the URL names none. */
  fallbackYear: number;
};

/**
 * Switches one holiday on or off, recording only the differences from the canton's defaults.
 * @param state - Current state.
 * @param id - The holiday.
 * @param isActive - Whether it should count as free.
 * @returns The changes to apply.
 */
const toggleHoliday = (state: PlannerState, id: HolidayId, isActive: boolean): Partial<PlannerState> => {
  const isDefault = state.region.holidays.find((holiday) => holiday.id === id)?.activeByDefault !== false;
  const disabled = new Set(state.disabled);
  const enabled = new Set(state.enabled);
  if (isDefault) {
    if (isActive) disabled.delete(id);
    else disabled.add(id);
  } else if (isActive) enabled.add(id);
  else enabled.delete(id);
  return { disabled, enabled };
};

/**
 * Writes the headline of the result.
 * @param vacationDays - Vacation days used.
 * @param freeDays - Free days gained.
 * @returns The headline.
 */
const headline = (vacationDays: number, freeDays: number): string =>
  vacationDays === 0
    ? "Trage ein, wie viele Ferientage du hast."
    : `So werden aus ${formatDays(vacationDays, "Ferientag", "Ferientagen")} ${formatDays(freeDays, "freier Tag", "freie Tage")}.`;

/**
 * The interactive planner. All settings live in the URL, so every plan can be bookmarked and shared.
 * @param props - The years on offer.
 * @returns The planner.
 */
export const Planner = ({ years, fallbackYear }: Props): ReactElement => {
  const search = useSearch();
  const state = parsePlannerState(search, years, fallbackYear);
  const active = activeHolidayIds(state);
  const { holidays, days, plan } = planYear(state.region, state.year, active, state.vacationDays);
  const leftover = state.vacationDays - plan.vacationDaysUsed;

  /**
   * Applies changes to the settings by writing them to the URL.
   * @param changes - The changed settings.
   */
  const update = (changes: Partial<PlannerState>): void => {
    replaceSearch(serializePlannerState({ ...state, ...changes }, fallbackYear));
  };

  return (
    <div className="space-y-14">
      <SentenceForm
        canton={state.canton}
        region={state.region}
        year={state.year}
        years={years}
        vacationDays={state.vacationDays}
        maxVacationDays={MAX_VACATION_DAYS}
        onCanton={(canton) => {
          update({ canton, region: canton.regions[0], disabled: new Set(), enabled: new Set() });
        }}
        onRegion={(region) => {
          update({ region, disabled: new Set(), enabled: new Set() });
        }}
        onYear={(year) => {
          update({ year });
        }}
        onVacationDays={(vacationDays) => {
          update({ vacationDays: clampVacationDays(vacationDays) });
        }}
      />

      <section aria-labelledby="result-heading" aria-live="polite">
        <h2 id="result-heading" className="text-2xl font-semibold text-balance sm:text-3xl">
          {headline(plan.vacationDaysUsed, plan.freeDays)}
        </h2>
        {leftover > 0 && plan.vacationDaysUsed > 0 && (
          <p className="mt-2 text-muted">
            {formatDays(leftover, "Ferientag bleibt", "Ferientage bleiben")} übrig, zum Beispiel für die Sommerferien.
          </p>
        )}
        <div className="mt-6">
          <BlockList blocks={plan.blocks} emptyText="Mit 0 Ferientagen gibt es nichts zu planen." />
        </div>
        {plan.blocks.length > 0 && (
          <button
            type="button"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 font-semibold text-paper hover:bg-vacation"
            onClick={() => {
              downloadFile(
                createIcs(plan.blocks, new Date()),
                `ferien-${state.canton.slug}-${String(state.year)}.ics`,
                "text/calendar;charset=utf-8",
              );
            }}
          >
            <IconCalendarDownload aria-hidden="true" className="size-5" />
            In den Kalender übernehmen
          </button>
        )}
      </section>

      <section aria-labelledby="calendar-heading">
        <h2 id="calendar-heading" className="mb-4 text-xl font-semibold">
          Dein Jahr {state.year}
        </h2>
        <YearCalendar year={state.year} days={days} blocks={plan.blocks} />
      </section>

      <HolidayToggles
        holidays={holidays}
        active={active}
        onToggle={(id, isActive) => {
          update(toggleHoliday(state, id, isActive));
        }}
      />
    </div>
  );
};
