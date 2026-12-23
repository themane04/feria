import type { CantonCode } from "../../domain/holidays/types";
import type { DateParts, Messages, PageTexts } from "../types";

const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];
const WEEKDAYS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const WEEKDAYS_SHORT = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
const WEEKDAYS_MIN = ["lu", "ma", "me", "je", "ve", "sa", "di"];

const CANTONS: Record<CantonCode, string> = {
  ZH: "Zurich",
  BE: "Berne",
  LU: "Lucerne",
  UR: "Uri",
  SZ: "Schwytz",
  OW: "Obwald",
  NW: "Nidwald",
  GL: "Glaris",
  ZG: "Zoug",
  FR: "Fribourg",
  SO: "Soleure",
  BS: "Bâle-Ville",
  BL: "Bâle-Campagne",
  SH: "Schaffhouse",
  AR: "Appenzell Rhodes-Extérieures",
  AI: "Appenzell Rhodes-Intérieures",
  SG: "Saint-Gall",
  GR: "Grisons",
  AG: "Argovie",
  TG: "Thurgovie",
  TI: "Tessin",
  VD: "Vaud",
  VS: "Valais",
  NE: "Neuchâtel",
  GE: "Genève",
  JU: "Jura",
};

/** "canton de Berne", "canton des Grisons", "canton du Valais", "canton d'Uri". */
const LABELS: Record<CantonCode, string> = {
  ZH: "canton de Zurich",
  BE: "canton de Berne",
  LU: "canton de Lucerne",
  UR: "canton d’Uri",
  SZ: "canton de Schwytz",
  OW: "canton d’Obwald",
  NW: "canton de Nidwald",
  GL: "canton de Glaris",
  ZG: "canton de Zoug",
  FR: "canton de Fribourg",
  SO: "canton de Soleure",
  BS: "canton de Bâle-Ville",
  BL: "canton de Bâle-Campagne",
  SH: "canton de Schaffhouse",
  AR: "canton d’Appenzell Rhodes-Extérieures",
  AI: "canton d’Appenzell Rhodes-Intérieures",
  SG: "canton de Saint-Gall",
  GR: "canton des Grisons",
  AG: "canton d’Argovie",
  TG: "canton de Thurgovie",
  TI: "canton du Tessin",
  VD: "canton de Vaud",
  VS: "canton du Valais",
  NE: "canton de Neuchâtel",
  GE: "canton de Genève",
  JU: "canton du Jura",
};

/**
 * Writes a number of days, half days with a decimal comma.
 * @param value - The number.
 * @returns The formatted number.
 */
const num = (value: number): string => String(value).replace(".", ",");

/**
 * Picks singular (0 and 1 in French) or plural.
 * @param value - The number.
 * @param one - Singular.
 * @param other - Plural.
 * @returns The count with its word.
 */
const count = (value: number, one: string, other: string): string => `${num(value)} ${value < 2 ? one : other}`;

/**
 * Short weekday plus day and month, e.g. "jeu. 25 mars".
 * @param parts - Date parts.
 * @returns The formatted date.
 */
const medium = (parts: DateParts): string =>
  `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""} ${parts.day === 1 ? "1er" : String(parts.day)} ${MONTHS[parts.month - 1] ?? ""}`;

/** Non-breaking space before French high punctuation. */
const NBSP = " ";

