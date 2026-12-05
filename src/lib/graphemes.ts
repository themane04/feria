const SEGMENTER = new Intl.Segmenter("de-CH", { granularity: "grapheme" });

/**
 * Splits text into the characters a reader sees, so letters with accents stay one board cell.
 * @param text - Any text.
 * @returns One entry per visible character.
 */
export const graphemes = (text: string): string[] => Array.from(SEGMENTER.segment(text), ({ segment }) => segment);
