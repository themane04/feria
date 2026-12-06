import type { CantonCode, HolidayId, NoteId } from "../domain/holidays/types";

/** A date split into the parts the date formats need. */
export type DateParts = {
  day: number;
  /** 1 to 12. */
  month: number;
  year: number;
  /** ISO weekday, Monday 1 to Sunday 7. */
  weekday: number;
};

/**
 * A piece of a long text page. Inline links are written `[label](href)`.
 */
export type ContentBlock =
  | { kind: "lead"; text: string }
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "ul"; items: readonly string[] };

/** One question of the FAQ. */
export type Question = { question: string; answer: string };

/**
 * Every text of the site in one language. German is the source; each language implements all keys, so a missing
 * translation is a type error.
 */
export type Messages = {
  dates: {
    /** January first. */
    months: readonly string[];
    /** Monday first. */
    weekdays: readonly string[];
    /** Two letters for calendar heads and day tiles, Monday first. */
    weekdaysMin: readonly string[];
    /** Weekday plus day and month, e.g. "Do., 25. März". */
    medium: (parts: DateParts) => string;
    /** Weekday, day, month and year. */
    long: (parts: DateParts) => string;
    /** Day, month and year. */
    full: (parts: DateParts) => string;
    /** Compact day for lists of vacation days, e.g. "Mo 22.3.". */
    compact: (parts: DateParts) => string;
    /** Range of two formatted dates in running text, e.g. "Mo 22.3. bis Do 25.3.". */
    range: (from: string, to: string) => string;
  };
  /** Formats a count of days with half days. */
  number: (value: number) => string;
  /** Joins names into a sentence list, e.g. "A, B und C". */
  list: (items: readonly string[]) => string;
  cantons: Readonly<Record<CantonCode, string>>;
  /** "Kanton Bern", "canton de Berne": the canton with its word for canton. */
  cantonLabel: (code: CantonCode) => string;
  /** "im Kanton Bern", "dans le canton de Berne". */
  inCanton: (code: CantonCode) => string;
  /** Areas of split cantons, keyed `<canton>/<region>`. */
  regions: Readonly<Record<string, { name: string; short: string }>>;
  holidays: Readonly<Record<HolidayId, string>>;
  notes: Readonly<Record<NoteId, string>>;
  /** What people call the break around a holiday, e.g. "Ostern" for Good Friday. */
  trips: Readonly<Record<HolidayId, string>>;
  seasons: { winter: string; spring: string; summer: string; autumn: string };
  holidayInfo: {
    legal: string;
    legalShort: string;
    customary: string;
    federal: string;
    federalFree: string;
    fromNoon: string;
    onWeekend: string;
    weekend: string;
  };
  form: {
    canton: string;
    area: string;
    areaHint: (code: CantonCode, area: string) => string;
    vacationDays: string;
    fewer: string;
    more: string;
    year: string;
  };
  planner: {
    freeDays: (count: number) => string;
    summary: (vacationDays: number, blocks: number, year: number) => string;
    leftover: (count: number) => string;
    noneTitle: string;
    noneHint: string;
    emptyBudget: string;
    addToCalendar: string;
    take: string;
    vacationDays: (count: number) => string;
    calendarTitle: (year: number) => string;
    calendarIntro: string;
    holidaysTitle: (code: CantonCode) => string;
    holidaysIntro: string;
    holidaysLegend: string;
    /** First part of the calendar file name. */
    fileName: string;
  };
  calendar: {
    vacationDay: string;
    halfVacationDay: (holiday: string) => string;
    halfHoliday: (holiday: string) => string;
    legendVacation: string;
    legendInBlock: string;
    legendHoliday: string;
    legendWeekend: string;
  };
  ics: {
    summary: (freeDays: number) => string;
    /** The holidays in the break are added in brackets after this text. */
    description: (vacationDates: string, freeDays: number) => string;
  };
};

/** Texts of the pages, used only when rendering on the server, so they stay out of the planner's script. */
export type PageTexts = {
  site: {
    /** What the site does, after the name in the home page title. */
    tagline: string;
    description: string;
    ogImageAlt: string;
  };
  layout: {
    skipLink: string;
    mainNav: string;
    languageNav: string;
    nav: { planner: string; bridges: string; method: string };
    footerSources: (date: string) => string;
    footerMethod: string;
    footerImprint: string;
    footerPrivacy: string;
  };
  home: {
    title: string;
    intro: string;
    faqTitle: string;
    faq: readonly Question[];
    cantonsTitle: (year: number) => string;
    cantonsIntro: string;
  };
  bridges: {
    indexTitle: string;
    indexIntro: string;
    indexMeta: string;
    yearCard: string;
    cantonsHeading: (year: number) => string;
    breadcrumb: string;
    /** Accessible name of the breadcrumb navigation. */
    breadcrumbLabel: string;
    yearTitle: (year: number) => string;
    yearIntro: string;
    yearMeta: (year: number) => string;
    rank: string;
    canton: string;
    vacationDays: string;
    freeDays: string;
    rankingCaption: (year: number) => string;
    cantonTitle: (year: number, code: CantonCode) => string;
    cantonMeta: (year: number, code: CantonCode) => string;
    yearPicker: string;
    /** Intro of a canton page; `{planner}` is replaced by the planner link. */
    cantonIntro: string;
    /** Note on split cantons; `{planner}` is replaced by the planner link. */
    splitNote: (area: string) => string;
    bestTitle: string;
    emptyBest: (year: number) => string;
    yearHeading: (year: number) => string;
    allHolidays: (year: number) => string;
    holidaysCaption: (year: number, code: CantonCode) => string;
    tableDate: string;
    tableHoliday: string;
    tableKind: string;
    ctaTitle: string;
    ctaButton: string;
  };
  method: {
    title: string;
    meta: string;
    blocks: readonly ContentBlock[];
    sourcesTitle: string;
    checked: (date: string) => string;
    /** Last line; `{email}` is replaced by the contact address. */
    errors: string;
  };
  imprint: {
    title: string;
    meta: string;
    country: string;
    email: string;
    liabilityTitle: string;
    liability: string;
  };
  privacy: {
    title: string;
    meta: string;
    blocks: readonly ContentBlock[];
  };
  notFound: {
    /** Browser tab title. */
    metaTitle: string;
    title: string;
    text: string;
    toPlanner: string;
    allBridges: string;
  };
};
