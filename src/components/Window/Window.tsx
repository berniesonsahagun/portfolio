import type { ReactNode } from "react";
import styles from "./Window.module.css";

interface WindowProps {
  /** Shown in the title bar after the ">_" prompt, e.g. MAIN_MENU.EXE. */
  title: string;
  children: ReactNode;
  /** Optional strip under the body (hints, status). */
  footer?: ReactNode;
  className?: string;
  /** id for the title, so the window can be labelled by it. */
  titleId?: string;
}

/** Glowing Night Signal window chrome: acid top bar, title bar, body, optional footer. */
export function Window({ title, children, footer, className, titleId }: WindowProps) {
  return (
    <section
      className={className ? `${styles.window} ${className}` : styles.window}
      aria-labelledby={titleId}
    >
      <span className={styles.topBar} aria-hidden="true" />
      <header className={styles.titleBar}>
        <p className={styles.title} id={titleId}>
          <span className={styles.prompt} aria-hidden="true">
            &gt;_
          </span>
          {title}
        </p>
        <span className={styles.dots} aria-hidden="true">
          <span className={styles.dotMagenta} />
          <span className={styles.dotTeal} />
          <span className={styles.dotAccent} />
        </span>
      </header>
      <div className={styles.body}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </section>
  );
}
