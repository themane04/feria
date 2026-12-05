import { defineConfig, devices } from "@playwright/test";

const isCi = process.env["CI"] !== undefined;
// Locally an installed Chrome can be used instead of downloading Playwright's browser.
const executablePath = process.env["PLAYWRIGHT_CHROMIUM_PATH"];

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  reporter: isCi ? [["html", { open: "never" }], ["github"]] : "list",
  use: {
    baseURL: "http://localhost:4321",
    trace: "retain-on-failure",
    ...(executablePath === undefined ? {} : { launchOptions: { executablePath } }),
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    // --ignore-lock: a preview left running by hand must not stop the test server from starting (Astro 7 lock file).
    command: "npm run build && npm run preview -- --port 4321 --ignore-lock",
    url: "http://localhost:4321",
    reuseExistingServer: !isCi,
    timeout: 120_000,
  },
});
