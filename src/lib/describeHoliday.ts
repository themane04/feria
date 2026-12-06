import { isWeekend } from "../domain/calendar/isWeekend";
import type { ResolvedHoliday } from "../domain/holidays/types";
import type { Messages } from "../i18n/types";

/**
 * Explains in a few words how a holiday is regulated.
 * @param messages - Texts of the language.
 * @param holiday - The holiday.
 * @param variant - `checklist` for the planner (long words, mentions weekends), `table` for the holiday table.
 * @returns The explanation, e.g. "Gesetzlicher Feiertag. Frei ab Mittag."
 */
export const describeHoliday = (
  messages: Messages,
  holiday: ResolvedHoliday,
  variant: "checklist" | "table",
): string => {
  const info = messages.holidayInfo;
  const isChecklist = variant === "checklist";
  if (holiday.id === "bundesfeier") return isChecklist ? info.federalFree : info.federal;
  const legal = isChecklist ? info.legal : info.legalShort;
  const parts = [holiday.tier === "legal" ? legal : info.customary];
  if (holiday.note !== undefined) parts.push(messages.notes[holiday.note]);
  else if (holiday.halfDay) parts.push(info.fromNoon);
  if (isChecklist && isWeekend(holiday.date)) parts.push(info.onWeekend);
  return isChecklist ? `${parts.join(". ")}.` : parts.join(". ");
};
