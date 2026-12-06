import { coveredYears } from "../config/site";
import { CANTONS } from "../domain/holidays/cantons";
import type { Canton } from "../domain/holidays/types";

import { DEFAULT_LOCALE, PREFIXED_LOCALES, type Locale } from "./locales";

/** Route parameters; German pages have no `lang`. */
type Params = { lang?: string; year?: string; canton?: string };

type LocalePath = { params: Params; props: { locale: Locale } };
type YearPath = { params: Params; props: { locale: Locale; year: number } };
type CantonPath = { params: Params; props: { locale: Locale; year: number; canton: Canton } };

/**
 * Static paths of a page that exists once per prefixed language, e.g. `/fr/`.
 * @returns One path per language.
 */
export const localePaths = (): LocalePath[] =>
  PREFIXED_LOCALES.map((locale) => ({ params: { lang: locale }, props: { locale } }));

/**
 * The language parameter of a route: German pages have none.
 * @param locale - The language.
 * @returns The parameter, or nothing for German.
 */
const langParam = (locale: Locale): Params => (locale === DEFAULT_LOCALE ? {} : { lang: locale });

/**
 * Static paths of the yearly ranking.
 * @param locales - Languages to build.
 * @returns One path per language and covered year.
 */
export const yearPaths = (locales: readonly Locale[]): YearPath[] =>
  locales.flatMap((locale) =>
    coveredYears(new Date()).map((year) => ({
      params: { ...langParam(locale), year: String(year) },
      props: { locale, year },
    })),
  );

/**
 * Static paths of the canton pages.
 * @param locales - Languages to build.
 * @returns One path per language, covered year and canton.
 */
export const cantonPaths = (locales: readonly Locale[]): CantonPath[] =>
  yearPaths(locales).flatMap(({ params, props }) =>
    CANTONS.map((canton) => ({ params: { ...params, canton: canton.slug }, props: { ...props, canton } })),
  );
