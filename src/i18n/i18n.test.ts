import { describe, expect, it } from "vitest";

import { CANTONS } from "../domain/holidays/cantons";
import { HOLIDAY_DEFINITIONS } from "../domain/holidays/holidayDefinitions";

import { formatDate } from "./formatDate";
import { getMessages } from "./getMessages";
import { getPageTexts } from "./getPageTexts";
import { LOCALES } from "./locales";
import { localizePath, splitLocale } from "./localizePath";

describe("dates", () => {
  it("writes each language's own formats", () => {
    expect(formatDate(getMessages("de"), "2027-03-25", "medium")).toBe("Do., 25. März");
    expect(formatDate(getMessages("de"), "2027-05-06", "long")).toBe("Donnerstag, 6. Mai 2027");
    expect(formatDate(getMessages("fr"), "2027-03-25", "medium")).toBe("jeu. 25 mars");
    expect(formatDate(getMessages("fr"), "2027-05-01", "full")).toBe("1er mai 2027");
    expect(formatDate(getMessages("it"), "2027-03-25", "medium")).toBe("gio 25 marzo");
    expect(formatDate(getMessages("rm"), "2027-03-25", "medium")).toBe("gie, 25 da mars");
    expect(formatDate(getMessages("rm"), "2027-04-01", "medium")).toBe("gie, 1 d’avrigl");
    expect(formatDate(getMessages("de"), "2027-03-22", "compact")).toBe("Mo 22.3.");
  });
});

describe("dictionaries", () => {
  it("name every area of the split cantons in every language", () => {
    const keys = CANTONS.filter((canton) => canton.regions.length > 1).flatMap((canton) =>
      canton.regions.map((region) => `${canton.code}/${region.id}`),
    );
    for (const locale of LOCALES) {
      expect(Object.keys(getMessages(locale).regions).toSorted((a, b) => a.localeCompare(b))).toEqual(
        keys.toSorted((a, b) => a.localeCompare(b)),
      );
    }
  });

  it("have no empty texts", () => {
    const empty = (value: unknown, path: string): string[] => {
      if (typeof value === "string") return value.trim() === "" ? [path] : [];
      if (typeof value === "object" && value !== null) {
        return Object.entries(value).flatMap(([key, child]) => empty(child, `${path}.${key}`));
      }
      return [];
    };
    for (const locale of LOCALES) {
      expect(empty({ ...getMessages(locale), ...getPageTexts(locale) }, locale)).toEqual([]);
    }
  });

  it("cover every holiday", () => {
    for (const locale of LOCALES) {
      expect(Object.keys(getMessages(locale).holidays).toSorted((a, b) => a.localeCompare(b))).toEqual(
        Object.keys(HOLIDAY_DEFINITIONS).toSorted((a, b) => a.localeCompare(b)),
      );
    }
  });
});

describe("paths", () => {
  it("keep German at the root and prefix the others", () => {
    expect(localizePath("de", "/brueckentage/")).toBe("/brueckentage/");
    expect(localizePath("rm", "/brueckentage/")).toBe("/rm/brueckentage/");
    expect(splitLocale("/fr/methodik/")).toEqual({ locale: "fr", path: "/methodik/" });
    expect(splitLocale("/fr")).toEqual({ locale: "fr", path: "/" });
    expect(splitLocale("/methodik/")).toEqual({ locale: "de", path: "/methodik/" });
    expect(splitLocale("/de/")).toEqual({ locale: "de", path: "/de/" });
  });
});
