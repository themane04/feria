import { addDays } from "../calendar/addDays";
import type { IsoDate } from "../calendar/isoDate";
import type { Block } from "../planner/types";

const LINE_LIMIT = 75;
const encoder = new TextEncoder();

/**
 * Escapes text for an iCalendar property value (RFC 5545, 3.3.11).
 * @param text - Plain text.
 * @returns The escaped text.
 */
const escapeText = (text: string): string =>
  text.replaceAll(/[\\;,]/g, (character) => `\\${character}`).replaceAll("\n", String.raw`\n`);

/**
 * Folds a content line at 75 octets without splitting a character (RFC 5545, 3.1).
 * @param line - Unfolded content line.
 * @returns The folded line, continuation lines start with a space.
 */
const fold = (line: string): string => {
  const parts: string[] = [];
  let current = "";
  let currentBytes = 0;
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    const limit = parts.length === 0 ? LINE_LIMIT : LINE_LIMIT - 1;
    if (currentBytes + bytes > limit) {
      parts.push(current);
      current = "";
      currentBytes = 0;
    }
    current += character;
    currentBytes += bytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
};

/**
 * Formats a date as an iCalendar DATE value.
 * @param isoDate - Date as `YYYY-MM-DD`.
 * @returns The date as `YYYYMMDD`.
 */
const icsDate = (isoDate: IsoDate): string => isoDate.replaceAll("-", "");

/**
 * Formats a moment as an iCalendar UTC DATE-TIME value.
 * @param date - The moment.
 * @returns The value as `YYYYMMDDTHHMMSSZ`.
 */
const icsTimestamp = (date: Date): string =>
  date
    .toISOString()
    .replaceAll(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

/** The texts of one calendar entry, written by the caller in the user's language. */
export type IcsTexts = {
  summary: (block: Block) => string;
  description: (block: Block) => string;
};

/**
 * Creates an iCalendar file with one all-day event per vacation block.
 * @param blocks - The planned blocks.
 * @param now - Creation time, written as DTSTAMP.
 * @param texts - Title and description of each entry.
 * @returns The file content with CRLF line endings.
 */
export const createIcs = (blocks: readonly Block[], now: Date, texts: IcsTexts): string => {
  const stamp = icsTimestamp(now);
  const events = blocks.flatMap((block) => [
    "BEGIN:VEVENT",
    `UID:${icsDate(block.start)}-${icsDate(block.end)}@ferienplaner`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${icsDate(block.start)}`,
    `DTEND;VALUE=DATE:${icsDate(addDays(block.end, 1))}`,
    `SUMMARY:${escapeText(texts.summary(block))}`,
    `DESCRIPTION:${escapeText(texts.description(block))}`,
    "END:VEVENT",
  ]);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ferienplaner Schweiz//DE",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...events,
    "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
};
