import { useState } from "react";
import type { MealIdea } from "../types/content";
import { MealBottomSheet } from "./MealBottomSheet";
import { MealRecipe } from "./MealRecipe";

interface MealSuggestionProps {
  meal: MealIdea;
}

export function MealSuggestion({ meal }: MealSuggestionProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="story-section meal-section" aria-label={meal.title}>
      <button className="meal-feature" type="button" onClick={() => setOpen(true)}>
        <span className="meal-copy">
          <span className="micro-label">Taste of the day</span>
          <span className="meal-title">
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
      <div className="meal-page">
        <p className="micro-label">Taste of the day</p>
        <h2>{meal.title}</h2>
        <p>{meal.body}</p>
        {meal.metadata ? (
          <ul className="metadata-list" aria-label="Meal details">
            {meal.metadata.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <MealRecipe meal={meal} />
      </div>
      <MealBottomSheet meal={meal} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
