import type { MemoryEntry } from "../types/memory";
import { MemoryBubble } from "./MemoryBubble";

interface MemoryBubbleFieldProps {
  entries: MemoryEntry[];
  onOpenMemory: (entry: MemoryEntry) => void;
  onViewAll: () => void;
}

export function MemoryBubbleField({ entries, onOpenMemory, onViewAll }: MemoryBubbleFieldProps) {
  const previewEntries = entries.slice(0, 7);

  return (
    <section className="story-section little-notes-section" aria-labelledby="little-notes-heading">
      <p className="micro-label">Little Notes</p>
      <h2 id="little-notes-heading">Small things, saved softly.</h2>
      <p className="little-notes-line">Tiny moments you noticed, gathered over time.</p>
      {previewEntries.length === 0 ? (
        <div className="little-notes-empty">
          <p>Nothing here yet.</p>
          <span>Save one small thing you noticed today and it will appear here.</span>
        </div>
      ) : (
        <div
          className={`memory-bubble-field ${previewEntries.length <= 2 ? "is-few" : ""}`}
          aria-label="Recent little notes preview"
        >
          {previewEntries.map((entry, index) => (
            <MemoryBubble key={entry.id} entry={entry} index={index} onOpen={onOpenMemory} />
          ))}
        </div>
      )}
      <button className="text-action little-notes-view-all" type="button" onClick={onViewAll}>
        {previewEntries.length === 0 ? "Restore from a backup" : "View all little notes"}
      </button>
    </section>
  );
}
