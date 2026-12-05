import { useEffect, useState } from "react";

import { graphemes } from "./graphemes";

/** Characters a flap passes through before it settles. */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/** How long one flap shows a character, in milliseconds. */
const FLIP_MS = 55;

/**
 * Animates text like a split-flap board: on mount and on every change each cell rattles through characters and
 * settles left to right. The first render (also on the server) shows the final text, so nothing depends on the
 * animation. With reduced motion the text changes at once.
 * @param target - Text to show.
 * @param delay - Milliseconds before the first cell settles, to stagger rows.
 * @returns The text to render in this frame.
 */
export const useFlapText = (target: string, delay = 0): string => {
  const [shown, setShown] = useState(target);

  useEffect(() => {
    const reduced = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const characters = graphemes(target);
    // Each cell settles a little after the one before, with a fixed jitter so rows don't look mechanical.
    const settleAt = characters.map((_, index) => delay + 160 + index * 32 + ((index * 37) % 11) * 14);
    let frame = 0;
    let start: number | undefined;

    /**
     * Draws one frame of the animation.
     * @param now - Timestamp from requestAnimationFrame.
     */
    const tick = (now: number): void => {
      start ??= now;
      const elapsed = now - start;
      const step = Math.floor(elapsed / FLIP_MS);
      const isSettled = (character: string, index: number): boolean =>
        reduced || character === " " || elapsed >= (settleAt[index] ?? 0);
      const text = characters
        .map((character, index) =>
          isSettled(character, index) ? character : (GLYPHS[(step + index * 7) % GLYPHS.length] ?? character),
        )
        .join("");
      setShown(text);
      if (!characters.every(isSettled)) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [target, delay]);

  return shown;
};
