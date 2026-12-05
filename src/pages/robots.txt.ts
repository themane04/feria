import type { APIRoute } from "astro";

/**
 * Allows all crawlers and points them to the sitemap.
 * @param context - Astro context with the configured site URL.
 * @param context.site - Base URL of the site.
 * @returns The robots.txt response.
 */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", site).href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
