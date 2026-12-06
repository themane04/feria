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
const renderPlanner = (): ReturnType<typeof render> =>
  render(<Planner locale="de" years={YEARS} fallbackYear={2027} />);

/**
 * The result headline, e.g. "39 Tage frei".
 * @returns The heading element.
 */
const result = (): HTMLElement => screen.getByRole("heading", { level: 2, name: /frei|Noch keine/ });

describe("Planner", () => {
  beforeEach(() => {
    globalThis.history.replaceState(null, "", "/");
  });

  it("plans with the defaults when the URL is empty", () => {
    renderPlanner();
    expect(screen.getByRole("combobox", { name: "Kanton" })).toHaveValue("ZH");
    expect(screen.getByRole("spinbutton", { name: "Deine Ferientage" })).toHaveValue(20);
    expect(screen.getByRole("radio", { name: "2027" })).toBeChecked();
    expect(result()).toHaveTextContent(/^\d+ Tage frei$/);
    expect(screen.getByText(/mit 20 Ferientagen/)).toBeInTheDocument();
    expect(screen.getAllByText("Nimm frei").length).toBeGreaterThan(0);
  });

  it("restores a shared link", () => {
    globalThis.history.replaceState(null, "", "/?kanton=genf&tage=1&jahr=2028");
    renderPlanner();
    expect(screen.getByRole("combobox", { name: "Kanton" })).toHaveValue("GE");
    expect(screen.getByRole("radio", { name: "2028" })).toBeChecked();
    expect(screen.getByText(/mit 1 Ferientag,/)).toBeInTheDocument();
  });

  it("writes every change to the URL", async () => {
    const user = userEvent.setup();
    renderPlanner();
    await user.selectOptions(screen.getByRole("combobox", { name: "Kanton" }), "BE");
    const days = screen.getByRole("spinbutton", { name: "Deine Ferientage" });
    await user.clear(days);
    await user.type(days, "5");
    expect(globalThis.location.search).toBe("?kanton=bern&tage=5");
    await user.click(screen.getByRole("button", { name: "Einen Ferientag mehr" }));
    expect(globalThis.location.search).toBe("?kanton=bern&tage=6");
    await user.click(screen.getByRole("radio", { name: "2028" }));
    expect(globalThis.location.search).toBe("?kanton=bern&jahr=2028&tage=6");
  });

  it("explains an empty budget", async () => {
    const user = userEvent.setup();
    globalThis.history.replaceState(null, "", "/?tage=1");
    renderPlanner();
    await user.click(screen.getByRole("button", { name: "Einen Ferientag weniger" }));
    expect(result()).toHaveTextContent("Noch keine Ferien geplant");
    expect(screen.getByRole("button", { name: "Einen Ferientag weniger" })).toBeDisabled();
  });

  it("offers the areas of split cantons and resets them on canton change", async () => {
    const user = userEvent.setup();
    renderPlanner();
    expect(screen.queryByRole("combobox", { name: "Gebiet" })).not.toBeInTheDocument();
    await user.selectOptions(screen.getByRole("combobox", { name: "Kanton" }), "AG");
    await user.selectOptions(screen.getByRole("combobox", { name: "Gebiet" }), "baden");
    expect(globalThis.location.search).toBe("?kanton=aargau&region=baden");
    await user.selectOptions(screen.getByRole("combobox", { name: "Kanton" }), "LU");
    expect(globalThis.location.search).toBe("?kanton=luzern");
  });

  it("stops counting a holiday the user works on", async () => {
    const user = userEvent.setup();
    globalThis.history.replaceState(null, "", "/?tage=1");
    renderPlanner();
    expect(result()).toHaveTextContent("5 Tage frei");
    const holidays = screen.getByRole("group", { name: /Welche Feiertage/ });
    await user.click(within(holidays).getByRole("checkbox", { name: /Karfreitag/ }));
    expect(globalThis.location.search).toBe("?tage=1&ohne=karfreitag");
    expect(result()).not.toHaveTextContent("5 Tage frei");
    expect(within(holidays).getByRole("checkbox", { name: /Bundesfeier/ })).toBeDisabled();
  });
});
