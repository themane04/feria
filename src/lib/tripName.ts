import type { Block } from "../domain/planner/types";

/** What people call the break a holiday creates. */
const TRIP_BY_HOLIDAY: Readonly<Record<string, string>> = {
  Neujahr: "Neujahr",
  Berchtoldstag: "Neujahr",
  Dreikönigstag: "Dreikönig",
  "Jahrestag der Republik Neuenburg": "Republiktag",
  Josefstag: "Josefstag",
  Karfreitag: "Ostern",
  Ostermontag: "Ostern",
  "Näfelser Fahrt": "Näfelser Fahrt",
  "Tag der Arbeit": "1. Mai",
  Auffahrt: "Auffahrt",
  Pfingstmontag: "Pfingsten",
  Fronleichnam: "Fronleichnam",
  "Fest der Unabhängigkeit": "Jura-Feiertag",
  "Peter und Paul": "Peter und Paul",
  Bundesfeier: "1. August",
  "Mariä Himmelfahrt": "Mariä Himmelfahrt",
  "Genfer Bettag": "Genfer Bettag",
  Bettagsmontag: "Bettag",
  Mauritiustag: "Mauritiustag",
  "Bruder-Klausen-Fest": "Bruder Klaus",
  Allerheiligen: "Allerheiligen",
  "Mariä Empfängnis": "Mariä Empfängnis",
  Weihnachten: "Weihnachten",
  Stephanstag: "Weihnachten",
  "Wiederherstellung der Republik": "Restauration",
};

/**
 * Names a break without holidays in it by its season.
 * @param block - The break.
 * @returns E.g. "Sommerferien".
 */
const seasonOf = (block: Block): string => {
  const month = Number(block.start.slice(5, 7));
  if (month >= 6 && month <= 8) return "Sommerferien";
  if (month >= 9 && month <= 11) return "Herbstferien";
  if (month >= 3 && month <= 5) return "Frühlingsferien";
  return "Winterferien";
};

/**
 * Names a break the way people talk about it: "Ostern", "Auffahrt und Pfingsten".
 * @param block - The break.
 * @returns The name.
 */
export const tripName = (block: Block): string => {
  const names = [...new Set(block.holidayNames.map((name) => TRIP_BY_HOLIDAY[name] ?? name))];
  if (names.length === 0) return seasonOf(block);
  const last = names.pop();
  return names.length === 0 ? (last ?? "") : `${names.join(", ")} und ${last ?? ""}`;
};
