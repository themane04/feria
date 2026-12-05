import type { IsoDate } from "../calendar/isoDate";

import type { Canton, CantonHoliday, HolidayId, Source } from "./types";

/** When the holiday data was last checked against the sources. */
export const DATA_AS_OF: IsoDate = "2026-12-05";

/**
 * A day equal to Sunday under Art. 20a ArG.
 * @param id - Holiday id.
 * @param extra - Half day, condition, note or default state.
 * @returns The canton holiday.
 */
const legal = (id: HolidayId, extra: Omit<CantonHoliday, "id" | "tier"> = {}): CantonHoliday => ({
  id,
  tier: "legal",
  ...extra,
});

/**
 * A cantonal rest day or a day treated like a holiday.
 * @param id - Holiday id.
 * @param extra - Half day, condition, note or default state.
 * @returns The canton holiday.
 */
const customary = (id: HolidayId, extra: Omit<CantonHoliday, "id" | "tier"> = {}): CantonHoliday => ({
  id,
  tier: "customary",
  ...extra,
});

const SECO: Source = {
  label: "SECO: Feiertage Schweiz (den Sonntagen gleichgestellte kantonale Feiertage, Stand 12.12.2024)",
  url: "https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf",
};

const BJ: Source = {
  label: "Bundesamt für Justiz: Gesetzliche Feiertage und Tage, die wie gesetzliche Feiertage behandelt werden",
  url: "https://www.bj.admin.ch/dam/bj/de/data/publiservice/service/zivilprozessrecht/kant-feiertage.pdf",
};

const CHRISTMAS_RULE = {
  condition: "notWhenChristmasIsMondayOrFriday",
  note: "Entfällt, wenn Weihnachten auf einen Montag oder Freitag fällt",
} as const;

/** The core of the Catholic holidays in central Switzerland. */
const CENTRAL_LEGAL: readonly CantonHoliday[] = [
  legal("neujahr"),
  legal("karfreitag"),
  legal("auffahrt"),
  legal("fronleichnam"),
  legal("mariaeHimmelfahrt"),
  legal("allerheiligen"),
  legal("mariaeEmpfaengnis"),
  legal("weihnachten"),
];

/** Basel-Stadt, Basel-Landschaft and Schaffhausen share these eight. */
const NORTHWEST_LEGAL: readonly CantonHoliday[] = [
  legal("neujahr"),
  legal("karfreitag"),
  legal("ostermontag"),
  legal("tagDerArbeit"),
  legal("auffahrt"),
  legal("pfingstmontag"),
  legal("weihnachten"),
  legal("stephanstag"),
];

const SOLOTHURN_CUSTOMARY_NOTE = "Kantonal nicht festgelegt, aber in den meisten Betrieben frei";

const SOLOTHURN_CUSTOMARY: readonly CantonHoliday[] = [
  customary("berchtoldstag", { note: SOLOTHURN_CUSTOMARY_NOTE }),
  customary("ostermontag", { note: SOLOTHURN_CUSTOMARY_NOTE }),
  customary("pfingstmontag", { note: SOLOTHURN_CUSTOMARY_NOTE }),
  customary("stephanstag", { note: SOLOTHURN_CUSTOMARY_NOTE }),
];

/**
 * The holidays of every canton. Bundesfeier (1 August) is federal and added by `resolveHolidays`.
 * Sources: SECO list for the legal tier, the BJ list and cantonal law for the customary tier.
 */
