import { describe, expect, it } from "vitest";

import { getMessages } from "../i18n/getMessages";

import { vacationRanges } from "./vacationRanges";

describe("vacationRanges", () => {
  it("joins consecutive days and splits at gaps", () => {
    const de = getMessages("de");
    expect(vacationRanges(de, ["2027-03-22", "2027-03-23", "2027-03-24", "2027-03-25"])).toEqual([
      "Mo 22.3. bis Do 25.3.",
    ]);
    expect(vacationRanges(de, ["2027-05-03", "2027-05-04", "2027-05-05", "2027-05-07"])).toEqual([
      "Mo 3.5. bis Mi 5.5.",
      "Fr 7.5.",
    ]);
    expect(vacationRanges(de, [])).toEqual([]);
  });

  it("uses the language's words", () => {
    expect(vacationRanges(getMessages("fr"), ["2027-03-22", "2027-03-23"])).toEqual(["du lun. 22.3. au mar. 23.3."]);
  });
});
