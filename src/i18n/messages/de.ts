import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];
const WEEKDAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const WEEKDAYS_SHORT = ["Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa.", "So."];
const WEEKDAYS_MIN = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Zürich",
  BE: "Bern",
  LU: "Luzern",
  UR: "Uri",
  SZ: "Schwyz",
  OW: "Obwalden",
  NW: "Nidwalden",
  GL: "Glarus",
  ZG: "Zug",
  FR: "Freiburg",
  SO: "Solothurn",
  BS: "Basel-Stadt",
  BL: "Basel-Landschaft",
  SH: "Schaffhausen",
  AR: "Appenzell Ausserrhoden",
  AI: "Appenzell Innerrhoden",
  SG: "St. Gallen",
  GR: "Graubünden",
  AG: "Aargau",
  TG: "Thurgau",
  TI: "Tessin",
  VD: "Waadt",
  VS: "Wallis",
  NE: "Neuenburg",
  GE: "Genf",
  JU: "Jura",
};

/**
 * Writes a number of days, half days with a decimal point as in Swiss German.
 * @param value - The number.
 * @returns The formatted number.
 */
const num = (value: number): string => String(value);

/**
 * Picks singular or plural.
 * @param value - The number.
 * @param one - Word for exactly one.
 * @param other - Word for any other number.
 * @returns The count with its word.
 */
const count = (value: number, one: string, other: string): string => `${num(value)} ${value === 1 ? one : other}`;

