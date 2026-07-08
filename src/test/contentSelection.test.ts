import { describe, expect, it } from "vitest";
import type { BaseDailyContent } from "../types/content";
import { getEligibleContentForAge, selectNonRepeatingDailyContent } from "../utils/contentSelection";

function item(id: string, minAgeMonths: number, maxAgeMonths: number, safeForNeighbouringAgeBand = false): BaseDailyContent {
  return {
    id,
    minAgeMonths,
    maxAgeMonths,
    category: "Test",
    title: id,
    body: `${id} body`,
    safeForNeighbouringAgeBand
  };
}

describe("age-band content selection", () => {
  it("only returns content within the current age range", () => {
    const items = [item("too-young", 6, 9), item("current", 12, 15), item("too-old", 18, 24)];

    expect(getEligibleContentForAge(items, 14).map((entry) => entry.id)).toEqual(["current"]);
  });

  it("excludes items outside the current age range", () => {
    const items = [item("nine-months", 9, 12), item("fifteen-months", 15, 18)];

    expect(getEligibleContentForAge(items, 14)).toHaveLength(0);
  });

  it("avoids a recently shown item when alternatives exist", () => {
    const items = Array.from({ length: 31 }, (_, index) => item(`current-${index}`, 12, 18));
    const first = selectNonRepeatingDailyContent({
      items,
      category: "activities",
      ageMonths: 14,
      dateKey: "2026-06-29"
    });
    const second = selectNonRepeatingDailyContent({
      items,
      category: "activities",
      ageMonths: 14,
      dateKey: "2026-06-30",
      recentEntries: first ? [{ id: first.id, dateKey: "2026-06-29" }] : []
    });

    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(second?.id).not.toBe(first?.id);
  });

  it("falls back gracefully when every eligible item is recent", () => {
    const items = [item("only-one", 12, 18)];
    const selected = selectNonRepeatingDailyContent({
      items,
      category: "meals",
      ageMonths: 14,
      dateKey: "2026-06-30",
      recentEntries: [{ id: "only-one", dateKey: "2026-06-29" }]
    });

    expect(selected?.id).toBe("only-one");
  });

  it("does not show unsafe neighbouring content only to avoid repetition", () => {
    const items = [item("current-but-recent", 12, 15), item("older-unsafe", 15, 18, false)];
    const selected = selectNonRepeatingDailyContent({
      items,
      category: "developmentInsights",
      ageMonths: 14,
      dateKey: "2026-06-30",
      recentEntries: [{ id: "current-but-recent", dateKey: "2026-06-29" }],
      allowNeighbouringFallback: true
    });

    expect(selected?.id).toBe("current-but-recent");
  });

  it("can expand to a neighbouring band only when the item is marked safe", () => {
    const items = [item("older-safe", 15, 18, true), item("older-unsafe", 15, 18, false)];
    const selected = selectNonRepeatingDailyContent({
      items,
      category: "languagePrompts",
      ageMonths: 14,
      dateKey: "2026-06-30",
      allowNeighbouringFallback: true
    });

    expect(selected?.id).toBe("older-safe");
  });
});
