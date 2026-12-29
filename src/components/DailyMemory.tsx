import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChildProfile } from "../config/profile";
import type { ReflectionPrompt } from "../types/content";
import type { MemoryEntry } from "../types/memory";
import { saveMemoryEntry } from "../utils/memoryStorage";
import { clearDailyNote, getDailyNote, saveDailyNote } from "../utils/storage";

interface DailyMemoryProps {
  prompt: ReflectionPrompt;
  dateKey: string;
  profile: ChildProfile;
  childAgeSummary: string;
  memoryEntry?: MemoryEntry;
  resetKey: number;
  onMemorySaved: (entry: MemoryEntry) => void;
  onViewLittleNotes: () => void;
}

export function DailyMemory({
  prompt,
  dateKey,
  profile,
  childAgeSummary,
  memoryEntry,
  resetKey,
  onMemorySaved,
  onViewLittleNotes
}: DailyMemoryProps) {
  const savedMemoryId = memoryEntry?.id;
  const savedMemoryResponse = memoryEntry?.response;
  const [value, setValue] = useState(() => savedMemoryResponse ?? getDailyNote(dateKey));
  const [isEditing, setIsEditing] = useState(!savedMemoryId);
  const [savedMessage, setSavedMessage] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const draftDateRef = useRef(dateKey);

  useEffect(() => {
    const previousDate = draftDateRef.current;

    // Midnight passed with something half written: carry it over instead of clearing it.
    if (previousDate !== dateKey) {
      const draft = getDailyNote(previousDate);
      draftDateRef.current = dateKey;

      if (draft && !savedMemoryId && !getDailyNote(dateKey)) {
        saveDailyNote(dateKey, draft);
        clearDailyNote(previousDate);
      }
    }

    setValue(savedMemoryResponse ?? getDailyNote(dateKey));
    setIsEditing(!savedMemoryId);
    setValidationMessage("");
  }, [dateKey, savedMemoryId, savedMemoryResponse, resetKey]);

  useEffect(() => {
    setSavedMessage("");
    setValidationMessage("");
  }, [dateKey, resetKey]);

  function handleSave() {
    const response = value.trim();

    if (!response) {
      setValidationMessage("Write one small thing before saving.");
      return;
    }

    const savedEntry = saveMemoryEntry({
      date: dateKey,
      childName: profile.name,
      childAgeSummary,
      prompt: prompt.inputLabel,
      response
    });

    if (!savedEntry) {
      setValidationMessage("Little Notes could not be saved in this browser.");
      return;
    }

    onMemorySaved(savedEntry);
    setValidationMessage("");
    setSavedMessage(`Saved into ${profile.name}'s little notes.`);
    setIsEditing(false);
  }

  function handleCancel() {
    setValue(savedMemoryResponse ?? "");
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  }

  return (
    <section className="story-section memory-section" aria-labelledby="memory-heading">
      <p className="micro-label">A little moment to notice</p>
      <h2 id="memory-heading">{prompt.title}</h2>
      <p>{prompt.body}</p>
      <div className="memory-compose">
        {isEditing ? (
          <>
            <label className="memory-field">
              <span>{prompt.inputLabel}</span>
              <textarea
                ref={textareaRef}
                value={value}
                rows={3}
                maxLength={280}
                onChange={(event) => {
                  setValue(event.target.value);
                  if (!memoryEntry) {
                    saveDailyNote(dateKey, event.target.value);
                  }
                  setValidationMessage("");
                  setSavedMessage("");
                }}
              />
            </label>
            {validationMessage ? (
              <p className="memory-validation" aria-live="polite">
                {validationMessage}
              </p>
            ) : null}
            <div className="memory-actions">
              <button className="primary-subtle" type="button" onClick={handleSave} disabled={value.trim().length === 0}>
                {memoryEntry ? "Save changes" : "Save"}
              </button>
              {memoryEntry ? (
                <button className="text-action" type="button" onClick={handleCancel}>
                  Cancel
                </button>
              ) : null}
            </div>
          </>
        ) : null}

        {memoryEntry && !isEditing ? (
          <div className="saved-memory-preview">
            <p className="saved-memory-label">Saved for today</p>
            <blockquote>{memoryEntry.response}</blockquote>
            <p className="saved-memory-rule">One Little Note is kept for each day. Editing today updates this note.</p>
            <div className="memory-actions">
              <button className="text-action" type="button" onClick={handleEdit}>
                Edit today's note
              </button>
              <button className="text-action" type="button" onClick={onViewLittleNotes}>
                View all little notes
              </button>
            </div>
          </div>
        ) : null}

        <span className={`saved-state ${savedMessage ? "is-visible" : ""}`} aria-live="polite">
          <Check aria-hidden="true" size={14} />
          {savedMessage}
        </span>
      </div>
    </section>
  );
}
