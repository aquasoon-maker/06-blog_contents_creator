import { DocumentIcon } from "@/components/common/icons";
import styles from "./Results.module.css";

export function EmptyState() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>
        <DocumentIcon size={42} />
      </div>
      <h3 className={styles.emptyTitle}>아직 생성된 콘텐츠가 없어요</h3>
      <p className={styles.emptyDesc}>
        위 설정을 입력하고 <strong style={{ color: "var(--primary)" }}>생성하기</strong>를 누르면
        <br />
        제목·도입부·본문 개요·본문 초안을 한 번에 만들어 드려요.
      </p>
    </div>
  );
}
