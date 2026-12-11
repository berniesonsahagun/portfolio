import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import styles from "./FloatingWindow.module.css";

export type FloatingWindowTone = "accent" | "magenta";
export type FloatingWindowSize = "default" | "wide";

export interface FloatingWindowProps {
  /** Whether the window is open. Closing plays the exit animation before unmounting. */
  open: boolean;
  /** Called on ✕, Esc and a click on the dimmed backdrop. */
  onClose: () => void;
  /** Title bar label, e.g. "ABOUT". Also the dialog's accessible name. */
  title: string;
  /** Number shown before the title, e.g. "01". */
  number?: string;
  /** Left side of the footer strip, e.g. "PROFILE // 01". */
  footer?: ReactNode;
  /** Accent colour for the outline, glow and top bar. */
  tone?: FloatingWindowTone;
  size?: FloatingWindowSize;
  /** Accessible label for the ✕ button. */
  closeLabel?: string;
  /**
   * Changing this while open (e.g. switching About → Projects) moves focus back
   * to the window and scrolls its content to the top.
   */
  contentKey?: string;
  children?: ReactNode;
}

const FOCUSABLE = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "[tabindex]:not([tabindex='-1'])",
  "[contenteditable='true']",
].join(",");

/** Longest the exit animation may take before the window unmounts anyway. */
const EXIT_FALLBACK_MS = 400;

/**
 * A modal window over a dimmed backdrop. Renders into document.body, traps
 * focus while open, closes on Esc / ✕ / backdrop click, and hands focus back
 * to whatever opened it. Its content area scrolls; the page never does.
 */
export function FloatingWindow({ open, ...props }: FloatingWindowProps) {
  // Stay mounted while the exit animation plays.
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);
  const closing = present && !open;

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => setPresent(false), EXIT_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [closing]);

  if (!present) return null;
  return createPortal(
    <Panel {...props} closing={closing} onExited={() => setPresent(false)} />,
    document.body,
  );
}

interface PanelProps extends Omit<FloatingWindowProps, "open"> {
  closing: boolean;
  onExited: () => void;
}

function Panel({
  onClose,
  title,
  number,
  footer,
  tone = "accent",
  size = "default",
  closeLabel = "Close window",
  contentKey,
  children,
  closing,
  onExited,
}: PanelProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // On open: make the page behind inert, move focus in. On unmount: undo both
  // and return focus to the element that opened the window.
  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.getElementById("root");
    root?.setAttribute("inert", "");
    root?.setAttribute("aria-hidden", "true");
    return () => {
      root?.removeAttribute("inert");
      root?.removeAttribute("aria-hidden");
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });
    bodyRef.current?.scrollTo({ top: 0 });
  }, [contentKey]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.getClientRects().length > 0,
    );
    if (focusables.length === 0) {
      event.preventDefault();
      dialogRef.current.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === dialogRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div
      className={styles.overlay}
      data-state={closing ? "closing" : "open"}
      onMouseDown={handleBackdropClick}
      onAnimationEnd={(event) => {
        if (closing && event.target === event.currentTarget) onExited();
      }}
    >
      <div
        ref={dialogRef}
        className={styles.window}
        data-tone={tone}
        data-size={size}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        <header className={styles.titleBar}>
          <span className={styles.prompt} aria-hidden="true">
            &gt;_
          </span>
          <h2 className={styles.title}>
            {number ? (
              <>
                <span>{number}</span>
                <span className={styles.slash} aria-hidden="true">
                  /
                </span>
              </>
            ) : null}
            <span id={titleId}>{title}</span>
          </h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label={closeLabel}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </button>
        </header>

        <div ref={bodyRef} className={styles.body}>
          {children}
        </div>

        {footer ? (
          <footer className={styles.footer}>
            <span>{footer}</span>
            <span className={styles.stripes} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          </footer>
        ) : null}
      </div>
    </div>
  );
}
