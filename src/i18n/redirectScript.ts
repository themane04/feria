/**
 * Runs in the head of every page before anything renders. On the first page of a visit it opens the language the
 * visitor picked before or, failing that, the first language of the browser the site offers. Only German pages
 * redirect, so a shared /fr/ link stays French, and crawlers are left alone. Inline, so there is no flash of German;
 * astro.config.ts adds its hash to the Content Security Policy.
 */
export const REDIRECT_SCRIPT = `(() => {
  try {
    if (sessionStorage.getItem("ferienplaner.visited") !== null) return;
    sessionStorage.setItem("ferienplaner.visited", "1");
    if (/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent)) return;
    const others = ["fr", "it", "rm"];
    if (others.includes(location.pathname.split("/")[1])) return;
    const saved = localStorage.getItem("ferienplaner.language");
    const browser = navigator.languages
      .map((tag) => tag.slice(0, 2).toLowerCase())
      .find((code) => code === "de" || others.includes(code));
    const target = saved ?? browser;
    if (target !== undefined && others.includes(target)) {
      location.replace("/" + target + location.pathname + location.search + location.hash);
    }
  } catch {
    // Storage can be blocked; then the page simply stays as it is.
  }
})();`;
