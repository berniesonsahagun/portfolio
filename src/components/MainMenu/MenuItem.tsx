import { forwardRef } from "react";
import type { MenuItem as MenuItemData } from "@/content";
import styles from "./MenuItem.module.css";

interface MenuItemProps {
  item: MenuItemData;
  /** 1-based position, shown as 01, 02, 03. */
  index: number;
  active: boolean;
  onSelect: () => void;
  onActivate: () => void;
}

/** One row of the main menu. Figma component set "Menu item" (Default / Active). */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { item, index, active, onSelect, onActivate },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.item}
      data-active={active || undefined}
      onClick={onSelect}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      <span className={styles.number} aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>
      <span className={styles.label}>{item.label}</span>
      <span className={styles.file} aria-hidden="true">
        {item.file}
      </span>
      <svg className={styles.arrow} viewBox="0 0 12 12" aria-hidden="true">
        <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
  );
});