export const fr: Messages = {
  dates: {
    months: MONTHS,
    weekdays: WEEKDAYS,
    weekdaysMin: WEEKDAYS_MIN,
    medium,
    long: (parts) =>
      `${WEEKDAYS[parts.weekday - 1] ?? ""} ${parts.day === 1 ? "1er" : String(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
    full: (parts) =>
      `${parts.day === 1 ? "1er" : String(parts.day)} ${MONTHS[parts.month - 1] ?? ""} ${String(parts.year)}`,
    compact: (parts) => `${WEEKDAYS_SHORT[parts.weekday - 1] ?? ""} ${String(parts.day)}.${String(parts.month)}.`,
    range: (from, to) => `du ${from} au ${to}`,
  },
  number: num,
  list: (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} et ${items.at(-1) ?? ""}`),
  cantons: CANTONS,
  cantonLabel: (code) => LABELS[code],
  inCanton: (code) => `dans le ${LABELS[code]}`,
  regions: {
    "FR/katholisch": { name: "Communes à majorité catholique", short: "Communes catholiques" },
    "FR/reformiert": {
      name: "Communes à majorité réformée (p. ex. Morat, Chiètres)",
      short: "Communes réformées",
    },
    "SO/kanton": { name: "Canton sans le district du Bucheggberg", short: "Sans le Bucheggberg" },
    "SO/bucheggberg": { name: "District du Bucheggberg", short: "District du Bucheggberg" },
    "AG/aarau-brugg-kulm-lenzburg-zofingen": {
      name: "Districts d’Aarau, Brugg, Kulm, Lenzbourg, Zofingue et commune de Bergdietikon",
      short: "Aarau, Brugg, Kulm, Lenzbourg, Zofingue",
    },
    "AG/baden": { name: "District de Baden (sans Bergdietikon)", short: "District de Baden" },
    "AG/bremgarten": { name: "District de Bremgarten", short: "District de Bremgarten" },
    "AG/laufenburg-muri": {
      name: "Districts de Laufenburg et de Muri, Hellikon, Mumpf, Obermumpf, Schupfart, Stein et Wegenstetten",
      short: "Laufenburg, Muri et environs",
    },
    "AG/rheinfelden": {
      name: "Kaiseraugst, Magden, Möhlin, Olsberg, Rheinfelden, Wallbach, Zeiningen et Zuzgen",
      short: "Rheinfelden et environs",
    },
    "AG/zurzach": { name: "District de Zurzach", short: "District de Zurzach" },
  },
  holidays: {
    neujahr: "Nouvel An",
    berchtoldstag: "Saint-Berchtold",
    dreikoenigstag: "Épiphanie",
    republiktagNeuenburg: "Instauration de la République",
    josefstag: "Saint-Joseph",
    karfreitag: "Vendredi saint",
    ostermontag: "Lundi de Pâques",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "Fête du travail",
    auffahrt: "Ascension",
    pfingstmontag: "Lundi de Pentecôte",
    fronleichnam: "Fête-Dieu",
    unabhaengigkeitstagJura: "Fête de l’indépendance jurassienne",
    peterUndPaul: "Saints Pierre et Paul",
    bundesfeier: "Fête nationale",
    mariaeHimmelfahrt: "Assomption",
    jeuneGenevois: "Jeûne genevois",
    bettagsmontag: "Lundi du Jeûne fédéral",
    mauritiustag: "Saint-Maurice",
    bruderklausenfest: "Saint-Nicolas de Flüe",
    allerheiligen: "Toussaint",
    mariaeEmpfaengnis: "Immaculée Conception",
    weihnachten: "Noël",
    stephanstag: "Saint-Étienne",
    restaurationGenf: "Restauration de la République",
  },
  notes: {
    christmasRule: "Supprimé lorsque Noël tombe un lundi ou un vendredi",
    naefelserDate: "Premier jeudi d’avril, une semaine plus tard s’il tombe pendant la Semaine sainte",
    fromNoon: "Congé dès midi",
    notOberegg: "Pas dans le district d’Oberegg",
    mostCompaniesOff: "Congé dans la plupart des entreprises",
    solothurnCustomary: "Pas fixé par le canton, mais congé dans la plupart des entreprises",
    legalIfNewYearSunday: "Jour férié légal lorsque le Nouvel An tombe un dimanche",
    shopsClosed: "Magasins et administration fermés",
    onlyLeLanderon: "Uniquement dans la commune du Landeron",
    legalIfChristmasSunday: "Jour férié légal lorsque Noël tombe un dimanche",
  },
  trips: {
    neujahr: "Nouvel An",
    berchtoldstag: "Nouvel An",
    dreikoenigstag: "Épiphanie",
    republiktagNeuenburg: "1er Mars",
    josefstag: "Saint-Joseph",
    karfreitag: "Pâques",
    ostermontag: "Pâques",
    naefelserFahrt: "Näfelser Fahrt",
    tagDerArbeit: "1er Mai",
    auffahrt: "Ascension",
    pfingstmontag: "Pentecôte",
    fronleichnam: "Fête-Dieu",
    unabhaengigkeitstagJura: "23 Juin",
    peterUndPaul: "Saints Pierre et Paul",
    bundesfeier: "1er Août",
    mariaeHimmelfahrt: "Assomption",
    jeuneGenevois: "Jeûne genevois",
    bettagsmontag: "Jeûne fédéral",
    mauritiustag: "Saint-Maurice",
    bruderklausenfest: "Saint-Nicolas de Flüe",
    allerheiligen: "Toussaint",
    mariaeEmpfaengnis: "Immaculée Conception",
    weihnachten: "Noël",
    stephanstag: "Noël",
    restaurationGenf: "Restauration",
  },
  seasons: {
    winter: "Vacances d’hiver",
    spring: "Vacances de printemps",
    summer: "Vacances d’été",
    autumn: "Vacances d’automne",
  },
  holidayInfo: {
    legal: "Jour férié légal",
    legalShort: "Légal",
    customary: "Jour de repos cantonal",
    federal: "Fête nationale",
    federalFree: "Fête nationale, congé partout.",
    fromNoon: "Congé dès midi",
    onWeekend: "Tombe un week-end",
    weekend: "Week-end",
  },
  form: {
    canton: "Canton",
    area: "Région",
    areaHint: (code, area) =>
      `Dans le ${LABELS[code]}, les jours fériés varient selon la région. Valable pour${NBSP}: ${area}`,
    vacationDays: "Tes jours de vacances",
    fewer: "Un jour de vacances de moins",
    more: "Un jour de vacances de plus",
    year: "Année",
  },
  planner: {
    freeDays: (value) => `${count(value, "jour", "jours")} de congé`,
    summary: (vacationDays, blocks, year) =>
      `avec ${count(vacationDays, "jour de vacances", "jours de vacances")}, répartis sur ${count(blocks, "période", "périodes")} en ${String(year)}.`,
    leftover: (value) =>
      value < 2 ? `Il te reste ${num(value)} jour de vacances.` : `Il te reste ${num(value)} jours de vacances.`,
    noneTitle: "Aucunes vacances planifiées",
    noneHint: "Indique ci-dessus combien de jours de vacances tu as.",
    emptyBudget: "Avec 0 jour de vacances, il n’y a rien à planifier.",
    addToCalendar: "Ajouter au calendrier",
    take: "À poser",
    vacationDays: (value) => count(value, "jour de vacances", "jours de vacances"),
    calendarTitle: (year) => `Ton année ${String(year)}`,
    calendarIntro: "Tes vacances et tous les jours fériés en un coup d’œil.",
    holidaysTitle: (code) => `Jours fériés dans le ${LABELS[code]}`,
    holidaysIntro: `Tu travailles un de ces jours${NBSP}? Décoche-le${NBSP}: il compte alors comme jour de travail et le plan s’adapte.`,
    holidaysLegend: `Quels jours fériés as-tu congé${NBSP}?`,
    fileName: "vacances",
  },
  calendar: {
    vacationDay: "Jour de vacances",
    halfVacationDay: (holiday) => `Demi-jour de vacances, ${holiday}`,
    halfHoliday: (holiday) => `Demi-jour férié, ${holiday}`,
    legendVacation: "Jour de vacances",
    legendInBlock: "Congé d’affilée",
    legendHoliday: "Jour férié",
    legendWeekend: "Week-end",
  },
  ics: {
    summary: (freeDays) => `Vacances${NBSP}: ${count(freeDays, "jour", "jours")} de congé`,
    description: (vacationDates, freeDays) =>
      `Jours de vacances à poser${NBSP}: ${vacationDates}\n${count(freeDays, "jour", "jours")} de congé d’affilée`,
  },
};

