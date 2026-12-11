import { Stage } from "@/components/Stage/Stage";
import { site } from "@/content";
import { useViewParam } from "@/hooks/useViewParam";
import { ViewWindow } from "@/views/ViewWindow";
import styles from "./App.module.css";

/* Token check: everything below is styled only with tokens from src/styles/tokens.css. */
function App() {
  const { kicker, headline, tagline } = site.menuWindow;
  // openView is what the main menu's onSelect calls.
  const { view, openView, closeView } = useViewParam();
  return (
    <Stage>
      <div className={styles.lockup}>
        <p className={styles.kicker}>{kicker}</p>
        <h1 className={styles.title}>
          {headline.lead} <span className={styles.accent}>{headline.accent}</span>
        </h1>
        <p className={styles.tagline}>{tagline}</p>
      </div>
      <ViewWindow view={view} onClose={closeView} onNavigate={openView} />
    </Stage>
  );
}

export default App;
