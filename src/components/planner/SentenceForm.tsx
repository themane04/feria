import { useState, type ComponentProps, type ReactElement, type ReactNode } from "react";

import { CANTONS } from "../../domain/holidays/cantons";
import type { Canton, Region } from "../../domain/holidays/types";
import { IconChevron } from "../icons";

type Props = {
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

const FIELD =
  "appearance-none rounded-none border-b-2 border-ink bg-transparent pr-7 font-semibold text-ink hover:border-vacation focus-visible:border-vacation";

/**
 * A select styled to sit inside the sentence.
 * @param props - The select and its options.
 * @param props.children - The options.
 * @returns The styled select.
 */
const InlineSelect = ({ children, ...props }: ComponentProps<"select"> & { children: ReactNode }): ReactElement => (
  <span className="relative inline-block">
    <select {...props} className={`${FIELD} [field-sizing:content] max-w-full`}>
      {children}
    </select>
    <IconChevron aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 size-5 -translate-y-1/2" />
  </span>
);

/**
 * The planner settings written as one sentence: "Ich arbeite im Kanton Bern und habe 20 Ferientage im Jahr 2027."
 * @param props - Current settings and change handlers.
 * @returns The form.
 */
export const SentenceForm = (props: Props): ReactElement => {
  const { canton, region, year, years, vacationDays, maxVacationDays } = props;
  // What the user is typing; empty or half-typed numbers stay visible until the field loses focus.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <form
      className="text-2xl leading-[1.9] text-balance sm:text-3xl sm:leading-[1.8]"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <label>
        Ich arbeite im Kanton{" "}
        <InlineSelect
          value={canton.code}
          onChange={(event) => {
            const next = CANTONS.find((each) => each.code === event.currentTarget.value);
            if (next !== undefined) props.onCanton(next);
          }}
        >
          {CANTONS.map((each) => (
            <option key={each.code} value={each.code}>
              {each.name}
            </option>
          ))}
        </InlineSelect>
      </label>
      {canton.regions.length > 1 && (
        <>
          {" "}
          <label className="whitespace-nowrap">
            (<span className="sr-only">Gebiet</span>
            <InlineSelect
              value={region.id}
              onChange={(event) => {
                const next = canton.regions.find((each) => each.id === event.currentTarget.value);
                if (next !== undefined) props.onRegion(next);
              }}
            >
              {canton.regions.map((each) => (
                <option key={each.id} value={each.id}>
                  {each.shortName ?? each.name}
                </option>
              ))}
            </InlineSelect>
            )
          </label>
        </>
      )}{" "}
      <label>
        und habe{" "}
        <input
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
          className={`${FIELD} w-[2.6em] [appearance:textfield] pr-0 text-center tabular [&::-webkit-inner-spin-button]:appearance-none`}
        />{" "}
        Ferientage
      </label>{" "}
      <label>
        im Jahr{" "}
        <InlineSelect
          value={year}
          onChange={(event) => {
            props.onYear(Number(event.currentTarget.value));
          }}
        >
          {years.map((each) => (
            <option key={each} value={each}>
              {each}
            </option>
          ))}
        </InlineSelect>
      </label>
      .
      {canton.regions.length > 1 && <p className="mt-3 text-base leading-normal text-muted">Gilt für: {region.name}</p>}
    </form>
  );
};
