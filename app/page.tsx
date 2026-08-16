"use client";

import { GeneratorView } from "@/components/GeneratorView";
import { Toast } from "@/components/common/Toast";
import { FavoritesView } from "@/components/favorites/FavoritesView";
import { HistoryView } from "@/components/history/HistoryView";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { useBlogGenerator } from "@/hooks/useBlogGenerator";
import { useTheme } from "@/hooks/useTheme";
import styles from "./page.module.css";

export default function Home() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const gen = useBlogGenerator();

  return (
    <div className={styles.shell}>
      <Sidebar
        view={gen.view}
        setView={gen.setView}
        favoritesCount={gen.favorites.length}
        historyCount={gen.history.length}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        apiKeyConfigured={gen.apiKeyConfigured}
      />

      <main className={styles.main}>
        {gen.view === "generator" && (
          <GeneratorView
            settings={gen.settings}
            updateSettings={gen.updateSettings}
            modelSelection={gen.modelSelection}
            updateModel={gen.updateModel}
            results={gen.results}
            loadingTypes={gen.loadingTypes}
            loadingCards={gen.loadingCards}
            typeErrors={gen.typeErrors}
            cardErrors={gen.cardErrors}
            favorites={gen.favorites}
            onGenerate={gen.generateAll}
            onRegenerateAll={gen.regenerateAll}
            onRetryType={gen.retryType}
            onRegenerateCard={gen.regenerateCard}
            onToggleFavorite={gen.toggleFavorite}
            onCopy={gen.copyCard}
          />
        )}

        {gen.view === "favorites" && (
          <FavoritesView favorites={gen.favorites} onCopy={gen.copyCard} onRemove={gen.deleteFavorite} />
        )}

        {gen.view === "history" && (
          <HistoryView history={gen.history} onRestore={gen.loadHistoryEntry} onDelete={gen.deleteHistoryEntry} />
        )}
      </main>

      <Toast message={gen.toastMessage} />
    </div>
  );
}
