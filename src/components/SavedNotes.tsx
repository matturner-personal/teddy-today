import { useRef, useState } from "react";
import type { MemoryEntry } from "../types/memory";
import { MemoryBubble } from "./MemoryBubble";

const NOTES_PER_PAGE = 4;

interface SavedNotesProps {
  entries: MemoryEntry[];
  onOpenMemory: (entry: MemoryEntry) => void;
  onOpenBackup: () => void;
}

/** Saved notes in pages that swipe sideways, newest first. */
export function SavedNotes({ entries, onOpenMemory, onOpenBackup }: SavedNotesProps) {
  const pagesRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(entries.length / NOTES_PER_PAGE);
  const pages = Array.from({ length: pageCount }, (_, index) =>
    entries.slice(index * NOTES_PER_PAGE, (index + 1) * NOTES_PER_PAGE)
  );

  function turnPage(direction: number) {
    const element = pagesRef.current;
    element?.scrollBy({ left: direction * element.clientWidth });
  }

  return (
    <div className="saved-notes">
      {entries.length === 0 ? (
        <div className="little-notes-empty">
          <p>Nothing here yet.</p>
          <span>Save one small thing you noticed today and it will appear here.</span>
        </div>
      ) : (
        <div
          ref={pagesRef}
          className="saved-pages"
          onScroll={(event) => {
            const { scrollLeft, clientWidth } = event.currentTarget;
            setPage(Math.round(scrollLeft / Math.max(clientWidth, 1)));
          }}
        >
          {pages.map((notes) => (
            <div className="memory-bubble-field" key={notes[0].id}>
              {notes.map((entry, index) => (
                <MemoryBubble key={entry.id} entry={entry} index={index} onOpen={onOpenMemory} />
              ))}
            </div>
          ))}
        </div>
      )}
      {pageCount > 1 ? (
        <div className="page-turner">
          <button type="button" disabled={page === 0} onClick={() => turnPage(-1)}>
            Newer
          </button>
          <span aria-live="polite">
            {page + 1} of {pageCount}
          </span>
          <button type="button" disabled={page >= pageCount - 1} onClick={() => turnPage(1)}>
            Older
          </button>
        </div>
      ) : null}
      <button className="text-action" type="button" onClick={onOpenBackup}>
        Backup and restore
      </button>
    </div>
  );
}
