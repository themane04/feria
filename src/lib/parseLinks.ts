/** A piece of running text: plain text or a link. */
export type TextPart = { text: string; href?: string };

/**
 * Splits text with inline links written `[label](href)` into parts, after filling in `{name}` placeholders.
 * @param text - The text.
 * @param values - Values for the placeholders, e.g. `{ planner: "/?kanton=bern" }`.
 * @returns Text and link parts in order.
 */
export const parseLinks = (text: string, values: Readonly<Record<string, string>> = {}): TextPart[] => {
  const filled = text.replaceAll(/\{(\w+)\}/g, (match, name: string) => values[name] ?? match);
  const parts: TextPart[] = [];
  let rest = filled;
  for (;;) {
    const open = rest.indexOf("[");
    const middle = open === -1 ? -1 : rest.indexOf("](", open);
    const close = middle === -1 ? -1 : rest.indexOf(")", middle);
    if (close === -1) break;
    if (open > 0) parts.push({ text: rest.slice(0, open) });
    parts.push({ text: rest.slice(open + 1, middle), href: rest.slice(middle + 2, close) });
    rest = rest.slice(close + 1);
  }
  if (rest !== "") parts.push({ text: rest });
  return parts;
};
