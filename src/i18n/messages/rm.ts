// Rumantsch Grischun. Written without a native speaker; corrections are welcome.
import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

const MONTHS = [
  "schaner",
  "favrer",
  "mars",
  "avrigl",
  "matg",
  "zercladur",
  "fanadur",
  "avust",
  "settember",
  "october",
  "november",
  "december",
];
const WEEKDAYS = ["glindesdi", "mardi", "mesemna", "gievgia", "venderdi", "sonda", "dumengia"];
const WEEKDAYS_SHORT = ["gli", "ma", "me", "gie", "ve", "so", "du"];
const WEEKDAYS_MIN = ["gl", "ma", "me", "gi", "ve", "so", "du"];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Turitg",
  BE: "Berna",
  LU: "Lucerna",
  UR: "Uri",
  SZ: "Sviz",
  OW: "Sursilvania",
  NW: "Sutsilvania",
  GL: "Glaruna",
  ZG: "Zug",
  FR: "Friburg",
  SO: "Soloturn",
  BS: "Basilea-Citad",
  BL: "Basilea-Champagna",
  SH: "Schaffusa",
  AR: "Appenzell Dadora",
  AI: "Appenzell Dadens",
  SG: "Son Gagl",
  GR: "Grischun",
  AG: "Argovia",
  TG: "Turgovia",
  TI: "Tessin",
  VD: "Vad",
  VS: "Vallais",
  NE: "Neuchâtel",
  GE: "Genevra",
  JU: "Giura",
};

/**
 * Writes a number of days, half days with a decimal point.
 * @param value - The number.
 * @returns The formatted number.
 */
const num = (value: number): string => String(value);

/**
 * Picks singular or plural.
 * @param value - The number.
 * @param one - Singular.
 * @param other - Plural.
 * @returns The count with its word.
 */
const count = (value: number, one: string, other: string): string => `${num(value)} ${value === 1 ? one : other}`;

/**
 * "da" before a month, elided before a vowel: "25 da mars", "3 d'avrigl".
 * @param month - 1 to 12.
 * @returns The month with its preposition.
 */
const ofMonth = (month: number): string => {
  const name = MONTHS[month - 1] ?? "";
  return /^[aeiou]/.test(name) ? `d’${name}` : `da ${name}`;
};

