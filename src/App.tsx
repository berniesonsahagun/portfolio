import { Stage } from "@/components/Stage/Stage";
import styles from "./App.module.css";

/* Token check: everything below is styled only with tokens from src/styles/tokens.css. */
function App() {
  return (
    <Stage>
      <div className={styles.lockup}>
        <p className={styles.kicker}>[+] INDEPENDENT DESIGNER // NC-2077</p>
        <h1 className={styles.title}>
          NIGHT <span className={styles.accent}>SIGNAL</span>
        </h1>
        <p className={styles.tagline}>Design at the edge. Pick a channel.</p>
      </div>
    </Stage>
  );
}

export default App;
