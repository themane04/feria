import { useState, type ReactElement } from "react";

import { CANTONS } from "../../domain/holidays/cantons";
import type { Canton, Region } from "../../domain/holidays/types";
import type { Messages } from "../../i18n/types";
import { regionText } from "../../lib/regionText";
import { IconChevron, IconMinus, IconPlus } from "../icons";

type Props = {
  messages: Messages;
  canton: Canton;
  region: Region;
  year: number;
  years: readonly number[];
  vacationDays: number;
  maxVacationDays: number;
  onCanton: (canton: Canton) => void;
  onRegion: (region: Region) => void;
  onYear: (year: number) => void;
  onVacationDays: (days: number) => void;
};

const LABEL = "mb-1.5 block text-sm font-semibold";
const CONTROL =
  "h-12 w-full rounded-lg border border-line bg-sheet px-3 text-lg text-ink transition-colors hover:border-ink focus-visible:border-ink";

/**
 * The planner settings: canton (and area where the holidays differ), vacation days and year.
 * @param props - Current settings and change handlers.
 * @returns The form.
 */
export const PlannerForm = (props: Props): ReactElement => {
  const { messages, canton, region, year, years, vacationDays, maxVacationDays } = props;
  const texts = messages.form;
  // What the user is typing; an empty or half-typed number stays visible until the field loses focus.
  const [draft, setDraft] = useState<string | null>(null);
  const hasRegions = canton.regions.length > 1;

  return (
    <form
      className="grid gap-5 rounded-2xl bg-sheet p-5 shadow-sm ring-1 ring-line sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.4fr_1fr_auto]"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className={hasRegions ? "grid gap-5 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1" : ""}>
        <div>
          <label htmlFor="canton" className={LABEL}>
            {texts.canton}
          </label>
          <div className="relative">
            <select
              id="canton"
              className={`${CONTROL} appearance-none pr-10`}
              value={canton.code}
              onChange={(event) => {
                const next = CANTONS.find((each) => each.code === event.currentTarget.value);
                if (next !== undefined) props.onCanton(next);
              }}
            >
              {CANTONS.map((each) => (
                <option key={each.code} value={each.code}>
                  {messages.cantons[each.code]}
                </option>
              ))}
            </select>
            <IconChevron
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
            />
          </div>
        </div>
        {hasRegions && (
          <div>
            <label htmlFor="region" className={LABEL}>
              {texts.area}
            </label>
            <div className="relative">
              <select
                id="region"
                aria-describedby="region-hint"
                className={`${CONTROL} appearance-none pr-10`}
                value={region.id}
                onChange={(event) => {
                  const next = canton.regions.find((each) => each.id === event.currentTarget.value);
                  if (next !== undefined) props.onRegion(next);
                }}
              >
                {canton.regions.map((each) => (
                  <option key={each.id} value={each.id}>
                    {regionText(messages, canton, each).short}
                  </option>
                ))}
              </select>
              <IconChevron
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
              />
            </div>
            <p id="region-hint" className="mt-1.5 text-sm text-muted">
              {texts.areaHint(canton.code, regionText(messages, canton, region).name)}
            </p>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="vacation-days" className={LABEL}>
          {texts.vacationDays}
        </label>
        <div className="flex h-12 items-stretch">
          <button
            type="button"
            aria-label={texts.fewer}
            className="grid w-12 shrink-0 place-items-center rounded-l-lg border border-line bg-sheet transition-colors hover:border-ink disabled:opacity-40"
            disabled={vacationDays <= 0}
            onClick={() => {
              setDraft(null);
              props.onVacationDays(Math.ceil(vacationDays) - 1);
            }}
          >
            <IconMinus aria-hidden="true" className="size-5" />
          </button>
          <input
            id="vacation-days"
            type="number"
            inputMode="decimal"
            min={0}
            max={maxVacationDays}
            step={0.5}
            value={draft ?? String(vacationDays)}
            onChange={(event) => {
              const text = event.currentTarget.value;
              setDraft(text);
              const parsed = Number.parseFloat(text);
              if (Number.isFinite(parsed)) props.onVacationDays(parsed);
            }}
            onBlur={() => {
              setDraft(null);
            }}
            className="w-full min-w-0 [appearance:textfield] border-y border-line bg-sheet text-center font-display text-2xl font-bold tabular focus-visible:relative focus-visible:z-10 [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            type="button"
            aria-label={texts.more}
            className="grid w-12 shrink-0 place-items-center rounded-r-lg border border-line bg-sheet transition-colors hover:border-ink disabled:opacity-40"
            disabled={vacationDays >= maxVacationDays}
            onClick={() => {
              setDraft(null);
              props.onVacationDays(Math.floor(vacationDays) + 1);
            }}
          >
            <IconPlus aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <fieldset>
        <legend className={LABEL}>{texts.year}</legend>
        <div className="flex h-12 rounded-lg bg-weekend p-1">
          {years.map((each) => (
            <label key={each} className="flex-1 cursor-pointer">
              <input
                type="radio"
                name="year"
                value={each}
                checked={each === year}
                onChange={() => {
                  props.onYear(each);
                }}
                className="peer sr-only"
              />
              <span className="grid h-full place-items-center rounded-md px-3 font-display text-lg font-bold text-muted transition-colors peer-checked:bg-sheet peer-checked:text-ink peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-focus">
                {each}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </form>
  );
};
