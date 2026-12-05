import { useEffect, useState, type ReactElement } from "react";

const TIME = new Intl.DateTimeFormat("de-CH", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zurich" });

/**
 * The station clock in the board's corner: Swiss time, updated every few seconds. Empty until the browser runs,
 * so the server never renders a stale time.
 * @returns The clock.
 */
export const BoardClock = (): ReactElement => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    /** Shows the current time. */
    const update = (): void => {
      setTime(TIME.format(new Date()));
    };
    const first = setTimeout(update, 0);
    const interval = setInterval(update, 10_000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  return (
    <span aria-hidden="true" className="font-display text-2xl font-semibold text-flap-text tabular sm:text-3xl">
      {time ?? "--:--"}
    </span>
  );
};
