import { CopyIcon, RefreshIcon, StarIcon } from "@/components/common/icons";
import { IconButton } from "@/components/common/IconButton";
import { TYPE_META } from "@/lib/constants";
import { formatCharCount, formatReadTime } from "@/lib/readingTime";
import type { ContentType } from "@/types/blogGen";
import { CardSkeleton } from "./CardSkeleton";
import styles from "./Results.module.css";

type Props = {
  type: ContentType;
  index: number;
  text: string;
  isFavorite: boolean;
  isRegenerating: boolean;
  error?: string;
  onCopy: () => void;
  onRegenerate: () => void;
  onToggleFavorite: () => void;
};

export function ResultCard({
  type,
  index,
  text,
  isFavorite,
  isRegenerating,
  error,
  onCopy,
  onRegenerate,
  onToggleFavorite,
}: Props) {
  if (isRegenerating) return <CardSkeleton />;

  if (error) {
    return (
      <div className={styles.errorCard}>
        <div>
          <span className={styles.badge} style={{ color: "var(--danger)", background: "transparent", padding: 0 }}>
            변형 {index + 1} 재생성 실패
          </span>
          <p className={styles.errorText} style={{ marginTop: 8 }}>
            {error}
          </p>
        </div>
        <button type="button" className={styles.retryBtn} onClick={onRegenerate}>
          <RefreshIcon size={14} />
          다시 시도
        </button>
      </div>
    );
  }

  const isMultiline = type === "outline" || type === "draft";

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.badge} style={{ color: TYPE_META[type].color, background: `color-mix(in srgb, ${TYPE_META[type].color} 15%, transparent)` }}>
          변형 {index + 1}
        </span>
        <div className={styles.cardActions}>
          <IconButton title="복사" onClick={onCopy}>
            <CopyIcon />
          </IconButton>
          <IconButton title="이 카드만 재생성" onClick={onRegenerate}>
            <RefreshIcon />
          </IconButton>
          <IconButton title="즐겨찾기" variant="favorite" active={isFavorite} onClick={onToggleFavorite}>
            <StarIcon filled={isFavorite} />
          </IconButton>
        </div>
      </div>
      <p className={`${styles.cardText} ${isMultiline ? styles.cardTextPre : ""}`}>{text}</p>
      <div className={styles.cardFooter}>
        <span>{formatCharCount(text)}</span>
        <span className={styles.dotSep} />
        <span>{formatReadTime(text)}</span>
      </div>
    </div>
  );
}
