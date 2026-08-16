import { FAVORITES_STORAGE_KEY } from "@/lib/constants";
import { readJSON, writeJSON } from "@/lib/storage";
import type { ContentType, FavoriteEntry } from "@/types/blogGen";

export function loadFavorites(): FavoriteEntry[] {
  return readJSON<FavoriteEntry[]>(FAVORITES_STORAGE_KEY, []);
}

function persist(entries: FavoriteEntry[]): void {
  writeJSON(FAVORITES_STORAGE_KEY, entries);
}

export function isFavorited(favorites: FavoriteEntry[], type: ContentType, text: string): boolean {
  return favorites.some((f) => f.type === type && f.text === text);
}

export function addFavorite(entry: FavoriteEntry, current: FavoriteEntry[]): FavoriteEntry[] {
  const next = [entry, ...current];
  persist(next);
  return next;
}

export function removeFavorite(id: string, current: FavoriteEntry[]): FavoriteEntry[] {
  const next = current.filter((f) => f.id !== id);
  persist(next);
  return next;
}

export function removeFavoriteByContent(type: ContentType, text: string, current: FavoriteEntry[]): FavoriteEntry[] {
  const next = current.filter((f) => !(f.type === type && f.text === text));
  persist(next);
  return next;
}
