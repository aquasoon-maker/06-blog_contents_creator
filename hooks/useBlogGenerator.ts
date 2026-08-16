"use client";

import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/useToast";
import { DEFAULT_MODEL_SELECTION, DEFAULT_SETTINGS, TYPE_ORDER } from "@/lib/constants";
import * as favoritesLib from "@/lib/favorites";
import * as historyLib from "@/lib/history";
import { generateId } from "@/lib/id";
import { copyText } from "@/lib/clipboard";
import { generateContentType, regenerateVariant } from "@/lib/mockGenerator";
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

export function useBlogGenerator() {
  const { message: toastMessage, showToast } = useToast();

  const [view, setView] = useState<View>("generator");
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [modelSelection, setModelSelection] = useState<ModelSelection>(DEFAULT_MODEL_SELECTION);

  const [results, setResults] = useState<GenerationResults | null>(null);
  const [loadingTypes, setLoadingTypes] = useState<ContentType[]>([]);
  const [loadingCards, setLoadingCards] = useState<string[]>([]);

  const [favorites, setFavorites] = useState<FavoriteEntry[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    // localStorage is only readable client-side; syncing here (instead of a lazy
    // initial state) keeps the server/client first-render markup identical and
    // avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFavorites(favoritesLib.loadFavorites());
    setHistory(historyLib.loadHistory());
  }, []);

  const updateSettings = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateModel = useCallback((type: ContentType, model: ModelName) => {
    setModelSelection((prev) => ({ ...prev, [type]: model }));
  }, []);

  const runGeneration = useCallback(async () => {
    if (!settings.topic.trim()) {
      showToast("주제를 입력해 주세요");
      return;
    }
    const snapshot: Settings = { ...settings };
    const count = snapshot.variantCount;

    setResults({ title: [], intro: [], outline: [], draft: [] });
    setLoadingTypes([...TYPE_ORDER]);

    const settled = await Promise.all(
      TYPE_ORDER.map(async (type) => {
        const variants = await generateContentType(type, snapshot, count);
        setResults((prev) => (prev ? { ...prev, [type]: variants } : prev));
        setLoadingTypes((prev) => prev.filter((t) => t !== type));
        return [type, variants] as const;
      })
    );

    const finalResults = Object.fromEntries(settled) as GenerationResults;
    const entry: HistoryEntry = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      settings: snapshot,
      results: finalResults,
    };
    setHistory((prev) => historyLib.saveHistoryEntry(entry, prev));
  }, [settings, showToast]);

  const generateAll = useCallback(() => {
    void runGeneration();
  }, [runGeneration]);

  const regenerateAll = useCallback(() => {
    void runGeneration();
  }, [runGeneration]);

  const regenerateCard = useCallback(
    async (type: ContentType, index: number) => {
      if (!results) return;
      const key = cardKey(type, index);
      const current = results[type][index];
      setLoadingCards((prev) => [...prev, key]);
      const next = await regenerateVariant(type, settings, current);
      setResults((prev) => {
        if (!prev) return prev;
        const arr = prev[type].slice();
        arr[index] = next;
        return { ...prev, [type]: arr };
      });
      setLoadingCards((prev) => prev.filter((k) => k !== key));
    },
    [results, settings]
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
    favorites,
    history,
    toastMessage,
    generateAll,
    regenerateAll,
    regenerateCard,
    toggleFavorite,
    deleteFavorite,
    copyCard,
    loadHistoryEntry,
    deleteHistoryEntry,
  };
}
