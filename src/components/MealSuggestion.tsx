import { useState } from "react";
import type { MealIdea } from "../types/content";
import { MealBottomSheet } from "./MealBottomSheet";

interface MealSuggestionProps {
  meal: MealIdea;
}

export function MealSuggestion({ meal }: MealSuggestionProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="story-section meal-section" aria-labelledby="meal-heading">
      <button className="meal-feature" type="button" onClick={() => setOpen(true)}>
        <span className="meal-copy">
          <span className="micro-label">Taste of the day</span>
          <span id="meal-heading" className="meal-title">
            {meal.title}
          </span>
          <span>{meal.body}</span>
          {meal.metadata ? (
            <span className="metadata-list meal-metadata" aria-label="Meal details">
              {meal.metadata.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
          ) : null}
          <span className="meal-action">See the recipe</span>
        </span>
      </button>
      <MealBottomSheet meal={meal} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
