import { useSyncExternalStore } from "react";

const CHANGE_EVENT = "ferienplaner:search";

/**
 * Subscribes to changes of the query string, from navigation or from `replaceSearch`.
 * @param onChange - Called after every change.
 * @returns A function that ends the subscription.
 */
const subscribe = (onChange: () => void): (() => void) => {
  globalThis.addEventListener("popstate", onChange);
  globalThis.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    globalThis.removeEventListener("popstate", onChange);
    globalThis.removeEventListener(CHANGE_EVENT, onChange);
  };
};

/**
 * Replaces the query string without a new history entry, so the current planner settings can be shared as a link.
 * @param search - New query string including `?`, or an empty string.
 */
export const replaceSearch = (search: string): void => {
  const { pathname, hash } = globalThis.location;
  globalThis.history.replaceState(globalThis.history.state, "", `${pathname}${search}${hash}`);
  globalThis.dispatchEvent(new Event(CHANGE_EVENT));
};

/**
 * Reads the current query string. The URL is the planner's only state, so a shared link restores it exactly.
 * During server rendering and hydration it is empty, which renders the defaults.
 * @returns The query string including `?`, or an empty string.
 */
export const useSearch = (): string =>
  useSyncExternalStore(
    subscribe,
    () => globalThis.location.search,
    () => "",
  );
