import type { IsoDate } from "../calendar/isoDate";

export type DayKind = "workday" | "weekend" | "holiday" | "halfHoliday";

export type PlannerDay = {
  date: IsoDate;
  kind: DayKind;
  /** Set when a holiday falls on this day, also on weekends. */
  holidayName?: string;
};

/** A stretch of consecutive free days created by taking vacation on every working day in it. */
export type Block = {
  start: IsoDate;
  end: IsoDate;
  vacationDates: IsoDate[];
  /** Vacation days needed, half days count 0.5. */
  vacationDays: number;
  freeDays: number;
  /** Holidays on working days inside the block. */
  holidayNames: string[];
};

export type Plan = {
  blocks: Block[];
  vacationDaysUsed: number;
  freeDays: number;
};
