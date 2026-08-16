import { RestoreIcon, TrashIcon } from "@/components/common/icons";
import { TYPE_ORDER } from "@/lib/constants";
import { formatRelativeDate } from "@/lib/relativeDate";
import type { HistoryEntry } from "@/types/blogGen";
import styles from "./History.module.css";

type Props = {
  entry: HistoryEntry;
  onRestore: () => void;
  onDelete: () => void;
};

export function HistoryRow({ entry, onRestore, onDelete }: Props) {
  const totalCount = TYPE_ORDER.reduce((sum, t) => sum + entry.results[t].length, 0);

  return (
    <div className={styles.row}>
      <div className={styles.info}>
        <div className={styles.titleRow}>
          <h3 className={styles.topic}>{entry.settings.topic}</h3>
          <span className={styles.date}>{formatRelativeDate(entry.createdAt)}</span>
        </div>
        <div className={styles.tags}>
          <span className={styles.tag}>{entry.settings.tone}</span>
          <span className={styles.tag}>{entry.settings.length}</span>
          <span className={styles.tag}>{entry.settings.variantCount}개 변형</span>
          <span className={`${styles.tag} ${styles.tagTotal}`}>총 {totalCount}개</span>
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.restoreBtn} onClick={onRestore}>
          <RestoreIcon />
          불러오기
        </button>
        <button type="button" className={styles.deleteBtn} title="삭제" onClick={onDelete}>
          <TrashIcon size={16} />
        </button>
      </div>
    </div>
  );
}
