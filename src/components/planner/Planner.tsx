import type { ReactElement } from "react";

import { MAX_VACATION_DAYS } from "../../config/site";
import type { HolidayId } from "../../domain/holidays/types";
import { createIcs } from "../../domain/ics/createIcs";
import { planYear } from "../../domain/planner/planYear";
import { formatDate } from "../../i18n/formatDate";
import { getMessages } from "../../i18n/getMessages";
import type { Locale } from "../../i18n/locales";
import type { Messages } from "../../i18n/types";
import { downloadFile } from "../../lib/downloadFile";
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
  locale: Locale;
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
 * The calendar file of a plan, with titles and descriptions in the user's language.
 * @param messages - Texts of the language.
 * @param blocks - The planned blocks.
 * @returns The iCalendar text.
 */
const calendarFile = (messages: Messages, blocks: Parameters<typeof createIcs>[0]): string =>
  createIcs(blocks, new Date(), {
    summary: (block) => messages.ics.summary(block.freeDays),
    description: (block) => {
      const text = messages.ics.description(
        block.vacationDates.map((date) => formatDate(messages, date, "medium")).join(", "),
        block.freeDays,
      );
      const holidays = block.holidayIds.map((id) => messages.holidays[id]).join(", ");
      return holidays === "" ? text : `${text} (${holidays})`;
    },
  });

/**
 * The interactive planner. All settings live in the URL, so every plan can be bookmarked and shared.
 * @param props - Language and the years on offer.
 * @returns The planner.
 */
export const Planner = ({ locale, years, fallbackYear }: Props): ReactElement => {
  const messages = getMessages(locale);
  const texts = messages.planner;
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
        messages={messages}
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
              {plan.blocks.length === 0 ? texts.noneTitle : texts.freeDays(plan.freeDays)}
            </h2>
            <p className="mt-1 text-lg text-muted">
              {plan.blocks.length === 0
                ? texts.noneHint
                : texts.summary(plan.vacationDaysUsed, plan.blocks.length, state.year)}
              {leftover > 0 && plan.vacationDaysUsed > 0 && ` ${texts.leftover(leftover)}`}
            </p>
          </div>
          {plan.blocks.length > 0 && (
            <button
              type="button"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-ink px-5 font-semibold text-sheet transition-colors hover:bg-ink/85"
              onClick={() => {
                downloadFile(
                  calendarFile(messages, plan.blocks),
                  `${texts.fileName}-${state.canton.slug}-${String(state.year)}.ics`,
                  "text/calendar;charset=utf-8",
                );
              }}
            >
              <IconCalendarAdd aria-hidden="true" className="size-5" />
              {texts.addToCalendar}
            </button>
          )}
        </div>
        <div className="mt-6">
          <BreakList messages={messages} blocks={plan.blocks} days={days} emptyText={texts.emptyBudget} />
        </div>
      </section>

      <section aria-labelledby="calendar-heading" className="mt-16">
        <h2 id="calendar-heading" className="font-display text-3xl font-bold sm:text-4xl">
          {texts.calendarTitle(state.year)}
        </h2>
        <p className="mt-1 mb-6 text-muted">{texts.calendarIntro}</p>
        <YearCalendar messages={messages} year={state.year} days={days} blocks={plan.blocks} />
      </section>

      <section aria-labelledby="holidays-heading" className="mt-16">
        <h2 id="holidays-heading" className="font-display text-3xl font-bold sm:text-4xl">
          {texts.holidaysTitle(state.canton.code)}
        </h2>
        <p className="mt-1 mb-6 max-w-prose text-muted">{texts.holidaysIntro}</p>
        <fieldset>
          <legend className="sr-only">{texts.holidaysLegend}</legend>
          <HolidayChecklist
            messages={messages}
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
