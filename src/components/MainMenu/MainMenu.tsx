import { useRef, useState, type KeyboardEvent } from "react";
import { Window } from "@/components/Window/Window";
import { menu, site, type ViewId } from "@/content";
import { MenuItem } from "./MenuItem";
import styles from "./MainMenu.module.css";

interface MainMenuProps {
  /** Called with the item's id when it is clicked or opened with Enter. */
  onSelect: (view: ViewId) => void;
}

/** The centred MAIN_MENU.EXE window. Items come from src/content/menu.json. */
export function MainMenu({ onSelect }: MainMenuProps) {
  const { title, kicker, headline, tagline, hint } = site.menuWindow;
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (to: number) => {
    const next = (to + menu.length) % menu.length;
    setActive(next);
    itemRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(active + 1),
      ArrowUp: () => move(active - 1),
      Home: () => move(0),
      End: () => move(menu.length - 1),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <Window
      title={title}
      titleId="main-menu-title"
      className={styles.window}
      footer={
        <>
          <span>{hint}</span>
          <span className={styles.slashes} aria-hidden="true">
            ////
          </span>
        </>
      }
    >
      <p className={styles.kicker}>{kicker}</p>
      <h1 className={styles.headline}>
        {headline.lead} <span className={styles.accent}>{headline.accent}</span>
      </h1>
      <p className={styles.tagline}>{tagline}</p>
      <nav aria-label="Main menu">
        <ul className={styles.list} onKeyDown={onKeyDown}>
          {menu.map((item, i) => (
            <li key={item.id}>
              <MenuItem
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                item={item}
                index={i + 1}
                active={i === active}
                onActivate={() => setActive(i)}
                onSelect={() => onSelect(item.id)}
              />
            </li>
          ))}
        </ul>
      </nav>
    </Window>
  );
}
