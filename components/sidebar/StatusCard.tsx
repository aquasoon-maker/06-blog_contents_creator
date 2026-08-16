import styles from "./Sidebar.module.css";

export function StatusCard() {
  return (
    <div className={styles.statusCard}>
      <div className={styles.statusRow}>
        <span className={styles.statusDot} />
        <span className={styles.statusLabel}>로컬 목업 모드</span>
      </div>
      <div className={styles.statusDesc}>
        실제 API 호출 없이 예시 결과를 생성해요
        <br />
        데이터는 이 기기에만 저장돼요
      </div>
    </div>
  );
}
