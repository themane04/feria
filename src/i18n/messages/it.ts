import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

const MONTHS = [
  "gennaio",
  "febbraio",
  "marzo",
  "aprile",
  "maggio",
  "giugno",
  "luglio",
  "agosto",
  "settembre",
  "ottobre",
  "novembre",
  "dicembre",
];
const WEEKDAYS = ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"];
const WEEKDAYS_SHORT = ["lun", "mar", "mer", "gio", "ven", "sab", "dom"];
const WEEKDAYS_MIN = ["lu", "ma", "me", "gi", "ve", "sa", "do"];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Zurigo",
  BE: "Berna",
  LU: "Lucerna",
  UR: "Uri",
  SZ: "Svitto",
  OW: "Obvaldo",
  NW: "Nidvaldo",
  GL: "Glarona",
  ZG: "Zugo",
  FR: "Friburgo",
  SO: "Soletta",
  BS: "Basilea Città",
  BL: "Basilea Campagna",
  SH: "Sciaffusa",
  AR: "Appenzello Esterno",
  AI: "Appenzello Interno",
  SG: "San Gallo",
  GR: "Grigioni",
  AG: "Argovia",
  TG: "Turgovia",
  TI: "Ticino",
  VD: "Vaud",
  VS: "Vallese",
  NE: "Neuchâtel",
  GE: "Ginevra",
  JU: "Giura",
};

/** "cantone di Berna", "cantone dei Grigioni", "cantone Ticino". */
const LABELS: Record<CantonCode, string> = {
  ZH: "cantone di Zurigo",
  BE: "cantone di Berna",
  LU: "cantone di Lucerna",
  UR: "cantone di Uri",
  SZ: "cantone di Svitto",
  OW: "cantone di Obvaldo",
  NW: "cantone di Nidvaldo",
  GL: "cantone di Glarona",
  ZG: "cantone di Zugo",
  FR: "cantone di Friburgo",
  SO: "cantone di Soletta",
  BS: "cantone di Basilea Città",
  BL: "cantone di Basilea Campagna",
  SH: "cantone di Sciaffusa",
  AR: "cantone di Appenzello Esterno",
  AI: "cantone di Appenzello Interno",
  SG: "cantone di San Gallo",
  GR: "cantone dei Grigioni",
  AG: "cantone di Argovia",
  TG: "cantone di Turgovia",
  TI: "cantone Ticino",
  VD: "cantone di Vaud",
  VS: "cantone del Vallese",
  NE: "cantone di Neuchâtel",
  GE: "cantone di Ginevra",
  JU: "cantone del Giura",
};

/**
 * Writes a number of days, half days with a decimal point as in Swiss Italian.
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
 * Day of the month, "1º" for the first.
 * @param day - The day.
 * @returns The written day.
 */
const dayOf = (day: number): string => (day === 1 ? "1º" : String(day));

