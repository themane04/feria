import type { ReactElement } from "react";

import type { Messages } from "../../i18n/types";

type Props = {
  messages: Messages;
  showVacation: boolean;
};

/**
 * Explains the colors of the year calendar, like the footnotes of a timetable.
 * @param props - Whether vacation colors are shown.
 * @returns The legend.
 */
export const CalendarLegend = ({ messages, showVacation }: Props): ReactElement => {
  const entries = [
    ...(showVacation
      ? [
          { swatch: "bg-vacation", label: messages.calendar.legendVacation },
          { swatch: "bg-vacation-soft", label: messages.calendar.legendInBlock },
        ]
      : []),
    { swatch: "bg-holiday-soft ring-1 ring-holiday/50 ring-inset", label: messages.calendar.legendHoliday },
    { swatch: "bg-weekend", label: messages.calendar.legendWeekend },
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
