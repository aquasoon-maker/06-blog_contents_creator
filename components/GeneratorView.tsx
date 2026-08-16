import { ResultsArea } from "@/components/results/ResultsArea";
import { SettingsPanel } from "@/components/settings/SettingsPanel";
import type { ContentType, FavoriteEntry, GenerationResults, ModelName, ModelSelection, Settings } from "@/types/blogGen";
import styles from "./GeneratorView.module.css";

type Props = {
  settings: Settings;
  updateSettings: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  modelSelection: ModelSelection;
  updateModel: (type: ContentType, model: ModelName) => void;
  results: GenerationResults | null;
  loadingTypes: ContentType[];
  loadingCards: string[];
  typeErrors: Partial<Record<ContentType, string>>;
  cardErrors: Record<string, string>;
  favorites: FavoriteEntry[];
  onGenerate: () => void;
  onRegenerateAll: () => void;
  onRetryType: (type: ContentType) => void;
  onRegenerateCard: (type: ContentType, index: number) => void;
  onToggleFavorite: (type: ContentType, text: string) => void;
  onCopy: (text: string) => void;
};

export function GeneratorView({
  settings,
  updateSettings,
  modelSelection,
  updateModel,
  results,
  loadingTypes,
  loadingCards,
  typeErrors,
  cardErrors,
  favorites,
  onGenerate,
  onRegenerateAll,
  onRetryType,
  onRegenerateCard,
  onToggleFavorite,
  onCopy,
}: Props) {
  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>콘텐츠 생성기</h1>
          <p className={styles.subtitle}>주제를 입력하면 제목·도입부·본문 개요·본문 초안을 한 번에 만들어 드려요.</p>
        </div>
      </div>

      <SettingsPanel
        settings={settings}
        updateSettings={updateSettings}
        modelSelection={modelSelection}
        updateModel={updateModel}
        onGenerate={onGenerate}
      />

      <ResultsArea
        results={results}
        loadingTypes={loadingTypes}
        loadingCards={loadingCards}
        typeErrors={typeErrors}
        cardErrors={cardErrors}
        variantCount={settings.variantCount}
        favorites={favorites}
        modelSelection={modelSelection}
        onCopy={onCopy}
        onRetryType={onRetryType}
        onRegenerateCard={onRegenerateCard}
        onToggleFavorite={onToggleFavorite}
        onRegenerateAll={onRegenerateAll}
      />
    </div>
  );
}
