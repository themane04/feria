import { addDays } from "../calendar/addDays";
import { easterSunday } from "../calendar/easterSunday";
import type { IsoDate } from "../calendar/isoDate";
import { makeIsoDate } from "../calendar/makeIsoDate";
import { nthWeekdayOfMonth } from "../calendar/nthWeekdayOfMonth";

import type { HolidayDefinition, HolidayId } from "./types";

/**
 * Builds the resolver for a holiday on a fixed date.
 * @param month - Month from 1 to 12.
 * @param day - Day of the month.
 * @returns A function that returns the date in a given year.
 */
const fixed =
  (month: number, day: number): HolidayDefinition["dateIn"] =>
  (year: number): IsoDate =>
    makeIsoDate(year, month, day);

/**
 * Builds the resolver for a holiday that moves with Easter.
 * @param offset - Days after Easter Sunday, negative for days before.
 * @returns A function that returns the date in a given year.
 */
const fromEaster =
  (offset: number): HolidayDefinition["dateIn"] =>
  (year: number): IsoDate =>
    addDays(easterSunday(year), offset);

/**
 * Näfelser Fahrt: the first Thursday in April, one week later when that Thursday is in Holy Week.
 * @param year - Full year.
 * @returns The date of the Näfelser Fahrt.
 */
const naefelserFahrt = (year: number): IsoDate => {
  const firstThursday = nthWeekdayOfMonth(year, 4, 4, 1);
  const maundyThursday = addDays(easterSunday(year), -3);
  return firstThursday === maundyThursday ? addDays(firstThursday, 7) : firstThursday;
};

/**
 * Genfer Bettag (Jeûne genevois): the Thursday after the first Sunday in September.
 * @param year - Full year.
 * @returns The date of the Genfer Bettag.
 */
const jeuneGenevois = (year: number): IsoDate => addDays(nthWeekdayOfMonth(year, 9, 7, 1), 4);

/**
 * Bettagsmontag: the Monday after the federal day of prayer, the third Sunday in September.
 * @param year - Full year.
 * @returns The date of the Bettagsmontag.
 */
const bettagsmontag = (year: number): IsoDate => addDays(nthWeekdayOfMonth(year, 9, 7, 3), 1);

export const HOLIDAY_DEFINITIONS: Readonly<Record<HolidayId, HolidayDefinition>> = {
  neujahr: { name: "Neujahr", dateIn: fixed(1, 1) },
  berchtoldstag: { name: "Berchtoldstag", dateIn: fixed(1, 2) },
  dreikoenigstag: { name: "Dreikönigstag", dateIn: fixed(1, 6) },
  republiktagNeuenburg: { name: "Jahrestag der Republik Neuenburg", dateIn: fixed(3, 1) },
  josefstag: { name: "Josefstag", dateIn: fixed(3, 19) },
  karfreitag: { name: "Karfreitag", dateIn: fromEaster(-2) },
  ostermontag: { name: "Ostermontag", dateIn: fromEaster(1) },
  naefelserFahrt: { name: "Näfelser Fahrt", dateIn: naefelserFahrt },
  tagDerArbeit: { name: "Tag der Arbeit", dateIn: fixed(5, 1) },
  auffahrt: { name: "Auffahrt", dateIn: fromEaster(39) },
  pfingstmontag: { name: "Pfingstmontag", dateIn: fromEaster(50) },
  fronleichnam: { name: "Fronleichnam", dateIn: fromEaster(60) },
  unabhaengigkeitstagJura: { name: "Fest der Unabhängigkeit", dateIn: fixed(6, 23) },
  peterUndPaul: { name: "Peter und Paul", dateIn: fixed(6, 29) },
  bundesfeier: { name: "Bundesfeier", dateIn: fixed(8, 1) },
  mariaeHimmelfahrt: { name: "Mariä Himmelfahrt", dateIn: fixed(8, 15) },
  jeuneGenevois: { name: "Genfer Bettag", dateIn: jeuneGenevois },
  bettagsmontag: { name: "Bettagsmontag", dateIn: bettagsmontag },
  mauritiustag: { name: "Mauritiustag", dateIn: fixed(9, 22) },
  bruderklausenfest: { name: "Bruder-Klausen-Fest", dateIn: fixed(9, 25) },
  allerheiligen: { name: "Allerheiligen", dateIn: fixed(11, 1) },
  mariaeEmpfaengnis: { name: "Mariä Empfängnis", dateIn: fixed(12, 8) },
  weihnachten: { name: "Weihnachten", dateIn: fixed(12, 25) },
  stephanstag: { name: "Stephanstag", dateIn: fixed(12, 26) },
  restaurationGenf: { name: "Wiederherstellung der Republik", dateIn: fixed(12, 31) },
};
