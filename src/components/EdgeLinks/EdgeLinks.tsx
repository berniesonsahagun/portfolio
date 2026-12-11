import { socials } from "@/content";
import type { Social } from "@/content";
import styles from "./EdgeLinks.module.css";

type Edge = Social["edge"];

const EDGES: Edge[] = ["top", "right", "bottom", "left"];

/** Socials whose url is still null stay hidden until a real profile exists. */
const visible = socials.filter((s): s is Social & { url: string } => s.url !== null);

/**
 * Social links that frame the screen, one group per edge, read from socials.json.
 * Left and right links run as vertical text: the right edge reads top to bottom,
 * the left edge bottom to top.
 */
export function EdgeLinks() {
  if (visible.length === 0) return null;

  return (
    <nav className={styles.edges} aria-label="Social links">
      {EDGES.map((edge) => {
        const links = visible.filter((s) => s.edge === edge);
        if (links.length === 0) return null;
        return (
          <ul key={edge} className={`${styles.group} ${styles[edge]}`}>
            {links.map((social) => (
              <li key={social.id}>
                <EdgeLink social={social} />
              </li>
            ))}
          </ul>
        );
      })}
    </nav>
  );
}

function EdgeLink({ social }: { social: Social & { url: string } }) {
  const isMail = social.url.startsWith("mailto:");
  return (
    <a
      className={`${styles.link} ${styles[social.accent]}`}
      href={social.url}
      {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
    >
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.label}>{social.label}</span>{" "}
      <span className={styles.handle}>{social.handle}</span>{" "}
      <span className={styles.arrow} aria-hidden="true">
        ↗
      </span>
      {!isMail && <span className={styles.srOnly}> (opens in a new tab)</span>}
    </a>
  );
}
