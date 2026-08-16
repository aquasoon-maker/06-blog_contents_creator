import styles from "./Sidebar.module.css";

type Props = {
  isDark: boolean;
  onToggle: () => void;
};

export function ThemeToggle({ isDark, onToggle }: Props) {
  return (
    <button type="button" onClick={onToggle} className={styles.themeToggle}>
      <span>다크 모드</span>
      <span className={`${styles.switchTrack} ${isDark ? styles.switchTrackOn : ""}`}>
        <span className={`${styles.switchKnob} ${isDark ? styles.switchKnobOn : ""}`} />
      </span>
    </button>
  );
}
