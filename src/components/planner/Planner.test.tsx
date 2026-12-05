// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { Planner } from "./Planner";

const YEARS = [2026, 2027, 2028];

/**
 * Renders the planner as on the home page.
 * @returns The rendered planner.
 */
const renderPlanner = (): ReturnType<typeof render> => render(<Planner years={YEARS} fallbackYear={2027} />);

describe("Planner", () => {
  beforeEach(() => {
    globalThis.history.replaceState(null, "", "/");
  });

  it("plans with the defaults when the URL is empty", () => {
    renderPlanner();
    expect(screen.getByRole("combobox", { name: /Kanton/ })).toHaveValue("ZH");
    expect(screen.getByRole("spinbutton", { name: /Ferientage/ })).toHaveValue(20);
    const board = screen.getByRole("region", { name: "Dein Ferienfahrplan 2027" });
    expect(within(board).getByText("Mit 20 Ferientagen")).toBeInTheDocument();
    expect(within(board).getAllByRole("listitem").length).toBeGreaterThan(0);
  });

  it("restores a shared link", () => {
    globalThis.history.replaceState(null, "", "/?kanton=genf&tage=1&jahr=2028");
    renderPlanner();
    expect(screen.getByRole("combobox", { name: /Kanton/ })).toHaveValue("GE");
    expect(screen.getByRole("combobox", { name: /Jahr/ })).toHaveValue("2028");
    expect(screen.getByRole("region", { name: "Dein Ferienfahrplan 2028" })).toHaveTextContent("Mit 1 Ferientag");
  });

  it("writes every change to the URL", async () => {
    const user = userEvent.setup();
    renderPlanner();
    await user.selectOptions(screen.getByRole("combobox", { name: /Kanton/ }), "BE");
    const days = screen.getByRole("spinbutton", { name: /Ferientage/ });
    await user.clear(days);
    await user.type(days, "5");
    expect(globalThis.location.search).toBe("?kanton=bern&tage=5");
    expect(screen.getByRole("region", { name: "Dein Ferienfahrplan 2027" })).toHaveTextContent("Mit 5 Ferientagen");
  });

  it("offers the regions of split cantons and resets them on canton change", async () => {
    const user = userEvent.setup();
    renderPlanner();
    expect(screen.queryByRole("combobox", { name: /Gebiet/ })).not.toBeInTheDocument();
    await user.selectOptions(screen.getByRole("combobox", { name: /Kanton/ }), "AG");
    await user.selectOptions(screen.getByRole("combobox", { name: /Gebiet/ }), "baden");
    expect(globalThis.location.search).toBe("?kanton=aargau&region=baden");
    await user.selectOptions(screen.getByRole("combobox", { name: /Kanton/ }), "LU");
    expect(globalThis.location.search).toBe("?kanton=luzern");
  });

  it("stops counting a holiday the user works on", async () => {
    const user = userEvent.setup();
    globalThis.history.replaceState(null, "", "/?tage=1");
    renderPlanner();
    const board = screen.getByRole("region", { name: "Dein Ferienfahrplan 2027" });
    expect(board).toHaveTextContent("5 Tage frei");
    const holidays = screen.getByRole("group", { name: /Welche Feiertage/ });
    await user.click(within(holidays).getByRole("checkbox", { name: /Karfreitag/ }));
    expect(globalThis.location.search).toBe("?tage=1&ohne=karfreitag");
    expect(board).not.toHaveTextContent("5 Tage frei");
    expect(within(holidays).getByRole("checkbox", { name: /Bundesfeier/ })).toBeDisabled();
  });
});
