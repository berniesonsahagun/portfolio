import type { ReactNode } from "react";

import { StageBackdrop } from "./StageBackdrop";
import { StageHud } from "./StageHud";
import styles from "./Stage.module.css";

interface StageProps {
  children?: ReactNode;
}

/**
 * Full-screen, non-scrolling stage that holds the whole site.
 *
 * Layers, bottom to top (z-index tokens in tokens.css):
 * backdrop (--z-backdrop) < HUD and edge socials (--z-chrome) < menu (--z-menu)
 * < dim overlay (--z-overlay) < floating window (--z-window).
 * The stage only owns the first two; children set their own layer.
 */
export function Stage({ children }: StageProps) {
  return (
    <main className={styles.stage}>
      <StageBackdrop />
      <StageHud />
      <div className={styles.content}>{children}</div>
    </main>
  );
}
