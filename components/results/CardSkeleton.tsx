import styles from "./Results.module.css";

export function CardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.skeletonBar} style={{ width: "55%" }} />
      <div className={styles.skeletonBar} />
      <div className={styles.skeletonBar} style={{ width: "88%" }} />
      <div className={styles.skeletonBar} style={{ width: "40%", marginBottom: 0 }} />
    </div>
  );
}
