import { TYPE_META, TYPE_ORDER } from "@/lib/constants";
import type { ContentType, GenerationResults } from "@/types/blogGen";
import styles from "./Results.module.css";

type Props = {
  results: GenerationResults;
  activeType: ContentType | "all";
  onSelect: (type: ContentType | "all") => void;
};

export function TypeFilterTabs({ results, activeType, onSelect }: Props) {
  const totalCount = TYPE_ORDER.reduce((sum, t) => sum + results[t].length, 0);
  const tabs: { key: ContentType | "all"; label: string; count: number }[] = [
    { key: "all", label: "전체", count: totalCount },
    ...TYPE_ORDER.map((t) => ({ key: t, label: TYPE_META[t].label, count: results[t].length })),
  ];

  return (
    <div className={styles.tabs}>
      {tabs.map((tab) => {
        const active = activeType === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelect(tab.key)}
            className={`${styles.tab} ${active ? styles.tabActive : ""}`}
          >
            <span>{tab.label}</span>
            <span className={`${styles.tabCount} ${active ? styles.tabCountActive : ""}`}>{tab.count}</span>
          </button>
        );
      })}
    </div>
  );
}
