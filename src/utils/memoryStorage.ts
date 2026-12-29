import type { MemoryEntry, SaveMemoryInput } from "../types/memory";
import { createMemoryExcerpt } from "./memoryExcerpt";

export const LITTLE_NOTES_STORAGE_KEY = "teddyToday.littleNotes.v1";

export interface MemoryStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getBrowserStorage(): MemoryStorageLike | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function isLocalStorageAvailable(storage = getBrowserStorage()): boolean {
  if (!storage) {
    return false;
  }

  const testKey = `${LITTLE_NOTES_STORAGE_KEY}.test`;

  try {
    storage.setItem(testKey, "1");
    storage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function isMemoryEntry(value: unknown): value is MemoryEntry {
  if (!value || typeof value !== "object") {
    return false;
  }

  const entry = value as Partial<MemoryEntry>;

  return (
    typeof entry.id === "string" &&
    typeof entry.date === "string" &&
    /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(entry.date) &&
    typeof entry.childName === "string" &&
    typeof entry.childAgeSummary === "string" &&
    typeof entry.prompt === "string" &&
    typeof entry.response === "string" &&
    typeof entry.excerpt === "string" &&
    typeof entry.createdAt === "string" &&
    typeof entry.updatedAt === "string"
  );
}

function sortNewestFirst(entries: MemoryEntry[]): MemoryEntry[] {
  return [...entries].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);

    if (dateCompare !== 0) {
      return dateCompare;
    }

    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

function readEntries(storage = getBrowserStorage()): MemoryEntry[] {
  if (!storage) {
    return [];
  }

  try {
    const raw = storage.getItem(LITTLE_NOTES_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) {
      return [];
    }

    return sortNewestFirst(parsed.filter(isMemoryEntry));
  } catch {
    return [];
  }
}

function writeEntries(entries: MemoryEntry[], storage = getBrowserStorage()): boolean {
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(LITTLE_NOTES_STORAGE_KEY, JSON.stringify(sortNewestFirst(entries)));
    return true;
  } catch {
    return false;
  }
}

export function getMemoryEntries(storage = getBrowserStorage()): MemoryEntry[] {
  return readEntries(storage);
}

export function getMemoryEntryForDate(date: string, storage = getBrowserStorage()): MemoryEntry | undefined {
  return readEntries(storage).find((entry) => entry.date === date);
}

export function saveMemoryEntry(
  input: SaveMemoryInput,
  storage = getBrowserStorage(),
  now = new Date()
): MemoryEntry | undefined {
  const response = input.response.trim();

  if (!response) {
    return undefined;
  }

  const entries = readEntries(storage);
  const existing = entries.find((entry) => entry.date === input.date);
  const timestamp = now.toISOString();
  const entry: MemoryEntry = {
    id: existing?.id ?? `memory-${input.date}`,
    date: input.date,
    childName: input.childName,
    childAgeSummary: input.childAgeSummary,
    prompt: input.prompt,
    response,
    excerpt: createMemoryExcerpt(response),
    createdAt: existing?.createdAt ?? timestamp,
    updatedAt: timestamp
  };
  const nextEntries = entries.filter((item) => item.date !== input.date);

  return writeEntries([...nextEntries, entry], storage) ? entry : undefined;
}

export function updateMemoryEntry(
  id: string,
  response: string,
  storage = getBrowserStorage(),
  now = new Date()
): MemoryEntry | undefined {
  const trimmed = response.trim();

  if (!trimmed) {
    return undefined;
  }

  const entries = readEntries(storage);
  const existing = entries.find((entry) => entry.id === id);

  if (!existing) {
    return undefined;
  }

  const updated: MemoryEntry = {
    ...existing,
    response: trimmed,
    excerpt: createMemoryExcerpt(trimmed),
    updatedAt: now.toISOString()
  };
  const nextEntries = entries.map((entry) => (entry.id === id ? updated : entry));

  return writeEntries(nextEntries, storage) ? updated : undefined;
}

export function deleteMemoryEntry(id: string, storage = getBrowserStorage()): boolean {
  const entries = readEntries(storage);
  const nextEntries = entries.filter((entry) => entry.id !== id);

  if (nextEntries.length === entries.length) {
    return false;
  }

  return writeEntries(nextEntries, storage);
}

export interface ImportResult {
  added: number;
  skipped: number;
}

/** Adds notes from a backup. A day that already has a note on this device is always left alone. */
export function importMemoryEntries(json: string, storage = getBrowserStorage()): ImportResult | undefined {
  let parsed: unknown;

  try {
    parsed = JSON.parse(json);
  } catch {
    return undefined;
  }

  if (!Array.isArray(parsed)) {
    return undefined;
  }

  const incoming = parsed.filter(isMemoryEntry);

  if (incoming.length === 0 && parsed.length > 0) {
    return undefined;
  }

  const byDate = new Map(readEntries(storage).map((entry) => [entry.date, entry]));
  const countBefore = byDate.size;

  for (const entry of incoming) {
    if (!byDate.has(entry.date)) {
      byDate.set(entry.date, { ...entry, id: `memory-${entry.date}` });
    }
  }

  const added = byDate.size - countBefore;

  if (added > 0 && !writeEntries([...byDate.values()], storage)) {
    return undefined;
  }

  return { added, skipped: incoming.length - added };
}
