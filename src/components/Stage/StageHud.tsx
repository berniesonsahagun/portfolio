import { useEffect, useState } from "react";

import { site } from "@/content";
import styles from "./StageHud.module.css";

const SEPARATOR = " // ";

function formatClock(date: Date): string {
  return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
}

/** Current local time as HH:MM, refreshed on each minute boundary. */
function useClock(): { label: string; iso: string } {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer: number;
    const tick = () => {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(tick, 60_000 - (current.getTime() % 60_000));
    };
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000));
    return () => window.clearTimeout(timer);
  }, []);

  return { label: formatClock(now), iso: now.toISOString() };
}

/**
 * Corner readouts on the stage: brand lockup (top left), clock status (top
 * right), version (bottom left), system status (bottom right). Text comes from
 * site.json; the clock is inserted after the first segment of statusTop, so
 * "NC // LIVE" renders as "NC // 23:47 // LIVE".
 */
export function StageHud() {
  const { brand, statusTop, statusBottom, version } = site;
  const clock = useClock();
  const [place, ...rest] = statusTop.split("//").map((part) => part.trim());

  return (
    <div className={styles.hud}>
      <div className={`${styles.corner} ${styles.topLeft} ${styles.brand}`}>
        <span className={styles.bolt} aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M14 2 5 14h6l-2 8 9-12h-6l2-8Z" />
          </svg>
        </span>
        <span className={styles.lockup}>
          <span className={styles.brandTitle}>
            {brand.title.lead} {brand.title.accent}
          </span>
          <span className={styles.brandSubtitle}>{brand.subtitle}</span>
        </span>
      </div>

      <p className={`${styles.corner} ${styles.topRight} ${styles.status}`}>
        <span className={`${styles.dot} ${styles.dotAccent}`} aria-hidden="true" />
        {place}
        {SEPARATOR}
        <time dateTime={clock.iso}>{clock.label}</time>
        {rest.map((part) => `${SEPARATOR}${part}`).join("")}
      </p>

      <p className={`${styles.corner} ${styles.bottomLeft} ${styles.version}`}>{version}</p>

      <p className={`${styles.corner} ${styles.bottomRight} ${styles.status} ${styles.online}`}>
        <span className={`${styles.dot} ${styles.dotTeal}`} aria-hidden="true" />
        {statusBottom}
      </p>
    </div>
  );
}
