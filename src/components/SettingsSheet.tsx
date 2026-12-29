import type { ChildProfile } from "../config/profile";
import { TIMEZONE_OPTIONS } from "../config/profile";
import { useState } from "react";
import { isValidBirthDate, isValidBirthTime } from "../utils/storage";
import { Sheet } from "./Sheet";

interface SettingsSheetProps {
  open: boolean;
  profile: ChildProfile;
  onClose: () => void;
  onChange: (profile: ChildProfile) => void;
  hasTodayNote: boolean;
  onResetNote: () => void;
  onClearHistory: () => void;
  onOpenLittleNotes: () => void;
  onExportLittleNotes: () => Promise<string>;
}

export function SettingsSheet({ open, onClose, ...formProps }: SettingsSheetProps) {
  return (
    <Sheet open={open} title="Settings" onClose={onClose}>
      <SettingsForm {...formProps} />
    </Sheet>
  );
}

function SettingsForm({
  profile,
  onChange,
  hasTodayNote,
  onResetNote,
  onClearHistory,
  onOpenLittleNotes,
  onExportLittleNotes
}: Omit<SettingsSheetProps, "open" | "onClose">) {
  const [exportState, setExportState] = useState("");
  const [confirmingReset, setConfirmingReset] = useState(false);
  // What is being typed. Only complete, valid values are passed on to the rest of the app.
  const [draft, setDraft] = useState({
    name: profile.name,
    birthDate: profile.birthDate,
    birthTime: profile.birthTime
  });

  function updateDraft(key: keyof typeof draft, value: string, isValid: boolean) {
    setDraft((current) => ({ ...current, [key]: value }));

    if (isValid) {
      update(key, value);
    }
  }

  function update<Key extends keyof ChildProfile>(key: Key, value: ChildProfile[Key]) {
    onChange({ ...profile, [key]: value });
  }

  async function handleExport() {
    setExportState(await onExportLittleNotes());
  }

  return (
    <form className="settings-form" onSubmit={(event) => event.preventDefault()}>
      <label>
        <span>Child's name</span>
        <input
          value={draft.name}
          autoComplete="off"
          onChange={(event) => updateDraft("name", event.target.value, event.target.value.trim().length > 0)}
        />
      </label>
      <div className="settings-row">
        <label>
          <span>Birth date</span>
          <input
            type="date"
            value={draft.birthDate}
            onChange={(event) => updateDraft("birthDate", event.target.value, isValidBirthDate(event.target.value))}
          />
        </label>
        <label>
          <span>Birth time</span>
          <input
            type="time"
            value={draft.birthTime}
            onChange={(event) => updateDraft("birthTime", event.target.value, isValidBirthTime(event.target.value))}
          />
        </label>
      </div>
      <label>
        <span>Birth timezone</span>
        <select
          value={profile.birthTimeZone}
          onChange={(event) => update("birthTimeZone", event.target.value)}
        >
          {TIMEZONE_OPTIONS.map((timeZone) => (
            <option key={timeZone} value={timeZone}>
              {timeZone}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Motion</span>
        <select
          value={profile.motionPreference}
          onChange={(event) => update("motionPreference", event.target.value as ChildProfile["motionPreference"])}
        >
          <option value="system">Follow system</option>
          <option value="reduced">Reduce motion</option>
          <option value="full">Allow subtle motion</option>
        </select>
      </label>
      <div className="settings-actions">
        <button className="secondary-control" type="button" onClick={onOpenLittleNotes}>
          Little Notes and backup
        </button>
        <button className="secondary-control" type="button" onClick={handleExport}>
          Copy Little Notes as text
        </button>
        {hasTodayNote ? (
          <button
            className="secondary-control danger-control"
            type="button"
            onBlur={() => setConfirmingReset(false)}
            onClick={() => {
              if (!confirmingReset) {
                setConfirmingReset(true);
                return;
              }

              onResetNote();
              setConfirmingReset(false);
              setExportState("Today's note was deleted.");
            }}
          >
            {confirmingReset ? "Tap again to delete today's note" : "Delete today's note"}
          </button>
        ) : null}
        <button
          className="secondary-control"
          type="button"
          onClick={() => {
            onClearHistory();
            setExportState("Done. Ideas you have already seen may appear again.");
          }}
        >
          Forget which ideas I have seen
        </button>
        {exportState ? (
          <p className="export-state" role="status">
            {exportState}
          </p>
        ) : null}
      </div>
    </form>
  );
}
