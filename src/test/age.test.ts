import { describe, expect, it } from "vitest";
import { DEFAULT_CHILD_PROFILE, type ChildProfile } from "../config/profile";
import { calculateExactAge } from "../utils/age";
import { zonedTimeToUtc, type ZonedDateTimeParts } from "../utils/timeZone";

function londonTime(parts: Omit<ZonedDateTimeParts, "millisecond">): Date {
  return zonedTimeToUtc({ ...parts, millisecond: 0 }, "Europe/London");
}

describe("calculateExactAge", () => {
  it("returns zero at the exact birth moment", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2025, month: 4, day: 1, hour: 17, minute: 15, second: 0 })
    );

    expect(age.years).toBe(0);
    expect(age.months).toBe(0);
    expect(age.remainingDays).toBe(0);
    expect(age.totalSeconds).toBe(0);
    expect(age.isBeforeBirth).toBe(false);
  });

  it("handles the day before a monthly milestone", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2026, month: 6, day: 30, hour: 17, minute: 15, second: 0 })
    );

    expect(age.years).toBe(1);
    expect(age.months).toBe(2);
    expect(age.remainingDays).toBe(29);
    expect(age.totalCalendarMonths).toBe(14);
    expect(age.daysUntilNextMonthlyMilestone).toBe(1);
  });

  it("marks an exact monthly milestone", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2026, month: 7, day: 1, hour: 17, minute: 15, second: 0 })
    );

    expect(age.totalCalendarMonths).toBe(15);
    expect(age.years).toBe(1);
    expect(age.months).toBe(3);
    expect(age.remainingDays).toBe(0);
    expect(age.isMonthlyMilestone).toBe(true);
    expect(age.daysUntilNextMonthlyMilestone).toBe(0);
  });

  it("handles the first birthday boundary", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2026, month: 4, day: 1, hour: 17, minute: 15, second: 0 })
    );

    expect(age.years).toBe(1);
    expect(age.months).toBe(0);
    expect(age.remainingDays).toBe(0);
    expect(age.totalCalendarMonths).toBe(12);
  });

  it("handles a leap-day birthday by clamping to the last day of February", () => {
    const leapProfile: ChildProfile = {
      ...DEFAULT_CHILD_PROFILE,
      birthDate: "2024-02-29",
      birthTime: "08:00"
    };
    const age = calculateExactAge(
      leapProfile,
      londonTime({ year: 2025, month: 2, day: 28, hour: 8, minute: 0, second: 0 })
    );

    expect(age.years).toBe(1);
    expect(age.months).toBe(0);
    expect(age.remainingDays).toBe(0);
    expect(age.totalCalendarMonths).toBe(12);
  });

  it("counts real elapsed hours across the British Summer Time change", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2025, month: 10, day: 26, hour: 17, minute: 15, second: 0 })
    );

    expect(age.years).toBe(0);
    expect(age.months).toBe(6);
    expect(age.remainingDays).toBe(25);
    expect(age.totalHours).toBe(4993);
  });

  it("clamps dates before birth instead of returning negative age", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2025, month: 3, day: 31, hour: 12, minute: 0, second: 0 })
    );

    expect(age.isBeforeBirth).toBe(true);
    expect(age.totalSeconds).toBe(0);
    expect(age.totalDays).toBe(0);
  });

  it("calculates days until the next monthly milestone", () => {
    const age = calculateExactAge(
      DEFAULT_CHILD_PROFILE,
      londonTime({ year: 2026, month: 6, day: 21, hour: 17, minute: 15, second: 0 })
    );

    expect(age.totalCalendarMonths).toBe(14);
    expect(age.remainingDays).toBe(20);
    expect(age.daysUntilNextMonthlyMilestone).toBe(10);
    expect(age.nextMonthlyMilestoneMonths).toBe(15);
  });
});
