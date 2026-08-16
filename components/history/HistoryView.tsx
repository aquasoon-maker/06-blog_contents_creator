import type { HistoryEntry } from "@/types/blogGen";
import { HistoryRow } from "./HistoryRow";
import styles from "./History.module.css";

type Props = {
  history: HistoryEntry[];
  onRestore: (id: string) => void;
  onDelete: (id: string) => void;
};

export function HistoryView({ history, onRestore, onDelete }: Props) {
  return (
    <div>
      <h1 className={styles.header}>생성 기록</h1>
      <p className={styles.subheader}>과거 세션을 불러오면 설정과 결과가 그대로 복원돼요. (다시 생성하지 않아요)</p>

      {history.length === 0 ? (
        <div className={styles.empty}>
          <p>아직 생성 기록이 없어요.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {history.map((entry) => (
            <HistoryRow key={entry.id} entry={entry} onRestore={() => onRestore(entry.id)} onDelete={() => onDelete(entry.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
