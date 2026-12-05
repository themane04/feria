import { useState, type ReactElement } from "react";

import { formatDays } from "../../lib/formatDays";
import { IconCalendarDownload } from "../icons";

type Props = {
  /** Where the trip starts, e.g. "Kanton Zürich". */
  from: string;
  year: number;
  vacationDays: number;
  freeDays: number;
  trips: number;
  onLoad: () => void;
};

/**
 * The plan as a ticket: from the canton into the year's breaks. Loading it into the calendar stamps it.
 * @param props - What the ticket shows and the download handler.
 * @returns The ticket.
 */
export const Billett = ({ from, year, vacationDays, freeDays, trips, onLoad }: Props): ReactElement => {
  // Counts the loads, so the stamp slams again on every click.
  const [loads, setLoads] = useState(0);

  return (
    <div className="relative flex overflow-hidden rounded-xl bg-sheet shadow-xl ring-1 shadow-ink/10 ring-line">
      <span aria-hidden="true" className="w-2.5 shrink-0 bg-abfahrt" />
      <div className="min-w-0 flex-1 p-4 sm:p-6">
        <p className="font-display text-sm font-semibold text-muted">Ferien-Billett {year}</p>
        <p className="mt-1 font-display text-2xl leading-tight font-bold sm:text-3xl">
          {from} <span className="font-normal text-muted">nach</span> Ferien
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
          <dt className="text-muted">Ferientage</dt>
          <dd className="font-semibold tabular">{formatDays(vacationDays, "Tag", "Tage")}</dd>
          <dt className="text-muted">Fahrten</dt>
          <dd className="font-semibold tabular">{trips}</dd>
        </dl>
        <button
          type="button"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-ink px-3.5 py-2.5 text-[0.9375rem] font-semibold whitespace-nowrap text-sheet transition-colors hover:bg-abfahrt hover:text-ink sm:px-4 sm:text-base"
          onClick={() => {
            onLoad();
            setLoads((count) => count + 1);
          }}
        >
          <IconCalendarDownload aria-hidden="true" className="size-5" />
          In den Kalender laden
        </button>
      </div>
      <div className="relative flex w-24 shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-line px-3 text-center sm:w-36">
        <span aria-hidden="true" className="absolute -top-3 -left-3.5 size-6 rounded-full bg-paper" />
        <span aria-hidden="true" className="absolute -bottom-3 -left-3.5 size-6 rounded-full bg-paper" />
        <span className="font-display text-5xl leading-none font-bold tabular sm:text-6xl">{freeDays}</span>
        <span className="mt-1 font-display text-base font-semibold">Tage frei</span>
      </div>
      {loads > 0 && (
        <span
          key={loads}
          aria-hidden="true"
          className="pointer-events-none absolute top-5 right-28 animate-stamp rounded-md border-[3px] border-holiday px-3 py-1 font-display text-lg font-extrabold text-holiday sm:right-44 sm:text-xl"
        >
          Geladen
        </span>
      )}
      <p role="status" className="sr-only">
        {loads > 0 ? "Kalenderdatei heruntergeladen" : ""}
      </p>
    </div>
  );
};