export const CANTONS: readonly Canton[] = [
  {
    code: "ZH",
    slug: "zuerich",
    name: "Zürich",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag", { note: "In den meisten Betrieben frei" }),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("tagDerArbeit"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [
      SECO,
      {
        label: "Kanton Zürich: Feiertage",
        url: "https://zh.ch/de/wirtschaft-arbeit/arbeitsbedingungen/arbeitsssicherheit-gesundheitsschutz/arbeits-ruhezeiten/feiertage.html",
      },
    ],
  },
  {
    code: "BE",
    slug: "bern",
    name: "Bern",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO],
  },
  {
    code: "LU",
    slug: "luzern",
    name: "Luzern",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag"),
          legal("karfreitag"),
          customary("ostermontag"),
          legal("auffahrt"),
          customary("pfingstmontag"),
          legal("fronleichnam"),
          legal("mariaeHimmelfahrt"),
          legal("allerheiligen"),
          customary("mariaeEmpfaengnis"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "UR",
    slug: "uri",
    name: "Uri",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          ...CENTRAL_LEGAL,
          customary("dreikoenigstag"),
          customary("josefstag"),
          customary("ostermontag"),
          customary("pfingstmontag"),
          customary("stephanstag", CHRISTMAS_RULE),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "SZ",
    slug: "schwyz",
    name: "Schwyz",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("dreikoenigstag"),
          legal("josefstag"),
          legal("karfreitag"),
          customary("ostermontag"),
          legal("auffahrt"),
          customary("pfingstmontag"),
          legal("fronleichnam"),
          legal("mariaeHimmelfahrt"),
          legal("allerheiligen"),
          customary("mariaeEmpfaengnis"),
          legal("weihnachten"),
          customary("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "OW",
    slug: "obwalden",
    name: "Obwalden",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          ...CENTRAL_LEGAL,
          customary("berchtoldstag"),
          customary("ostermontag"),
          customary("pfingstmontag"),
          customary("bruderklausenfest"),
          customary("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "NW",
    slug: "nidwalden",
    name: "Nidwalden",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          ...CENTRAL_LEGAL,
          customary("berchtoldstag"),
          customary("josefstag"),
          customary("ostermontag"),
          customary("pfingstmontag"),
          customary("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "GL",
    slug: "glarus",
    name: "Glarus",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("naefelserFahrt", {
            note: "Erster Donnerstag im April, eine Woche später, wenn er in die Karwoche fällt",
          }),
          legal("auffahrt"),
          customary("pfingstmontag"),
          legal("allerheiligen"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "ZG",
    slug: "zug",
    name: "Zug",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          ...CENTRAL_LEGAL,
          customary("berchtoldstag"),
          customary("ostermontag"),
          customary("pfingstmontag"),
          customary("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "FR",
    slug: "freiburg",
    name: "Freiburg",
    localName: "Fribourg",
    regions: [
      {
        id: "katholisch",
        name: "Gemeinden mit vorwiegend katholischer Bevölkerung",
        shortName: "Katholische Gemeinden",
        holidays: [
          ...CENTRAL_LEGAL,
          customary("berchtoldstag"),
          customary("ostermontag"),
          customary("pfingstmontag"),
          customary("stephanstag"),
        ],
      },
      {
        id: "reformiert",
        name: "Gemeinden mit vorwiegend reformierter Bevölkerung (z. B. Murten, Kerzers)",
        shortName: "Reformierte Gemeinden",
        holidays: [
          legal("neujahr"),
          legal("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "SO",
    slug: "solothurn",
    name: "Solothurn",
    regions: [
      {
        id: "kanton",
        name: "Kanton ohne Bezirk Bucheggberg",
        shortName: "Ohne Bucheggberg",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("tagDerArbeit", { halfDay: true, note: "Frei ab 12 Uhr" }),
          legal("auffahrt"),
          legal("fronleichnam"),
          legal("mariaeHimmelfahrt"),
          legal("allerheiligen"),
          legal("weihnachten"),
          ...SOLOTHURN_CUSTOMARY,
        ],
      },
      {
        id: "bucheggberg",
        name: "Bezirk Bucheggberg",
        shortName: "Bezirk Bucheggberg",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("tagDerArbeit", { halfDay: true, note: "Frei ab 12 Uhr" }),
          legal("auffahrt"),
          legal("weihnachten"),
          ...SOLOTHURN_CUSTOMARY,
        ],
      },
    ],
    sources: [
      SECO,
      {
        label: "Kanton Solothurn: Feiertage (Arbeitsinspektorat)",
        url: "https://so.ch/verwaltung/volkswirtschaftsdepartement/amt-fuer-wirtschaft-und-arbeit/arbeitsbedingungen/arbeitsinspektorat/feiertage/",
      },
      { label: "Kanton Solothurn: Ruhetagsgesetz (BGS 512.41)", url: "https://so.lexwork.naz.ch/de/dta/512-41.pdf" },
    ],
  },
  {
    code: "BS",
    slug: "basel-stadt",
    name: "Basel-Stadt",
    regions: [{ id: "kanton", name: "Ganzer Kanton", holidays: NORTHWEST_LEGAL }],
    sources: [SECO],
  },
  {
    code: "BL",
    slug: "basel-landschaft",
    name: "Basel-Landschaft",
    regions: [{ id: "kanton", name: "Ganzer Kanton", holidays: NORTHWEST_LEGAL }],
    sources: [SECO],
  },
  {
    code: "SH",
    slug: "schaffhausen",
    name: "Schaffhausen",
    regions: [{ id: "kanton", name: "Ganzer Kanton", holidays: [...NORTHWEST_LEGAL, customary("berchtoldstag")] }],
    sources: [SECO, BJ],
  },
  {
    code: "AR",
    slug: "appenzell-ausserrhoden",
    name: "Appenzell Ausserrhoden",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag", CHRISTMAS_RULE),
        ],
      },
    ],
    sources: [SECO],
  },
  {
    code: "AI",
    slug: "appenzell-innerrhoden",
    name: "Appenzell Innerrhoden",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("fronleichnam"),
          customary("mariaeHimmelfahrt"),
          customary("mauritiustag", { note: "Nicht im Bezirk Oberegg" }),
          customary("allerheiligen"),
          customary("mariaeEmpfaengnis"),
          legal("weihnachten"),
          legal("stephanstag", CHRISTMAS_RULE),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "SG",
    slug: "st-gallen",
    name: "St. Gallen",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("allerheiligen"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "GR",
    slug: "graubuenden",
    name: "Graubünden",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO],
  },
  {
    code: "AG",
    slug: "aargau",
    name: "Aargau",
    regions: [
      {
        id: "aarau-brugg-kulm-lenzburg-zofingen",
        name: "Bezirke Aarau, Brugg, Kulm, Lenzburg, Zofingen und Gemeinde Bergdietikon",
        shortName: "Aarau, Brugg, Kulm, Lenzburg, Zofingen",
        holidays: [
          legal("neujahr"),
          legal("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
      {
        id: "baden",
        name: "Bezirk Baden (ohne Bergdietikon)",
        shortName: "Bezirk Baden",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("fronleichnam"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
      {
        id: "bremgarten",
        name: "Bezirk Bremgarten",
        shortName: "Bezirk Bremgarten",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("auffahrt"),
          legal("fronleichnam"),
          legal("mariaeHimmelfahrt"),
          legal("allerheiligen"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
      {
        id: "laufenburg-muri",
        name: "Bezirke Laufenburg und Muri, Hellikon, Mumpf, Obermumpf, Schupfart, Stein und Wegenstetten",
        shortName: "Laufenburg, Muri und Umgebung",
        holidays: CENTRAL_LEGAL,
      },
      {
        id: "rheinfelden",
        name: "Kaiseraugst, Magden, Möhlin, Olsberg, Rheinfelden, Wallbach, Zeiningen und Zuzgen",
        shortName: "Rheinfelden und Umgebung",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("allerheiligen"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
      {
        id: "zurzach",
        name: "Bezirk Zurzach",
        shortName: "Bezirk Zurzach",
        holidays: [
          legal("neujahr"),
          legal("berchtoldstag"),
          legal("karfreitag"),
          legal("auffahrt"),
          legal("fronleichnam"),
          legal("allerheiligen"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [
      SECO,
      {
        label: "Kanton Aargau: Arbeitszeit und Feiertage",
        url: "https://www.ag.ch/de/themen/wirtschaft-arbeit/arbeitsbedingungen/arbeitszeit-und-feiertage",
      },
    ],
  },
  {
    code: "TG",
    slug: "thurgau",
    name: "Thurgau",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          customary("tagDerArbeit"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "TI",
    slug: "tessin",
    name: "Tessin",
    localName: "Ticino",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("dreikoenigstag"),
          customary("josefstag"),
          legal("ostermontag"),
          customary("tagDerArbeit"),
          legal("auffahrt"),
          customary("pfingstmontag"),
          customary("fronleichnam"),
          customary("peterUndPaul"),
          legal("mariaeHimmelfahrt"),
          legal("allerheiligen"),
          customary("mariaeEmpfaengnis"),
          legal("weihnachten"),
          legal("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "VD",
    slug: "waadt",
    name: "Waadt",
    localName: "Vaud",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("bettagsmontag"),
          legal("weihnachten"),
        ],
      },
    ],
    sources: [SECO],
  },
  {
    code: "VS",
    slug: "wallis",
    name: "Wallis",
    localName: "Valais",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag"),
          legal("josefstag"),
          customary("ostermontag"),
          legal("auffahrt"),
          customary("pfingstmontag"),
          legal("fronleichnam"),
          legal("mariaeHimmelfahrt"),
          legal("allerheiligen"),
          legal("mariaeEmpfaengnis"),
          legal("weihnachten"),
          customary("stephanstag"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
  {
    code: "NE",
    slug: "neuenburg",
    name: "Neuenburg",
    localName: "Neuchâtel",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag", { note: "Gesetzlicher Feiertag, wenn Neujahr auf einen Sonntag fällt" }),
          legal("republiktagNeuenburg"),
          legal("karfreitag"),
          customary("ostermontag", { note: "Läden und Verwaltung geschlossen" }),
          legal("tagDerArbeit"),
          legal("auffahrt"),
          customary("pfingstmontag", { note: "Läden und Verwaltung geschlossen" }),
          legal("fronleichnam", { note: "Nur in der Gemeinde Le Landeron", activeByDefault: false }),
          customary("bettagsmontag", { note: "Läden und Verwaltung geschlossen" }),
          legal("weihnachten"),
          customary("stephanstag", { note: "Gesetzlicher Feiertag, wenn Weihnachten auf einen Sonntag fällt" }),
        ],
      },
    ],
    sources: [
      SECO,
      {
        label: "Canton de Neuchâtel: Loi sur le dimanche et les jours fériés (RSN 941.02)",
        url: "https://rsn.ne.ch/DATA/program/books/rsne/pdf/94102.pdf",
      },
      {
        label: "Canton de Neuchâtel: Loi sur les heures d'ouverture des commerces (RSN 941.011)",
        url: "https://rsn.ne.ch/DATA/program/books/20221/pdf/941011.pdf",
      },
    ],
  },
  {
    code: "GE",
    slug: "genf",
    name: "Genf",
    localName: "Genève",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("jeuneGenevois"),
          legal("weihnachten"),
          legal("restaurationGenf"),
        ],
      },
    ],
    sources: [SECO],
  },
  {
    code: "JU",
    slug: "jura",
    name: "Jura",
    regions: [
      {
        id: "kanton",
        name: "Ganzer Kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("tagDerArbeit"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("fronleichnam"),
          customary("unabhaengigkeitstagJura"),
          customary("mariaeHimmelfahrt"),
          customary("allerheiligen"),
          legal("weihnachten"),
        ],
      },
    ],
    sources: [SECO, BJ],
  },
];
