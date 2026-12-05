import type { ReactElement } from "react";

import type { BoardRow } from "../../lib/boardRow";
import { TRIP_NAME_LENGTH } from "../../lib/tripName";

import { BoardClock } from "./BoardClock";
import { FlapText } from "./FlapText";

type Props = {
  /** Accessible name of the board. */
  label: string;
  rows: readonly BoardRow[];
  /** Heading of the first column. */
  dateHeading?: string;
  /** Heading of the name column, e.g. "Ferien" or "Kanton". */
  nameHeading: string;
  /** Shown when there are no rows. */
  emptyText: string;
  summary?: { label: string; freeDays: number };
  /** Milliseconds between rows when the board fills. */
  stagger?: number;
};

const NUMBER = new Intl.NumberFormat("de-CH", { maximumFractionDigits: 1 });

/**
 * The departure board: every break is a departure, with its date, name, vacation days and days off on split-flap
 * cells. Stays dark on the light page like a real board. The cells rattle when the plan changes.
 * @param props - Rows, headings and an optional summary.
 * @returns The board.
 */
export const DepartureBoard = ({
  label,
  rows,
  dateHeading = "Datum",
  nameHeading,
  emptyText,
  summary,
  stagger = 90,
}: Props): ReactElement => {
  const showVacation = rows.some((row) => row.vacationDays !== undefined);
  return (
    <section
      aria-label={label}
      className="rounded-2xl bg-board p-4 text-base text-flap-text shadow-2xl shadow-board/30 sm:p-7 sm:text-lg lg:text-[1.5rem]"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-flap pb-3 sm:pb-4">
        <p className="flex items-baseline gap-3 font-display text-base sm:gap-4 sm:text-lg">
          <span className="text-2xl font-bold text-abfahrt sm:text-3xl">Abfahrt</span>
          <span lang="fr" className="text-board-dim">
            Départ
          </span>
          <span lang="it" className="text-board-dim">
            Partenza
          </span>
        </p>
        <BoardClock />
      </div>

      <div
        aria-hidden="true"
        className="mt-3 hidden grid-cols-[auto_1fr_auto_auto] gap-x-[0.9em] font-display text-[0.7em] text-board-dim sm:grid"
      >
        <span className="w-[6em]">{dateHeading}</span>
        <span>{nameHeading}</span>
        {showVacation ? <span className="w-[4em] text-right">Ferientage</span> : <span />}
        <span className="w-[4.5em] text-right">Tage frei</span>
      </div>

      {rows.length === 0 ? (
        <p className="py-6 font-display text-lg text-board-dim">{emptyText}</p>
      ) : (
        <ol className="mt-1">
          {rows.map((row, index) => (
            <li
              key={row.key}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-x-[0.9em] gap-y-1.5 border-b border-flap/70 py-3 last:border-b-0 sm:grid-cols-[auto_1fr_auto_auto]"
            >
              <span className="sr-only">{row.spoken}</span>
              <span className="col-start-1 row-start-1">
                <FlapText text={row.date} length={6} delay={index * stagger} />
              </span>
              <span className="col-span-3 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                <FlapText text={row.name} length={TRIP_NAME_LENGTH} delay={index * stagger + 60} />
              </span>
              {showVacation && (
                <span className="hidden justify-self-end sm:col-start-3 sm:row-start-1 sm:block">
                  <FlapText
                    text={row.vacationDays === undefined ? "" : NUMBER.format(row.vacationDays)}
                    length={3}
                    align="right"
                    delay={index * stagger + 120}
                  />
                </span>
              )}
              <span className="col-start-3 row-start-1 flex items-center gap-[0.4em] justify-self-end sm:col-start-4">
                <span className="text-abfahrt">
                  <FlapText text={String(row.freeDays)} length={2} align="right" delay={index * stagger + 160} />
                </span>
                <span aria-hidden="true" className="font-display text-[0.75em] text-board-dim sm:hidden">
                  Tage
                </span>
              </span>
              <span
                aria-hidden="true"
                className="col-span-3 row-start-3 text-[0.8125rem] leading-snug text-board-dim sm:col-span-3 sm:col-start-2 sm:row-start-2 sm:text-sm"
              >
                {row.details.map((detail) => (
                  <span key={detail} className="block sm:mr-6 sm:inline">
                    {detail}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ol>
      )}

      {summary !== undefined && (
        <div className="mt-2 flex items-center justify-between gap-4 border-t border-flap pt-4">
          <p className="font-display text-lg font-semibold text-abfahrt sm:text-2xl">{summary.label}</p>
          <p className="flex items-center gap-[0.5em]">
            <span className="sr-only">{summary.freeDays} Tage frei</span>
            <FlapText text={String(summary.freeDays)} length={3} align="right" delay={rows.length * stagger + 200} />
            <span aria-hidden="true" className="font-display text-lg font-semibold text-abfahrt sm:text-2xl">
              Tage frei
            </span>
          </p>
        </div>
      )}
    </section>
  );
};
