import { MODEL_OPTIONS, TYPE_META, TYPE_ORDER } from "@/lib/constants";
import type { ContentType, ModelName, ModelSelection } from "@/types/blogGen";
import styles from "./SettingsPanel.module.css";

type Props = {
  modelSelection: ModelSelection;
  onChange: (type: ContentType, model: ModelName) => void;
};

export function ModelSelectorGrid({ modelSelection, onChange }: Props) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>
        타입별 모델 <span className={styles.hint}>· 콘텐츠 타입마다 다른 모델로 생성해요</span>
      </label>
      <div className={styles.modelGrid}>
        {TYPE_ORDER.map((type) => (
          <div key={type} className={styles.modelRow}>
            <span className={styles.modelDot} style={{ background: TYPE_META[type].color }} />
            <span className={styles.modelLabel}>{TYPE_META[type].label}</span>
            <select
              className={styles.modelSelect}
              value={modelSelection[type]}
              onChange={(e) => onChange(type, e.target.value as ModelName)}
            >
              {MODEL_OPTIONS.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
