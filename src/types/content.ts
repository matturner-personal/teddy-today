export type DailyContentCategory =
  | "developmentInsights"
  | "activities"
  | "meals"
  | "languagePrompts"
  | "reflectionPrompts"
  | "parentNotes";

export interface AgeBand {
  id: string;
  label: string;
  minAgeMonths: number;
  maxAgeMonths: number;
}

export const AGE_BANDS: AgeBand[] = [
  { id: "0-3-months", label: "0-3 months", minAgeMonths: 0, maxAgeMonths: 3 },
  { id: "3-6-months", label: "3-6 months", minAgeMonths: 3, maxAgeMonths: 6 },
  { id: "6-9-months", label: "6-9 months", minAgeMonths: 6, maxAgeMonths: 9 },
  { id: "9-12-months", label: "9-12 months", minAgeMonths: 9, maxAgeMonths: 12 },
  { id: "12-15-months", label: "12-15 months", minAgeMonths: 12, maxAgeMonths: 15 },
  { id: "15-18-months", label: "15-18 months", minAgeMonths: 15, maxAgeMonths: 18 },
  { id: "18-24-months", label: "18-24 months", minAgeMonths: 18, maxAgeMonths: 24 },
  { id: "24-36-months", label: "24-36 months", minAgeMonths: 24, maxAgeMonths: 36 },
  { id: "3-4-years", label: "3-4 years", minAgeMonths: 36, maxAgeMonths: 48 },
  { id: "4-5-years", label: "4-5 years", minAgeMonths: 48, maxAgeMonths: 60 }
];

export interface BaseDailyContent {
  id: string;
  minAgeMonths: number;
  maxAgeMonths: number;
  category: string;
  title: string;
  body: string;
  supportingText?: string;
  metadata?: string[];
  safetyNotes?: string;
  allergens?: string[];
  skills?: string[];
  safeForNeighbouringAgeBand?: boolean;
}

export interface DevelopmentInsight extends BaseDailyContent {
  observation: string;
}

export interface ActivityIdea extends BaseDailyContent {
  whatToDo: string[];
  whyItHelps: string;
  whatYouNeed: string[];
}

export interface MealIdea extends BaseDailyContent {
  ingredients: string[];
  steps: string[];
  servingSuggestion: string;
  storageGuidance: string;
  adultVariation: string;
}

export interface LanguagePrompt extends BaseDailyContent {
  phrases: string[];
}

export interface ReflectionPrompt extends BaseDailyContent {
  inputLabel: string;
}

export interface ParentNote extends BaseDailyContent {
  tone: "quiet" | "encouraging" | "reflective";
}

export type DailyContentItem =
  | DevelopmentInsight
  | ActivityIdea
  | MealIdea
  | LanguagePrompt
  | ReflectionPrompt
  | ParentNote;
