import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no matchMedia. Answer every query with "matches", so components see reduced motion and show final
// states at once instead of animating.
if (typeof globalThis.window !== "undefined" && typeof globalThis.matchMedia !== "function") {
  Object.defineProperty(globalThis, "matchMedia", {
    value: (query: string): MediaQueryList =>
      Object.assign(new EventTarget(), { matches: true, media: query, onchange: null }) as MediaQueryList,
  });
}

afterEach(() => {
  cleanup();
});
