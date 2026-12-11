import { projects } from "@/content";

import { ProjectCard, type CardTone } from "./ProjectCard";
import styles from "./ProjectsView.module.css";

/** Card colours cycle as in Figma: acid, magenta, teal. */
const TONES: CardTone[] = ["accent", "magenta", "teal"];

/** Projects window: headline, intro and a grid of project cards from projects.json. */
export function ProjectsView() {
  return (
    <div className={styles.projects}>
      <header className={styles.header}>
        <p className={styles.headline}>{projects.headline}</p>
        <p className={styles.intro}>{projects.intro}</p>
      </header>
      <ul className={styles.grid}>
        {projects.items.map((project, index) => (
          <li key={project.id} className={styles.item}>
            <ProjectCard project={project} number={index + 1} tone={TONES[index % TONES.length]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
