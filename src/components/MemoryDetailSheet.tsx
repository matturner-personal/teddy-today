import { useEffect, useState } from "react";
import type { MemoryEntry } from "../types/memory";
import { Sheet } from "./Sheet";

interface MemoryDetailSheetProps {
  entry?: MemoryEntry;
  open: boolean;
  onClose: () => void;
  onUpdate: (id: string, response: string) => void;
  onDelete: (id: string) => void;
}

function formatFullDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function MemoryDetailSheet({ entry, open, onClose, onUpdate, onDelete }: MemoryDetailSheetProps) {
  const [mode, setMode] = useState<"read" | "edit" | "delete">("read");
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    setMode("read");
    setEditValue(entry?.response ?? "");
  }, [entry]);

  if (!entry) {
    return null;
  }

  return (
    <Sheet open={open} title="Little note" onClose={onClose}>
      <div className="memory-detail">
        {mode === "read" ? (
          <>
            <p className="memory-detail-date">{formatFullDate(entry.date)}</p>
            <p className="memory-detail-age">Age: {entry.childAgeSummary}</p>
            <div className="memory-detail-note">
              <p>{entry.response}</p>
            </div>
            <div className="memory-detail-prompt">
              <span>Prompt</span>
              <p>{entry.prompt}</p>
            </div>
            <div className="memory-detail-actions">
              <button className="secondary-control" type="button" onClick={() => setMode("edit")}>
                Edit note
              </button>
              <button className="secondary-control danger-control" type="button" onClick={() => setMode("delete")}>
                Delete note
              </button>
            </div>
          </>
        ) : null}

        {mode === "edit" ? (
          <div className="memory-edit">
            <label>
              <span>Edit note</span>
              <textarea value={editValue} rows={5} onChange={(event) => setEditValue(event.target.value)} />
            </label>
            <div className="memory-detail-actions">
              <button
                className="primary-subtle"
                type="button"
                disabled={editValue.trim().length === 0}
                onClick={() => {
                  onUpdate(entry.id, editValue);
                  setMode("read");
                }}
              >
                Save changes
              </button>
              <button className="secondary-control" type="button" onClick={() => setMode("read")}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}

        {mode === "delete" ? (
          <div className="memory-delete">
            <p>Delete this little note?</p>
            <div className="memory-detail-actions">
              <button className="secondary-control danger-control" type="button" onClick={() => onDelete(entry.id)}>
                Delete
              </button>
              <button className="secondary-control" type="button" onClick={() => setMode("read")}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </Sheet>
  );
}
