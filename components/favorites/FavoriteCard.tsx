import { CopyIcon, TrashIcon } from "@/components/common/icons";
import { IconButton } from "@/components/common/IconButton";
import { TYPE_META } from "@/lib/constants";
import { formatCharCount, formatReadTime } from "@/lib/readingTime";
import { formatRelativeDate } from "@/lib/relativeDate";
import type { FavoriteEntry } from "@/types/blogGen";
import styles from "./Favorites.module.css";

type Props = {
  favorite: FavoriteEntry;
  onCopy: () => void;
  onRemove: () => void;
};

export function FavoriteCard({ favorite, onCopy, onRemove }: Props) {
  const meta = TYPE_META[favorite.type];
  const isMultiline = favorite.type === "outline" || favorite.type === "draft";

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.badge} style={{ color: meta.color, background: `color-mix(in srgb, ${meta.color} 15%, transparent)` }}>
          {meta.label}
        </span>
        <div className={styles.cardActions}>
          <IconButton title="복사" onClick={onCopy}>
            <CopyIcon />
          </IconButton>
          <IconButton title="삭제" variant="danger" onClick={onRemove}>
            <TrashIcon />
          </IconButton>
        </div>
      </div>
      <p className={`${styles.cardText} ${isMultiline ? styles.cardTextPre : ""}`}>{favorite.text}</p>
      <div className={styles.cardFooter}>
        <span>{formatCharCount(favorite.text)}</span>
        <span className={styles.dotSep} />
        <span>저장 {formatRelativeDate(favorite.createdAt)}</span>
        <span className={styles.dotSep} />
        <span>{formatReadTime(favorite.text)}</span>
      </div>
    </div>
  );
}
