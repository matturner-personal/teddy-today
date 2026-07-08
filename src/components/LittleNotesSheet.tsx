import { useState } from "react";
import type { MemoryEntry } from "../types/memory";
import { exportMemoryEntriesAsJson, exportMemoryEntriesAsText } from "../utils/memoryExport";
import { MemoryBubble } from "./MemoryBubble";
import { Sheet } from "./Sheet";

interface LittleNotesSheetProps {
  entries: MemoryEntry[];
  open: boolean;
  onClose: () => void;
  onOpenMemory: (entry: MemoryEntry) => void;
}

function downloadFile(filename: string, content: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function LittleNotesSheet({ entries, open, onClose, onOpenMemory }: LittleNotesSheetProps) {
  const [exportState, setExportState] = useState("");

  async function copyTextExport() {
    if (entries.length === 0) {
      setExportState("No little notes yet.");
      return;
    }

    try {
      await navigator.clipboard.writeText(exportMemoryEntriesAsText(entries));
      setExportState("Copied Little Notes as text.");
    } catch {
      downloadFile("teddy-little-notes.txt", exportMemoryEntriesAsText(entries), "text/plain");
      setExportState("Downloaded Little Notes as text.");
    }
  }

  function downloadJsonExport() {
    if (entries.length === 0) {
      setExportState("No little notes yet.");
      return;
    }

    downloadFile("teddy-little-notes.json", exportMemoryEntriesAsJson(entries), "application/json");
    setExportState("Downloaded Little Notes as JSON.");
  }

  return (
    <Sheet open={open} title="Little Notes" onClose={onClose}>
      <div className="little-notes-sheet">
        <p className="sheet-intro">Small things you noticed, gathered over time.</p>
        {entries.length === 0 ? (
          <div className="little-notes-empty">
            <p>No little notes yet.</p>
            <span>Save one small thing you noticed today and it will appear here.</span>
          </div>
        ) : (
          <div className="little-notes-full-field" aria-label="All little notes">
            {entries.map((entry, index) => (
              <MemoryBubble key={entry.id} entry={entry} index={index} onOpen={onOpenMemory} />
            ))}
          </div>
        )}
        <div className="little-notes-export">
          <p className="micro-label">Export</p>
          <div className="memory-detail-actions">
            <button className="secondary-control" type="button" onClick={copyTextExport}>
              Copy text
            </button>
            <button className="secondary-control" type="button" onClick={downloadJsonExport}>
              Download JSON
            </button>
          </div>
          <p className="export-state" aria-live="polite">
            {exportState}
          </p>
        </div>
      </div>
    </Sheet>
  );
}
