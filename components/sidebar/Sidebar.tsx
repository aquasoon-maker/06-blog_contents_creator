"use client";

import { GeneratorIcon, HistoryIcon, StarIcon } from "@/components/common/icons";
import type { View } from "@/types/blogGen";
import { NavItem } from "./NavItem";
import { StatusCard } from "./StatusCard";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Sidebar.module.css";

type Props = {
  view: View;
  setView: (view: View) => void;
  favoritesCount: number;
  historyCount: number;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  apiKeyConfigured: boolean | null;
};

export function Sidebar({
  view,
  setView,
  favoritesCount,
  historyCount,
  isDarkMode,
  toggleDarkMode,
  apiKeyConfigured,
}: Props) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>B</div>
        <div>
          <div className={styles.brandTitle}>블로그</div>
          <div className={styles.brandSubtitle}>콘텐츠 생성기</div>
        </div>
      </div>

      <div className={styles.menuLabel}>메뉴</div>
      <nav className={styles.nav}>
        <NavItem icon={<GeneratorIcon />} label="생성기" active={view === "generator"} onClick={() => setView("generator")} />
        <NavItem
          icon={<StarIcon />}
          label="즐겨찾기"
          active={view === "favorites"}
          badgeCount={favoritesCount}
          onClick={() => setView("favorites")}
        />
        <NavItem
          icon={<HistoryIcon />}
          label="생성 기록"
          active={view === "history"}
          badgeCount={historyCount}
          onClick={() => setView("history")}
        />
      </nav>

      <div className={styles.footer}>
        <ThemeToggle isDark={isDarkMode} onToggle={toggleDarkMode} />
        <StatusCard apiKeyConfigured={apiKeyConfigured} />
      </div>
    </aside>
  );
}
