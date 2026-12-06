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
import { IconCalendarAdd } from "../icons";

import { BreakList } from "./BreakList";
import { HolidayChecklist } from "./HolidayChecklist";
import { PlannerForm } from "./PlannerForm";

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
    <div>
      <PlannerForm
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

      <section aria-labelledby="result-heading" className="mt-12">
        <div aria-live="polite" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 id="result-heading" className="font-display text-4xl leading-tight font-bold sm:text-5xl">
              {plan.blocks.length === 0
                ? "Noch keine Ferien geplant"
                : `${formatDays(plan.freeDays, "Tag", "Tage")} frei`}
            </h2>
            <p className="mt-1 text-lg text-muted">
              {plan.blocks.length === 0
                ? "Gib oben an, wie viele Ferientage du hast."
                : `mit ${formatDays(plan.vacationDaysUsed, "Ferientag", "Ferientagen")}, verteilt auf ${formatDays(plan.blocks.length, "Ferienblock", "Ferienblöcke")} im Jahr ${String(state.year)}.`}
              {leftover > 0 &&
                plan.vacationDaysUsed > 0 &&
                ` ${formatDays(leftover, "Ferientag bleibt", "Ferientage bleiben")} übrig.`}
            </p>
          </div>
          {plan.blocks.length > 0 && (
            <button
              type="button"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-ink px-5 font-semibold text-sheet transition-colors hover:bg-ink/85"
              onClick={() => {
                downloadFile(
                  createIcs(plan.blocks, new Date()),
                  `ferien-${state.canton.slug}-${String(state.year)}.ics`,
                  "text/calendar;charset=utf-8",
                );
              }}
            >
              <IconCalendarAdd aria-hidden="true" className="size-5" />
              Zum Kalender hinzufügen
            </button>
          )}
        </div>
        <div className="mt-6">
          <BreakList blocks={plan.blocks} days={days} emptyText="Mit 0 Ferientagen gibt es nichts zu planen." />
        </div>
      </section>

      <section aria-labelledby="calendar-heading" className="mt-16">
        <h2 id="calendar-heading" className="font-display text-3xl font-bold sm:text-4xl">
          Dein Jahr {state.year}
        </h2>
        <p className="mt-1 mb-6 text-muted">Alle Ferientage und Feiertage auf einen Blick.</p>
        <YearCalendar year={state.year} days={days} blocks={plan.blocks} />
      </section>

      <section aria-labelledby="holidays-heading" className="mt-16">
        <h2 id="holidays-heading" className="font-display text-3xl font-bold sm:text-4xl">
          Feiertage im Kanton {state.canton.name}
        </h2>
        <p className="mt-1 mb-6 max-w-prose text-muted">
          Hast du an einem dieser Tage nicht frei? Entferne den Haken, dann zählt er als Arbeitstag und der Plan passt
          sich an.
        </p>
        <fieldset>
          <legend className="sr-only">Welche Feiertage hast du frei?</legend>
          <HolidayChecklist
            holidays={holidays}
            active={active}
            onToggle={(id, isActive) => {
              update(toggleHoliday(state, id, isActive));
            }}
          />
        </fieldset>
      </section>
    </div>
  );
};
