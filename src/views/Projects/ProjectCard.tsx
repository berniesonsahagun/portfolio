import { AssetImage } from "@/components/AssetImage/AssetImage";
import type { Project } from "@/content";

import styles from "./ProjectCard.module.css";

export type CardTone = "accent" | "magenta" | "teal";

interface ProjectCardProps {
  project: Project;
  /** Position in the list, from 1. */
  number: number;
  tone: CardTone;
}

/** "Killington Ski Resort" → "KS": a monogram for cards without an image. */
function initials(title: string): string {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/** One project: cover (or a generated placeholder), label, title, summary, tags and links. */
export function ProjectCard({ project, number, tone }: ProjectCardProps) {
  const meta = [project.role, project.year].filter(Boolean).join(" // ");
  const titleId = `project-${project.id}`;

  return (
    <article className={styles.card} data-tone={tone} aria-labelledby={titleId}>
      <div className={styles.media}>
        {project.image ? (
          <AssetImage image={project.image} className={styles.image} />
        ) : (
          <div className={styles.placeholder} aria-hidden="true">
            <span className={styles.placeholderLabel}>NO SIGNAL // IMAGE PENDING</span>
            <span className={styles.placeholderMark}>{initials(project.title)}</span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <p className={styles.label}>
          {String(number).padStart(2, "0")} / {project.category.toUpperCase()}
        </p>
        <h3 id={titleId} className={styles.title}>
          {project.title}
        </h3>
        {meta ? <p className={styles.meta}>{meta}</p> : null}
        <p className={styles.summary}>{project.summary}</p>

        {project.tags.length > 0 ? (
          <ul className={styles.tags} aria-label="Stack">
            {project.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {project.links.length > 0 ? (
          <ul className={styles.links}>
            {project.links.map((link) => (
              <li key={link.url}>
                <a className={styles.link} href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" fill="none" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
