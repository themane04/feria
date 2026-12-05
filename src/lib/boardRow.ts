/** One departure on the board: a break, or a canton's best bridge day. */
export type BoardRow = {
  key: string;
  /** Board date, e.g. "25.03.". */
  date: string;
  name: string;
  /** Vacation days to enter; leave out to hide the column. */
  vacationDays?: number;
  freeDays: number;
  /** Small lines under the row: the full range, which days to enter. */
  details: readonly string[];
  /** The whole row as one sentence for screen readers. */
  spoken: string;
};
