"use client";

import { useState } from "react";
import { RefreshIcon } from "@/components/common/icons";
import { TYPE_ORDER } from "@/lib/constants";
import type { ContentType, FavoriteEntry, GenerationResults, ModelSelection, VariantCount } from "@/types/blogGen";
import { EmptyState } from "./EmptyState";
import { TypeFilterTabs } from "./TypeFilterTabs";
import { TypeSection } from "./TypeSection";
import styles from "./Results.module.css";

type Props = {
  results: GenerationResults | null;
  loadingTypes: ContentType[];
  loadingCards: string[];
  typeErrors: Partial<Record<ContentType, string>>;
  cardErrors: Record<string, string>;
  variantCount: VariantCount;
  favorites: FavoriteEntry[];
  modelSelection: ModelSelection;
  onCopy: (text: string) => void;
  onRetryType: (type: ContentType) => void;
  onRegenerateCard: (type: ContentType, index: number) => void;
  onToggleFavorite: (type: ContentType, text: string) => void;
  onRegenerateAll: () => void;
};

export function ResultsArea({
  results,
  loadingTypes,
  loadingCards,
  typeErrors,
  cardErrors,
  variantCount,
  favorites,
  modelSelection,
  onCopy,
  onRetryType,
  onRegenerateCard,
  onToggleFavorite,
  onRegenerateAll,
}: Props) {
  const [activeType, setActiveType] = useState<ContentType | "all">("all");

  if (!results) return <EmptyState />;

  const activeTypes = activeType === "all" ? TYPE_ORDER : [activeType];
  const isGenerating = loadingTypes.length > 0;

  return (
    <div style={{ marginTop: 30 }}>
      {isGenerating && (
        <div className={styles.loadingBanner}>
          <span className={styles.spinner} />
          <span className={styles.loadingText}>4개 타입을 동시에 생성하고 있어요…</span>
        </div>
      )}

      <div className={styles.toolbar}>
        <TypeFilterTabs results={results} activeType={activeType} onSelect={setActiveType} />
        <button type="button" className={styles.batchRegenBtn} onClick={onRegenerateAll} disabled={isGenerating}>
          <RefreshIcon />
          전체 재생성
        </button>
      </div>

      {activeTypes.map((type) => {
        const loadingCardIndexes = new Set(
          loadingCards
            .filter((key) => key.startsWith(`${type}-`))
            .map((key) => Number(key.slice(type.length + 1)))
        );
        const typeCardErrors: Record<number, string> = {};
        Object.entries(cardErrors).forEach(([key, message]) => {
          if (key.startsWith(`${type}-`)) {
            typeCardErrors[Number(key.slice(type.length + 1))] = message;
          }
        });
        return (
          <TypeSection
            key={type}
            type={type}
            variants={results[type]}
            variantCount={variantCount}
            isLoadingType={loadingTypes.includes(type)}
            loadingCardIndexes={loadingCardIndexes}
            error={typeErrors[type]}
            cardErrors={typeCardErrors}
            favorites={favorites}
            modelSelection={modelSelection}
            onCopy={onCopy}
            onRegenerate={onRegenerateCard}
            onToggleFavorite={onToggleFavorite}
            onRetryType={onRetryType}
          />
        );
      })}
    </div>
  );
}
