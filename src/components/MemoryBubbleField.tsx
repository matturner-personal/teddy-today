import type { MemoryEntry } from "../types/memory";
import { MemoryBubble } from "./MemoryBubble";

const DEMO_MEMORY_BUBBLES = [
  "Stacked two cups and looked back",
  "Pointed at the bird outside",
  "Tried the spoon by himself",
  "Laughed when the tower fell"
];

interface MemoryBubbleFieldProps {
  entries: MemoryEntry[];
  onOpenMemory: (entry: MemoryEntry) => void;
  onViewAll: () => void;
}

export function MemoryBubbleField({ entries, onOpenMemory, onViewAll }: MemoryBubbleFieldProps) {
  const realPreviewEntries = entries.slice(0, 7);
  // Development-only visual filler: remove once real note volume is enough to judge the composition.
  const demoPreviewEntries = DEMO_MEMORY_BUBBLES.slice(0, Math.max(0, 4 - realPreviewEntries.length));

  return (
    <section className="story-section little-notes-section" aria-labelledby="little-notes-heading">
      <p className="micro-label">Little Notes</p>
      <h2 id="little-notes-heading">Small things, saved softly.</h2>
      <p className="little-notes-line">Tiny moments you noticed, gathered over time.</p>
      <div className="memory-bubble-field" aria-label="Recent little notes preview">
        {realPreviewEntries.map((entry, index) => (
          <MemoryBubble key={entry.id} entry={entry} index={index} onOpen={onOpenMemory} />
        ))}
        {demoPreviewEntries.map((excerpt, demoIndex) => {
          const index = realPreviewEntries.length + demoIndex;

          return (
            <MemoryBubble
              key={`demo-memory-${demoIndex}`}
              excerpt={excerpt}
              caption="Sample"
              index={index}
              isDemo
            />
          );
        })}
      </div>
      <button className="text-action little-notes-view-all" type="button" onClick={onViewAll}>
        View all little notes
      </button>
    </section>
  );
}