/**
 * Weekday short plus day and month, e.g. "Do., 25. März".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const medium = (parts: DateParts): string =>
  `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""}, ${String(parts.day)}. ${MONTHS[parts.month - 1] ?? ""}`;

const label = (code: CantonCode): string => `Kanton ${CANTONS[code]}`;

export const de: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    weekdaysMin: WEEKDAYS_MIN,
    medium,
    long: (parts) =>
      `${WEEKDAYS[parts.weekday - 1] ?? ""}, ${String(parts.day)}. ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
    full: (parts) => `${String(parts.day)}. ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
    compact: (parts) => `${WEEKDAYS_MIN[parts.weekday - 1] ?? ""} ${String(parts.day)}.${String(parts.month)}.`,
    range: (from, to) => `${from} bis ${to}`,
  },
  number: num,
  list: (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} und ${items.at(-1) ?? ""}`),
  cantons: CANTONS,
  cantonLabel: label,
  inCanton: (code) => `im ${label(code)}`,
  regions: {
    "FR/katholisch": { name: "Gemeinden mit vorwiegend katholischer Bevölkerung", short: "Katholische Gemeinden" },
    "FR/reformiert": {
      name: "Gemeinden mit vorwiegend reformierter Bevölkerung (z. B. Murten, Kerzers)",
      short: "Reformierte Gemeinden",
    },
    "SO/kanton": { name: "Kanton ohne Bezirk Bucheggberg", short: "Ohne Bucheggberg" },
    "SO/bucheggberg": { name: "Bezirk Bucheggberg", short: "Bezirk Bucheggberg" },
    "AG/aarau-brugg-kulm-lenzburg-zofingen": {
      name: "Bezirke Aarau, Brugg, Kulm, Lenzburg, Zofingen und Gemeinde Bergdietikon",
      short: "Aarau, Brugg, Kulm, Lenzburg, Zofingen",
    },
    "AG/baden": { name: "Bezirk Baden (ohne Bergdietikon)", short: "Bezirk Baden" },
    "AG/bremgarten": { name: "Bezirk Bremgarten", short: "Bezirk Bremgarten" },
    "AG/laufenburg-muri": {
      name: "Bezirke Laufenburg und Muri, Hellikon, Mumpf, Obermumpf, Schupfart, Stein und Wegenstetten",
      short: "Laufenburg, Muri und Umgebung",
    },
    "AG/rheinfelden": {
      name: "Kaiseraugst, Magden, Möhlin, Olsberg, Rheinfelden, Wallbach, Zeiningen und Zuzgen",
      short: "Rheinfelden und Umgebung",
    },
    "AG/zurzach": { name: "Bezirk Zurzach", short: "Bezirk Zurzach" },
  },
  holidays: {
    neujahr: "Neujahr",
    berchtoldstag: "Berchtoldstag",
    dreikoenigstag: "Dreikönigstag",
    republiktagNeuenburg: "Jahrestag der Republik Neuenburg",
    josefstag: "Josefstag",
    karfreitag: "Karfreitag",
    ostermontag: "Ostermontag",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "Tag der Arbeit",
    auffahrt: "Auffahrt",
    pfingstmontag: "Pfingstmontag",
    fronleichnam: "Fronleichnam",
    unabhaengigkeitstagJura: "Fest der Unabhängigkeit",
    peterUndPaul: "Peter und Paul",
    bundesfeier: "Bundesfeier",
    mariaeHimmelfahrt: "Mariä Himmelfahrt",
    jeuneGenevois: "Genfer Bettag",
    bettagsmontag: "Bettagsmontag",
    mauritiustag: "Mauritiustag",
    bruderklausenfest: "Bruder-Klausen-Fest",
    allerheiligen: "Allerheiligen",
    mariaeEmpfaengnis: "Mariä Empfängnis",
    weihnachten: "Weihnachten",
    stephanstag: "Stephanstag",
    restaurationGenf: "Wiederherstellung der Republik",
  },
  notes: {
    christmasRule: "Entfällt, wenn Weihnachten auf einen Montag oder Freitag fällt",
    naefelserDate: "Erster Donnerstag im April, eine Woche später, wenn er in die Karwoche fällt",
    fromNoon: "Frei ab 12 Uhr",
    notOberegg: "Nicht im Bezirk Oberegg",
    mostCompaniesOff: "In den meisten Betrieben frei",
    solothurnCustomary: "Kantonal nicht festgelegt, aber in den meisten Betrieben frei",
    legalIfNewYearSunday: "Gesetzlicher Feiertag, wenn Neujahr auf einen Sonntag fällt",
    shopsClosed: "Läden und Verwaltung geschlossen",
    onlyLeLanderon: "Nur in der Gemeinde Le Landeron",
    legalIfChristmasSunday: "Gesetzlicher Feiertag, wenn Weihnachten auf einen Sonntag fällt",
  },
  trips: {
    neujahr: "Neujahr",
    berchtoldstag: "Neujahr",
    dreikoenigstag: "Dreikönig",
    republiktagNeuenburg: "Republiktag",
    josefstag: "Josefstag",
    karfreitag: "Ostern",
    ostermontag: "Ostern",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "1. Mai",
    auffahrt: "Auffahrt",
    pfingstmontag: "Pfingsten",
    fronleichnam: "Fronleichnam",
    unabhaengigkeitstagJura: "Jura-Feiertag",
    peterUndPaul: "Peter und Paul",
    bundesfeier: "1. August",
    mariaeHimmelfahrt: "Mariä Himmelfahrt",
    jeuneGenevois: "Genfer Bettag",
    bettagsmontag: "Bettag",
    mauritiustag: "Mauritiustag",
    bruderklausenfest: "Bruder Klaus",
    allerheiligen: "Allerheiligen",
    mariaeEmpfaengnis: "Mariä Empfängnis",
    weihnachten: "Weihnachten",
    stephanstag: "Weihnachten",
    restaurationGenf: "Restauration",
  },
  seasons: { winter: "Winterferien", spring: "Frühlingsferien", summer: "Sommerferien", autumn: "Herbstferien" },
  holidayInfo: {
    legal: "Gesetzlicher Feiertag",
    legalShort: "Gesetzlich",
    customary: "Kantonaler Ruhetag",
    federal: "Bundesfeiertag",
    federalFree: "Bundesfeiertag, überall frei.",
    fromNoon: "Frei ab Mittag",
    onWeekend: "Fällt aufs Wochenende",
    weekend: "Wochenende",
  },
  form: {
    canton: "Kanton",
    area: "Gebiet",
    areaHint: (code, area) => `In ${CANTONS[code]} unterscheiden sich die Feiertage. Gilt für: ${area}`,
    vacationDays: "Deine Ferientage",
    fewer: "Einen Ferientag weniger",
    more: "Einen Ferientag mehr",
    year: "Jahr",
  },
  planner: {
    freeDays: (value) => `${count(value, "Tag", "Tage")} frei`,
    summary: (vacationDays, blocks, year) =>
      `mit ${count(vacationDays, "Ferientag", "Ferientagen")}, verteilt auf ${count(blocks, "Ferienblock", "Ferienblöcke")} im Jahr ${String(year)}.`,
    leftover: (value) => `${count(value, "Ferientag bleibt", "Ferientage bleiben")} übrig.`,
    noneTitle: "Noch keine Ferien geplant",
    noneHint: "Gib oben an, wie viele Ferientage du hast.",
    emptyBudget: "Mit 0 Ferientagen gibt es nichts zu planen.",
    addToCalendar: "Zum Kalender hinzufügen",
    take: "Nimm frei",
    vacationDays: (value) => count(value, "Ferientag", "Ferientage"),
    calendarTitle: (year) => `Dein Jahr ${String(year)}`,
    calendarIntro: "Alle Ferientage und Feiertage auf einen Blick.",
    holidaysTitle: (code) => `Feiertage im ${label(code)}`,
    holidaysIntro:
      "Hast du an einem dieser Tage nicht frei? Entferne den Haken, dann zählt er als Arbeitstag und der Plan passt sich an.",
    holidaysLegend: "Welche Feiertage hast du frei?",
    fileName: "ferien",
  },
  calendar: {
    vacationDay: "Ferientag",
    halfVacationDay: (holiday) => `Halber Ferientag, ${holiday}`,
    halfHoliday: (holiday) => `Halber Feiertag, ${holiday}`,
    legendVacation: "Ferientag",
    legendInBlock: "Frei am Stück",
    legendHoliday: "Feiertag",
    legendWeekend: "Wochenende",
  },
  ics: {
    summary: (freeDays) => `Ferien: ${count(freeDays, "Tag", "Tage")} frei`,
    description: (vacationDates, freeDays) =>
      `Ferientage eintragen: ${vacationDates}\n${count(freeDays, "Tag", "Tage")} frei am Stück`,
  },
};

export const dePages: PageTexts = {
  site: {
    tagline: "Brückentage und Ferien in der Schweiz planen",
    description:
      "Brückentage und Ferien für alle 26 Kantone planen: welche Tage du eingeben musst, um mit möglichst wenig Ferientagen möglichst lange frei zu haben.",
    ogImageAlt: "Feria: Mehr frei mit weniger Ferientagen",
  },
  layout: {
    skipLink: "Zum Inhalt springen",
    mainNav: "Hauptnavigation",
    languageNav: "Sprache",
    nav: { planner: "Planer", bridges: "Brückentage", method: "So rechnen wir" },
    footerSources: (date) =>
      `Feiertage nach SECO, Bundesamt für Justiz und kantonalem Recht, Stand ${date}. Ohne Gewähr: Massgebend sind dein Arbeitsvertrag und das Recht deines Kantons.`,
    footerMethod: "So rechnen wir",
    footerImprint: "Impressum",
    footerPrivacy: "Datenschutz",
  },
  home: {
    title: "Mehr frei mit weniger Ferientagen",
    intro:
      "Wähle deinen Kanton und wie viele Ferientage du hast. Der Planer zeigt dir, an welchen Tagen du Ferien nehmen solltest, damit du rund um die Feiertage am längsten frei hast.",
    faqTitle: "Fragen und Antworten",
    faq: [
      {
        question: "Wie findet der Planer die Tage?",
        answer:
          "Er sucht die Tage, mit denen du am längsten am Stück frei hast. Liegt ein Feiertag auf einem Donnerstag, reicht oft ein Ferientag am Freitag für vier freie Tage. Mit mehr Ferientagen verbindet er Feiertage und Wochenenden zu längeren Ferien.",
      },
      {
        question: "Warum schlägt er keine einzelnen freien Freitage vor?",
        answer:
          "Ein Wochenende hast du sowieso frei. Ein einzelner Freitag bringt dir deshalb nur einen Tag. Der Planer bevorzugt Ferien rund um die Feiertage, weil du dort mit wenigen Ferientagen viele Tage frei hast.",
      },
      {
        question: "Gelten alle Feiertage auch bei meinem Arbeitgeber?",
        answer:
          "Gesetzliche Feiertage ja. Kantonale Ruhetage wie der Ostermontag in manchen Kantonen gibt nicht jeder Arbeitgeber frei. Entferne in der Liste den Haken bei Tagen, an denen du arbeitest.",
      },
      {
        question: "Wie trage ich die Ferien ein?",
        answer:
          "Die gelben Tage gibst du als Ferien ein. Mit «Zum Kalender hinzufügen» lädst du eine Datei, die dein Kalender (Outlook, Google, Apple) öffnen kann. Der Link oben im Browser speichert deine Einstellungen, du kannst ihn teilen.",
      },
    ],
    cantonsTitle: (year) => `Brückentage ${String(year)} nach Kanton`,
    cantonsIntro: "Die Feiertage und die besten Brückentage für jeden Kanton.",
  },
  bridges: {
    indexTitle: "Brückentage in der Schweiz",
    indexIntro:
      "Ein Brückentag verbindet einen Feiertag mit dem Wochenende, zum Beispiel der Freitag nach Auffahrt. Wähle ein Jahr für die Rangliste aller Kantone oder direkt deinen Kanton.",
    indexMeta:
      "Brückentage für alle 26 Kantone: mit welchen Ferientagen du rund um die Feiertage am längsten frei hast.",
    yearCard: "Alle 26 Kantone im Vergleich",
    cantonsHeading: (year) => `Kantone ${String(year)}`,
    breadcrumbLabel: "Brotkrumen",
    breadcrumb: "Brückentage",
    yearTitle: (year) => `Brückentage ${String(year)}`,
    yearIntro:
      "Wo lohnen sich Brückentage am meisten? Alle Brückentage eines Kantons zusammengezählt: wie viele Ferientage sie brauchen und wie viele Tage frei sie bringen. Tippe auf einen Kanton für die Details.",
    yearMeta: (year) =>
      `Brückentage ${String(year)} in allen 26 Kantonen: wo sie am meisten Tage frei bringen, mit den Feiertagen jedes Kantons.`,
    rank: "Rang",
    canton: "Kanton",
    vacationDays: "Ferientage",
    freeDays: "Tage frei",
    rankingCaption: (year) => `Brückentage ${String(year)}: Kantone nach freien Tagen`,
    cantonTitle: (year, code) => `Brückentage ${String(year)} im ${label(code)}`,
    cantonMeta: (year, code) =>
      `Feiertage und die besten Brückentage ${String(year)} im ${label(code)}: welche Ferientage du eingeben musst, um am längsten frei zu haben.`,
    yearPicker: "Jahr wählen",
    cantonIntro:
      "Die besten Gelegenheiten rund um die Feiertage, mit höchstens vier Ferientagen. Für einen Plan mit all deinen Ferientagen nimm den [Planer]({planner}).",
    splitNote: (area) =>
      `Die Feiertage unterscheiden sich innerhalb des Kantons. Diese Seite zeigt: ${area}. Andere Gebiete wählst du im [Planer]({planner}).`,
    bestTitle: "Die besten Brückentage",
    emptyBest: (year) => `${String(year)} fällt kein Feiertag so, dass sich ein Brückentag lohnt.`,
    yearHeading: (year) => `Das Jahr ${String(year)}`,
    allHolidays: (year) => `Alle Feiertage ${String(year)}`,
    holidaysCaption: (year, code) => `Feiertage ${String(year)} im ${label(code)}`,
    tableDate: "Datum",
    tableHoliday: "Feiertag",
    tableKind: "Art",
    ctaTitle: "Wie viele Ferientage hast du?",
    ctaButton: "Ferien planen",
  },
  method: {
    title: "So rechnen wir",
    meta: "Welche Feiertage der Planer kennt, woher die Daten stammen und wie er die besten Ferientage findet.",
    blocks: [
      {
        kind: "lead",
        text: "Der Planer sucht die Ferientage, mit denen du am meisten Tage am Stück frei hast. Er rechnet vollständig in deinem Browser.",
      },
      { kind: "h2", text: "Welche Feiertage zählen" },
      {
        kind: "p",
        text: "Schweizweit gilt nur der 1. August als Feiertag. Alle anderen Feiertage legen die Kantone fest. Nach Art. 20a des Arbeitsgesetzes darf jeder Kanton höchstens acht Feiertage den Sonntagen gleichstellen. Diese Tage zeigt der Planer als gesetzliche Feiertage.",
      },
      {
        kind: "p",
        text: "Dazu kommen Tage, die ein Kanton als Ruhetag kennt oder die üblicherweise frei sind, zum Beispiel der Ostermontag in vielen Kantonen. Ob du an diesen Tagen frei hast, hängt von deinem Arbeitgeber ab. Der Planer zählt sie als frei, du kannst jeden davon abwählen.",
      },
      {
        kind: "p",
        text: "In Aargau, Freiburg und Solothurn unterscheiden sich die Feiertage je nach Bezirk oder Gemeinde. Dort wählst du dein Gebiet. Feiertage einzelner Gemeinden wie das Sechseläuten oder halbe Tage an Heiligabend kennt der Planer nicht.",
      },
      { kind: "h2", text: "Wie der Planer rechnet" },
      {
        kind: "ul",
        items: [
          "Arbeitstage sind Montag bis Freitag. Ein halber Feiertag braucht einen halben Ferientag.",
          "Ein Ferienblock beginnt nach und endet vor einem Arbeitstag, damit er nicht ohne Ferientage länger werden kann.",
          "Ein Wochenende hast du sowieso frei. Ein Block zählt darum nur die Tage, die über ein normales Wochenende hinausgehen: Ein freier Freitag bringt einen Tag, der Gründonnerstag vor Ostern drei. So bevorzugt der Planer richtige Ferien rund um die Feiertage statt vieler langer Wochenenden.",
          "Aus allen möglichen Blöcken wählt der Planer die Kombination mit den meisten solchen Tagen für dein Guthaben. Bei Gleichstand nimmt er die mit weniger Ferientagen.",
          "Ein Block braucht höchstens zehn Ferientage, also zwei Arbeitswochen. Er darf über Neujahr gehen, die Ferientage liegen aber im gewählten Jahr.",
          "Blöcke, die an keinem Feiertag hängen, verteilt der Planer übers Jahr, und der längste davon kommt in den Juli oder August, wenn noch kein Block dort liegt. An den freien Tagen und den Ferientagen ändert das nichts.",
        ],
      },
      { kind: "h2", text: "Was ein Brückentag ist" },
      {
        kind: "p",
        text: "Ein Brückentag verbindet einen Feiertag mit dem Wochenende, zum Beispiel der Freitag nach Auffahrt. Auf den Seiten der Kantone stehen Gelegenheiten mit höchstens vier Ferientagen rund um einen Feiertag unter der Woche, die ergiebigste zuerst ausgewählt und nach Datum sortiert.",
      },
    ],
    sourcesTitle: "Quellen",
    checked: (date) => `Geprüft am ${date}.`,
    errors: "Siehst du einen Fehler? Schreib an {email}.",
  },
  imprint: {
    title: "Impressum",
    meta: "Wer Feria betreibt.",
    country: "Schweiz",
    email: "E-Mail",
    liabilityTitle: "Haftung",
    liability:
      "Die Angaben auf dieser Website werden sorgfältig geprüft, sind aber ohne Gewähr. Massgebend sind dein Arbeitsvertrag und das Recht deines Kantons.",
  },
  privacy: {
    title: "Datenschutz",
    meta: "Welche Daten Feria bearbeitet: so wenige wie möglich.",
    blocks: [
      { kind: "lead", text: "Feria sammelt keine Daten über dich." },
      { kind: "h2", text: "Was im Browser bleibt" },
      {
        kind: "p",
        text: "Kanton, Ferientage und Feiertage, die du einstellst, stehen nur in der Adresse der Seite, damit du deinen Plan als Link speichern oder teilen kannst. Der Planer rechnet in deinem Browser. Öffnest du einen solchen Link oder lädst du die Seite neu, sieht der Server die ganze Adresse, wie bei jeder Website.",
      },
      {
        kind: "p",
        text: "Wählst du eine Sprache, merkt sich dein Browser diese Wahl lokal, damit die Seite beim nächsten Besuch in deiner Sprache öffnet. Auch das wird nicht übertragen.",
      },
      {
        kind: "p",
        text: "Es gibt keine Cookies, kein Tracking, keine Werbung und keine Inhalte von Drittanbietern. Die Schrift wird von dieser Website selbst geladen.",
      },
      { kind: "h2", text: "Hosting" },
      {
        kind: "p",
        text: "Die Website liegt auf einem Server der netcup GmbH in Nürnberg, Deutschland. Wie jeder Webserver protokolliert er beim Aufruf technische Angaben wie IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und die Seite, von der du kommst. Sie dienen dem sicheren Betrieb und dem Zählen der Besuche und werden nach rund zwei Wochen gelöscht. Vom Zählen bleiben nur Summen, zum Beispiel Besuche pro Tag und Land, in denen du nicht erkennbar bist.",
      },
      {
        kind: "p",
        text: "Diese Angaben bleiben in Deutschland. Die Schweiz anerkennt Deutschland als Land mit angemessenem Datenschutz.",
      },
      { kind: "h2", text: "Verantwortlich" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Schweiz, [info@vekon.studio](mailto:info@vekon.studio). Du kannst jederzeit Auskunft über deine Daten verlangen (Art. 25 DSG).",
      },
    ],
  },
  notFound: {
    metaTitle: "Seite nicht gefunden",
    title: "Diese Seite gibt es nicht",
    text: "Vielleicht ist der Link veraltet. Brückentage gibt es jeweils für das laufende und die zwei folgenden Jahre.",
    toPlanner: "Zum Planer",
    allBridges: "Alle Brückentage",
  },
};
