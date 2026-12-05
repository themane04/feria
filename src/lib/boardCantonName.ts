import type { Canton } from "../domain/holidays/types";

import { TRIP_NAME_LENGTH } from "./tripName";

/** Official short forms for names too long for the board. */
const SHORT_NAMES: Partial<Record<Canton["code"], string>> = {
  AR: "Appenzell A.Rh.",
  AI: "Appenzell I.Rh.",
};

/**
 * A canton's name as it fits on the board.
 * @param canton - The canton.
 * @returns The name, shortened where needed.
 */
export const boardCantonName = (canton: Canton): string =>
  SHORT_NAMES[canton.code] ?? canton.name.slice(0, TRIP_NAME_LENGTH);
