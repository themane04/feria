import type { ReactElement } from "react";

import { graphemes } from "../../lib/graphemes";
import { useFlapText } from "../../lib/useFlapText";

type Props = {
  text: string;
  /** Number of cells; shorter text is padded, longer text cut. */
  length: number;
  /** Milliseconds before the first cell settles. */
  delay?: number;
  align?: "left" | "right";
};

/**
 * Text on split-flap cells. Purely visual: the row around it carries the readable text for screen readers.
 * @param props - Text, cell count, delay and alignment.
 * @returns The cells.
 */
export const FlapText = ({ text, length, delay = 0, align = "left" }: Props): ReactElement => {
  const fitted = (align === "right" ? text.padStart(length) : text.padEnd(length)).slice(0, length).toUpperCase();
  const shown = useFlapText(fitted, delay);
  return (
    <span aria-hidden="true" className="inline-flex gap-[0.08em]">
      {graphemes(shown).map((character, index) => (
        // Cells are positions on the board: the index is their identity.
        // eslint-disable-next-line @eslint-react/no-array-index-key
        <span key={index} className={character === " " ? "flap opacity-45" : "flap"}>
          {character === " " ? " " : character}
        </span>
      ))}
    </span>
  );
};
