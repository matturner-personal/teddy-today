import { describe, expect, it } from "vitest";
import type { SaveMemoryInput } from "../types/memory";
import { exportMemoryEntriesAsJson, exportMemoryEntriesAsText } from "../utils/memoryExport";
import { createMemoryExcerpt } from "../utils/memoryExcerpt";
import {
  deleteMemoryEntry,
  getMemoryEntries,
  isLocalStorageAvailable,
  LITTLE_NOTES_STORAGE_KEY,
  saveMemoryEntry,
  updateMemoryEntry,
  type MemoryStorageLike
} from "../utils/memoryStorage";

class MemoryStorage implements MemoryStorageLike {
  private values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

class UnavailableStorage implements MemoryStorageLike {
  getItem(): string | null {
    throw new Error("unavailable");
  }

  setItem(): void {
    throw new Error("unavailable");
  }

  removeItem(): void {
    throw new Error("unavailable");
  }
}

function input(date: string, response: string): SaveMemoryInput {
  return {
    date,
    childName: "Teddy",
    childAgeSummary: "1 year, 2 months, 29 days",
    prompt: "What did Teddy try by himself?",
    response
  };
}

describe("Little Notes memory storage", () => {
  it("saves a new memory", () => {
    const storage = new MemoryStorage();
    const saved = saveMemoryEntry(input("2026-06-30", "He tried to climb onto the sofa."), storage);

    expect(saved?.id).toBe("memory-2026-06-30");
    expect(getMemoryEntries(storage)).toHaveLength(1);
    expect(getMemoryEntries(storage)[0].excerpt).toBe("Tried to climb onto the sofa");
  });

  it("updates the same day's memory instead of duplicating it", () => {
    const storage = new MemoryStorage();
    const first = saveMemoryEntry(input("2026-06-30", "He stacked two cups."), storage, new Date("2026-06-30T10:00:00Z"));
    const second = saveMemoryEntry(
      input("2026-06-30", "He stacked two cups and looked very pleased."),
      storage,
      new Date("2026-06-30T11:00:00Z")
    );

    const entries = getMemoryEntries(storage);

    expect(entries).toHaveLength(1);
    expect(second?.id).toBe(first?.id);
    expect(entries[0].response).toBe("He stacked two cups and looked very pleased.");
    expect(entries[0].createdAt).toBe("2026-06-30T10:00:00.000Z");
    expect(entries[0].updatedAt).toBe("2026-06-30T11:00:00.000Z");
  });

  it("reads all memories newest first", () => {
    const storage = new MemoryStorage();
    saveMemoryEntry(input("2026-06-28", "Older note"), storage);
    saveMemoryEntry(input("2026-06-30", "Newest note"), storage);
    saveMemoryEntry(input("2026-06-29", "Middle note"), storage);

    expect(getMemoryEntries(storage).map((entry) => entry.date)).toEqual([
      "2026-06-30",
      "2026-06-29",
      "2026-06-28"
    ]);
  });

  it("updates and deletes a memory", () => {
    const storage = new MemoryStorage();
    const saved = saveMemoryEntry(input("2026-06-30", "First note"), storage);
    const updated = updateMemoryEntry(saved?.id ?? "", "Updated note", storage);

    expect(updated?.response).toBe("Updated note");
    expect(getMemoryEntries(storage)[0].response).toBe("Updated note");
    expect(deleteMemoryEntry(saved?.id ?? "", storage)).toBe(true);
    expect(getMemoryEntries(storage)).toEqual([]);
  });

  it("handles empty and corrupted storage", () => {
    const storage = new MemoryStorage();

    expect(getMemoryEntries(storage)).toEqual([]);
    storage.setItem(LITTLE_NOTES_STORAGE_KEY, "{not valid");
    expect(getMemoryEntries(storage)).toEqual([]);
    storage.setItem(LITTLE_NOTES_STORAGE_KEY, JSON.stringify([{ id: "broken" }, saveMemoryEntry(input("2026-06-30", "Good"), new MemoryStorage())]));
    expect(getMemoryEntries(storage)).toHaveLength(1);
  });

  it("exports memories as text and JSON", () => {
    const storage = new MemoryStorage();
    saveMemoryEntry(input("2026-06-30", "He tried to climb onto the sofa."), storage);
    const entries = getMemoryEntries(storage);

    expect(exportMemoryEntriesAsText(entries)).toContain("Teddy, Today - Little Notes");
    expect(exportMemoryEntriesAsText(entries)).toContain("30 June 2026");
    expect(exportMemoryEntriesAsJson(entries)).toContain("\"response\": \"He tried to climb onto the sofa.\"");
  });

  it("creates short bubble excerpts from full notes", () => {
    expect(createMemoryExcerpt("He stacked two cups, then looked back to see if I saw.")).toBe(
      "Stacked two cups, then looked back to see..."
    );
    expect(createMemoryExcerpt("Teddy pointed at the bird outside.")).toBe("Pointed at the bird outside");
  });

  it("falls back when localStorage is unavailable", () => {
    const storage = new UnavailableStorage();

    expect(isLocalStorageAvailable(storage)).toBe(false);
    expect(getMemoryEntries(storage)).toEqual([]);
    expect(saveMemoryEntry(input("2026-06-30", "Cannot save"), storage)).toBeUndefined();
  });
});