/**
 * Short weekday plus day and month, e.g. "gio 25 marzo".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const medium = (parts: DateParts): string =>
  `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""} ${dayOf(parts.day)} ${MONTHS[parts.month - 1] ?? ""}`;

export const it: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    weekdaysMin: WEEKDAYS_MIN,
    medium,
    long: (parts) =>
      `${WEEKDAYS[parts.weekday - 1] ?? ""} ${dayOf(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
    full: (parts) => `${dayOf(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
    compact: (parts) => `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""} ${String(parts.day)}.${String(parts.month)}.`,
    range: (from, to) => `da ${from} a ${to}`,
  },
  number: num,
  list: (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} e ${items.at(-1) ?? ""}`),
  cantons: CANTONS,
  cantonLabel: (code) => LABELS[code],
  inCanton: (code) => `nel ${LABELS[code]}`,
  regions: {
    "FR/katholisch": { name: "Comuni a maggioranza cattolica", short: "Comuni cattolici" },
    "FR/reformiert": {
      name: "Comuni a maggioranza riformata (p. es. Morat, Kerzers)",
      short: "Comuni riformati",
    },
    "SO/kanton": { name: "Cantone senza il distretto di Bucheggberg", short: "Senza Bucheggberg" },
    "SO/bucheggberg": { name: "Distretto di Bucheggberg", short: "Distretto di Bucheggberg" },
    "AG/aarau-brugg-kulm-lenzburg-zofingen": {
      name: "Distretti di Aarau, Brugg, Kulm, Lenzburg, Zofingen e comune di Bergdietikon",
      short: "Aarau, Brugg, Kulm, Lenzburg, Zofingen",
    },
    "AG/baden": { name: "Distretto di Baden (senza Bergdietikon)", short: "Distretto di Baden" },
    "AG/bremgarten": { name: "Distretto di Bremgarten", short: "Distretto di Bremgarten" },
    "AG/laufenburg-muri": {
      name: "Distretti di Laufenburg e Muri, Hellikon, Mumpf, Obermumpf, Schupfart, Stein e Wegenstetten",
      short: "Laufenburg, Muri e dintorni",
    },
    "AG/rheinfelden": {
      name: "Kaiseraugst, Magden, Möhlin, Olsberg, Rheinfelden, Wallbach, Zeiningen e Zuzgen",
      short: "Rheinfelden e dintorni",
    },
    "AG/zurzach": { name: "Distretto di Zurzach", short: "Distretto di Zurzach" },
  },
  holidays: {
    neujahr: "Capodanno",
    berchtoldstag: "San Bertoldo",
    dreikoenigstag: "Epifania",
    republiktagNeuenburg: "Instaurazione della Repubblica",
    josefstag: "San Giuseppe",
    karfreitag: "Venerdì santo",
    ostermontag: "Lunedì di Pasqua",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "Festa del lavoro",
    auffahrt: "Ascensione",
    pfingstmontag: "Lunedì di Pentecoste",
    fronleichnam: "Corpus Domini",
    unabhaengigkeitstagJura: "Festa dell’indipendenza giurassiana",
    peterUndPaul: "Santi Pietro e Paolo",
    bundesfeier: "Festa nazionale",
    mariaeHimmelfahrt: "Assunzione",
    jeuneGenevois: "Digiuno ginevrino",
    bettagsmontag: "Lunedì del Digiuno federale",
    mauritiustag: "San Maurizio",
    bruderklausenfest: "San Nicolao della Flüe",
    allerheiligen: "Ognissanti",
    mariaeEmpfaengnis: "Immacolata Concezione",
    weihnachten: "Natale",
    stephanstag: "Santo Stefano",
    restaurationGenf: "Restaurazione della Repubblica",
  },
  notes: {
    christmasRule: "Non vale se Natale cade di lunedì o di venerdì",
    naefelserDate: "Primo giovedì di aprile, una settimana dopo se cade nella Settimana santa",
    fromNoon: "Libero dalle 12",
    notOberegg: "Non nel distretto di Oberegg",
    mostCompaniesOff: "Libero nella maggior parte delle aziende",
    solothurnCustomary: "Non stabilito dal cantone, ma libero nella maggior parte delle aziende",
    legalIfNewYearSunday: "Giorno festivo legale se Capodanno cade di domenica",
    shopsClosed: "Negozi e amministrazione chiusi",
    onlyLeLanderon: "Solo nel comune di Le Landeron",
    legalIfChristmasSunday: "Giorno festivo legale se Natale cade di domenica",
  },
  trips: {
    neujahr: "Capodanno",
    berchtoldstag: "Capodanno",
    dreikoenigstag: "Epifania",
    republiktagNeuenburg: "1º marzo",
    josefstag: "San Giuseppe",
    karfreitag: "Pasqua",
    ostermontag: "Pasqua",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "1º maggio",
    auffahrt: "Ascensione",
    pfingstmontag: "Pentecoste",
    fronleichnam: "Corpus Domini",
    unabhaengigkeitstagJura: "23 giugno",
    peterUndPaul: "San Pietro e Paolo",
    bundesfeier: "1º agosto",
    mariaeHimmelfahrt: "Ferragosto",
    jeuneGenevois: "Digiuno ginevrino",
    bettagsmontag: "Digiuno federale",
    mauritiustag: "San Maurizio",
    bruderklausenfest: "San Nicolao",
    allerheiligen: "Ognissanti",
    mariaeEmpfaengnis: "Immacolata",
    weihnachten: "Natale",
    stephanstag: "Natale",
    restaurationGenf: "Restaurazione",
  },
  seasons: {
    winter: "Vacanze invernali",
    spring: "Vacanze primaverili",
    summer: "Vacanze estive",
    autumn: "Vacanze autunnali",
  },
  holidayInfo: {
    legal: "Giorno festivo legale",
    legalShort: "Legale",
    customary: "Giorno di riposo cantonale",
    federal: "Festa nazionale",
    federalFree: "Festa nazionale, libero ovunque.",
    fromNoon: "Libero da mezzogiorno",
    onWeekend: "Cade nel fine settimana",
    weekend: "Fine settimana",
  },
  form: {
    canton: "Cantone",
    area: "Zona",
    areaHint: (code, area) => `Nel ${LABELS[code]} i giorni festivi variano da zona a zona. Vale per: ${area}`,
    vacationDays: "I tuoi giorni di vacanza",
    fewer: "Un giorno di vacanza in meno",
    more: "Un giorno di vacanza in più",
    year: "Anno",
  },
  planner: {
    freeDays: (value) => count(value, "giorno libero", "giorni liberi"),
    summary: (vacationDays, blocks, year) =>
      `con ${count(vacationDays, "giorno di vacanza", "giorni di vacanza")}, suddivisi in ${count(blocks, "periodo", "periodi")} nel ${String(year)}.`,
    leftover: (value) =>
      value === 1 ? "Ti resta 1 giorno di vacanza." : `Ti restano ${num(value)} giorni di vacanza.`,
    noneTitle: "Nessuna vacanza pianificata",
    noneHint: "Indica qui sopra quanti giorni di vacanza hai.",
    emptyBudget: "Con 0 giorni di vacanza non c’è niente da pianificare.",
    addToCalendar: "Aggiungi al calendario",
    take: "Prendi vacanza",
    vacationDays: (value) => count(value, "giorno di vacanza", "giorni di vacanza"),
    calendarTitle: (year) => `Il tuo ${String(year)}`,
    calendarIntro: "Tutte le vacanze e i giorni festivi a colpo d’occhio.",
    holidaysTitle: (code) => `Giorni festivi nel ${LABELS[code]}`,
    holidaysIntro:
      "Lavori in uno di questi giorni? Togli la spunta: conterà come giorno lavorativo e il piano si adatterà.",
    holidaysLegend: "Quali giorni festivi hai liberi?",
    fileName: "vacanze",
  },
  calendar: {
    vacationDay: "Giorno di vacanza",
    halfVacationDay: (holiday) => `Mezza giornata di vacanza, ${holiday}`,
    halfHoliday: (holiday) => `Mezza giornata festiva, ${holiday}`,
    legendVacation: "Giorno di vacanza",
    legendInBlock: "Libero di fila",
    legendHoliday: "Giorno festivo",
    legendWeekend: "Fine settimana",
  },
  ics: {
    summary: (freeDays) => `Vacanze: ${count(freeDays, "giorno libero", "giorni liberi")}`,
    description: (vacationDates, freeDays) =>
      `Giorni di vacanza da richiedere: ${vacationDates}\n${count(freeDays, "giorno libero", "giorni liberi")} di fila`,
  },
};

export const itPages: PageTexts = {
  site: {
    tagline: "Pianificare ponti e vacanze in Svizzera",
    description:
      "Pianifica ponti e vacanze in tutti i 26 cantoni: quali giorni prendere per avere il periodo libero più lungo con il minor numero di giorni di vacanza.",
    ogImageAlt: "Feria: più giorni liberi con meno giorni di vacanza",
  },
  layout: {
    skipLink: "Vai al contenuto",
    mainNav: "Navigazione principale",
    languageNav: "Lingua",
    nav: { planner: "Pianificatore", bridges: "Ponti", method: "Come calcoliamo" },
    footerSources: (date) =>
      `Giorni festivi secondo la SECO, l’Ufficio federale di giustizia e il diritto cantonale, aggiornati al ${date}. Senza garanzia: fanno stato il tuo contratto di lavoro e il diritto del tuo cantone.`,
    footerMethod: "Come calcoliamo",
    footerImprint: "Colophon",
    footerPrivacy: "Protezione dei dati",
  },
  home: {
    title: "Più giorni liberi con meno giorni di vacanza",
    intro:
      "Scegli il tuo cantone e quanti giorni di vacanza hai. Il pianificatore ti mostra in quali giorni prendere vacanza per avere il periodo libero più lungo attorno ai giorni festivi.",
    faqTitle: "Domande e risposte",
    faq: [
      {
        question: "Come sceglie i giorni il pianificatore?",
        answer:
          "Cerca i giorni che ti danno il periodo libero più lungo di fila. Se un giorno festivo cade di giovedì, spesso basta un giorno di vacanza il venerdì per avere quattro giorni liberi. Con più giorni di vacanza unisce giorni festivi e fine settimana in vacanze più lunghe.",
      },
      {
        question: "Perché non propone singoli venerdì liberi?",
        answer:
          "Il fine settimana sei comunque libero. Un singolo venerdì ti porta quindi un solo giorno. Il pianificatore preferisce le vacanze attorno ai giorni festivi, perché lì con pochi giorni di vacanza ottieni molti giorni liberi.",
      },
      {
        question: "Tutti i giorni festivi valgono anche per il mio datore di lavoro?",
        answer:
          "I giorni festivi legali sì. I giorni di riposo cantonali, come il lunedì di Pasqua in alcuni cantoni, non sono concessi da tutti i datori di lavoro. Nella lista togli la spunta ai giorni in cui lavori.",
      },
      {
        question: "Come registro le vacanze?",
        answer:
          "Richiedi come vacanza i giorni in giallo. Con «Aggiungi al calendario» scarichi un file che il tuo calendario (Outlook, Google, Apple) può aprire. Il link nella barra degli indirizzi salva le tue impostazioni e puoi condividerlo.",
      },
    ],
    cantonsTitle: (year) => `Ponti ${String(year)} per cantone`,
    cantonsIntro: "I giorni festivi e i ponti migliori di ogni cantone.",
  },
  bridges: {
    indexTitle: "I ponti in Svizzera",
    indexIntro:
      "Fare il ponte significa unire un giorno festivo al fine settimana, per esempio il venerdì dopo l’Ascensione. Scegli un anno per la classifica di tutti i cantoni oppure direttamente il tuo cantone.",
    indexMeta:
      "I ponti in tutti i 26 cantoni: con quali giorni di vacanza hai il periodo libero più lungo attorno ai giorni festivi.",
    yearCard: "I 26 cantoni a confronto",
    cantonsHeading: (year) => `Cantoni ${String(year)}`,
    breadcrumbLabel: "Percorso",
    breadcrumb: "Ponti",
    yearTitle: (year) => `Ponti ${String(year)}`,
    yearIntro:
      "Dove convengono di più i ponti? Tutti i ponti di un cantone sommati: quanti giorni di vacanza richiedono e quanti giorni liberi portano. Tocca un cantone per i dettagli.",
    yearMeta: (year) =>
      `Ponti ${String(year)} in tutti i 26 cantoni: dove portano più giorni liberi, con i giorni festivi di ogni cantone.`,
    rank: "Posizione",
    canton: "Cantone",
    vacationDays: "Giorni di vacanza",
    freeDays: "Giorni liberi",
    rankingCaption: (year) => `Ponti ${String(year)}: cantoni per giorni liberi`,
    cantonTitle: (year, code) => `Ponti ${String(year)} nel ${LABELS[code]}`,
    cantonMeta: (year, code) =>
      `Giorni festivi e ponti migliori ${String(year)} nel ${LABELS[code]}: quali giorni di vacanza prendere per avere il periodo libero più lungo.`,
    yearPicker: "Scegli l’anno",
    cantonIntro:
      "Le occasioni migliori attorno ai giorni festivi, con al massimo quattro giorni di vacanza. Per un piano con tutti i tuoi giorni di vacanza usa il [pianificatore]({planner}).",
    splitNote: (area) =>
      `I giorni festivi variano all’interno del cantone. Questa pagina mostra: ${area}. Puoi scegliere altre zone nel [pianificatore]({planner}).`,
    bestTitle: "I ponti migliori",
    emptyBest: (year) => `Nel ${String(year)} nessun giorno festivo cade in modo da rendere conveniente un ponte.`,
    yearHeading: (year) => `L’anno ${String(year)}`,
    allHolidays: (year) => `Tutti i giorni festivi ${String(year)}`,
    holidaysCaption: (year, code) => `Giorni festivi ${String(year)} nel ${LABELS[code]}`,
    tableDate: "Data",
    tableHoliday: "Giorno festivo",
    tableKind: "Tipo",
    ctaTitle: "Quanti giorni di vacanza hai?",
    ctaButton: "Pianifica le vacanze",
  },
  method: {
    title: "Come calcoliamo",
    meta: "Quali giorni festivi conosce il pianificatore, da dove vengono i dati e come trova i giorni di vacanza migliori.",
    blocks: [
      {
        kind: "lead",
        text: "Il pianificatore cerca i giorni di vacanza che ti danno più giorni liberi di fila. Calcola tutto nel tuo browser.",
      },
      { kind: "h2", text: "Quali giorni festivi contano" },
      {
        kind: "p",
        text: "In tutta la Svizzera solo il 1º agosto è giorno festivo. Tutti gli altri giorni festivi li stabiliscono i cantoni. Secondo l’art. 20a della legge sul lavoro, ogni cantone può parificare alla domenica al massimo otto giorni festivi. Il pianificatore li mostra come giorni festivi legali.",
      },
      {
        kind: "p",
        text: "A questi si aggiungono i giorni che un cantone riconosce come giorni di riposo o che di solito sono liberi, come il lunedì di Pasqua in molti cantoni. Se in questi giorni sei libero dipende dal tuo datore di lavoro. Il pianificatore li conta come liberi e puoi togliere ognuno di essi.",
      },
      {
        kind: "p",
        text: "In Argovia, a Friburgo e a Soletta i giorni festivi variano secondo il distretto o il comune. Lì scegli la tua zona. Le feste di singoli comuni, come il Sechseläuten, o le mezze giornate della vigilia di Natale non sono considerate.",
      },
      { kind: "h2", text: "Come calcola il pianificatore" },
      {
        kind: "ul",
        items: [
          "I giorni lavorativi vanno dal lunedì al venerdì. Una mezza giornata festiva richiede mezza giornata di vacanza.",
          "Un periodo di vacanza inizia dopo un giorno lavorativo e finisce prima di un giorno lavorativo, così non può allungarsi senza giorni di vacanza.",
          "Il fine settimana sei comunque libero. Un periodo conta quindi solo i giorni oltre un normale fine settimana: un venerdì libero porta un giorno, il Giovedì santo prima di Pasqua tre. Così il pianificatore preferisce vere vacanze attorno ai giorni festivi invece di tanti fine settimana lunghi.",
          "Tra tutti i periodi possibili, il pianificatore sceglie la combinazione con più giorni di questo tipo per il tuo saldo. A parità, prende quella con meno giorni di vacanza.",
          "Un periodo richiede al massimo dieci giorni di vacanza, cioè due settimane lavorative. Può superare Capodanno, ma i giorni di vacanza cadono nell’anno scelto.",
          "I periodi che non dipendono da nessun giorno festivo vengono distribuiti sull’anno, e il più lungo cade a luglio o agosto se lì non c’è ancora nessun periodo. Questo non cambia né i giorni liberi né i giorni di vacanza.",
        ],
      },
      { kind: "h2", text: "Che cos’è un ponte" },
      {
        kind: "p",
        text: "Fare il ponte significa unire un giorno festivo al fine settimana, per esempio il venerdì dopo l’Ascensione. Le pagine dei cantoni mostrano le occasioni con al massimo quattro giorni di vacanza attorno a un giorno festivo infrasettimanale, scegliendo prima le più convenienti e ordinandole per data.",
      },
    ],
    sourcesTitle: "Fonti",
    checked: (date) => `Verificate il ${date}.`,
    errors: "Hai trovato un errore? Scrivi a {email}.",
  },
  imprint: {
    title: "Colophon",
    meta: "Chi gestisce Feria.",
    country: "Svizzera",
    email: "E-mail",
    liabilityTitle: "Responsabilità",
    liability:
      "Le informazioni di questo sito sono verificate con cura, ma senza garanzia. Fanno stato il tuo contratto di lavoro e il diritto del tuo cantone.",
  },
  privacy: {
    title: "Protezione dei dati",
    meta: "Quali dati tratta Feria: il meno possibile.",
    blocks: [
      { kind: "lead", text: "Feria non raccoglie dati su di te." },
      { kind: "h2", text: "Cosa resta nel browser" },
      {
        kind: "p",
        text: "Il cantone, i giorni di vacanza e i giorni festivi che imposti si trovano solo nell’indirizzo della pagina, così puoi salvare o condividere il tuo piano come link. Il pianificatore calcola nel tuo browser. Se apri un link di questo tipo o ricarichi la pagina, il server vede l’indirizzo completo, come per ogni sito web.",
      },
      {
        kind: "p",
        text: "Se scegli una lingua, il tuo browser memorizza questa scelta localmente, così alla prossima visita la pagina si apre nella tua lingua. Anche questo non viene trasmesso.",
      },
      {
        kind: "p",
        text: "Non ci sono cookie, tracciamento, pubblicità né contenuti di terzi. Il carattere viene caricato da questo sito stesso.",
      },
      { kind: "h2", text: "Hosting" },
      {
        kind: "p",
        text: "Il sito è ospitato su un server di netcup GmbH a Norimberga, in Germania. Come ogni server web, a ogni visita registra dati tecnici come indirizzo IP, ora, pagina visitata, browser e la pagina da cui arrivi. Servono al funzionamento sicuro e a contare le visite, e vengono cancellati dopo circa due settimane. Del conteggio restano solo totali, per esempio le visite per giorno e Paese, dai quali non è possibile riconoscerti.",
      },
      {
        kind: "p",
        text: "Questi dati restano in Germania. La Svizzera riconosce la Germania come Paese con una protezione adeguata dei dati.",
      },
      { kind: "h2", text: "Responsabile" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Svizzera, [info@vekon.studio](mailto:info@vekon.studio). Puoi chiedere in qualsiasi momento informazioni sui tuoi dati (art. 25 LPD).",
      },
    ],
  },
  notFound: {
    metaTitle: "Pagina non trovata",
    title: "Questa pagina non esiste",
    text: "Forse il link non è più valido. I ponti sono disponibili per l’anno in corso e i due successivi.",
    toPlanner: "Al pianificatore",
    allBridges: "Tutti i ponti",
  },
};
