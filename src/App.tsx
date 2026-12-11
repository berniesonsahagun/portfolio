import { EdgeLinks } from "@/components/EdgeLinks/EdgeLinks";
import { Stage } from "@/components/Stage/Stage";
import { site } from "@/content";
import styles from "./App.module.css";

/* Token check: everything below is styled only with tokens from src/styles/tokens.css. */
function App() {
  const { kicker, headline, tagline } = site.menuWindow;
  return (
    <Stage>
      <div className={styles.lockup}>
        <p className={styles.kicker}>{kicker}</p>
        <h1 className={styles.title}>
          {headline.lead} <span className={styles.accent}>{headline.accent}</span>
        </h1>
        <p className={styles.tagline}>{tagline}</p>
      </div>
      <EdgeLinks />
    </Stage>
  );
}

export default App;
