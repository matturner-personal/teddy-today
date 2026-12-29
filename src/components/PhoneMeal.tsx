import { useState } from "react";
import type { MealIdea } from "../types/content";
import { Segments } from "./Segments";

interface PhoneMealProps {
  meal: MealIdea;
}

type MealPart = "ingredients" | "method" | "serving";

const PARTS: { id: MealPart; label: string }[] = [
  { id: "ingredients", label: "Ingredients" },
  { id: "method", label: "Method" },
  { id: "serving", label: "Serving" }
];

export function PhoneMeal({ meal }: PhoneMealProps) {
  const [part, setPart] = useState<MealPart>("ingredients");

  return (
    <section className="phone-panel" aria-label="Meal">
      <div className="phone-meal-heading">
        <h2>{meal.title}</h2>
        {meal.metadata ? <p>{meal.metadata.join(", ")}</p> : null}
      </div>
      <Segments label="Parts of the recipe" options={PARTS} current={part} onSelect={setPart} />
      <div className="phone-scroll" key={part}>
        <div className="phone-fill">
          {part === "ingredients" ? (
            <ul className="ingredient-list">
              {meal.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          ) : null}
          {part === "method" ? (
            <ol className="numbered-steps is-large">
              {meal.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
          {part === "serving" ? (
            <dl className="serving-notes">
              <div>
                <dt>For little hands</dt>
                <dd>{meal.servingSuggestion}</dd>
              </div>
              <div>
                <dt>Storing it</dt>
                <dd>{meal.storageGuidance}</dd>
              </div>
              <div>
                <dt>For the adults</dt>
                <dd>{meal.adultVariation}</dd>
              </div>
            </dl>
          ) : null}
        </div>
      </div>
      {/* Shown with every part of the recipe, so it cannot be missed. */}
      {meal.safetyNotes || meal.allergens ? (
        <div className="care-note">
          {meal.safetyNotes ? <p>{meal.safetyNotes}</p> : null}
          {meal.allergens ? <p className="care-note-allergens">Contains {meal.allergens.join(", ")}.</p> : null}
        </div>
      ) : null}
    </section>
  );
}
