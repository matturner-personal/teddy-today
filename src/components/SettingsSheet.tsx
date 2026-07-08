import type { ChildProfile } from "../config/profile";
import { TIMEZONE_OPTIONS } from "../config/profile";
import { useState } from "react";
import { Sheet } from "./Sheet";

interface SettingsSheetProps {
  open: boolean;
  profile: ChildProfile;
  onClose: () => void;
  onChange: (profile: ChildProfile) => void;
  onResetNote: () => void;
  onClearHistory: () => void;
  onOpenLittleNotes: () => void;
  onExportLittleNotes: () => Promise<string>;
}

export function SettingsSheet({
  open,
  profile,
  onClose,
  onChange,
  onResetNote,
  onClearHistory,
  onOpenLittleNotes,
  onExportLittleNotes
}: SettingsSheetProps) {
  const [exportState, setExportState] = useState("");

  function update<Key extends keyof ChildProfile>(key: Key, value: ChildProfile[Key]) {
    onChange({ ...profile, [key]: value });
  }

  async function handleExport() {
    setExportState(await onExportLittleNotes());
  }

  return (
    <Sheet open={open} title="Settings" onClose={onClose}>
      <form className="settings-form">
        <label>
          <span>Child's name</span>
          <input value={profile.name} onChange={(event) => update("name", event.target.value)} />
        </label>
        <label>
          <span>Birth date</span>
          <input
            type="date"
            value={profile.birthDate}
            onChange={(event) => update("birthDate", event.target.value)}
          />
        </label>
        <label>
          <span>Birth time</span>
          <input
            type="time"
            value={profile.birthTime}
            onChange={(event) => update("birthTime", event.target.value)}
          />
        </label>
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
          <span>Preferred units</span>
          <select
            value={profile.preferredUnits}
            onChange={(event) => update("preferredUnits", event.target.value as ChildProfile["preferredUnits"])}
          >
            <option value="metric">Metric</option>
            <option value="imperial">Imperial</option>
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
            Little Notes
          </button>
          <button className="secondary-control" type="button" onClick={handleExport}>
            Export Little Notes
          </button>
          <button className="secondary-control" type="button" onClick={onResetNote}>
            Reset today's note
          </button>
          <button className="secondary-control" type="button" onClick={onClearHistory}>
            Clear recent content history
          </button>
          <p className="export-state" aria-live="polite">
            {exportState}
          </p>
        </div>
      </form>
    </Sheet>
  );
}
