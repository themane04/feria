import { describe, expect, it } from "vitest";

import { parseLinks } from "./parseLinks";

describe("parseLinks", () => {
  it("splits text and links and fills placeholders", () => {
    expect(parseLinks("Nimm den [Planer]({planner}).", { planner: "/?kanton=bern" })).toEqual([
      { text: "Nimm den " },
      { text: "Planer", href: "/?kanton=bern" },
      { text: "." },
    ]);
    expect(parseLinks("Ohne Link")).toEqual([{ text: "Ohne Link" }]);
  });
});
