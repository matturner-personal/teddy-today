import { TIMEZONE_OPTIONS, type ChildProfile } from "../config/profile";
import type { BaseDailyContent, DailyContentCategory } from "../types/content";
import {
  type ContentHistoryEntry,
  type RecentContentHistory,
  getEligibleContentForAge,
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

  try {
    return window.localStorage;
  } catch {
    // Some privacy modes throw on access.
    return undefined;
  }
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

  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked. The app still works for this visit.
  }
}

export function isValidBirthDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) && value >= "1900-01-01";
}

export function isValidBirthTime(value: unknown): value is string {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d/.test(value);
}

/** Falls back field by field, because one bad stored value would otherwise stop the app opening. */
export function loadProfile(defaultProfile: ChildProfile, storage = getStorage()): ChildProfile {
  const stored = readJson<Partial<ChildProfile> | null>(PROFILE_KEY, {}, storage) ?? {};
  const profile = { ...defaultProfile, ...stored };

  return {
    ...profile,
    name: typeof profile.name === "string" && profile.name.trim() ? profile.name : defaultProfile.name,
    birthDate: isValidBirthDate(profile.birthDate) ? profile.birthDate : defaultProfile.birthDate,
    birthTime: isValidBirthTime(profile.birthTime) ? profile.birthTime : defaultProfile.birthTime,
    birthTimeZone: TIMEZONE_OPTIONS.includes(profile.birthTimeZone)
      ? profile.birthTimeZone
      : defaultProfile.birthTimeZone
  };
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
    const isRightAge = selected && ageMonths >= selected.minAgeMonths && ageMonths < selected.maxAgeMonths;

    if (selected && (isRightAge || getEligibleContentForAge(items, ageMonths).length === 0)) {
      return selected;
    }
  }

  const selected = selectNonRepeatingDailyContent({
    items,
    category,
    ageMonths,
    dateKey,
    recentEntries: entries.filter((entry) => entry.dateKey !== dateKey),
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
