# Teddy, Today

A mobile-first React app that gives a calm daily snapshot of where Teddy is in childhood today.

## Install

```bash
npm install --cache .npm-cache
```

The project uses a local npm cache because the default user cache on this machine may have permissions issues.

## Run Locally

```bash
npm run dev
```

Then open the local URL Vite prints in the terminal.

## Build

```bash
npm run build
```

Useful checks:

```bash
npm run lint
npm run typecheck
npm run test
```

## Teddy's Profile

The default profile lives in `src/config/profile.ts`.

```ts
export const DEFAULT_CHILD_PROFILE = {
  name: "Teddy",
  birthDate: "2025-04-01",
  birthTime: "17:15",
  birthTimeZone: "Europe/London",
  preferredUnits: "metric",
  motionPreference: "system"
};
```

The app also includes a settings sheet where the profile can be changed locally. Settings are stored in `localStorage`.

## Age Calculation

Age logic lives in `src/utils/age.ts` and timezone conversion helpers live in `src/utils/timeZone.ts`.

The app calculates:

- calendar-aware years, months and remaining days
- total weeks, days, hours, minutes and seconds
- days until the next monthly age milestone
- a quiet monthly-birthday state on exact milestone days

Calendar months are not calculated by dividing days by 30. Teddy's birth timezone is used for calendar comparisons, while total seconds, minutes and hours use real elapsed time.

## Daily Content

Typed content is stored in:

- `src/content/developmentInsights.ts`
- `src/content/activities.ts`
- `src/content/meals.ts`
- `src/content/languagePrompts.ts`
- `src/content/reflectionPrompts.ts`
- `src/content/parentNotes.ts`

Content types and age bands are defined in `src/types/content.ts`. Every item includes an `id`, `minAgeMonths`, `maxAgeMonths`, `category`, `title` and `body`, with optional metadata, safety notes, allergens and skills depending on the section.

The launch seed focuses on Teddy's current 12-18 month range. For future launch readiness, add more entries to each content file, especially 60-90 items each for insights, activities, meals and language prompts, plus around 60 reflection prompts and parent notes.

## Age-Band Rules

Selection uses Teddy's full calendar age in months. An item is eligible when:

```ts
ageMonths >= item.minAgeMonths && ageMonths < item.maxAgeMonths
```

Neighbouring-band fallback is only allowed for items explicitly marked `safeForNeighbouringAgeBand: true`.

## Daily Rotation

Daily rotation lives in `src/utils/contentSelection.ts` and `src/utils/storage.ts`.

The current calendar date in Teddy's timezone creates a deterministic seed for each content category. That means the same item remains stable throughout the day, and a new date produces a fresh selection.

## Non-Repetition

Recent content history is stored in `localStorage` under `teddy-today.recent-content`, separately for each category:

- development insights
- activities
- meals
- language prompts
- reflection prompts
- parent notes

The selector avoids items shown in the last 30 entries when enough suitable alternatives exist. If every age-appropriate item is recent, it repeats an age-appropriate item rather than showing unsuitable content.

## Little Notes

Little Notes are Teddy's local memory bubbles: short daily notes saved from the "A little moment to notice" section. When a note is saved, it becomes visible in the Little Notes area, can be opened from its bubble, edited, deleted, and exported.

Little Notes are local-only in V1. They are saved in this browser's `localStorage` under `teddyToday.littleNotes.v1`; they do not sync across devices, and clearing browser storage may delete them.

Memory utility code lives in:

- `src/types/memory.ts`
- `src/utils/memoryStorage.ts`
- `src/utils/memoryExcerpt.ts`
- `src/utils/memoryExport.ts`

Memory UI components live in:

- `src/components/DailyMemory.tsx`
- `src/components/MemoryBubble.tsx`
- `src/components/MemoryBubbleField.tsx`
- `src/components/MemoryDetailSheet.tsx`
- `src/components/LittleNotesSheet.tsx`

The Little Notes sheet exports notes as copied plain text or downloaded JSON. The settings sheet also includes quiet Little Notes and export actions.

The save-to-bubble motion uses CSS keyframes only; no animation dependency was added. Reduced-motion preferences are respected through the app's existing motion rules.

Later, `memoryStorage.ts` can be replaced by a backend adapter that keeps the same `MemoryEntry` model and save/update/delete functions, while the UI continues to read from the same typed shape.

## Notes and Settings

Profile settings, recent content history, and Little Notes are stored locally without authentication, accounts, or backend services. The settings sheet can reset today's note, open Little Notes, export notes, and clear recent content history.
