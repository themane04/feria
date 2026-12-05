import type { Canton, Region } from "./types";

/**
 * Picks a region of a canton by id, falling back to the canton's default region.
 * @param canton - The canton.
 * @param regionId - Region id, e.g. from the URL.
 * @returns The matching region or the first one.
 */
export const findRegion = (canton: Canton, regionId: string | undefined): Region =>
  canton.regions.find((region) => region.id === regionId) ?? canton.regions[0];
