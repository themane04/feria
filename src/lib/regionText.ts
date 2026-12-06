import type { Canton, Region } from "../domain/holidays/types";
import type { Messages } from "../i18n/types";

/**
 * The name of an area of a split canton.
 * @param messages - Texts of the language.
 * @param canton - The canton.
 * @param region - One of its areas.
 * @returns Full and short name; empty when the canton is not split.
 */
export const regionText = (messages: Messages, canton: Canton, region: Region): { name: string; short: string } =>
  messages.regions[`${canton.code}/${region.id}`] ?? { name: "", short: "" };
