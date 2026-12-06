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
  note: "christmasRule",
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

const SOLOTHURN_CUSTOMARY_NOTE = "solothurnCustomary" as const;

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
    regions: [
      {
        id: "kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag", { note: "mostCompaniesOff" }),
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("naefelserFahrt", {
            note: "naefelserDate",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "katholisch",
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
    regions: [
      {
        id: "kanton",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("tagDerArbeit", { halfDay: true, note: "fromNoon" }),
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
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("tagDerArbeit", { halfDay: true, note: "fromNoon" }),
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
    regions: [{ id: "kanton", holidays: NORTHWEST_LEGAL }],
    sources: [SECO],
  },
  {
    code: "BL",
    slug: "basel-landschaft",
    regions: [{ id: "kanton", holidays: NORTHWEST_LEGAL }],
    sources: [SECO],
  },
  {
    code: "SH",
    slug: "schaffhausen",
    regions: [{ id: "kanton", holidays: [...NORTHWEST_LEGAL, customary("berchtoldstag")] }],
    sources: [SECO, BJ],
  },
  {
    code: "AR",
    slug: "appenzell-ausserrhoden",
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
        holidays: [
          legal("neujahr"),
          legal("karfreitag"),
          legal("ostermontag"),
          legal("auffahrt"),
          legal("pfingstmontag"),
          legal("fronleichnam"),
          customary("mariaeHimmelfahrt"),
          customary("mauritiustag", { note: "notOberegg" }),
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "aarau-brugg-kulm-lenzburg-zofingen",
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
        holidays: CENTRAL_LEGAL,
      },
      {
        id: "rheinfelden",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
        holidays: [
          legal("neujahr"),
          customary("berchtoldstag", { note: "legalIfNewYearSunday" }),
          legal("republiktagNeuenburg"),
          legal("karfreitag"),
          customary("ostermontag", { note: "shopsClosed" }),
          legal("tagDerArbeit"),
          legal("auffahrt"),
          customary("pfingstmontag", { note: "shopsClosed" }),
          legal("fronleichnam", { note: "onlyLeLanderon", activeByDefault: false }),
          customary("bettagsmontag", { note: "shopsClosed" }),
          legal("weihnachten"),
          customary("stephanstag", { note: "legalIfChristmasSunday" }),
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
    regions: [
      {
        id: "kanton",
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
    regions: [
      {
        id: "kanton",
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
