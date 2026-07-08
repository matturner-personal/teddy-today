import type { MemoryEntry } from "../types/memory";

function formatExportDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function exportMemoryEntriesAsJson(entries: MemoryEntry[]): string {
  return JSON.stringify(entries, null, 2);
}

export function exportMemoryEntriesAsText(entries: MemoryEntry[]): string {
  const body = entries
    .map((entry) =>
      [
        formatExportDate(entry.date),
        `Age: ${entry.childAgeSummary}`,
        `Prompt: ${entry.prompt}`,
        `Note: ${entry.response}`
      ].join("\n")
    )
    .join("\n\n---\n\n");

  return ["Teddy, Today - Little Notes", body].filter(Boolean).join("\n\n");
}
