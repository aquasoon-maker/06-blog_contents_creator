import styles from "./SettingsPanel.module.css";

type Props<T extends string | number> = {
  label: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
  formatLabel?: (option: T) => string;
};

export function SegmentedControl<T extends string | number>({ label, options, value, onChange, formatLabel }: Props<T>) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <div className={styles.segmented}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`${styles.segmentBtn} ${value === option ? styles.segmentBtnActive : ""}`}
          >
            {formatLabel ? formatLabel(option) : option}
          </button>
        ))}
      </div>
    </div>
  );
}
