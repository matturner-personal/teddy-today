import { Ellipsis } from "lucide-react";
import type { ChildProfile } from "../config/profile";
import type { ExactAge } from "../utils/age";

interface DailyMastheadProps {
  profile: ChildProfile;
  dateLabel: string;
  age: ExactAge;
  onSettings: () => void;
}

export function DailyMasthead({ profile, dateLabel, age, onSettings }: DailyMastheadProps) {
  return (
    <header className="daily-masthead">
      <div>
        <p className="masthead-title">Teddy, Today</p>
        <p className="masthead-date">{dateLabel}</p>
        <p className="masthead-day">Day {age.dayOfLife.toLocaleString("en-GB")} of {profile.name}</p>
      </div>
      <button className="icon-button quiet-settings" type="button" aria-label="Open settings" onClick={onSettings}>
        <Ellipsis aria-hidden="true" size={22} />
      </button>
    </header>
  );
}
