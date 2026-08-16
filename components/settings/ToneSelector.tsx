import { TONE_OPTIONS } from "@/lib/constants";
import type { Tone } from "@/types/blogGen";
import styles from "./SettingsPanel.module.css";

type Props = {
  value: Tone;
  onChange: (tone: Tone) => void;
};

export function ToneSelector({ value, onChange }: Props) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>톤앤매너</label>
      <div className={styles.chipRow}>
        {TONE_OPTIONS.map((tone) => (
          <button
            key={tone}
            type="button"
            onClick={() => onChange(tone)}
            className={`${styles.chip} ${value === tone ? styles.chipActive : ""}`}
          >
            {tone}
          </button>
        ))}
      </div>
    </div>
  );
}
