import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const YEAR = new Date().getUTCFullYear() + 1;

const PAGES = [
  "/",
  "/brueckentage/",
  `/brueckentage/${String(YEAR)}/`,
  `/brueckentage/${String(YEAR)}/bern/`,
  `/brueckentage/${String(YEAR)}/aargau/`,
  "/methodik/",
  "/impressum/",
  "/datenschutz/",
];

/**
 * Collects console errors, including CSP violations, while a test runs.
 * @param page - The page to watch.
 * @returns The collected messages.
 */
const watchConsole = (page: Page): string[] => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
};

for (const path of PAGES) {
  test(`${path} has no accessibility violations or console errors`, async ({ page }) => {
    const errors = watchConsole(page);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("the planner updates the plan and the link", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("combobox", { name: /Kanton/ }).selectOption("TI");
  const days = page.getByRole("spinbutton", { name: /Ferientage/ });
  await days.fill("3");
  await expect(page).toHaveURL(/\?kanton=tessin&tage=3$/);
  await expect(page.getByRole("region", { name: /Dein Ferienfahrplan/ })).toContainText("Mit 3 Ferientagen");

  await page.reload();
  await expect(page.getByRole("combobox", { name: /Kanton/ })).toHaveValue("TI");
});

test("the plan downloads as a calendar file", async ({ page }) => {
  await page.goto("/?tage=5");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "In den Kalender laden" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^ferien-zuerich-\d{4}\.ics$/);
  const stream = await file.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(chunk as Buffer);
  expect(Buffer.concat(chunks).toString("utf8")).toContain("BEGIN:VEVENT");
});

test("unknown pages show the 404 page", async ({ page }) => {
  const response = await page.goto("/gibt-es-nicht/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Diese Seite gibt es nicht" })).toBeVisible();
});
