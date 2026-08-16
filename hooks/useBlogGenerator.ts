"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/useToast";
import { DEFAULT_MODEL_SELECTION, DEFAULT_SETTINGS, TYPE_ORDER } from "@/lib/constants";
import * as favoritesLib from "@/lib/favorites";
import * as historyLib from "@/lib/history";
import { generateId } from "@/lib/id";
import { copyText } from "@/lib/clipboard";
import { fetchApiStatus, fetchVariants } from "@/lib/generateClient";
import type {
  ContentType,
  FavoriteEntry,
  GenerationResults,
  HistoryEntry,
  ModelName,
  ModelSelection,
  Settings,
  View,
} from "@/types/blogGen";

function cardKey(type: ContentType, index: number): string {
  return `${type}-${index}`;
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "생성에 실패했어요";
}

// 배치(초기 생성 또는 전체 재생성) 하나의 진행 상황을 추적한다.
// 4개 타입이 모두 성공하면(초기 생성이든, 실패 후 재시도로 뒤늦게 채워지든) 그 시점에 히스토리를 1건 저장한다.
type PendingBatch = {
  settings: Settings;
  outcomes: Partial<Record<ContentType, string[] | null>>;
  saved: boolean;
};

export function useBlogGenerator() {
  const { message: toastMessage, showToast } = useToast();

  const [view, setView] = useState<View>("generator");
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [modelSelection, setModelSelection] = useState<ModelSelection>(DEFAULT_MODEL_SELECTION);

  const [results, setResults] = useState<GenerationResults | null>(null);
  const [loadingTypes, setLoadingTypes] = useState<ContentType[]>([]);
  const [loadingCards, setLoadingCards] = useState<string[]>([]);
  const [typeErrors, setTypeErrors] = useState<Partial<Record<ContentType, string>>>({});
  const [cardErrors, setCardErrors] = useState<Record<string, string>>({});

  const [favorites, setFavorites] = useState<FavoriteEntry[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const [apiKeyConfigured, setApiKeyConfigured] = useState<boolean | null>(null);

  const currentBatchRef = useRef<PendingBatch | null>(null);

  useEffect(() => {
    // localStorage is only readable client-side; syncing here (instead of a lazy
    // initial state) keeps the server/client first-render markup identical and
    // avoids a hydration mismatch.
    setFavorites(favoritesLib.loadFavorites());
    setHistory(historyLib.loadHistory());
    void fetchApiStatus().then(setApiKeyConfigured);
  }, []);

  const updateSettings = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateModel = useCallback((type: ContentType, model: ModelName) => {
    setModelSelection((prev) => ({ ...prev, [type]: model }));
  }, []);

  const recordOutcome = useCallback((batch: PendingBatch, type: ContentType, variants: string[] | null) => {
    if (batch.saved) return;
    batch.outcomes[type] = variants;
    if (TYPE_ORDER.every((t) => batch.outcomes[t] != null)) {
      batch.saved = true;
      const finalResults = Object.fromEntries(
        TYPE_ORDER.map((t) => [t, batch.outcomes[t] as string[]])
      ) as GenerationResults;
      const entry: HistoryEntry = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        settings: batch.settings,
        results: finalResults,
      };
      setHistory((prev) => historyLib.saveHistoryEntry(entry, prev));
    }
  }, []);

  const generateType = useCallback(
    async (
      type: ContentType,
      snapshot: Settings,
      model: ModelName,
      count: number,
      batch?: PendingBatch
    ): Promise<string[] | null> => {
      try {
        const variants = await fetchVariants(type, snapshot, count, model);
        setResults((prev) => (prev ? { ...prev, [type]: variants } : prev));
        setTypeErrors((prev) => {
          if (!(type in prev)) return prev;
          const next = { ...prev };
          delete next[type];
          return next;
        });
        if (batch) recordOutcome(batch, type, variants);
        return variants;
      } catch (err) {
        setTypeErrors((prev) => ({ ...prev, [type]: errorMessage(err) }));
        if (batch) recordOutcome(batch, type, null);
        return null;
      } finally {
        setLoadingTypes((prev) => prev.filter((t) => t !== type));
      }
    },
    [recordOutcome]
  );

  const runGeneration = useCallback(async () => {
    if (!settings.topic.trim()) {
      showToast("주제를 입력해 주세요");
      return;
    }
    const snapshot: Settings = { ...settings };
    const modelSnapshot: ModelSelection = { ...modelSelection };
    const count = snapshot.variantCount;

    setResults({ title: [], intro: [], outline: [], draft: [] });
    setTypeErrors({});
    setCardErrors({});
    setLoadingTypes([...TYPE_ORDER]);

    const batch: PendingBatch = { settings: snapshot, outcomes: {}, saved: false };
    currentBatchRef.current = batch;

    await Promise.all(TYPE_ORDER.map((type) => generateType(type, snapshot, modelSnapshot[type], count, batch)));
  }, [settings, modelSelection, generateType, showToast]);

  const generateAll = useCallback(() => {
    void runGeneration();
  }, [runGeneration]);

  const regenerateAll = useCallback(() => {
    void runGeneration();
  }, [runGeneration]);

  const retryType = useCallback(
    (type: ContentType) => {
      setLoadingTypes((prev) => (prev.includes(type) ? prev : [...prev, type]));
      void generateType(type, settings, modelSelection[type], settings.variantCount, currentBatchRef.current ?? undefined);
    },
    [settings, modelSelection, generateType]
  );

  const regenerateCard = useCallback(
    async (type: ContentType, index: number) => {
      if (!results) return;
      const key = cardKey(type, index);
      const current = results[type];
      setLoadingCards((prev) => [...prev, key]);
      setCardErrors((prev) => {
        if (!(key in prev)) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
      try {
        const [next] = await fetchVariants(type, settings, 1, modelSelection[type], current);
        setResults((prev) => {
          if (!prev) return prev;
          const arr = prev[type].slice();
          arr[index] = next;
          return { ...prev, [type]: arr };
        });
      } catch (err) {
        setCardErrors((prev) => ({ ...prev, [key]: errorMessage(err) }));
      } finally {
        setLoadingCards((prev) => prev.filter((k) => k !== key));
      }
    },
    [results, settings, modelSelection]
  );

  const toggleFavorite = useCallback(
    (type: ContentType, text: string) => {
      setFavorites((prev) => {
        if (favoritesLib.isFavorited(prev, type, text)) {
          showToast("즐겨찾기에서 제거했어요");
          return favoritesLib.removeFavoriteByContent(type, text, prev);
        }
        showToast("즐겨찾기에 추가했어요");
        return favoritesLib.addFavorite(
          { id: generateId(), type, text, createdAt: new Date().toISOString() },
          prev
        );
      });
    },
    [showToast]
  );

  const deleteFavorite = useCallback((id: string) => {
    setFavorites((prev) => favoritesLib.removeFavorite(id, prev));
  }, []);

  const copyCard = useCallback(
    async (text: string) => {
      const ok = await copyText(text);
      showToast(ok ? "클립보드에 복사했어요" : "복사에 실패했어요");
    },
    [showToast]
  );

  const loadHistoryEntry = useCallback(
    (id: string) => {
      const entry = history.find((h) => h.id === id);
      if (!entry) return;
      setSettings(entry.settings);
      setModelSelection(DEFAULT_MODEL_SELECTION);
      setResults(entry.results);
      setLoadingTypes([]);
      setLoadingCards([]);
      setTypeErrors({});
      setCardErrors({});
      setView("generator");
      showToast("세션을 불러왔어요");
    },
    [history, showToast]
  );

  const deleteHistoryEntry = useCallback((id: string) => {
    setHistory((prev) => historyLib.deleteHistoryEntry(id, prev));
  }, []);

  return {
    view,
    setView,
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
    history,
    toastMessage,
    apiKeyConfigured,
    generateAll,
    regenerateAll,
    retryType,
    regenerateCard,
    toggleFavorite,
    deleteFavorite,
    copyCard,
    loadHistoryEntry,
    deleteHistoryEntry,
  };
}
