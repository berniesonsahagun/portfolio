import { assetUrl } from "@/lib/assets";
import styles from "./StageBackdrop.module.css";

const CORNERS = ["topLeft", "topRight", "bottomLeft", "bottomRight"] as const;

/**
 * Decorative scene behind everything: atmospheric light, dot matrix, the dimmed
 * Night City skyline inside its map frame, the edge frame with acid corner
 * brackets, and the glitch bars beside the menu. Figma: "Main Menu · Home" (6:2).
 * Hidden from assistive tech; it carries no content.
 */
export function StageBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.atmosphere} />
      <div className={styles.dots} />

      <div className={styles.city}>
        <img
          className={styles.skyline}
          src={assetUrl("stage/night-city.webp")}
          alt=""
          width={650}
          height={520}
          decoding="async"
          fetchPriority="low"
        />
        <div className={styles.cityFade} />
        <div className={styles.cityGrid} />
        <span className={`${styles.mapBracket} ${styles.topLeft}`} />
        <span className={`${styles.mapBracket} ${styles.bottomRight}`} />
      </div>

      <div className={styles.fade} />
      <div className={styles.scanlines} />

      <div className={styles.frame} />
      {CORNERS.map((corner) => (
        <span key={`bracket-${corner}`} className={`${styles.bracket} ${styles[corner]}`} />
      ))}
      {CORNERS.map((corner) => (
        <span key={`cross-${corner}`} className={`${styles.cross} ${styles[corner]}`} />
      ))}

      <span className={`${styles.glitch} ${styles.glitchMagenta} ${styles.glitchRightTop}`} />
      <span className={`${styles.glitch} ${styles.glitchTeal} ${styles.glitchRightBottom}`} />
      <span className={`${styles.glitch} ${styles.glitchAccent} ${styles.glitchLeftTop}`} />
      <span className={`${styles.glitch} ${styles.glitchMagenta} ${styles.glitchLeftBottom}`} />
    </div>
  );
}
