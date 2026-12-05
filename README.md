# Ferienplaner Schweiz

Plan your vacation days around Swiss public holidays, for all 26 cantons. Enter your canton and how many vacation days you have, and the planner shows which days to take off to get the longest breaks for the fewest days.

The site is in German, the language of most of its users.

## What it does

The site is built like a Swiss station: your breaks are departures on a split-flap board, the year is a timetable
poster, every holiday is a stop on a line, and the plan comes as a ticket for your calendar.

- **Planner:** "Ich arbeite im Kanton Bern und habe 20 Ferientage im Jahr 2027." The planner answers with the best vacation blocks, a year calendar and a calendar file (.ics) to import.
- **Bridge days:** a static page per canton and year with the holidays and the short opportunities around them (at most four vacation days each), plus a yearly ranking of the cantons.
- **Shareable:** every setting lives in the URL, so a plan can be bookmarked or sent as a link.
- **Private:** everything is calculated in the browser. No cookies, no tracking, no third-party requests.

## Holiday data

Only 1 August is a federal holiday. Everything else is cantonal law, and Art. 20a of the Labour Act lets each canton make at most eight holidays equal to Sundays. The data separates two tiers:

- **Legal:** holidays equal to Sundays, per the SECO list.
- **Customary:** cantonal rest days and days usually off (for example Easter Monday in many cantons). Users can switch these off if their employer does not give them.

Aargau, Fribourg and Solothurn have regional differences and are modeled as regions. Moving holidays (Easter, Näfelser Fahrt, Jeûne genevois, Bettagsmontag) and conditional ones (Stephanstag in Uri and Appenzell) are calculated per year. Municipal days such as Sechseläuten are not included.

Sources and the date of the last check are listed on the site's methodology page and in [`src/domain/holidays/cantons.ts`](src/domain/holidays/cantons.ts).

## How the planner decides

A block of free days starts right after and ends right before a working day. Since the weekend is free anyway, a block is worth the days beyond an ordinary weekend: a lone Friday off gains one day, Maundy Thursday before Easter gains three. The planner picks the combination of blocks with the most such days for the budget (at most ten vacation days per block), solved exactly with dynamic programming over half-day units. A brute-force test checks that the result is optimal.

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

## Stack

Astro 7 with React 19 islands (React Compiler) for the planner and the departure boards, Tailwind CSS 4, GSAP and
Lenis for motion, TypeScript in strictest mode. Static output with a hashed Content Security Policy. Fonts (Source
Sans 3, Sofia Sans Condensed) are self-hosted. All motion respects reduced-motion settings.

```
src/
  domain/      pure logic without UI: calendar math, holiday data, planner, iCalendar export
  components/  calendar, planner and layout components
  lib/         UI helpers: URL state, formatting, downloads
  pages/       planner, bridge-day pages, methodology, legal pages
e2e/           Playwright tests
```
