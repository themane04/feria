import { CANTONS } from "./cantons";
import type { Source } from "./types";

/**
 * Every source the holiday data is based on, each once, federal sources first.
 * @returns The sources.
 */
export const allSources = (): Source[] => [
  ...new Map(CANTONS.flatMap((canton) => canton.sources).map((source) => [source.url, source])).values(),
];
