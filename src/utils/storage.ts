import type { ChildProfile } from "../config/profile";
import type { BaseDailyContent, DailyContentCategory } from "../types/content";
import {
  type ContentHistoryEntry,
  type RecentContentHistory,
  selectNonRepeatingDailyContent,
  trimHistory
} from "./contentSelection";

const PROFILE_KEY = "teddy-today.profile";
const CONTENT_HISTORY_KEY = "teddy-today.recent-content";
const DAILY_NOTE_PREFIX = "teddy-today.daily-note.";

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getStorage(): StorageLike | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return window.localStorage;
}

function readJson<T>(key: string, fallback: T, storage = getStorage()): T {
  if (!storage) {
    return fallback;
  }

  try {
    const value = storage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T, storage = getStorage()): void {
  if (!storage) {
    return;
  }

  storage.setItem(key, JSON.stringify(value));
}

export function loadProfile(defaultProfile: ChildProfile): ChildProfile {
  return { ...defaultProfile, ...readJson<Partial<ChildProfile>>(PROFILE_KEY, {}) };
}

export function saveProfile(profile: ChildProfile): void {
  writeJson(PROFILE_KEY, profile);
}

export function loadRecentContentHistory(): RecentContentHistory {
  return readJson<RecentContentHistory>(CONTENT_HISTORY_KEY, {});
}

export function clearRecentContentHistory(): void {
  getStorage()?.removeItem(CONTENT_HISTORY_KEY);
}

function saveRecentContentHistory(history: RecentContentHistory): void {
  writeJson(CONTENT_HISTORY_KEY, history);
}

function rememberContent(category: DailyContentCategory, dateKey: string, id: string): void {
  const history = loadRecentContentHistory();
  const entries = history[category] ?? [];
  const withoutSameDate = entries.filter((entry) => entry.dateKey !== dateKey);

  saveRecentContentHistory({
    ...history,
    [category]: trimHistory([...withoutSameDate, { dateKey, id }])
  });
}

export function getStoredDailySelection<T extends BaseDailyContent>(
  category: DailyContentCategory,
  items: T[],
  ageMonths: number,
  dateKey: string
): T | undefined {
  const history = loadRecentContentHistory();
  const entries: ContentHistoryEntry[] = history[category] ?? [];
  const sameDay = entries.find((entry) => entry.dateKey === dateKey);

  if (sameDay) {
    const selected = items.find((item) => item.id === sameDay.id);

    if (selected && ageMonths >= selected.minAgeMonths && ageMonths < selected.maxAgeMonths) {
      return selected;
    }
  }

  const selected = selectNonRepeatingDailyContent({
    items,
    category,
    ageMonths,
    dateKey,
    recentEntries: entries,
    allowNeighbouringFallback: true
  });

  if (selected) {
    rememberContent(category, dateKey, selected.id);
  }

  return selected;
}

export function getDailyNote(dateKey: string): string {
  return readJson<string>(`${DAILY_NOTE_PREFIX}${dateKey}`, "");
}

export function saveDailyNote(dateKey: string, value: string): void {
  writeJson(`${DAILY_NOTE_PREFIX}${dateKey}`, value);
}

export function clearDailyNote(dateKey: string): void {
  getStorage()?.removeItem(`${DAILY_NOTE_PREFIX}${dateKey}`);
}
