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
  ...["fr", "it", "rm"].flatMap((lang) => [
    `/${lang}/`,
    `/${lang}/brueckentage/${String(YEAR)}/freiburg/`,
    `/${lang}/methodik/`,
  ]),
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
  await page.getByRole("combobox", { name: "Kanton" }).selectOption("TI");
  await page.getByRole("spinbutton", { name: "Deine Ferientage" }).fill("3");
  await expect(page).toHaveURL(/\?kanton=tessin&tage=3$/);
  await expect(page.getByText(/mit 3 Ferientagen/)).toBeVisible();

  await page.reload();
  await expect(page.getByRole("combobox", { name: "Kanton" })).toHaveValue("TI");
});

test("the plan downloads as a calendar file", async ({ page }) => {
  await page.goto("/?tage=5");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Zum Kalender hinzufügen" }).click();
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

test.describe("languages", () => {
  test("the language switch keeps the plan and remembers the choice", async ({ page, context }) => {
    await page.goto("/?kanton=bern&tage=5");
    await page.getByRole("navigation", { name: "Sprache" }).getByRole("link", { name: "Français" }).click();
    await expect(page).toHaveURL(/\/fr\/\?kanton=bern&tage=5$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr-CH");
    await expect(page.getByRole("combobox", { name: "Canton" })).toHaveValue("BE");
    await expect(page.getByText(/avec 5 jours de vacances/)).toBeVisible();

    // A new tab is a new visit: the saved choice opens French.
    const next = await context.newPage();
    await next.goto("/brueckentage/");
    await expect(next).toHaveURL(/\/fr\/brueckentage\/$/);
  });

  test.describe("with an Italian browser", () => {
    test.use({ locale: "it-CH" });

    test("opens Italian on the first page only", async ({ page }) => {
      await page.goto("/methodik/");
      await expect(page).toHaveURL(/\/it\/methodik\/$/);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Come calcoliamo");
      // Later pages of the same visit stay in the language the visitor is on.
      await page.goto("/impressum/");
      await expect(page).toHaveURL(/\/impressum\/$/);
    });

    test("leaves shared links in their language", async ({ page }) => {
      await page.goto("/fr/");
      await expect(page).toHaveURL(/\/fr\/$/);
    });
  });

  test("a German browser stays on German pages", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mehr frei mit weniger Ferientagen");
  });

  test("every page links its translations for search engines", async ({ page }) => {
    await page.goto(`/rm/brueckentage/${String(YEAR)}/graubuenden/`);
    const alternates = page.locator('link[rel="alternate"][hreflang]');
    await expect(alternates).toHaveCount(5);
    await expect(page.locator('link[hreflang="de-CH"]')).toHaveAttribute(
      "href",
      new RegExp(`/brueckentage/${String(YEAR)}/graubuenden/$`),
    );
    await expect(page.getByRole("heading", { level: 1 })).toContainText("chantun Grischun");
  });
});
