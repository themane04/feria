import type { Block } from "../domain/planner/types";
import type { Messages } from "../i18n/types";

/**
 * Names a break without holidays in it by its season.
 * @param messages - Texts of the language.
 * @param block - The break.
 * @returns E.g. "Sommerferien".
 */
const seasonOf = (messages: Messages, block: Block): string => {
  const month = Number(block.start.slice(5, 7));
  if (month >= 6 && month <= 8) return messages.seasons.summer;
  if (month >= 9 && month <= 11) return messages.seasons.autumn;
  if (month >= 3 && month <= 5) return messages.seasons.spring;
  return messages.seasons.winter;
};

/**
 * Names a break the way people talk about it: "Ostern", "Auffahrt und Pfingsten".
 * @param messages - Texts of the language.
 * @param block - The break.
 * @returns The name.
 */
export const tripName = (messages: Messages, block: Block): string => {
  const names = [...new Set(block.holidayIds.map((id) => messages.trips[id]))];
  return names.length === 0 ? seasonOf(messages, block) : messages.list(names);
};
