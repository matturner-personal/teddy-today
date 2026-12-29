import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { ChildProfile } from "../config/profile";
import { useNow } from "../hooks/useNow";
import { calculateExactAge, formatLargeNumber, formatUnit } from "../utils/age";

interface AgeHeroProps {
  profile: ChildProfile;
}

type SecondaryMode = "months" | "weeks" | "days" | "hours" | "minutes" | "seconds" | "milestone";

const secondaryModes: SecondaryMode[] = ["months", "weeks", "days", "hours", "minutes", "seconds", "milestone"];

const modeNames: Record<SecondaryMode, string> = {
  months: "months",
  weeks: "weeks",
  days: "days",
  hours: "hours",
  minutes: "minutes",
  seconds: "seconds",
  milestone: "countdown"
};

function formatLargeUnit(value: number, singular: string, pluralLabel = `${singular}s`): string {
  return `${formatLargeNumber(value)} ${value === 1 ? singular : pluralLabel}`;
}

function getSecondaryLabel(mode: SecondaryMode, age: ReturnType<typeof calculateExactAge>): string {
  switch (mode) {
    case "months":
      return `${formatUnit(age.totalCalendarMonths, "month")} and ${formatUnit(age.remainingDays, "day")}`;
    case "weeks":
      return `${formatUnit(age.totalWeeks, "week")} and ${formatUnit(age.weekRemainderDays, "day")}`;
    case "days":
      return formatLargeUnit(age.totalDays, "day");
    case "hours":
      return formatLargeUnit(age.totalHours, "hour");
    case "minutes":
      return formatLargeUnit(age.totalMinutes, "minute");
    case "seconds":
      return formatLargeUnit(age.totalSeconds, "second");
    case "milestone":
      if (age.isMonthlyMilestone) {
        return `${formatUnit(age.totalCalendarMonths, "month")} today`;
      }

      if (age.daysUntilNextMonthlyMilestone === 0) {
        return `${formatUnit(age.nextMonthlyMilestoneMonths, "month")} later today`;
      }

      return `${formatUnit(age.daysUntilNextMonthlyMilestone, "day")} until ${formatUnit(
        age.nextMonthlyMilestoneMonths,
        "month"
      )}`;
  }
}

export function AgeHero({ profile }: AgeHeroProps) {
  const [modeIndex, setModeIndex] = useState(0);
  const secondaryMode = secondaryModes[modeIndex];
  const nextModeName = modeNames[secondaryModes[(modeIndex + 1) % secondaryModes.length]];
  // Only the seconds view needs to update every second.
  const now = useNow(secondaryMode === "seconds" ? 1_000 : 60_000);
  const age = useMemo(() => calculateExactAge(profile, now), [now, profile]);
  const secondaryLabel = getSecondaryLabel(secondaryMode, age);

  function cycleMode() {
    setModeIndex((current) => (current + 1) % secondaryModes.length);
  }

  if (age.isBeforeBirth) {
    return (
      <section className="age-hero" aria-labelledby="age-heading">
        <p className="age-kicker">Waiting for</p>
        <h1 id="age-heading" className="age-arrival">
          {profile.name}
        </h1>
      </section>
    );
  }

  return (
    <section className={`age-hero ${age.isMonthlyMilestone ? "is-monthly" : ""}`} aria-labelledby="age-heading">
      <p className="age-kicker">{profile.name} is</p>
      {age.isMonthlyMilestone ? (
        <h1 id="age-heading" className="monthly-heading">
          <span>{formatLargeNumber(age.totalCalendarMonths)}</span>
          <small>months today</small>
        </h1>
      ) : (
        <h1 id="age-heading" className="age-heading">
          <span className="age-number">{formatLargeNumber(age.years)}</span>
          <span className="age-unit">{age.years === 1 ? "year" : "years"}</span>
          <span className="age-detail">
            {formatUnit(age.months, "month")} <span aria-hidden="true">·</span> {formatUnit(age.remainingDays, "day")}
          </span>
        </h1>
      )}

      <p className="sr-only">{profile.name} is {age.accessibleSummary} old.</p>

      <button className="age-secondary" type="button" onClick={cycleMode} aria-label={`${secondaryLabel}. Show ${nextModeName}`}>
        <span className="age-secondary-value">{secondaryLabel}</span>
        <span className="age-secondary-next">
          Show {nextModeName}
          <ArrowRight aria-hidden="true" size={16} />
        </span>
      </button>

      {age.isMonthlyMilestone ? <div className="monthly-flourish" aria-hidden="true" /> : null}
    </section>
  );
}
