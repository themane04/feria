import type { ReactElement } from "react";

type Props = {
  showVacation: boolean;
};

/**
 * Explains the colors of the year calendar.
 * @param props - Whether vacation colors are shown.
 * @returns The legend.
 */
export const CalendarLegend = ({ showVacation }: Props): ReactElement => {
  const entries = [
    { swatch: "bg-holiday-soft ring-1 ring-holiday/40 ring-inset", label: "Feiertag" },
    { swatch: "bg-weekend", label: "Wochenende" },
    ...(showVacation
      ? [
          { swatch: "bg-vacation", label: "Ferientag eingeben" },
          { swatch: "bg-vacation-soft", label: "Frei am Stück" },
        ]
      : []),
  ];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
      {entries.map((entry) => (
        <li key={entry.label} className="flex items-center gap-2">
          <span aria-hidden="true" className={`size-3.5 rounded-sm ${entry.swatch}`} />
          {entry.label}
        </li>
      ))}
    </ul>
  );
};
