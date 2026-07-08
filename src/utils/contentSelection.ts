import type { BaseDailyContent, DailyContentCategory } from "../types/content";

export interface ContentHistoryEntry {
  id: string;
  dateKey: string;
}

export type RecentContentHistory = Partial<Record<DailyContentCategory, ContentHistoryEntry[]>>;

export interface SelectionOptions<T extends BaseDailyContent> {
  items: T[];
  category: DailyContentCategory;
  ageMonths: number;
  dateKey: string;
  recentEntries?: ContentHistoryEntry[];
  recentWindowDays?: number;
  allowNeighbouringFallback?: boolean;
}

export function getEligibleContentForAge<T extends BaseDailyContent>(items: T[], ageMonths: number): T[] {
  return items.filter((item) => ageMonths >= item.minAgeMonths && ageMonths < item.maxAgeMonths);
}

function hashString(value: string): number {
  let hash = 2_166_136_261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16_777_619);
  }

  return hash >>> 0;
}

function orderFromDailySeed<T extends BaseDailyContent>(items: T[], seed: string): T[] {
  if (items.length === 0) {
    return [];
  }

  const startIndex = hashString(seed) % items.length;
  return [...items.slice(startIndex), ...items.slice(0, startIndex)];
}

function getRecentIds(entries: ContentHistoryEntry[], windowSize: number): Set<string> {
  return new Set(entries.slice(-windowSize).map((entry) => entry.id));
}

function getSafeNeighbouringContent<T extends BaseDailyContent>(items: T[], ageMonths: number): T[] {
  return items.filter((item) => {
    const touchesNeighbouringBand = ageMonths >= item.minAgeMonths - 3 && ageMonths < item.maxAgeMonths + 3;
    return touchesNeighbouringBand && item.safeForNeighbouringAgeBand === true;
  });
}

export function selectNonRepeatingDailyContent<T extends BaseDailyContent>({
  items,
  category,
  ageMonths,
  dateKey,
  recentEntries = [],
  recentWindowDays = 30,
  allowNeighbouringFallback = false
}: SelectionOptions<T>): T | undefined {
  const eligible = getEligibleContentForAge(items, ageMonths);
  const source =
    eligible.length > 0 || !allowNeighbouringFallback ? eligible : getSafeNeighbouringContent(items, ageMonths);
  const ordered = orderFromDailySeed(source, `${dateKey}:${category}:${ageMonths}`);

  if (ordered.length === 0) {
    return undefined;
  }

  const recentIds = getRecentIds(recentEntries, recentWindowDays);
  const unseen = ordered.find((item) => !recentIds.has(item.id));
  return unseen ?? ordered[0];
}

export function trimHistory(entries: ContentHistoryEntry[], windowSize = 45): ContentHistoryEntry[] {
  return entries.slice(-windowSize);
}
