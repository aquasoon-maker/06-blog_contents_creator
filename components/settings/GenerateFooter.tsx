import { MagicIcon, SparkleIcon } from "@/components/common/icons";
import type { VariantCount } from "@/types/blogGen";
import styles from "./SettingsPanel.module.css";

type Props = {
  variantCount: VariantCount;
  disabled: boolean;
  onGenerate: () => void;
};

export function GenerateFooter({ variantCount, disabled, onGenerate }: Props) {
  return (
    <div className={styles.footer}>
      <div className={styles.footerHint}>
        <SparkleIcon size={15} />
        <span>
          4개 타입 × <strong className={styles.footerCount}>{variantCount}</strong>개 변형 · 병렬 생성
        </span>
      </div>
      <button
        type="button"
        onClick={onGenerate}
        disabled={disabled}
        className={`${styles.generateBtn} ${disabled ? styles.generateBtnDisabled : ""}`}
      >
        <MagicIcon size={17} />
        생성하기
      </button>
    </div>
  );
}
