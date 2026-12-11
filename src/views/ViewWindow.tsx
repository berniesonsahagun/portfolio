import { useState, type ReactNode } from "react";

import {
  FloatingWindow,
  type FloatingWindowSize,
  type FloatingWindowTone,
} from "@/components/FloatingWindow/FloatingWindow";
import { about, contact, menu, projects, site, type ViewId } from "@/content";

import { AboutView } from "./About/AboutView";
import { ProjectsView } from "./Projects/ProjectsView";
import styles from "./ViewWindow.module.css";

export interface ViewProps {
  /** Opens another window in place of this one (e.g. About's "View projects"). */
  onNavigate: (view: ViewId) => void;
}

interface ViewConfig {
  tone: FloatingWindowTone;
  size: FloatingWindowSize;
  footer: string;
  render: (props: ViewProps) => ReactNode;
}

const pad = (n: number) => String(n).padStart(2, "0");

function Placeholder({ label }: { label: string }) {
  return <p className={styles.placeholder}>{label} is on its way.</p>;
}

/** Window settings and content for each menu item. */
const VIEWS: Record<ViewId, ViewConfig> = {
  about: {
    tone: "accent",
    size: "default",
    footer: about.window.footer,
    render: (props) => <AboutView {...props} />,
  },
  projects: {
    tone: "accent",
    size: "wide",
    footer: `${projects.window.footer}  //  ${pad(projects.items.length)} PROJECTS`,
    render: () => <ProjectsView />,
  },
  contact: {
    tone: "magenta",
    size: "default",
    footer: contact.window.footer,
    render: () => <Placeholder label="Contact" />,
  },
};

interface ViewWindowProps extends ViewProps {
  /** The open view, or null when no window is open. */
  view: ViewId | null;
  onClose: () => void;
}

/** The floating window for the open menu item; title and number come from menu.json. */
export function ViewWindow({ view, onClose, onNavigate }: ViewWindowProps) {
  // Keep showing the last view while the window animates closed.
  const [lastView, setLastView] = useState(view);
  if (view && view !== lastView) setLastView(view);
  const shown = view ?? lastView;
  if (!shown) return null;

  const index = menu.findIndex((item) => item.id === shown);
  const config = VIEWS[shown];

  return (
    <FloatingWindow
      open={view !== null}
      onClose={onClose}
      title={menu[index].label}
      number={pad(index + 1)}
      footer={config.footer}
      tone={config.tone}
      size={config.size}
      closeLabel={site.closeLabel}
      contentKey={shown}
    >
      {config.render({ onNavigate })}
    </FloatingWindow>
  );
}
