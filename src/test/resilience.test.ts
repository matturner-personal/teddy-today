import { describe, expect, it } from "vitest";
import { DEFAULT_CHILD_PROFILE } from "../config/profile";
import {
  activities,
  developmentInsights,
  languagePrompts,
  meals,
  parentNotes,
  reflectionPrompts
} from "../content";
import type { BaseDailyContent } from "../types/content";
import { getEligibleContentForAge, selectNonRepeatingDailyContent } from "../utils/contentSelection";
import { getMemoryEntries, importMemoryEntries, saveMemoryEntry } from "../utils/memoryStorage";
import { exportMemoryEntriesAsJson } from "../utils/memoryExport";
import { loadProfile } from "../utils/storage";

function createStorage(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial));

  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key)
  };
}

const library: Record<string, BaseDailyContent[]> = {
  activities,
  developmentInsights,
  languagePrompts,
  meals,
  parentNotes,
  reflectionPrompts
};
const note = { childName: "Teddy", childAgeSummary: "1 year", prompt: "Prompt" };

describe("daily content library", () => {
  it("has a choice of content for every month from one to three", () => {
    for (const items of Object.values(library)) {
      for (let ageMonths = 12; ageMonths < 36; ageMonths += 1) {
        expect(getEligibleContentForAge(items, ageMonths).length >= 8).toBe(true);
      }
    }
  });

  it("uses every id once", () => {
    const ids = Object.values(library).flatMap((items) => items.map((item) => item.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("falls back to the oldest content once a child outgrows the library", () => {
    const selected = selectNonRepeatingDailyContent({
      items: activities,
      category: "activities",
      ageMonths: 50,
      dateKey: "2029-06-01",
      allowNeighbouringFallback: true
    });

    expect(selected?.maxAgeMonths).toBe(36);
  });

  it("brings back the least recently shown item when all have been seen", () => {
    const items = activities.slice(0, 3);
    const recentEntries = [items[1], items[2], items[0]].map((item, index) => ({
      id: item.id,
      dateKey: `2026-06-0${index + 1}`
    }));

    expect(
      selectNonRepeatingDailyContent({
        items,
        category: "activities",
        ageMonths: 14,
        dateKey: "2026-06-04",
        recentEntries
      })?.id
    ).toBe(items[1].id);
  });
});

describe("stored profile", () => {
  it("replaces values that would stop the app opening", () => {
    const storage = createStorage({
      "teddy-today.profile": JSON.stringify({ name: " ", birthDate: "", birthTime: "", birthTimeZone: "Nowhere" })
    });

    expect(loadProfile(DEFAULT_CHILD_PROFILE, storage)).toEqual(DEFAULT_CHILD_PROFILE);
  });
});

describe("restoring a backup", () => {
  it("adds missing days and never overwrites an existing note", () => {
    const oldPhone = createStorage();
    saveMemoryEntry({ ...note, date: "2026-07-01", response: "First" }, oldPhone);
    saveMemoryEntry({ ...note, date: "2026-07-02", response: "Second" }, oldPhone);
    const backup = exportMemoryEntriesAsJson(getMemoryEntries(oldPhone));

    const newPhone = createStorage();
    saveMemoryEntry({ ...note, date: "2026-07-02", response: "Mine" }, newPhone);

    expect(importMemoryEntries(backup, newPhone)).toEqual({ added: 1, skipped: 1 });
    expect(getMemoryEntries(newPhone).map((entry) => entry.response)).toEqual(["Mine", "First"]);
  });

  it("rejects files that are not backups", () => {
    expect(importMemoryEntries("not json", createStorage())).toBe(undefined);
    expect(importMemoryEntries('[{"a":1}]', createStorage())).toBe(undefined);
  });
});
