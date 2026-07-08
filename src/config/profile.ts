export type MotionPreference = "system" | "reduced" | "full";
export type MeasurementPreference = "metric" | "imperial";

export interface ChildProfile {
  name: string;
  birthDate: string;
  birthTime: string;
  birthTimeZone: string;
  preferredUnits: MeasurementPreference;
  motionPreference: MotionPreference;
}

export const DEFAULT_CHILD_PROFILE: ChildProfile = {
  name: "Teddy",
  birthDate: "2025-04-01",
  birthTime: "17:15",
  birthTimeZone: "Europe/London",
  preferredUnits: "metric",
  motionPreference: "system"
};

export const TIMEZONE_OPTIONS = [
  "Europe/London",
  "Europe/Dublin",
  "Europe/Paris",
  "America/New_York",
  "America/Los_Angeles",
  "Australia/Sydney"
];
