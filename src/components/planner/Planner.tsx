import type { ReactElement } from "react";

import { MAX_VACATION_DAYS } from "../../config/site";
import type { HolidayId } from "../../domain/holidays/types";
import { createIcs } from "../../domain/ics/createIcs";
import { planYear } from "../../domain/planner/planYear";
import { blockToRow } from "../../lib/blockToRow";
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
import { DepartureBoard } from "../board/DepartureBoard";
import { YearCalendar } from "../calendar/YearCalendar";

import { Billett } from "./Billett";
import { SentenceForm } from "./SentenceForm";
import { StopLine } from "./StopLine";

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

  const place = `Kanton ${state.canton.name}`;

  return (
    <div>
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

      <div className="mt-12 sm:mt-16" aria-live="polite">
        <DepartureBoard
          label={`Dein Ferienfahrplan ${String(state.year)}`}
          rows={plan.blocks.map(blockToRow)}
          nameHeading="Ferien"
          emptyText="Trage oben ein, wie viele Ferientage du hast."
          {...(plan.blocks.length > 0 && {
            summary: {
              label: `Mit ${formatDays(plan.vacationDaysUsed, "Ferientag", "Ferientagen")}`,
              freeDays: plan.freeDays,
            },
          })}
        />
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-14">
        <div className="max-w-prose text-muted lg:pt-4">
          <p>
            Gib die gelben Tage als Ferien ein. Ein Wochenende hast du sowieso frei, darum zählt der Planer nur, was
            darüber hinausgeht: So bekommst du richtige Ferien rund um die Feiertage statt vieler langer Wochenenden.{" "}
            <a href="/methodik/" className="text-ink underline underline-offset-4 hover:bg-abfahrt">
              So rechnen wir
            </a>
          </p>
          {leftover > 0 && plan.vacationDaysUsed > 0 && (
            <p className="mt-3">
              {formatDays(leftover, "Ferientag bleibt", "Ferientage bleiben")} übrig, zum Beispiel für die Sommerferien.
            </p>
          )}
        </div>
        {plan.blocks.length > 0 && (
          <Billett
            from={place}
            year={state.year}
            vacationDays={plan.vacationDaysUsed}
            freeDays={plan.freeDays}
            trips={plan.blocks.length}
            onLoad={() => {
              downloadFile(
                createIcs(plan.blocks, new Date()),
                `ferien-${state.canton.slug}-${String(state.year)}.ics`,
                "text/calendar;charset=utf-8",
              );
            }}
          />
        )}
      </div>

      <section aria-labelledby="calendar-heading" className="mt-24 sm:mt-32">
        <h2 id="calendar-heading" className="mb-8 font-display text-4xl leading-none font-bold sm:text-6xl">
          Dein Jahr auf einen Blick
        </h2>
        <YearCalendar year={state.year} place={place} days={days} blocks={plan.blocks} />
      </section>

      <section
        aria-labelledby="stops-heading"
        className="mt-24 grid gap-10 sm:mt-32 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20"
      >
        <div className="lg:sticky lg:top-10 lg:self-start">
          <h2 id="stops-heading" className="font-display text-4xl leading-none font-bold sm:text-6xl">
            Wo hält dein Jahr?
          </h2>
          <p className="mt-5 max-w-prose text-muted">
            Jeder Feiertag ist ein Halt. Vorausgewählt ist, was im {place} gilt. Arbeitest du an einem Tag, tippe auf
            den Halt: Der Planer rechnet sofort neu.
          </p>
        </div>
        <fieldset>
          <legend className="sr-only">Welche Feiertage hast du frei?</legend>
          <StopLine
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
