import type { IsoDate } from "../calendar/isoDate";

/** Every holiday that is observed somewhere in Switzerland on a weekday. */
export type HolidayId =
  | "neujahr"
  | "berchtoldstag"
  | "dreikoenigstag"
  | "republiktagNeuenburg"
  | "josefstag"
  | "karfreitag"
  | "ostermontag"
  | "naefelserFahrt"
  | "tagDerArbeit"
  | "auffahrt"
  | "pfingstmontag"
  | "fronleichnam"
  | "unabhaengigkeitstagJura"
  | "peterUndPaul"
  | "bundesfeier"
  | "mariaeHimmelfahrt"
  | "jeuneGenevois"
  | "bettagsmontag"
  | "mauritiustag"
  | "bruderklausenfest"
  | "allerheiligen"
  | "mariaeEmpfaengnis"
  | "weihnachten"
  | "stephanstag"
  | "restaurationGenf";

/** How a holiday is defined independent of the canton. */
export type HolidayDefinition = {
  name: string;
  /** Returns the date of the holiday in a given year. */
  dateIn: (year: number) => IsoDate;
};

/**
 * `legal`: a day equal to Sunday under Art. 20a of the Labour Act (paid, set by the canton).
 * `customary`: a cantonal rest day or a day treated like a holiday, free for most employees but not by federal law.
 */
export type HolidayTier = "legal" | "customary";

/** Conditions that skip a holiday in some years. */
export type HolidayCondition = "notWhenChristmasIsMondayOrFriday";

/** A holiday as one canton (or region of a canton) observes it. */
export type CantonHoliday = {
  id: HolidayId;
  tier: HolidayTier;
  /** Free only from noon. */
  halfDay?: true;
  condition?: HolidayCondition;
  /** Short remark shown with the holiday, e.g. where it doesn't apply. */
  note?: string;
  /** Holidays that apply only in a small part of the canton start switched off in the planner. */
  activeByDefault?: false;
};

/** A part of a canton with its own set of holidays. */
export type Region = {
  id: string;
  /** Exactly which area the region covers. */
  name: string;
  /** A few words for choosing the region, needed when a canton has several. */
  shortName?: string;
  holidays: readonly CantonHoliday[];
};

/** Official source a canton's data is based on. */
export type Source = {
  label: string;
  url: string;
};

/** The 26 cantons by their official abbreviation. */
export type CantonCode =
  | "AG"
  | "AI"
  | "AR"
  | "BE"
  | "BL"
  | "BS"
  | "FR"
  | "GE"
  | "GL"
  | "GR"
  | "JU"
  | "LU"
  | "NE"
  | "NW"
  | "OW"
  | "SG"
  | "SH"
  | "SO"
  | "SZ"
  | "TG"
  | "TI"
  | "UR"
  | "VD"
  | "VS"
  | "ZG"
  | "ZH";

export type Canton = {
  code: CantonCode;
  /** URL segment, e.g. `st-gallen`. */
  slug: string;
  name: string;
  /** The canton's name in its own language where it differs, e.g. "Genève". */
  localName?: string;
  /** The first region is the default. Cantons without regional differences have one region. */
  regions: readonly [Region, ...Region[]];
  sources: readonly Source[];
};

/** A holiday with its date in a given year, as shown and used by the planner. */
export type ResolvedHoliday = {
  id: HolidayId;
  name: string;
  date: IsoDate;
  tier: HolidayTier;
  halfDay: boolean;
  note?: string;
  activeByDefault: boolean;
};
