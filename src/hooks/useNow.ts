import { useEffect, useState } from "react";

/**
 * The current time, refreshed on each whole interval. It stops while the app is in the background
 * and catches up as soon as it is reopened, so a phone never shows yesterday's page.
 */
export function useNow(intervalMs: number): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timeoutId: number | undefined;

    function tick() {
      window.clearTimeout(timeoutId);

      if (document.hidden) {
        return;
      }

      setNow(new Date());
      timeoutId = window.setTimeout(tick, intervalMs - (Date.now() % intervalMs));
    }

    tick();
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [intervalMs]);

  return now;
}
