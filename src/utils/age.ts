import type { ChildProfile } from "../config/profile";
import {
  addDaysToLocalDateTime,
  addMonthsToLocalDateTime,
  formatFullDateInTimeZone,
  getLocalDateDistanceInDays,
  getZonedDateTimeParts,
  isSameLocalDate,
  type ZonedDateTimeParts,
  zonedTimeToUtc
} from "./timeZone";

const MS_PER_SECOND = 1_000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

export interface ExactAge {
  years: number;
  months: number;
  remainingDays: number;
  totalCalendarMonths: number;
  totalWeeks: number;
  weekRemainderDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  dayOfLife: number;
  daysUntilNextMonthlyMilestone: number;
  nextMonthlyMilestoneMonths: number;
  isMonthlyMilestone: boolean;
  isBeforeBirth: boolean;
  accessibleSummary: string;
}

function parseBirthDate(profile: ChildProfile): Pick<ZonedDateTimeParts, "year" | "month" | "day"> {
  const [year, month, day] = profile.birthDate.split("-").map(Number);
  return { year, month, day };
}

function parseBirthTime(profile: ChildProfile): Pick<ZonedDateTimeParts, "hour" | "minute" | "second"> {
  const [hour, minute] = profile.birthTime.split(":").map(Number);
  return { hour, minute, second: 0 };
}

export function getBirthDateTimeParts(profile: ChildProfile): ZonedDateTimeParts {
  return {
    ...parseBirthDate(profile),
    ...parseBirthTime(profile),
    millisecond: 0
  };
}

export function getBirthInstant(profile: ChildProfile): Date {
  return zonedTimeToUtc(getBirthDateTimeParts(profile), profile.birthTimeZone);
}

function plural(value: number, singular: string, pluralLabel = `${singular}s`): string {
  return `${value} ${value === 1 ? singular : pluralLabel}`;
}

function buildAccessibleSummary(age: Pick<ExactAge, "years" | "months" | "remainingDays">): string {
  return [
    plural(age.years, "year"),
    plural(age.months, "month"),
    plural(age.remainingDays, "day")
  ].join(", ");
}

function zeroAge(profile: ChildProfile, now: Date): ExactAge {
  const nowParts = getZonedDateTimeParts(now, profile.birthTimeZone);
  const birthParts = getBirthDateTimeParts(profile);
  const daysUntilBirth = Math.max(0, getLocalDateDistanceInDays(nowParts, birthParts));

  return {
    years: 0,
    months: 0,
    remainingDays: 0,
    totalCalendarMonths: 0,
    totalWeeks: 0,
    weekRemainderDays: 0,
    totalDays: 0,
    totalHours: 0,
    totalMinutes: 0,
    totalSeconds: 0,
    dayOfLife: 0,
    daysUntilNextMonthlyMilestone: daysUntilBirth,
    nextMonthlyMilestoneMonths: 0,
    isMonthlyMilestone: false,
    isBeforeBirth: true,
    accessibleSummary: "not yet born"
  };
}

export function calculateExactAge(profile: ChildProfile, now = new Date()): ExactAge {
  const birthParts = getBirthDateTimeParts(profile);
  const birthInstant = getBirthInstant(profile);
  const elapsedMs = now.getTime() - birthInstant.getTime();

  if (elapsedMs < 0) {
    return zeroAge(profile, now);
  }

  const nowParts = getZonedDateTimeParts(now, profile.birthTimeZone);
  let totalCalendarMonths = (nowParts.year - birthParts.year) * 12 + nowParts.month - birthParts.month;
  let anchorParts = addMonthsToLocalDateTime(birthParts, totalCalendarMonths);
  let anchorInstant = zonedTimeToUtc(anchorParts, profile.birthTimeZone);

  while (anchorInstant.getTime() > now.getTime() && totalCalendarMonths > 0) {
    totalCalendarMonths -= 1;
    anchorParts = addMonthsToLocalDateTime(birthParts, totalCalendarMonths);
    anchorInstant = zonedTimeToUtc(anchorParts, profile.birthTimeZone);
  }

  // Start from the calendar difference and step back if today's anniversary time has not come yet.
  let remainingDays = Math.max(0, getLocalDateDistanceInDays(anchorParts, nowParts));
  while (
    remainingDays > 0 &&
    zonedTimeToUtc(addDaysToLocalDateTime(anchorParts, remainingDays), profile.birthTimeZone).getTime() > now.getTime()
  ) {
    remainingDays -= 1;
  }

  const years = Math.floor(totalCalendarMonths / 12);
  const months = totalCalendarMonths % 12;
  const totalSeconds = Math.floor(elapsedMs / MS_PER_SECOND);
  const totalMinutes = Math.floor(elapsedMs / MS_PER_MINUTE);
  const totalHours = Math.floor(elapsedMs / MS_PER_HOUR);
  const totalDays = Math.floor(elapsedMs / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const weekRemainderDays = totalDays % 7;
  const isMonthlyMilestone =
    totalCalendarMonths > 0 && isSameLocalDate(anchorParts, nowParts) && anchorInstant.getTime() <= now.getTime();
  const nextMilestoneParts = isMonthlyMilestone
    ? anchorParts
    : addMonthsToLocalDateTime(birthParts, totalCalendarMonths + 1);
  const daysUntilNextMonthlyMilestone = isMonthlyMilestone
    ? 0
    : Math.max(0, getLocalDateDistanceInDays(nowParts, nextMilestoneParts));

  return {
    years,
    months,
    remainingDays,
    totalCalendarMonths,
    totalWeeks,
    weekRemainderDays,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    dayOfLife: totalDays,
    daysUntilNextMonthlyMilestone,
    nextMonthlyMilestoneMonths: isMonthlyMilestone ? totalCalendarMonths : totalCalendarMonths + 1,
    isMonthlyMilestone,
    isBeforeBirth: false,
    accessibleSummary: buildAccessibleSummary({ years, months, remainingDays })
  };
}

export function formatCurrentDate(profile: ChildProfile, now = new Date()): string {
  return formatFullDateInTimeZone(now, profile.birthTimeZone);
}

export function formatLargeNumber(value: number): string {
  return new Intl.NumberFormat("en-GB").format(value);
}

export function formatUnit(value: number, singular: string, pluralLabel = `${singular}s`): string {
  return plural(value, singular, pluralLabel);
}
