import { describe, expect, it } from "vitest";

import type { Block } from "../planner/types";

import { createIcs } from "./createIcs";

const block: Block = {
  start: "2027-05-06",
  end: "2027-05-09",
  vacationDates: ["2027-05-07"],
  vacationDays: 1,
  freeDays: 4,
  holidayNames: ["Auffahrt"],
};

describe("createIcs", () => {
  const ics = createIcs([block], new Date("2026-12-05T10:20:30.000Z"));
  const lines = ics.split("\r\n");

  it("writes a valid calendar with CRLF line endings", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics.replaceAll("\r\n", "")).not.toContain("\n");
  });

  it("writes all-day events with an exclusive end date", () => {
    expect(lines).toContain("DTSTART;VALUE=DATE:20270506");
    expect(lines).toContain("DTEND;VALUE=DATE:20270510");
    expect(lines).toContain("DTSTAMP:20261205T102030Z");
    expect(lines).toContain("UID:20270506-20270509@ferienplaner");
  });

  it("escapes backslashes, semicolons, commas and newlines", () => {
    const tricky = createIcs([{ ...block, holidayNames: ["A;B", "C\\D"] }], new Date(0)).replaceAll("\r\n ", "");
    expect(tricky).toContain("(A\\;B\\, C\\\\D)");
  });

  it("escapes text and folds lines at 75 octets", () => {
    expect(ics).toContain("SUMMARY:Ferien: 4 Tage frei");
    expect(ics).toContain("\\n");
    expect(ics).toContain("\\,");
    for (const line of lines) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });
});
