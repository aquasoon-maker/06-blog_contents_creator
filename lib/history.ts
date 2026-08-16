import { HISTORY_LIMIT, HISTORY_STORAGE_KEY } from "@/lib/constants";
import { readJSON, writeJSON } from "@/lib/storage";
import type { HistoryEntry } from "@/types/blogGen";

export function loadHistory(): HistoryEntry[] {
  return readJSON<HistoryEntry[]>(HISTORY_STORAGE_KEY, []);
}

function persist(entries: HistoryEntry[]): void {
  writeJSON(HISTORY_STORAGE_KEY, entries);
}

export function saveHistoryEntry(entry: HistoryEntry, current: HistoryEntry[]): HistoryEntry[] {
  const next = [entry, ...current].slice(0, HISTORY_LIMIT);
  persist(next);
  return next;
}

export function deleteHistoryEntry(id: string, current: HistoryEntry[]): HistoryEntry[] {
  const next = current.filter((h) => h.id !== id);
  persist(next);
  return next;
}
