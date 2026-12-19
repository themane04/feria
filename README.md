# Feria

**[feria.vekon.studio](https://feria.vekon.studio)**

Plan your vacation days around Swiss public holidays, for all 26 cantons. The name is Latin for a day off and the root of the word in every national language: Ferien, jours fériés, ferie, firà. Enter your canton and how many vacation days you have, and the planner shows which days to take off to get the longest breaks for the fewest days.

The site is available in all four national languages: German, French, Italian and Romansh.

## What it does

- **Planner:** pick canton, vacation days and year. The planner shows each break as a card with its days (yellow: take off, red: holiday, grey: weekend) and which days to book ("Nimm frei: Mo 22.3. bis Do 25.3."), a year calendar, a holiday checklist and a calendar file (.ics) to import.
- **Bridge days:** a static page per canton and year with the holidays and the short opportunities around them (at most four vacation days each), plus a yearly ranking of the cantons.
- **Shareable:** every setting lives in the URL, so a plan can be bookmarked or sent as a link.
- **Four languages:** German at the root, French, Italian and Romansh under `/fr/`, `/it/` and `/rm/`. On the first page of a visit the site opens the language the visitor picked before or the first supported language of the browser. Shared links keep their language and crawlers are never redirected.
- **Private:** everything is calculated in the browser. No cookies, no tracking, no third-party requests.

## Holiday data

Only 1 August is a federal holiday. Everything else is cantonal law, and Art. 20a of the Labour Act lets each canton make at most eight holidays equal to Sundays. The data separates two tiers:

- **Legal:** holidays equal to Sundays, per the SECO list.
- **Customary:** cantonal rest days and days usually off (for example Easter Monday in many cantons). Users can switch these off if their employer does not give them.

Aargau, Fribourg and Solothurn have regional differences and are modeled as regions. Moving holidays (Easter, Näfelser Fahrt, Jeûne genevois, Bettagsmontag) and conditional ones (Stephanstag in Uri and Appenzell) are calculated per year. Municipal days such as Sechseläuten are not included.

Sources and the date of the last check are listed on the site's methodology page and in [`src/domain/holidays/cantons.ts`](src/domain/holidays/cantons.ts).

## How the planner decides

A block of free days starts right after and ends right before a working day. Since the weekend is free anyway, a block is worth the days beyond an ordinary weekend: a lone Friday off gains one day, Maundy Thursday before Easter gains three. The planner picks the combination of blocks with the most such days for the budget (at most ten vacation days per block), solved exactly with dynamic programming over half-day units. A brute-force test checks that the result is optimal. Blocks that don't depend on a holiday are then spread over the year, with the longest one in July or August if no block is there yet; they only move to a block of the same length and cost, so the plan stays optimal.

## Development

Requires Node 24 (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
npm test           # unit and component tests (Vitest)
npm run test:e2e   # end-to-end and accessibility tests (Playwright, axe)
npm run lint
npm run build      # type check and static build to dist/
```

To run the end-to-end tests with an installed Chrome instead of Playwright's browser, set `PLAYWRIGHT_CHROMIUM_PATH`.

## Translations

Every text lives in [`src/i18n/messages/`](src/i18n/messages/), one file per language. German is the source; the `Messages` and `PageTexts` types make a missing translation a type error. Dates are formatted with each language's own tables instead of `Intl`, because browsers lack Romansh data and server and browser must render the same text.

The Romansh translation (Rumantsch Grischun) was written without a native speaker. Corrections are very welcome.

## Stack

Astro 7 with one React 19 island (React Compiler) for the planner, Tailwind CSS 4, TypeScript in strictest mode.
Static output with a hashed Content Security Policy. Fonts (Source Sans 3, Sofia Sans Condensed) are self-hosted.

```
src/
  domain/      pure logic without UI and without language: calendar math, holiday data, planner, iCalendar export
  i18n/        languages, dictionaries (one file per language), date formats, language redirect
  components/  calendar, planner and layout components
  lib/         UI helpers: URL state, formatting, downloads
  views/       the pages, shared by all languages
  pages/       routes: German at the root, the other languages under [lang]/
e2e/           Playwright tests
```

## License

[MIT](LICENSE). The holiday data is compiled from public federal and cantonal sources (listed on the methodology page).
