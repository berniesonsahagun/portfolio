import type { ReactNode } from "react";
import styles from "./Stage.module.css";

interface StageProps {
  children?: ReactNode;
}

/** Full-screen, non-scrolling stage that holds the whole site. */
export function Stage({ children }: StageProps) {
  return <main className={styles.stage}>{children}</main>;
}
