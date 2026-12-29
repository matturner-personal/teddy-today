# Teddy, Today Visual System

`design-taste-frontend` was requested in the brief, but it is not installed in this workspace or listed among the available skills for this session. This document captures the product-specific design system used for the app.

## Product Feeling

Teddy, Today should feel like a premium printed childhood journal brought gently to life: calm, intimate, editorial, warm, and phone-native. The interface is the product, so hierarchy comes from proportion, typography, spacing, and restraint rather than dashboards, badges, or repeated cards.

The app must avoid parenting-dashboard cues, medical tracker language, colorful nursery styling, chatbot patterns, productivity surfaces, streaks, scores, and progress bars.

## Viewport

- Primary viewport: 390 x 844 portrait.
- Supported phone width: 320 to 430.
- Desktop: the same four pages side by side, not an expanded dashboard.
- Use `100dvh`, safe-area padding, 44px touch targets, and no horizontal scrolling.

## Color Tokens

- Canvas: `#F5F1E9`
- Paper: `#FFFCF7`
- Ink: `#211F1B`
- Muted ink: `#746F66`
- Hairline: `#E4DDD2`
- Sage: `#84967A`
- Sage tint: `#E8EEE4`
- Apricot: `#D79870`
- Apricot tint: `#F4E3D7`

Balance: about 90% neutral, 9% sage, 1% apricot. Apricot is reserved for quiet monthly-birthday moments.

## Type

- Display: Instrument Serif, with Georgia as fallback.
- Body and interface: Manrope, with Avenir Next / system sans fallbacks.
- Weights: 400, 500, 600 only.
- Live numerals use `font-variant-numeric: tabular-nums`.
- Typography carries most of the visual personality; avoid excessive bold text and uppercase.

## Layout

- The app always fits the window: one page on a phone, a side bar when it is turned, two pages from 900px, all four from 1400px.
- Phones: four sections (Today, Play, Meal, Notes) that each fit one screen, above a fixed bottom bar.
- Mobile padding: about 20px plus safe-area insets.
- Max reading width: 680px.
- Major section spacing: 72 to 96px.
- Eight-point rhythm: 4, 8, 16, 24, 32, 48, 64, 96.
- The age hero is cardless and occupies most of the first phone viewport.
- Sections vary intentionally: editorial text, one quiet activity panel, visual meal treatment, typographic language moment, journal-like memory field.

## Surfaces

- Use borders before shadows.
- Default panels: subtle border, no shadow.
- Overlays: one soft shadow.
- Controls: about 8px radius.
- Content panels: about 16px radius.
- Large visual panels: about 20px radius.
- Avoid glass effects, heavy shadows, and pill-shaped everything.

## Motion

- Initial reveal: 500 to 650ms.
- Tap feedback: 160 to 200ms.
- Content transitions: 300 to 450ms.
- Movement distance: 8 to 12px maximum.
- Use opacity and small transforms only.
- Respect `prefers-reduced-motion` and the in-app reduced motion setting.

## Accessibility

- Semantic sections and headings.
- Visible focus states.
- Labelled controls and form fields.
- Bottom sheets are dialogs, trap focus, close with Escape, and include a clear close button.
- Seconds update visually but are not announced every second.
- A stable accessible age summary is provided.

## Content Voice

Developmental content uses cautious language: "may", "often", "many toddlers", "over the coming months". It never frames milestones as deadlines, diagnosis, scoring, or a pass/fail checklist.
