const NUMBER = new Intl.NumberFormat("de-CH", { maximumFractionDigits: 1 });

/**
 * Formats a number of days with the right noun, e.g. "1 Ferientag", "2,5 Ferientage".
 * @param count - Number of days, half days allowed.
 * @param singular - Noun for exactly one day.
 * @param plural - Noun for any other amount.
 * @returns The count with its noun.
 */
export const formatDays = (count: number, singular: string, plural: string): string =>
  `${NUMBER.format(count)} ${count === 1 ? singular : plural}`;
