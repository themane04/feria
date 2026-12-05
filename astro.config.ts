import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

// Netlify sets URL for production builds. SITE_URL overrides it once the domain is fixed.
const site = process.env.SITE_URL ?? process.env.URL ?? "http://localhost:4321";

export default defineConfig({
  site,
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [react({ compiler: true }), sitemap()],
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
