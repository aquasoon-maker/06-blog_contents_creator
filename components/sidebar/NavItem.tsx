import type { ReactNode } from "react";
import styles from "./Sidebar.module.css";

type Props = {
  icon: ReactNode;
  label: string;
  active: boolean;
  badgeCount?: number;
  onClick: () => void;
};

export function NavItem({ icon, label, active, badgeCount, onClick }: Props) {
  return (
    <button type="button" onClick={onClick} className={`${styles.navItem} ${active ? styles.navItemActive : ""}`}>
      {icon}
      <span className={styles.navLabel}>{label}</span>
      {typeof badgeCount === "number" && badgeCount > 0 && <span className={styles.navBadge}>{badgeCount}</span>}
    </button>
  );
}
