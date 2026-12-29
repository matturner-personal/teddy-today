import { useRef, useState, type ChangeEvent } from "react";
import type { MemoryEntry } from "../types/memory";
import { downloadFile } from "../utils/download";
import { exportMemoryEntriesAsJson, exportMemoryEntriesAsText } from "../utils/memoryExport";
import { importMemoryEntries } from "../utils/memoryStorage";
import { MemoryBubble } from "./MemoryBubble";
import { Sheet } from "./Sheet";

interface LittleNotesSheetProps {
  entries: MemoryEntry[];
  open: boolean;
  onClose: () => void;
  onOpenMemory: (entry: MemoryEntry) => void;
  onImported: () => void;
}

export function LittleNotesSheet({ entries, open, onClose, onOpenMemory, onImported }: LittleNotesSheetProps) {
  const [exportState, setExportState] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const result = importMemoryEntries(await file.text());
    input.value = "";

    if (!result) {
      setExportState("That file could not be restored. Choose a backup saved from this app.");
      return;
    }

    onImported();
    setExportState(
      `Restored ${result.added} ${result.added === 1 ? "note" : "notes"}.` +
        (result.skipped > 0 ? ` Kept your existing note on ${result.skipped === 1 ? "1 day" : `${result.skipped} days`}.` : "")
    );
  }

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
    setExportState("Backup saved to your downloads.");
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
          <p className="micro-label">Backup</p>
          <p className="sheet-intro">Notes are kept only on this device. Save a backup to move them or keep them safe.</p>
          <div className="memory-detail-actions">
            <button className="secondary-control" type="button" onClick={copyTextExport}>
              Copy all as text
            </button>
            <button className="secondary-control" type="button" onClick={downloadJsonExport}>
              Save a backup
            </button>
            <button className="secondary-control" type="button" onClick={() => fileInputRef.current?.click()}>
              Restore from a backup
            </button>
            <input ref={fileInputRef} type="file" accept=".json,application/json" hidden onChange={handleImport} />
          </div>
          <p className="export-state" aria-live="polite">
            {exportState}
          </p>
        </div>
      </div>
    </Sheet>
  );
}