/**
 * Short weekday plus day and month, e.g. "gie, 25 da mars".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const medium = (parts: DateParts): string =>
  `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""}, ${String(parts.day)} ${ofMonth(parts.month)}`;

const label = (code: CantonCode): string => `chantun ${CANTONS[code]}`;

export const rm: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    weekdaysMin: WEEKDAYS_MIN,
    medium,
    long: (parts) =>
      `${WEEKDAYS[parts.weekday - 1] ?? ""}, ils ${String(parts.day)} ${ofMonth(parts.month)} ${String(parts.year)}`,
    full: (parts) => `ils ${String(parts.day)} ${ofMonth(parts.month)} ${String(parts.year)}`,
    compact: (parts) => `${WEEKDAYS_MIN[parts.weekday - 1] ?? ""} ${String(parts.day)}.${String(parts.month)}.`,
    range: (from, to) => `${from} fin ${to}`,
  },
  number: num,
  list: (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} e ${items.at(-1) ?? ""}`),
  cantons: CANTONS,
  cantonLabel: label,
  inCanton: (code) => `en il ${label(code)}`,
  regions: {
    "FR/katholisch": {
      name: "Vischnancas cun ina populaziun per gronda part catolica",
      short: "Vischnancas catolicas",
    },
    "FR/reformiert": {
      name: "Vischnancas cun ina populaziun per gronda part refurmada (p.ex. Murten, Kerzers)",
      short: "Vischnancas refurmadas",
    },
    "SO/kanton": { name: "Chantun senza il district Bucheggberg", short: "Senza Bucheggberg" },
    "SO/bucheggberg": { name: "District Bucheggberg", short: "District Bucheggberg" },
    "AG/aarau-brugg-kulm-lenzburg-zofingen": {
      name: "Districts Aarau, Brugg, Kulm, Lenzburg, Zofingen e vischnanca Bergdietikon",
      short: "Aarau, Brugg, Kulm, Lenzburg, Zofingen",
    },
    "AG/baden": { name: "District Baden (senza Bergdietikon)", short: "District Baden" },
    "AG/bremgarten": { name: "District Bremgarten", short: "District Bremgarten" },
    "AG/laufenburg-muri": {
      name: "Districts Laufenburg e Muri, Hellikon, Mumpf, Obermumpf, Schupfart, Stein e Wegenstetten",
      short: "Laufenburg, Muri e conturns",
    },
    "AG/rheinfelden": {
      name: "Kaiseraugst, Magden, Möhlin, Olsberg, Rheinfelden, Wallbach, Zeiningen e Zuzgen",
      short: "Rheinfelden e conturns",
    },
    "AG/zurzach": { name: "District Zurzach", short: "District Zurzach" },
  },
  holidays: {
    neujahr: "Bumaun",
    berchtoldstag: "Son Berchtold",
    dreikoenigstag: "Trais Retgs",
    republiktagNeuenburg: "Di da la republica da Neuchâtel",
    josefstag: "Son Giusep",
    karfreitag: "Venderdi sontg",
    ostermontag: "Glindesdi da Pasca",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "Di da la lavur",
    auffahrt: "Ascensiun",
    pfingstmontag: "Glindesdi da Tschuncaisma",
    fronleichnam: "Sontgilcrest",
    unabhaengigkeitstagJura: "Festa da l’independenza",
    peterUndPaul: "Son Pieder e Paul",
    bundesfeier: "Festa naziunala",
    mariaeHimmelfahrt: "Assunziun da Maria",
    jeuneGenevois: "Di da rogaziun genevrin",
    bettagsmontag: "Glindesdi dal Di da rogaziun",
    mauritiustag: "Son Murezi",
    bruderklausenfest: "Fra Clau",
    allerheiligen: "Tuts sontgs",
    mariaeEmpfaengnis: "Concepziun da Maria",
    weihnachten: "Nadal",
    stephanstag: "Son Steffan",
    restaurationGenf: "Restauraziun da la republica",
  },
  notes: {
    christmasRule: "Croda davent, sche Nadal è in glindesdi u in venderdi",
    naefelserDate: "Emprima gievgia d’avrigl, in’emna pli tard, sch’ella croda en l’emna sontga",
    fromNoon: "Liber a partir da las 12",
    notOberegg: "Betg en il district Oberegg",
    mostCompaniesOff: "Liber en la gronda part dals manaschis",
    solothurnCustomary: "Betg fixà dal chantun, ma liber en la gronda part dals manaschis",
    legalIfNewYearSunday: "Di da festa legal, sche Bumaun croda sin ina dumengia",
    shopsClosed: "Butias ed administraziun serradas",
    onlyLeLanderon: "Mo en la vischnanca Le Landeron",
    legalIfChristmasSunday: "Di da festa legal, sche Nadal croda sin ina dumengia",
  },
  trips: {
    neujahr: "Bumaun",
    berchtoldstag: "Bumaun",
    dreikoenigstag: "Trais Retgs",
    republiktagNeuenburg: "Di da la republica",
    josefstag: "Son Giusep",
    karfreitag: "Pasca",
    ostermontag: "Pasca",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "1. da matg",
    auffahrt: "Ascensiun",
    pfingstmontag: "Tschuncaisma",
    fronleichnam: "Sontgilcrest",
    unabhaengigkeitstagJura: "Festa dal Giura",
    peterUndPaul: "Son Pieder e Paul",
    bundesfeier: "1. d’avust",
    mariaeHimmelfahrt: "Assunziun da Maria",
    jeuneGenevois: "Di da rogaziun genevrin",
    bettagsmontag: "Di da rogaziun",
    mauritiustag: "Son Murezi",
    bruderklausenfest: "Fra Clau",
    allerheiligen: "Tuts sontgs",
    mariaeEmpfaengnis: "Concepziun da Maria",
    weihnachten: "Nadal",
    stephanstag: "Nadal",
    restaurationGenf: "Restauraziun",
  },
  seasons: {
    winter: "Vacanzas d’enviern",
    spring: "Vacanzas da primavaira",
    summer: "Vacanzas da stad",
    autumn: "Vacanzas d’atun",
  },
  holidayInfo: {
    legal: "Di da festa legal",
    legalShort: "Legal",
    customary: "Di da paus chantunal",
    federal: "Festa naziunala",
    federalFree: "Festa naziunala, dapertut liber.",
    fromNoon: "Liber a partir da mezdi",
    onWeekend: "Croda sin la fin d’emna",
    weekend: "Fin d’emna",
  },
  form: {
    canton: "Chantun",
    area: "Regiun",
    areaHint: (code, area) => `En il ${label(code)} èn ils dis da festa differents. Vala per: ${area}`,
    vacationDays: "Tes dis da vacanzas",
    fewer: "In di da vacanzas damain",
    more: "In di da vacanzas dapli",
    year: "Onn",
  },
  planner: {
    freeDays: (value) => count(value, "di liber", "dis libers"),
    summary: (vacationDays, blocks, year) =>
      `cun ${count(vacationDays, "di da vacanzas", "dis da vacanzas")}, repartids sin ${count(blocks, "perioda", "periodas")} da vacanzas en l’onn ${String(year)}.`,
    leftover: (value) => (value === 1 ? "I resta 1 di da vacanzas." : `I restan ${num(value)} dis da vacanzas.`),
    noneTitle: "Anc naginas vacanzas planisadas",
    noneHint: "Inditgescha survart, quants dis da vacanzas che ti has.",
    emptyBudget: "Cun 0 dis da vacanzas na datti nagut da planisar.",
    addToCalendar: "Agiuntar al chalender",
    take: "Prenda liber",
    vacationDays: (value) => count(value, "di da vacanzas", "dis da vacanzas"),
    calendarTitle: (year) => `Tes onn ${String(year)}`,
    calendarIntro: "Tut ils dis da vacanzas e da festa en in sguard.",
    holidaysTitle: (code) => `Dis da festa en il ${label(code)}`,
    holidaysIntro:
      "Na has ti betg liber in da quests dis? Allontanescha il crutsch, lura quinta el sco di da lavur ed il plan s’adatta.",
    holidaysLegend: "Tge dis da festa has ti liber?",
    fileName: "vacanzas",
  },
  calendar: {
    vacationDay: "Di da vacanzas",
    halfVacationDay: (holiday) => `Mez di da vacanzas, ${holiday}`,
    halfHoliday: (holiday) => `Mez di da festa, ${holiday}`,
    legendVacation: "Di da vacanzas",
    legendInBlock: "Liber in suenter l’auter",
    legendHoliday: "Di da festa",
    legendWeekend: "Fin d’emna",
  },
  ics: {
    summary: (freeDays) => `Vacanzas: ${count(freeDays, "di liber", "dis libers")}`,
    description: (vacationDates, freeDays) =>
      `Dis da vacanzas d’annunziar: ${vacationDates}\n${count(freeDays, "di liber", "dis libers")} in suenter l’auter`,
  },
};

export const rmPages: PageTexts = {
  site: {
    tagline: "Planisar dis da punt e vacanzas en Svizra",
    description:
      "Planisar dis da punt e vacanzas per tut ils 26 chantuns: tge dis che ti stos prender per avair uschè ditg liber sco pussaivel cun uschè paucs dis da vacanzas sco pussaivel.",
    ogImageAlt: "Feria: dapli liber cun main dis da vacanzas",
  },
  layout: {
    skipLink: "Al cuntegn",
    mainNav: "Navigaziun principala",
    languageNav: "Lingua",
    nav: { planner: "Planisader", bridges: "Dis da punt", method: "Uschia quintain nus" },
    footerSources: (date) =>
      `Dis da festa tenor il SECO, l’Uffizi federal da giustia ed il dretg chantunal, stadi ${date}. Senza garanzia: decisivs èn tes contract da lavur ed il dretg da tes chantun.`,
    footerMethod: "Uschia quintain nus",
    footerImprint: "Impressum",
    footerPrivacy: "Protecziun da datas",
  },
  home: {
    title: "Dapli liber cun main dis da vacanzas",
    intro:
      "Tscherna tes chantun e quants dis da vacanzas che ti has. Il planisader ta mussa, en tge dis che ti duessas prender vacanzas per avair il pli ditg liber enturn ils dis da festa.",
    faqTitle: "Dumondas e respostas",
    faq: [
      {
        question: "Co chatta il planisader ils dis?",
        answer:
          "El tschertga ils dis, cun ils quals ti has il pli ditg liber in suenter l’auter. Sch’in di da festa croda sin ina gievgia, basta savens in di da vacanzas il venderdi per quatter dis libers. Cun dapli dis da vacanzas collia el dis da festa e fins d’emna a vacanzas pli lungas.",
      },
      {
        question: "Pertge na propona el betg singuls venderdis libers?",
        answer:
          "La fin d’emna has ti en mintga cas liber. In singul venderdi ta porta perquai mo in di. Il planisader preferescha vacanzas enturn ils dis da festa, perquai che ti has là cun paucs dis da vacanzas blers dis libers.",
      },
      {
        question: "Valan tut ils dis da festa er tar mes patrun?",
        answer:
          "Ils dis da festa legals gea. Dis da paus chantunals sco il Glindesdi da Pasca en intgins chantuns na dat betg mintga patrun liber. Allontanescha en la glista il crutsch tar ils dis, che ti lavuras.",
      },
      {
        question: "Co annunziel jau las vacanzas?",
        answer:
          "Ils dis mellens annunzias ti sco vacanzas. Cun «Agiuntar al chalender» chargias ti giu ina datoteca che tes chalender (Outlook, Google, Apple) po avrir. La colliaziun en la trav d’adressas memorisescha tes parameters, ti la pos parter.",
      },
    ],
    cantonsTitle: (year) => `Dis da punt ${String(year)} tenor chantun`,
    cantonsIntro: "Ils dis da festa ed ils megliers dis da punt da mintga chantun.",
  },
  bridges: {
    indexTitle: "Dis da punt en Svizra",
    indexIntro:
      "In di da punt collia in di da festa cun la fin d’emna, per exempel il venderdi suenter l’Ascensiun. Tscherna in onn per la ranglista da tut ils chantuns u directamain tes chantun.",
    indexMeta:
      "Dis da punt per tut ils 26 chantuns: cun tge dis da vacanzas che ti has il pli ditg liber enturn ils dis da festa.",
    yearCard: "Tut ils 26 chantuns en cumparegliaziun",
    cantonsHeading: (year) => `Chantuns ${String(year)}`,
    breadcrumbLabel: "Percurs",
    breadcrumb: "Dis da punt",
    yearTitle: (year) => `Dis da punt ${String(year)}`,
    yearIntro:
      "Nua valan ils dis da punt il pli fitg? Tut ils dis da punt d’in chantun sumads: quants dis da vacanzas ch’els dovran e quants dis libers ch’els portan. Tutga in chantun per ils detagls.",
    yearMeta: (year) =>
      `Dis da punt ${String(year)} en tut ils 26 chantuns: nua ch’els portan ils pli blers dis libers, cun ils dis da festa da mintga chantun.`,
    rank: "Rang",
    canton: "Chantun",
    vacationDays: "Dis da vacanzas",
    freeDays: "Dis libers",
    rankingCaption: (year) => `Dis da punt ${String(year)}: chantuns tenor dis libers`,
    cantonTitle: (year, code) => `Dis da punt ${String(year)} en il ${label(code)}`,
    cantonMeta: (year, code) =>
      `Dis da festa ed ils megliers dis da punt ${String(year)} en il ${label(code)}: tge dis da vacanzas che ti stos prender per avair il pli ditg liber.`,
    yearPicker: "Tscherner l’onn",
    cantonIntro:
      "Las meglras occasiuns enturn ils dis da festa, cun maximalmain quatter dis da vacanzas. Per in plan cun tut tes dis da vacanzas prenda il [planisader]({planner}).",
    splitNote: (area) =>
      `Ils dis da festa èn differents entaifer il chantun. Questa pagina mussa: ${area}. Autras regiuns tschernas ti en il [planisader]({planner}).`,
    bestTitle: "Ils megliers dis da punt",
    emptyBest: (year) => `L’onn ${String(year)} na croda nagin di da festa uschia, ch’in di da punt vegniss a pro.`,
    yearHeading: (year) => `L’onn ${String(year)}`,
    allHolidays: (year) => `Tut ils dis da festa ${String(year)}`,
    holidaysCaption: (year, code) => `Dis da festa ${String(year)} en il ${label(code)}`,
    tableDate: "Data",
    tableHoliday: "Di da festa",
    tableKind: "Gener",
    ctaTitle: "Quants dis da vacanzas has ti?",
    ctaButton: "Planisar vacanzas",
  },
  method: {
    title: "Uschia quintain nus",
    meta: "Tge dis da festa ch’il planisader enconuscha, danunder che las datas vegnan e co ch’el chatta ils megliers dis da vacanzas.",
    blocks: [
      {
        kind: "lead",
        text: "Il planisader tschertga ils dis da vacanzas, cun ils quals ti has ils pli blers dis libers in suenter l’auter. El quinta dal tuttafatg en tes navigatur.",
      },
      { kind: "h2", text: "Tge dis da festa che quintan" },
      {
        kind: "p",
        text: "En tut la Svizra vala mo il 1. d’avust sco di da festa. Tut ils auters dis da festa fixeschan ils chantuns. Tenor l’art. 20a da la Lescha da lavur dastga mintga chantun parifitgar maximalmain otg dis da festa a las dumengias. Quests dis mussa il planisader sco dis da festa legals.",
      },
      {
        kind: "p",
        text: "Ultra da quai datti dis ch’in chantun enconuscha sco di da paus u che èn per ordinari libers, per exempel il Glindesdi da Pasca en blers chantuns. Sche ti has liber quests dis, dependa da tes patrun. Il planisader als quinta sco libers, ti pos deselecziunar mintgin.",
      },
      {
        kind: "p",
        text: "En l’Argovia, a Friburg ed a Soloturn èn ils dis da festa differents tenor district u vischnanca. Là tschernas ti tia regiun. Dis da festa da singulas vischnancas sco il Sechseläuten u mesas dis la Sontga saira na enconuscha il planisader betg.",
      },
      { kind: "h2", text: "Co ch’il planisader quinta" },
      {
        kind: "ul",
        items: [
          "Dis da lavur èn glindesdi fin venderdi. In mez di da festa dovra in mez di da vacanzas.",
          "Ina perioda da vacanzas cumenza suenter ed enda avant in di da lavur, uschia ch’ella na po betg vegnir pli lunga senza dis da vacanzas.",
          "La fin d’emna has ti en mintga cas liber. Ina perioda quinta perquai mo ils dis che van sur ina fin d’emna normala ora: in venderdi liber porta in di, la Gievgia sontga avant Pasca trais. Uschia preferescha il planisader vairas vacanzas enturn ils dis da festa empè da bleras fins d’emna lungas.",
          "Ord tut las periodas pussaivlas tscherna il planisader la cumbinaziun cun ils pli blers da quests dis per tes saldo. Sche duas èn tuttina bunas, prenda el quella cun main dis da vacanzas.",
          "Ina perioda dovra maximalmain diesch dis da vacanzas, quai èn duas emnas da lavur. Ella dastga ir sur Bumaun, ils dis da vacanzas èn dentant en l’onn tschernì.",
          "Periodas che na dependan betg d’in di da festa reparta il planisader sur l’onn, e la pli lunga croda en fanadur u avust, sche là n’è anc nagina perioda. Quai na mida ni ils dis libers ni ils dis da vacanzas.",
        ],
      },
      { kind: "h2", text: "Tge ch’in di da punt è" },
      {
        kind: "p",
        text: "In di da punt collia in di da festa cun la fin d’emna, per exempel il venderdi suenter l’Ascensiun. Sin las paginas dals chantuns stattan occasiuns cun maximalmain quatter dis da vacanzas enturn in di da festa durant l’emna, las pli rentablas tschernidas sco emprimas e zavradas tenor data.",
      },
    ],
    sourcesTitle: "Funtaunas",
    checked: (date) => `Controllà ${date}.`,
    errors: "Vesas ti in sbagl? Scriva a {email}.",
  },
  imprint: {
    title: "Impressum",
    meta: "Tgi che maina Feria.",
    country: "Svizra",
    email: "E-mail",
    liabilityTitle: "Responsabladad",
    liability:
      "Las indicaziuns sin questa website vegnan controlladas cun premura, èn dentant senza garanzia. Decisivs èn tes contract da lavur ed il dretg da tes chantun.",
  },
  privacy: {
    title: "Protecziun da datas",
    meta: "Tge datas che Feria elavura: uschè paucas sco pussaivel.",
    blocks: [
      { kind: "lead", text: "Feria na rimna naginas datas davart tai." },
      { kind: "h2", text: "Tge che resta en il navigatur" },
      {
        kind: "p",
        text: "Chantun, dis da vacanzas e dis da festa che ti tschernas stattan mo en l’adressa da la pagina, uschia che ti pos memorisar u parter tes plan sco colliaziun. Il planisader quinta en tes navigatur. Sche ti avras ina tala colliaziun u chargias da nov la pagina, vesa il server l’entira adressa, sco tar mintga website.",
      },
      {
        kind: "p",
        text: "Sche ti tschernas ina lingua, sa regorda tes navigatur localmain da questa tscherna, uschia che la pagina s’avra la proxima giada en tia lingua. Er quai na vegn betg transmess.",
      },
      {
        kind: "p",
        text: "I na dat nagins cookies, nagin tracking, nagina reclama e nagins cuntegns da terzs. La scrittira vegn chargiada da questa website sezza.",
      },
      { kind: "h2", text: "Hosting" },
      {
        kind: "p",
        text: "La website è sin in server da la netcup GmbH a Nürnberg, en la Germania. Sco mintga server web protocollescha el tar mintga visita indicaziuns tecnicas sco adressa IP, temp, pagina visitada, navigatur e la pagina d’onda che ti vegns. Ellas servan a la gestiun segira ed a dumbrar las visitas e vegnan stizzadas suenter circa duas emnas. Da la dumbraziun restan mo summas, per exempel visitas per di e pajais, che na permettan betg da t’enconuscher.",
      },
      {
        kind: "p",
        text: "Questas indicaziuns restan en la Germania. La Svizra renconuscha la Germania sco pajais cun protecziun da datas adequata.",
      },
      { kind: "h2", text: "Responsabel" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Svizra, [info@vekon.studio](mailto:info@vekon.studio). Ti pos dumandar da tut temp infurmaziuns davart tias datas (art. 25 LPD).",
      },
    ],
  },
  notFound: {
    metaTitle: "Pagina betg chattada",
    title: "Questa pagina na datti betg",
    text: "Forsa è la colliaziun veglia. Dis da punt datti per l’onn current ed ils dus proxims onns.",
    toPlanner: "Al planisader",
    allBridges: "Tut ils dis da punt",
  },
};
