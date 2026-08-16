import { TYPE_META } from "@/lib/constants";
import type { ContentType, FavoriteEntry, ModelSelection } from "@/types/blogGen";
import { isFavorited } from "@/lib/favorites";
import { CardSkeleton } from "./CardSkeleton";
import { ResultCard } from "./ResultCard";
import styles from "./Results.module.css";

type Props = {
  type: ContentType;
  variants: string[];
  variantCount: number;
  isLoadingType: boolean;
  loadingCardIndexes: Set<number>;
  favorites: FavoriteEntry[];
  modelSelection: ModelSelection;
  onCopy: (text: string) => void;
  onRegenerate: (type: ContentType, index: number) => void;
  onToggleFavorite: (type: ContentType, text: string) => void;
};

export function TypeSection({
  type,
  variants,
  variantCount,
  isLoadingType,
  loadingCardIndexes,
  favorites,
  modelSelection,
  onCopy,
  onRegenerate,
  onToggleFavorite,
}: Props) {
  const meta = TYPE_META[type];

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionDot} style={{ background: meta.color }} />
        <h2 className={styles.sectionLabel}>{meta.label}</h2>
        <span className={styles.sectionDesc}>{meta.description}</span>
        <span className={styles.sectionModel}>{modelSelection[type]}</span>
      </div>
      <div className={styles.grid}>
        {isLoadingType
          ? Array.from({ length: variantCount }, (_, i) => <CardSkeleton key={i} />)
          : variants.map((text, i) => (
              <ResultCard
                key={i}
                type={type}
                index={i}
                text={text}
                isFavorite={isFavorited(favorites, type, text)}
                isRegenerating={loadingCardIndexes.has(i)}
                onCopy={() => onCopy(text)}
                onRegenerate={() => onRegenerate(type, i)}
                onToggleFavorite={() => onToggleFavorite(type, text)}
              />
            ))}
      </div>
    </div>
  );
}
