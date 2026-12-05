import type { ReactElement } from "react";

type Props = {
  showVacation: boolean;
};

/**
 * Explains the colors of the year calendar, like the footnotes of a timetable.
 * @param props - Whether vacation colors are shown.
 * @returns The legend.
 */
export const CalendarLegend = ({ showVacation }: Props): ReactElement => {
  const entries = [
    ...(showVacation
      ? [
          { swatch: "bg-abfahrt", label: "Ferien eingeben" },
          { swatch: "bg-abfahrt-soft", label: "Frei am Stück" },
        ]
      : []),
    { swatch: "bg-holiday-soft ring-1 ring-holiday/50 ring-inset", label: "Feiertag" },
    { swatch: "bg-weekend", label: "Wochenende" },
  ];
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
      {entries.map((entry) => (
        <li key={entry.label} className="flex items-center gap-2">
          <span aria-hidden="true" className={`size-4 rounded-sm ${entry.swatch}`} />
          {entry.label}
        </li>
      ))}
    </ul>
  );
};
