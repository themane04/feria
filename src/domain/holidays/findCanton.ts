import { CANTONS } from "./cantons";
import type { Canton } from "./types";

/**
 * Looks up a canton by its abbreviation or URL slug, ignoring case.
 * @param key - Abbreviation (`BE`) or slug (`bern`).
 * @returns The canton, or undefined when nothing matches.
 */
export const findCanton = (key: string): Canton | undefined => {
  const normalized = key.toLowerCase();
  return CANTONS.find((canton) => canton.code.toLowerCase() === normalized || canton.slug === normalized);
};