export const frPages: PageTexts = {
  site: {
    tagline: "Planifier ponts et vacances en Suisse",
    description:
      "Planifie tes ponts et tes vacances dans les 26 cantons : quels jours poser pour profiter du plus long congé possible avec le moins de jours de vacances.",
    ogImageAlt: "Feria : plus de congé avec moins de jours de vacances",
  },
  layout: {
    skipLink: "Aller au contenu",
    mainNav: "Navigation principale",
    languageNav: "Langue",
    nav: { planner: "Planificateur", bridges: "Ponts", method: "Notre méthode" },
    footerSources: (date) =>
      `Jours fériés selon le SECO, l’Office fédéral de la justice et le droit cantonal, état au ${date}. Sans garantie${NBSP}: seuls ton contrat de travail et le droit de ton canton font foi.`,
    footerMethod: "Notre méthode",
    footerImprint: "Mentions légales",
    footerPrivacy: "Protection des données",
  },
  home: {
    title: "Plus de congé avec moins de jours de vacances",
    intro:
      "Choisis ton canton et ton nombre de jours de vacances. Le planificateur te montre quels jours poser pour profiter du plus long congé possible autour des jours fériés.",
    faqTitle: "Questions et réponses",
    faq: [
      {
        question: `Comment le planificateur choisit-il les jours${NBSP}?`,
        answer:
          "Il cherche les jours qui te donnent le congé le plus long d’affilée. Si un jour férié tombe un jeudi, un seul jour de vacances le vendredi suffit souvent pour quatre jours de congé. Avec plus de jours, il relie jours fériés et week-ends pour former de vraies vacances.",
      },
      {
        question: `Pourquoi ne propose-t-il pas de vendredis isolés${NBSP}?`,
        answer:
          "Le week-end, tu es de toute façon en congé. Un vendredi isolé ne te rapporte donc qu’un jour. Le planificateur privilégie les vacances autour des jours fériés, car c’est là que peu de jours de vacances donnent beaucoup de congé.",
      },
      {
        question: `Tous les jours fériés valent-ils aussi chez mon employeur${NBSP}?`,
        answer:
          "Les jours fériés légaux, oui. Les jours de repos cantonaux, comme le lundi de Pâques dans certains cantons, ne sont pas accordés par tous les employeurs. Décoche dans la liste les jours où tu travailles.",
      },
      {
        question: `Comment saisir mes vacances${NBSP}?`,
        answer: `Pose les jours en jaune comme vacances. «${NBSP}Ajouter au calendrier${NBSP}» télécharge un fichier que ton agenda (Outlook, Google, Apple) peut ouvrir. Le lien dans la barre d’adresse garde tes réglages, tu peux le partager.`,
      },
    ],
    cantonsTitle: (year) => `Ponts ${String(year)} par canton`,
    cantonsIntro: "Les jours fériés et les meilleurs ponts de chaque canton.",
  },
  bridges: {
    indexTitle: "Les ponts en Suisse",
    indexIntro:
      "Faire le pont, c’est relier un jour férié au week-end, par exemple le vendredi après l’Ascension. Choisis une année pour le classement de tous les cantons, ou directement ton canton.",
    indexMeta:
      "Les ponts dans les 26 cantons : avec quels jours de vacances profiter du plus long congé autour des jours fériés.",
    yearCard: "Les 26 cantons comparés",
    cantonsHeading: (year) => `Cantons ${String(year)}`,
    breadcrumbLabel: "Fil d’Ariane",
    breadcrumb: "Ponts",
    yearTitle: (year) => `Ponts ${String(year)}`,
    yearIntro: `Où les ponts rapportent-ils le plus${NBSP}? Tous les ponts d’un canton additionnés${NBSP}: combien de jours de vacances ils demandent et combien de jours de congé ils donnent. Touche un canton pour les détails.`,
    yearMeta: (year) =>
      `Ponts ${String(year)} dans les 26 cantons : où ils donnent le plus de congé, avec les jours fériés de chaque canton.`,
    rank: "Rang",
    canton: "Canton",
    vacationDays: "Jours de vacances",
    freeDays: "Jours de congé",
    rankingCaption: (year) => `Ponts ${String(year)}${NBSP}: cantons par jours de congé`,
    cantonTitle: (year, code) => `Ponts ${String(year)} dans le ${LABELS[code]}`,
    cantonMeta: (year, code) =>
      `Jours fériés et meilleurs ponts ${String(year)} dans le ${LABELS[code]} : quels jours de vacances poser pour profiter du plus long congé.`,
    yearPicker: "Choisir l’année",
    cantonIntro:
      "Les meilleures occasions autour des jours fériés, avec quatre jours de vacances au plus. Pour un plan avec tous tes jours de vacances, utilise le [planificateur]({planner}).",
    splitNote: (area) =>
      `Les jours fériés varient à l’intérieur du canton. Cette page montre${NBSP}: ${area}. Tu peux choisir une autre région dans le [planificateur]({planner}).`,
    bestTitle: "Les meilleurs ponts",
    emptyBest: (year) => `En ${String(year)}, aucun jour férié ne tombe de manière à rendre un pont intéressant.`,
    yearHeading: (year) => `L’année ${String(year)}`,
    allHolidays: (year) => `Tous les jours fériés ${String(year)}`,
    holidaysCaption: (year, code) => `Jours fériés ${String(year)} dans le ${LABELS[code]}`,
    tableDate: "Date",
    tableHoliday: "Jour férié",
    tableKind: "Type",
    ctaTitle: `Combien de jours de vacances as-tu${NBSP}?`,
    ctaButton: "Planifier mes vacances",
  },
  method: {
    title: "Notre méthode",
    meta: "Quels jours fériés le planificateur connaît, d’où viennent les données et comment il trouve les meilleurs jours de vacances.",
    blocks: [
      {
        kind: "lead",
        text: "Le planificateur cherche les jours de vacances qui te donnent le plus de jours de congé d’affilée. Tout le calcul se fait dans ton navigateur.",
      },
      { kind: "h2", text: "Quels jours fériés comptent" },
      {
        kind: "p",
        text: "Seul le 1er août est férié dans toute la Suisse. Tous les autres jours fériés sont fixés par les cantons. Selon l’art. 20a de la loi sur le travail, chaque canton peut assimiler au dimanche huit jours fériés au plus. Le planificateur les affiche comme jours fériés légaux.",
      },
      {
        kind: "p",
        text: "S’y ajoutent les jours qu’un canton reconnaît comme jours de repos ou qui sont habituellement chômés, comme le lundi de Pâques dans de nombreux cantons. Que tu sois en congé ces jours-là dépend de ton employeur. Le planificateur les compte comme congé, tu peux décocher chacun d’eux.",
      },
      {
        kind: "p",
        text: "En Argovie, à Fribourg et à Soleure, les jours fériés varient selon le district ou la commune. Tu y choisis ta région. Les fêtes de certaines communes, comme le Sechseläuten, ou les demi-journées de la veille de Noël ne sont pas prises en compte.",
      },
      { kind: "h2", text: "Comment le planificateur calcule" },
      {
        kind: "ul",
        items: [
          "Les jours ouvrables vont du lundi au vendredi. Un demi-jour férié demande un demi-jour de vacances.",
          "Une période de vacances commence après un jour de travail et se termine avant un jour de travail, pour qu’elle ne puisse pas s’allonger sans jour de vacances.",
          `Le week-end, tu es de toute façon en congé. Une période ne compte donc que les jours au-delà d’un week-end normal${NBSP}: un vendredi de congé rapporte un jour, le Jeudi saint avant Pâques trois. Ainsi, le planificateur privilégie de vraies vacances autour des jours fériés plutôt que beaucoup de longs week-ends.`,
          "Parmi toutes les périodes possibles, le planificateur choisit la combinaison qui donne le plus de ces jours pour ton solde. À égalité, il prend celle qui demande le moins de jours de vacances.",
          "Une période demande au plus dix jours de vacances, soit deux semaines de travail. Elle peut passer le Nouvel An, mais les jours de vacances tombent dans l’année choisie.",
          "Les périodes qui ne dépendent d’aucun jour férié sont réparties sur l’année, et la plus longue tombe en juillet ou en août s’il n’y a pas encore de période à ce moment-là. Cela ne change ni les jours de congé ni les jours de vacances.",
        ],
      },
      { kind: "h2", text: "Qu’est-ce qu’un pont" },
      {
        kind: "p",
        text: "Faire le pont, c’est relier un jour férié au week-end, par exemple le vendredi après l’Ascension. Les pages des cantons montrent les occasions de quatre jours de vacances au plus autour d’un jour férié en semaine, les plus rentables choisies en premier et triées par date.",
      },
    ],
    sourcesTitle: "Sources",
    checked: (date) => `Vérifié le ${date}.`,
    errors: `Tu as repéré une erreur${NBSP}? Écris à {email}.`,
  },
  imprint: {
    title: "Mentions légales",
    meta: "Qui exploite Feria.",
    country: "Suisse",
    email: "E-mail",
    liabilityTitle: "Responsabilité",
    liability:
      "Les informations de ce site sont vérifiées avec soin, mais sans garantie. Seuls ton contrat de travail et le droit de ton canton font foi.",
  },
  privacy: {
    title: "Protection des données",
    meta: "Les données que traite Feria : le moins possible.",
    blocks: [
      { kind: "lead", text: "Feria ne collecte aucune donnée sur toi." },
      { kind: "h2", text: "Ce qui reste dans ton navigateur" },
      {
        kind: "p",
        text: "Le canton, les jours de vacances et les jours fériés que tu règles figurent uniquement dans l’adresse de la page, pour que tu puisses enregistrer ou partager ton plan sous forme de lien. Le planificateur calcule dans ton navigateur. Si tu ouvres un tel lien ou recharges la page, le serveur voit l’adresse complète, comme pour tout site web.",
      },
      {
        kind: "p",
        text: "Si tu choisis une langue, ton navigateur retient ce choix localement, pour que la page s’ouvre dans ta langue lors de ta prochaine visite. Rien n’est transmis non plus.",
      },
      {
        kind: "p",
        text: "Il n’y a ni cookies, ni suivi, ni publicité, ni contenus de tiers. La police d’écriture est chargée par ce site lui-même.",
      },
      { kind: "h2", text: "Hébergement" },
      {
        kind: "p",
        text: "Le site est hébergé sur un serveur de netcup GmbH à Nuremberg, en Allemagne. Comme tout serveur web, il enregistre lors de chaque visite des données techniques comme l’adresse IP, l’heure, la page consultée, le navigateur et la page d’où tu viens. Elles servent à l’exploitation sûre du site et au comptage des visites, et sont supprimées après deux semaines environ. Du comptage, il ne reste que des totaux, par exemple les visites par jour et par pays, qui ne permettent pas de te reconnaître.",
      },
      {
        kind: "p",
        text: "Ces données restent en Allemagne. La Suisse reconnaît l’Allemagne comme un pays offrant une protection adéquate des données.",
      },
      { kind: "h2", text: "Responsable" },
      {
        kind: "p",
        text: "Marjan Tomev, 3250 Lyss, Suisse, [info@vekon.studio](mailto:info@vekon.studio). Tu peux demander à tout moment des renseignements sur tes données (art. 25 LPD).",
      },
    ],
  },
  notFound: {
    metaTitle: "Page introuvable",
    title: "Cette page n’existe pas",
    text: "Le lien est peut-être obsolète. Les ponts sont disponibles pour l’année en cours et les deux suivantes.",
    toPlanner: "Vers le planificateur",
    allBridges: "Tous les ponts",
  },
};
