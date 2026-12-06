import { createHash } from "node:crypto";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

import { REDIRECT_SCRIPT } from "./src/i18n/redirectScript";

// Netlify sets URL for production builds. SITE_URL overrides it once the domain is fixed.
const site = process.env.SITE_URL ?? process.env.URL ?? "http://localhost:4321";

export default defineConfig({
  site,
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    react({ compiler: true }),
    sitemap({
      // German pages have no prefix, the others live under /fr/, /it/ and /rm/; each entry lists its translations.
      i18n: { defaultLocale: "de", locales: { de: "de-CH", fr: "fr-CH", it: "it-CH", rm: "rm-CH" } },
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  // The local provider reads the Fontsource files directly. The npm provider with `remote: false` resolves the
  // faces but Astro 7.4 then fails to load its file:// URLs (CannotFetchFontFile).
  fonts: [
    {
      name: "Source Sans 3",
      cssVariable: "--font-source-sans",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            src: ["@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2"],
            weight: "200 900",
            style: "normal",
          },
        ],
      },
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      // Condensed display face: departure boards, headlines, big numbers.
      name: "Sofia Sans Condensed",
      cssVariable: "--font-sofia-condensed",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            src: ["@fontsource-variable/sofia-sans-condensed/files/sofia-sans-condensed-latin-wght-normal.woff2"],
            weight: "1 1000",
            style: "normal",
          },
        ],
      },
      fallbacks: ["Arial Narrow", "sans-serif"],
    },
  ],

  security: {
    csp: {
      // Astro hashes the scripts it bundles; the inline language redirect is added by hand.
      scriptDirective: {
        hashes: [`sha256-${createHash("sha256").update(REDIRECT_SCRIPT).digest("base64")}`],
      },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
});
