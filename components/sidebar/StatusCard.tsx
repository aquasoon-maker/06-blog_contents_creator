import styles from "./Sidebar.module.css";

type Props = {
  apiKeyConfigured: boolean | null;
};

export function StatusCard({ apiKeyConfigured }: Props) {
  const label =
    apiKeyConfigured === null ? "확인 중…" : apiKeyConfigured ? "Claude API 연동됨" : "API 키가 설정되지 않았어요";
  const desc =
    apiKeyConfigured === false ? (
      <>
        .env.local에 ANTHROPIC_API_KEY를 설정해 주세요
        <br />
        데이터는 이 기기에만 저장돼요
      </>
    ) : (
      <>
        모델 · 타입별로 선택 가능
        <br />
        데이터는 이 기기에만 저장돼요
      </>
    );

  return (
    <div className={styles.statusCard}>
      <div className={styles.statusRow}>
        <span className={`${styles.statusDot} ${apiKeyConfigured === false ? styles.statusDotWarn : ""}`} />
        <span className={styles.statusLabel}>{label}</span>
      </div>
      <div className={styles.statusDesc}>{desc}</div>
    </div>
  );
}
